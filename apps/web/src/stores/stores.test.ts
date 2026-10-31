import assert from "node:assert";
import {
  useAuthStore,
  useCartStore,
  useCompareStore,
  useQuoteStore,
  computeCartAggregates,
  computeQuoteTotals,
  DEFAULT_RESERVATION_DURATION_MS,
  MAX_COMPARE_PRODUCTS,
} from "./index";

console.log("=== Running AYU-FE-008 Zustand Stores Test Suite ===");

let passed = 0;
let failed = 0;

function it(name: string, fn: () => void | Promise<void>) {
  try {
    const res = fn();
    if (res instanceof Promise) {
      return res
        .then(() => {
          console.log(`  [PASS] ${name}`);
          passed++;
        })
        .catch((err) => {
          console.error(`  [FAIL] ${name}:`, err);
          failed++;
        });
    }
    console.log(`  [PASS] ${name}`);
    passed++;
  } catch (err) {
    console.error(`  [FAIL] ${name}:`, err);
    failed++;
  }
}

async function runTests() {
  // -------------------------------------------------------------------------
  // SUBTASK 1: useAuthStore
  // -------------------------------------------------------------------------
  it("useAuthStore: login initializes user session, tokens, and active tenant ID", () => {
    useAuthStore.getState().logout(); // start clean
    assert.strictEqual(useAuthStore.getState().isAuthenticated, false);

    useAuthStore.getState().login({
      user: {
        id: "usr-101",
        name: "Dr. Vaidya Sharma",
        email: "sharma@ayursetu.gov.in",
        role: "AYUSH_REGULATOR",
        organizationId: "org-ayush-central",
        isAyushOfficer: true,
      },
      accessToken: "mock.jwt.access.token",
      refreshToken: "mock.jwt.refresh.token",
      permissions: ["licenses:read", "cases:write"],
    });

    const state = useAuthStore.getState();
    assert.strictEqual(state.isAuthenticated, true);
    assert.strictEqual(state.user?.name, "Dr. Vaidya Sharma");
    assert.strictEqual(state.activeTenantId, "org-ayush-central");
    assert.strictEqual(state.accessToken, "mock.jwt.access.token");
    assert.strictEqual(state.refreshToken, "mock.jwt.refresh.token");
  });

  it("useAuthStore: permission evaluation helpers correctly check access", () => {
    const store = useAuthStore.getState();
    assert.strictEqual(store.hasPermission("licenses:read"), true);
    assert.strictEqual(store.hasPermission("cases:write"), true);
    assert.strictEqual(store.hasPermission("orders:delete"), false);

    assert.strictEqual(store.hasAnyPermission(["orders:delete", "licenses:read"]), true);
    assert.strictEqual(store.hasAllPermissions(["licenses:read", "cases:write"]), true);
    assert.strictEqual(store.hasAllPermissions(["licenses:read", "orders:delete"]), false);

    // Wildcard permissions
    useAuthStore.getState().setPermissions(["*"]);
    assert.strictEqual(useAuthStore.getState().hasPermission("any:arbitrary:perm"), true);
  });

  it("useAuthStore: tenant switching, user updates, and clean logout", () => {
    useAuthStore.getState().setActiveTenantId("org-kerala-ayurveda");
    assert.strictEqual(useAuthStore.getState().activeTenantId, "org-kerala-ayurveda");

    useAuthStore.getState().updateUser({ phoneNumber: "+919876543210" });
    assert.strictEqual(useAuthStore.getState().user?.phoneNumber, "+919876543210");

    useAuthStore.getState().logout();
    const clean = useAuthStore.getState();
    assert.strictEqual(clean.user, null);
    assert.strictEqual(clean.accessToken, null);
    assert.strictEqual(clean.refreshToken, null);
    assert.strictEqual(clean.activeTenantId, null);
    assert.strictEqual(clean.isAuthenticated, false);
  });

  // -------------------------------------------------------------------------
  // SUBTASK 2: useCartStore
  // -------------------------------------------------------------------------
  it("useCartStore: computeCartAggregates calculates subtotal, 12% GST, and total", () => {
    const items = [
      { id: "1", productId: 1, name: "Brahmi Vati", price: 300, quantity: 2 },
      { id: "2", productId: 2, name: "Neem Oil", price: 150, quantity: 1 },
    ];
    const totals = computeCartAggregates(items);
    assert.strictEqual(totals.itemCount, 3);
    assert.strictEqual(totals.subtotal, 750);
    assert.strictEqual(totals.tax, 90); // 750 * 0.12 = 90
    assert.strictEqual(totals.total, 840);
  });

  it("useCartStore: addItem creates reservation timer and computes aggregates", () => {
    useCartStore.getState().clearCart();
    assert.strictEqual(useCartStore.getState().items.length, 0);

    const now = Date.now();
    useCartStore.getState().addItem(
      {
        productId: 10,
        name: "Chyawanprash Avaleha",
        price: 450,
        scheduleE1: false,
        maxStock: 5,
        category: "Rasayana",
      },
      2,
    );

    const state = useCartStore.getState();
    assert.strictEqual(state.items.length, 1);
    assert.strictEqual(state.itemCount, 2);
    assert.strictEqual(state.subtotal, 900);
    assert.strictEqual(state.tax, 108); // 900 * 0.12 = 108
    assert.strictEqual(state.total, 1008);

    assert.ok(state.reservationExpiresAt, "Reservation timer must be set");
    assert.ok(
      state.reservationExpiresAt >= now + DEFAULT_RESERVATION_DURATION_MS - 1000,
      "Reservation expiration should be roughly 15 minutes in the future",
    );
  });

  it("useCartStore: respects maxStock limit when adding duplicate items", () => {
    useCartStore.getState().addItem({ productId: 10, name: "Chyawanprash", price: 450, maxStock: 5 }, 10);
    const state = useCartStore.getState();
    assert.strictEqual(state.items[0].quantity, 5, "Quantity should be capped at maxStock=5");
  });

  it("useCartStore: 15-minute reservation timer countdown and expiration checks", () => {
    const remainingSeconds = useCartStore.getState().getRemainingReservationSeconds();
    assert.ok(remainingSeconds > 0 && remainingSeconds <= 900, "Remaining seconds should be between 1 and 900");
    assert.strictEqual(useCartStore.getState().isReservationExpired(), false);

    // Simulate expired reservation
    useCartStore.getState().startReservation(-1000); // 1 second in the past
    assert.strictEqual(useCartStore.getState().isReservationExpired(), true);
    assert.strictEqual(useCartStore.getState().getRemainingReservationSeconds(), 0);

    // Extend reservation
    useCartStore.getState().extendReservation(15 * 60 * 1000);
    assert.strictEqual(useCartStore.getState().isReservationExpired(), false);
  });

  it("useCartStore: removeItem clears reservation timer when cart becomes empty", () => {
    useCartStore.getState().removeItem(10);
    const state = useCartStore.getState();
    assert.strictEqual(state.items.length, 0);
    assert.strictEqual(state.reservationExpiresAt, null, "Timer must be null on empty cart");
    assert.strictEqual(state.subtotal, 0);
  });

  it("useCartStore: drawer open/close toggles", () => {
    useCartStore.getState().setDrawerOpen(true);
    assert.strictEqual(useCartStore.getState().isDrawerOpen, true);
    useCartStore.getState().toggleDrawer();
    assert.strictEqual(useCartStore.getState().isDrawerOpen, false);
  });

  // -------------------------------------------------------------------------
  // SUBTASK 3: useCompareStore
  // -------------------------------------------------------------------------
  it("useCompareStore: allows adding up to 3 formulations", () => {
    useCompareStore.getState().clearComparison();
    assert.strictEqual(useCompareStore.getState().products.length, 0);

    const res1 = useCompareStore.getState().addProduct({
      id: 1,
      name: "Triphala Churna",
      price: 180,
      dosha: "Tridoshic",
    });
    const res2 = useCompareStore.getState().addProduct({
      id: 2,
      name: "Avipattikar Churna",
      price: 220,
      dosha: "Pitta",
    });
    const res3 = useCompareStore.getState().addProduct({
      id: 3,
      name: "Hingwashtak Churna",
      price: 190,
      dosha: "Vata",
    });

    assert.strictEqual(res1.success, true);
    assert.strictEqual(res2.success, true);
    assert.strictEqual(res3.success, true);
    assert.strictEqual(useCompareStore.getState().products.length, 3);
  });

  it("useCompareStore: strictly rejects 4th product exceeding maximum comparison limit", () => {
    const res4 = useCompareStore.getState().addProduct({
      id: 4,
      name: "Sitopaladi Churna",
      price: 250,
      dosha: "Kapha",
    });

    assert.strictEqual(res4.success, false);
    assert.strictEqual(
      res4.reason,
      `You can compare up to ${MAX_COMPARE_PRODUCTS} products at a time`,
    );
    assert.strictEqual(useCompareStore.getState().products.length, 3);
  });

  it("useCompareStore: toggleProduct toggles membership and manages modal state", () => {
    assert.strictEqual(useCompareStore.getState().isComparing(2), true);
    const toggledOff = useCompareStore.getState().toggleProduct({ id: 2, name: "Avipattikar Churna", price: 220 });
    assert.strictEqual(toggledOff.success, true);
    assert.strictEqual(toggledOff.added, false);
    assert.strictEqual(useCompareStore.getState().isComparing(2), false);
    assert.strictEqual(useCompareStore.getState().products.length, 2);

    useCompareStore.getState().setModalOpen(true);
    assert.strictEqual(useCompareStore.getState().isModalOpen, true);
    useCompareStore.getState().clearComparison();
    assert.strictEqual(useCompareStore.getState().products.length, 0);
    assert.strictEqual(useCompareStore.getState().isModalOpen, false);
  });

  // -------------------------------------------------------------------------
  // SUBTASK 4: useQuoteStore
  // -------------------------------------------------------------------------
  it("useQuoteStore: computeQuoteTotals aggregates quantities and target values", () => {
    const quoteItems = [
      {
        id: "q1",
        productId: 101,
        name: "Ashwagandha Extract 5%",
        packagingSize: "25kg Drum",
        requiredQuantity: 4,
        targetUnitRate: 15000,
        gmpComplianceRequired: true,
        itemTotal: 60000,
      },
      {
        id: "q2",
        productId: 102,
        name: "Giloy Satva Pure",
        packagingSize: "10kg Bag",
        requiredQuantity: 2,
        targetUnitRate: 8000,
        gmpComplianceRequired: true,
        itemTotal: 16000,
      },
    ];

    const totals = computeQuoteTotals(quoteItems);
    assert.strictEqual(totals.itemCount, 2);
    assert.strictEqual(totals.totalQuantity, 6);
    assert.strictEqual(totals.totalTargetValue, 76000);
  });

  it("useQuoteStore: addQuoteItem adds B2B bulk item and computes target total", () => {
    useQuoteStore.getState().clearQuoteTray();
    assert.strictEqual(useQuoteStore.getState().items.length, 0);

    useQuoteStore.getState().addQuoteItem({
      productId: "bulk-1",
      name: "Organic Shatavari Root Powder",
      packagingSize: "50kg Bulk Drum",
      requiredQuantity: 3,
      targetUnitRate: 12000,
      gmpComplianceRequired: true,
      notes: "COA must verify heavy metal limits under Schedule E1",
    });

    const state = useQuoteStore.getState();
    assert.strictEqual(state.items.length, 1);
    assert.strictEqual(state.totalQuantity, 3);
    assert.strictEqual(state.totalTargetValue, 36000); // 3 * 12,000 = 36,000
    assert.strictEqual(state.hasItem("bulk-1"), true);
  });

  it("useQuoteStore: accumulates quantities when duplicate bulk item is added", () => {
    useQuoteStore.getState().addQuoteItem({
      productId: "bulk-1",
      name: "Organic Shatavari Root Powder",
      packagingSize: "50kg Bulk Drum",
      requiredQuantity: 2,
      targetUnitRate: 12000,
      gmpComplianceRequired: true,
    });

    const state = useQuoteStore.getState();
    assert.strictEqual(state.items.length, 1);
    assert.strictEqual(state.items[0].requiredQuantity, 5);
    assert.strictEqual(state.totalQuantity, 5);
    assert.strictEqual(state.totalTargetValue, 60000);
  });

  it("useQuoteStore: updateQuoteItem modifies rate and delivery weeks", () => {
    useQuoteStore.getState().updateQuoteItem("bulk-1", {
      targetUnitRate: 11500,
      estimatedDeliveryWeeks: 3,
    });

    const state = useQuoteStore.getState();
    assert.strictEqual(state.items[0].targetUnitRate, 11500);
    assert.strictEqual(state.items[0].estimatedDeliveryWeeks, 3);
    assert.strictEqual(state.totalTargetValue, 57500); // 5 * 11,500 = 57,500
  });

  it("useQuoteStore: sets supplier metadata, pincode, tray drawer, and clears", () => {
    useQuoteStore.getState().setTargetOrganization("org-dabur", "Dabur Bulk Division");
    useQuoteStore.getState().setDeliveryPincode("201010");
    useQuoteStore.getState().setSpecialRequirements("Requires NABL accredited lab test certificate");
    useQuoteStore.getState().setTrayOpen(true);

    const state = useQuoteStore.getState();
    assert.strictEqual(state.targetOrganizationId, "org-dabur");
    assert.strictEqual(state.targetOrganizationName, "Dabur Bulk Division");
    assert.strictEqual(state.deliveryPincode, "201010");
    assert.strictEqual(state.isTrayOpen, true);

    useQuoteStore.getState().clearQuoteTray();
    const cleared = useQuoteStore.getState();
    assert.strictEqual(cleared.items.length, 0);
    assert.strictEqual(cleared.totalQuantity, 0);
    assert.strictEqual(cleared.totalTargetValue, 0);
    assert.strictEqual(cleared.targetOrganizationId, null);
  });

  console.log("\n===============================================");
  console.log(`Results: ${passed} passed, ${failed} failed`);
  console.log("===============================================");

  if (failed > 0) {
    process.exit(1);
  }
  process.exit(0);
}

runTests().catch((err) => {
  console.error("Test runner threw unhandled exception:", err);
  process.exit(1);
});

