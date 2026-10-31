import assert from "node:assert";
import {
  createQueryClient,
  shouldRetryQuery,
  DEFAULT_STALE_TIME,
  DEFAULT_GC_TIME,
  createOptimisticCaseStatusMutationOptions,
  prefetchCase,
  prefetchLicense,
  prefetchOrganization,
  invalidateCaseWorkflow,
  invalidateLicenseWorkflow,
  invalidateOrganizationWorkflow,
  invalidateAuditLogs,
  RegulatoryCaseSummary,
} from "./react-query";
import { queryKeys, ApiError } from "@ayursetu/utils";

console.log("=== Running AYU-FE-007 TanStack Query Admin Suite ===");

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
  // Test 1: Admin QueryClient defaults
  it("Admin QueryClient uses 5m staleTime, 15m gcTime, and non-window refetch", () => {
    const client = createQueryClient();
    const defaults = client.getDefaultOptions();
    assert.strictEqual(defaults.queries?.staleTime, DEFAULT_STALE_TIME);
    assert.strictEqual(defaults.queries?.gcTime, DEFAULT_GC_TIME);
    assert.strictEqual(defaults.queries?.refetchOnWindowFocus, false);
    assert.strictEqual(defaults.queries?.refetchOnReconnect, "always");
  });

  // Test 2: Retry suppression on 4xx
  it("shouldRetryQuery suppresses retries on client errors", () => {
    assert.strictEqual(shouldRetryQuery(0, new ApiError(401, "Officer session expired")), false);
    assert.strictEqual(shouldRetryQuery(0, new ApiError(403, "Unauthorized role")), false);
    assert.strictEqual(shouldRetryQuery(0, new ApiError(404, "Case record missing")), false);
  });

  // Test 3: Optimistic Case Status Update
  await it("Optimistic Case Mutation: immediately reflects stage change in cache", async () => {
    const client = createQueryClient();
    const mutation = createOptimisticCaseStatusMutationOptions(client);

    const initialCase: RegulatoryCaseSummary = {
      id: "CASE-101",
      caseNumber: "AYU-ENF-2026-0042",
      title: "Unlicensed Heavy Metal Adulteration",
      status: "OPEN",
      stage: "TRIAGE",
      priority: "CRITICAL",
      updatedAt: "2026-10-31T00:00:00Z",
    };
    client.setQueryData(queryKeys.cases.detail("CASE-101"), initialCase);

    const context = await mutation.onMutate({
      caseId: "CASE-101",
      status: "IN_REVIEW",
      stage: "LAB_TESTING",
    });

    const cached = client.getQueryData<RegulatoryCaseSummary>(queryKeys.cases.detail("CASE-101"));
    assert.ok(cached);
    assert.strictEqual(cached.status, "IN_REVIEW");
    assert.strictEqual(cached.stage, "LAB_TESTING");
    assert.deepStrictEqual(context.previousCase, initialCase);
  });

  // Test 4: Optimistic Case Mutation Rollback
  await it("Optimistic Case Mutation: rolls back on failure with toast callback", async () => {
    const client = createQueryClient();
    let toastReceived = false;
    const mutation = createOptimisticCaseStatusMutationOptions(client, {
      onToast: (msg, isErr) => {
        if (isErr) toastReceived = true;
      },
    });

    const initialCase: RegulatoryCaseSummary = {
      id: "CASE-202",
      caseNumber: "AYU-ENF-2026-0088",
      title: "Schedule E1 Disclosure Absence",
      status: "OPEN",
      stage: "NOTICE_ISSUED",
      priority: "HIGH",
      updatedAt: "2026-10-31T00:00:00Z",
    };
    client.setQueryData(queryKeys.cases.detail("CASE-202"), initialCase);

    const context = await mutation.onMutate({
      caseId: "CASE-202",
      status: "CLOSED",
      stage: "RESOLVED",
    });

    mutation.onError(
      new Error("Database connection lost"),
      { caseId: "CASE-202" },
      context,
    );

    const rolledBack = client.getQueryData<RegulatoryCaseSummary>(queryKeys.cases.detail("CASE-202"));
    assert.deepStrictEqual(rolledBack, initialCase);
    assert.strictEqual(toastReceived, true);
  });

  // Test 5: Prefetching Case, License, and Organization
  await it("Prefetching methods populate respective caches cleanly", async () => {
    const client = createQueryClient();

    await prefetchCase(client, "CASE-500", async (id) => ({
      id,
      title: "GMP Audit Non-Compliance",
    }));
    await prefetchLicense(client, "LIC-99", async (id) => ({
      id,
      type: "Form 25D AYUSH Manufacturing",
    }));
    await prefetchOrganization(client, "ORG-12", async (id) => ({
      id,
      name: "Dabur India Labs",
    }));

    assert.ok(client.getQueryData(queryKeys.cases.detail("CASE-500")));
    assert.ok(client.getQueryData(queryKeys.licenses.detail("LIC-99")));
    assert.ok(client.getQueryData(queryKeys.organizations.detail("ORG-12")));
  });

  // Test 6: Automated Case Workflow Invalidation
  await it("invalidateCaseWorkflow invalidates detail, timeline, documents, lists, analytics, audit", async () => {
    const client = createQueryClient();
    client.setQueryData(queryKeys.cases.detail("C-1"), { id: "C-1" });
    client.setQueryData(queryKeys.cases.timeline("C-1"), []);
    client.setQueryData(queryKeys.cases.documents("C-1"), []);
    client.setQueryData(queryKeys.cases.lists(), []);
    client.setQueryData(queryKeys.analytics.all, {});
    client.setQueryData(queryKeys.audit.all, []);

    await invalidateCaseWorkflow(client, "C-1");

    assert.strictEqual(client.getQueryState(queryKeys.cases.detail("C-1"))?.isInvalidated, true);
    assert.strictEqual(client.getQueryState(queryKeys.cases.timeline("C-1"))?.isInvalidated, true);
    assert.strictEqual(client.getQueryState(queryKeys.cases.documents("C-1"))?.isInvalidated, true);
    assert.strictEqual(client.getQueryState(queryKeys.cases.lists())?.isInvalidated, true);
    assert.strictEqual(client.getQueryState(queryKeys.analytics.all)?.isInvalidated, true);
    assert.strictEqual(client.getQueryState(queryKeys.audit.all)?.isInvalidated, true);
  });

  // Test 7: Automated License and Org Invalidation
  await it("invalidateLicenseWorkflow and invalidateOrganizationWorkflow purge associated caches", async () => {
    const client = createQueryClient();
    client.setQueryData(queryKeys.licenses.detail("L-1"), { id: "L-1" });
    client.setQueryData(queryKeys.organizations.detail("O-1"), { id: "O-1" });
    client.setQueryData(queryKeys.audit.all, []);

    await invalidateLicenseWorkflow(client, "L-1");
    await invalidateOrganizationWorkflow(client, "O-1");
    await invalidateAuditLogs(client);

    assert.strictEqual(client.getQueryState(queryKeys.licenses.detail("L-1"))?.isInvalidated, true);
    assert.strictEqual(client.getQueryState(queryKeys.organizations.detail("O-1"))?.isInvalidated, true);
    assert.strictEqual(client.getQueryState(queryKeys.audit.all)?.isInvalidated, true);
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
  console.error("Admin test runner threw unhandled exception:", err);
  process.exit(1);
});
