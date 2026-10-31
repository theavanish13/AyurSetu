import assert from "node:assert";
import {
  Skeleton,
  ProductCardSkeleton,
  ProductGridSkeleton,
  ProductDetailSkeleton,
  AdminTableSkeleton,
  StatCardSkeleton,
  RegulatoryDashboardSkeleton,
  EmptyState,
  EmptyCart,
  EmptyQuoteTray,
  EmptySearchResults,
  EmptyWishlist,
  EmptyCases,
  EmptyFilterResults,
  OfflineBanner,
  ErrorBoundaryView,
} from "./index";

console.log("=== Running AYU-FE-011 Loading States & Error Boundaries Test Suite ===");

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
  // SUBTASK 1: Error Boundary & Presentation Views
  // -------------------------------------------------------------------------
  it("ErrorBoundaryView: is exported as a valid React component function", () => {
    assert.strictEqual(typeof ErrorBoundaryView, "function");
  });

  // -------------------------------------------------------------------------
  // SUBTASK 2: Skeleton Loaders & Composites
  // -------------------------------------------------------------------------
  it("Skeleton Primitives: core Skeleton component is defined and exported", () => {
    assert.strictEqual(typeof Skeleton, "function");
  });

  it("Skeleton Composites: ProductCardSkeleton and ProductGridSkeleton are exported", () => {
    assert.strictEqual(typeof ProductCardSkeleton, "function");
    assert.strictEqual(typeof ProductGridSkeleton, "function");
  });

  it("Skeleton Composites: ProductDetailSkeleton (PDP) is exported", () => {
    assert.strictEqual(typeof ProductDetailSkeleton, "function");
  });

  it("Skeleton Composites: AdminTableSkeleton, StatCardSkeleton, and RegulatoryDashboardSkeleton are exported", () => {
    assert.strictEqual(typeof AdminTableSkeleton, "function");
    assert.strictEqual(typeof StatCardSkeleton, "function");
    assert.strictEqual(typeof RegulatoryDashboardSkeleton, "function");
  });

  // -------------------------------------------------------------------------
  // SUBTASK 3 & 4: Empty State Variations Matching Prototype
  // -------------------------------------------------------------------------
  it("EmptyState: core EmptyState container is exported", () => {
    assert.strictEqual(typeof EmptyState, "function");
  });

  it("EmptyCart: empty cart state matching prototype is exported", () => {
    assert.strictEqual(typeof EmptyCart, "function");
  });

  it("EmptyQuoteTray: B2B RFQ wholesale tray empty state is exported", () => {
    assert.strictEqual(typeof EmptyQuoteTray, "function");
  });

  it("EmptySearchResults: empty search state with category suggestions is exported", () => {
    assert.strictEqual(typeof EmptySearchResults, "function");
  });

  it("EmptyWishlist: empty wishlist state is exported", () => {
    assert.strictEqual(typeof EmptyWishlist, "function");
  });

  it("EmptyCases: regulatory and audit cases empty state is exported", () => {
    assert.strictEqual(typeof EmptyCases, "function");
  });

  it("EmptyFilterResults: filter reset empty state is exported", () => {
    assert.strictEqual(typeof EmptyFilterResults, "function");
  });

  // -------------------------------------------------------------------------
  // SUBTASK 5: Offline Detection Banner
  // -------------------------------------------------------------------------
  it("OfflineBanner: offline detection banner is exported as a valid component", () => {
    assert.strictEqual(typeof OfflineBanner, "function");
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

