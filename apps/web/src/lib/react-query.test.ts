import assert from "node:assert";
import {
  createQueryClient,
  shouldRetryQuery,
  calculateRetryDelay,
  DEFAULT_STALE_TIME,
  DEFAULT_GC_TIME,
  createOptimisticCartMutationOptions,
  createOptimisticWishlistMutationOptions,
  createOptimisticComparisonMutationOptions,
  computeCartTotals,
  prefetchProduct,
  invalidateCartOnCheckout,
  invalidateProductOnUpdate,
  CartModel,
  WishlistItemModel,
  ComparisonItemModel,
} from "./react-query";
import { queryKeys, ApiError } from "@ayursetu/utils";

console.log("=== Running AYU-FE-007 TanStack Query Web Suite ===");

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
  // Test 1: QueryClient default configuration
  it("QueryClient initializes with 5m staleTime and 15m gcTime", () => {
    const client = createQueryClient();
    const defaults = client.getDefaultOptions();
    assert.strictEqual(
      defaults.queries?.staleTime,
      DEFAULT_STALE_TIME,
      "staleTime must equal 5 minutes (300,000ms)",
    );
    assert.strictEqual(
      defaults.queries?.gcTime,
      DEFAULT_GC_TIME,
      "gcTime must equal 15 minutes (900,000ms)",
    );
    assert.strictEqual(
      defaults.queries?.refetchOnWindowFocus,
      false,
      "refetchOnWindowFocus must be false",
    );
    assert.strictEqual(
      defaults.queries?.refetchOnReconnect,
      "always",
      "refetchOnReconnect must be 'always'",
    );
  });

  // Test 2: Retry logic ignores 4xx deterministic client errors
  it("shouldRetryQuery rejects HTTP 400, 401, 403, 404, 409, 422", () => {
    assert.strictEqual(shouldRetryQuery(0, new ApiError(401, "Unauthorized")), false);
    assert.strictEqual(shouldRetryQuery(1, new ApiError(403, "Forbidden")), false);
    assert.strictEqual(shouldRetryQuery(0, new ApiError(404, "Not Found")), false);
    assert.strictEqual(shouldRetryQuery(2, new ApiError(422, "Unprocessable Entity")), false);
    assert.strictEqual(shouldRetryQuery(0, { response: { status: 400 } }), false);
  });

  // Test 3: Retry logic retries 5xx server errors and network drops up to 3 times
  it("shouldRetryQuery permits 5xx and network errors up to 3 attempts", () => {
    assert.strictEqual(shouldRetryQuery(0, new ApiError(500, "Internal Server Error")), true);
    assert.strictEqual(shouldRetryQuery(1, new ApiError(503, "Service Unavailable")), true);
    assert.strictEqual(shouldRetryQuery(2, { message: "Network Error" }), true);
    assert.strictEqual(shouldRetryQuery(3, new ApiError(500, "Internal Server Error")), false);
  });

  // Test 4: Exponential backoff calculation with ceiling
  it("calculateRetryDelay scales exponentially with 30s ceiling", () => {
    assert.strictEqual(calculateRetryDelay(0), 1000);
    assert.strictEqual(calculateRetryDelay(1), 2000);
    assert.strictEqual(calculateRetryDelay(2), 4000);
    assert.strictEqual(calculateRetryDelay(3), 8000);
    assert.strictEqual(calculateRetryDelay(10), 30000);
  });

  // Test 5: Query Key Factory & Filter Normalization
  it("queryKeys generates deterministic hierarchical query keys", () => {
    const listKey1 = queryKeys.products.list({ page: 1, category: "digestive" });
    const listKey2 = queryKeys.products.list({ category: "digestive", page: 1 });
    assert.deepStrictEqual(listKey1, listKey2, "Filter key sorting ensures identical query keys");

    const detailKey = queryKeys.products.detail(42);
    assert.deepStrictEqual(detailKey, ["products", "detail", "42"]);

    const searchKey = queryKeys.products.search("  Ashwagandha  ");
    assert.deepStrictEqual(searchKey, ["products", "search", "ashwagandha"]);
  });

  // Test 6: Cart aggregate calculations (12% AYUSH GST)
  it("computeCartTotals accurately computes subtotal, 12% GST, and total", () => {
    const items = [
      { productId: 1, name: "Chyawanprash", price: 350, quantity: 2 },
      { productId: 2, name: "Triphala", price: 150, quantity: 1 },
    ];
    const totals = computeCartTotals(items);
    assert.strictEqual(totals.itemCount, 3);
    assert.strictEqual(totals.subtotal, 850);
    assert.strictEqual(totals.tax, 102); // 850 * 0.12 = 102
    assert.strictEqual(totals.total, 952);
  });

  // Test 7: Optimistic Cart Mutation - Add item and recalculate
  await it("Optimistic Cart Mutation: onMutate adds new item and computes totals", async () => {
    const client = createQueryClient();
    const mutation = createOptimisticCartMutationOptions(client);

    const initialCart: CartModel = {
      items: [{ productId: 1, name: "Brahmi Vati", price: 200, quantity: 1 }],
      itemCount: 1,
      subtotal: 200,
      tax: 24,
      total: 224,
    };
    client.setQueryData(queryKeys.cart.detail(), initialCart);

    const context = await mutation.onMutate({
      productId: 2,
      quantity: 2,
      itemDetails: { name: "Ashwagandha Lehyam", price: 300 },
    });

    const cached = client.getQueryData<CartModel>(queryKeys.cart.detail());
    assert.ok(cached, "Cached cart must be defined");
    assert.strictEqual(cached.items.length, 2);
    assert.strictEqual(cached.itemCount, 3);
    assert.strictEqual(cached.subtotal, 800); // 200 + (300 * 2) = 800
    assert.strictEqual(cached.tax, 96); // 800 * 0.12 = 96
    assert.strictEqual(cached.total, 896);

    assert.deepStrictEqual(context.previousCart, initialCart);
  });

  // Test 8: Optimistic Cart Mutation - Quantity update and removal
  await it("Optimistic Cart Mutation: quantity <= 0 removes item from cart", async () => {
    const client = createQueryClient();
    const mutation = createOptimisticCartMutationOptions(client);

    const initialCart: CartModel = {
      items: [
        { productId: 1, name: "Brahmi Vati", price: 200, quantity: 1 },
        { productId: 2, name: "Ashwagandha", price: 300, quantity: 2 },
      ],
      itemCount: 3,
      subtotal: 800,
      tax: 96,
      total: 896,
    };
    client.setQueryData(queryKeys.cart.detail(), initialCart);

    await mutation.onMutate({ productId: 1, quantity: 0 });

    const cached = client.getQueryData<CartModel>(queryKeys.cart.detail());
    assert.ok(cached, "Cached cart must be defined");
    assert.strictEqual(cached.items.length, 1);
    assert.strictEqual(cached.items[0].productId, 2);
    assert.strictEqual(cached.itemCount, 2);
    assert.strictEqual(cached.subtotal, 600);
  });

  // Test 9: Optimistic Cart Mutation - Rollback on Error
  await it("Optimistic Cart Mutation: onError rolls back cache to snapshot", async () => {
    const client = createQueryClient();
    let toastReported = false;
    const mutation = createOptimisticCartMutationOptions(client, {
      onToast: (msg, isErr) => {
        if (isErr) toastReported = true;
      },
    });

    const initialCart: CartModel = {
      items: [{ productId: 1, name: "Neem Oil", price: 120, quantity: 1 }],
      itemCount: 1,
      subtotal: 120,
      tax: 14.4,
      total: 134.4,
    };
    client.setQueryData(queryKeys.cart.detail(), initialCart);

    const context = await mutation.onMutate({ productId: 1, quantity: 5 });
    assert.strictEqual(
      client.getQueryData<CartModel>(queryKeys.cart.detail())?.items[0].quantity,
      5,
    );

    mutation.onError(new Error("Network timeout"), { productId: 1, quantity: 5 }, context);

    const rolledBack = client.getQueryData<CartModel>(queryKeys.cart.detail());
    assert.deepStrictEqual(rolledBack, initialCart);
    assert.strictEqual(toastReported, true, "Error toast must be dispatched on failure");
  });

  // Test 10: Optimistic Wishlist Mutation - Toggle on and off
  await it("Optimistic Wishlist Mutation: toggles item in and out of list", async () => {
    const client = createQueryClient();
    const mutation = createOptimisticWishlistMutationOptions(client);

    // Initial state: empty
    client.setQueryData(queryKeys.wishlist.list(), []);

    // Toggle 1: Add product 101
    await mutation.onMutate({
      productId: 101,
      itemDetails: { name: "Kumkumadi Tailam", price: 850 },
    });
    let cached = client.getQueryData<WishlistItemModel[]>(queryKeys.wishlist.list());
    assert.strictEqual(cached?.length, 1);
    assert.strictEqual(cached?.[0].productId, 101);

    // Toggle 2: Remove product 101
    await mutation.onMutate({ productId: 101 });
    cached = client.getQueryData<WishlistItemModel[]>(queryKeys.wishlist.list());
    assert.strictEqual(cached?.length, 0);
  });

  // Test 11: Optimistic Comparison Mutation - Enforces maximum capacity
  await it("Optimistic Comparison Mutation: enforces max 3 items capacity", async () => {
    const client = createQueryClient();
    let toastFired = false;
    const mutation = createOptimisticComparisonMutationOptions(client, {
      onToast: () => {
        toastFired = true;
      },
    });

    const fullComparison: ComparisonItemModel[] = [
      { productId: 1, name: "Formula A" },
      { productId: 2, name: "Formula B" },
      { productId: 3, name: "Formula C" },
    ];
    client.setQueryData(queryKeys.comparison.list(), fullComparison);

    let threw = false;
    try {
      await mutation.onMutate({
        productId: 4,
        itemDetails: { name: "Formula D" },
      });
    } catch {
      threw = true;
    }

    assert.strictEqual(threw, true, "Must throw when exceeding comparison capacity");
    assert.strictEqual(toastFired, true, "Toast warning must be dispatched");
  });

  // Test 12: Prefetching product details
  await it("prefetchProduct populates query cache when empty or stale", async () => {
    const client = createQueryClient();
    let fetchCalled = false;

    await prefetchProduct(client, 50, async (id) => {
      fetchCalled = true;
      return { id, name: "Saraswatarishta", batchNo: "BATCH-2026" };
    });

    assert.strictEqual(fetchCalled, true, "Fetcher function must be invoked");
    const cached = client.getQueryData<{ id: string; name: string }>(
      queryKeys.products.detail(50),
    );
    assert.strictEqual(cached?.name, "Saraswatarishta");
  });

  // Test 13: Invalidation pipelines
  await it("invalidateCartOnCheckout marks cart and orders queries invalid", async () => {
    const client = createQueryClient();
    client.setQueryData(queryKeys.cart.detail(), { items: [] });
    client.setQueryData(queryKeys.orders.lists(), [{ id: "ORD-1" }]);

    await invalidateCartOnCheckout(client);

    const cartState = client.getQueryState(queryKeys.cart.detail());
    const ordersState = client.getQueryState(queryKeys.orders.lists());
    assert.strictEqual(cartState?.isInvalidated, true, "Cart query must be invalidated");
    assert.strictEqual(ordersState?.isInvalidated, true, "Orders list query must be invalidated");
  });

  // Test 14: Product update invalidation
  await it("invalidateProductOnUpdate invalidates product detail and product lists", async () => {
    const client = createQueryClient();
    client.setQueryData(queryKeys.products.detail(10), { name: "Amla" });
    client.setQueryData(queryKeys.products.lists(), [{ id: 10 }]);

    await invalidateProductOnUpdate(client, 10);

    const detailState = client.getQueryState(queryKeys.products.detail(10));
    const listsState = client.getQueryState(queryKeys.products.lists());
    assert.strictEqual(detailState?.isInvalidated, true);
    assert.strictEqual(listsState?.isInvalidated, true);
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
