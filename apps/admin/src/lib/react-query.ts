"use client";

import * as React from "react";
import {
  QueryClient,
  QueryClientConfig,
  QueryClientProvider,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import {
  queryKeys,
  CaseQueryFilters,
  LicenseQueryFilters,
  AuditQueryFilters,
} from "@ayursetu/utils";

// Re-export query keys and filters for convenience across apps/admin
export { queryKeys };
export type { CaseQueryFilters, LicenseQueryFilters, AuditQueryFilters };

/**
 * Standard TanStack Query Cache Timing Constants
 * - staleTime: 5 minutes (300,000ms) for high stability across dashboard navigation
 * - gcTime: 15 minutes (900,000ms) for efficient memory lifecycle management
 */
export const DEFAULT_STALE_TIME = 5 * 60 * 1000;
export const DEFAULT_GC_TIME = 15 * 60 * 1000;

/**
 * Intelligent retry predicate for administrative and regulatory operations:
 * - Do NOT retry deterministic 4xx client errors (400, 401, 403, 404, 409, 422)
 * - Retry transient server errors (500, 502, 503, 504) or network errors up to 3 times
 */
export function shouldRetryQuery(failureCount: number, error: unknown): boolean {
  if (failureCount >= 3) {
    return false;
  }

  const statusCode =
    (error as { statusCode?: number })?.statusCode ||
    (error as { response?: { status?: number } })?.response?.status ||
    (error as { status?: number })?.status;

  if (statusCode && [400, 401, 403, 404, 409, 422].includes(statusCode)) {
    return false;
  }

  return true;
}

/**
 * Exponential backoff calculation with maximum 30s ceiling
 */
export function calculateRetryDelay(attemptIndex: number): number {
  return Math.min(1000 * Math.pow(2, attemptIndex), 30000);
}

/**
 * Creates a configured QueryClient with AyurSetu Admin defaults
 */
export function createQueryClient(overrides?: QueryClientConfig): QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: DEFAULT_STALE_TIME,
        gcTime: DEFAULT_GC_TIME,
        retry: shouldRetryQuery,
        retryDelay: calculateRetryDelay,
        refetchOnWindowFocus: false,
        refetchOnReconnect: "always",
        ...overrides?.defaultOptions?.queries,
      },
      mutations: {
        retry: 0,
        ...overrides?.defaultOptions?.mutations,
      },
    },
    ...overrides,
  });
}

// Browser singleton QueryClient instance
let browserQueryClient: QueryClient | undefined = undefined;

/**
 * Singleton getter:
 * - Server components / SSR: Returns a fresh QueryClient per request
 * - Browser: Preserves and returns a persistent singleton QueryClient across client navigations
 */
export function getQueryClient(overrides?: QueryClientConfig): QueryClient {
  if (typeof window === "undefined") {
    return createQueryClient(overrides);
  }
  if (!browserQueryClient) {
    browserQueryClient = createQueryClient(overrides);
  }
  return browserQueryClient;
}

/**
 * Resets the browser query client (primarily for testing and clean sign-out)
 */
export function resetBrowserQueryClient(): void {
  if (browserQueryClient) {
    browserQueryClient.clear();
    browserQueryClient = undefined;
  }
}

// ---------------------------------------------------------------------------
// ADMIN CASE & WORKFLOW OPTIMISTIC MUTATIONS
// ---------------------------------------------------------------------------

export interface RegulatoryCaseSummary {
  id: string;
  caseNumber: string;
  title: string;
  status: string;
  stage: string;
  priority: string;
  assignedTo?: string;
  updatedAt: string;
}

/**
 * Optimistic mutation options for updating regulatory enforcement case status/stage.
 * Provides instantaneous feedback on Kanban boards or status pickers, and rolls back on failure.
 */
export function createOptimisticCaseStatusMutationOptions(
  queryClient: QueryClient,
  options?: {
    mutationFn?: (variables: {
      caseId: string;
      status: string;
      stage?: string;
      notes?: string;
    }) => Promise<RegulatoryCaseSummary>;
    onToast?: (message: string, isError?: boolean) => void;
  },
) {
  return {
    mutationFn:
      options?.mutationFn ||
      (async (vars) => {
        const current = queryClient.getQueryData<RegulatoryCaseSummary>(
          queryKeys.cases.detail(vars.caseId),
        ) || {
          id: vars.caseId,
          caseNumber: `AYU-${vars.caseId}`,
          title: `Regulatory Case ${vars.caseId}`,
          status: vars.status,
          stage: vars.stage || "UNDER_INVESTIGATION",
          priority: "HIGH",
          updatedAt: new Date().toISOString(),
        };
        return {
          ...current,
          status: vars.status,
          stage: vars.stage || current.stage,
          updatedAt: new Date().toISOString(),
        };
      }),
    onMutate: async (variables: {
      caseId: string;
      status: string;
      stage?: string;
      notes?: string;
    }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.cases.detail(variables.caseId) });
      await queryClient.cancelQueries({ queryKey: queryKeys.cases.lists() });

      const previousCase = queryClient.getQueryData<RegulatoryCaseSummary>(
        queryKeys.cases.detail(variables.caseId),
      );

      if (previousCase) {
        queryClient.setQueryData<RegulatoryCaseSummary>(queryKeys.cases.detail(variables.caseId), {
          ...previousCase,
          status: variables.status,
          stage: variables.stage || previousCase.stage,
          updatedAt: new Date().toISOString(),
        });
      }

      return { previousCase };
    },
    onError: (
      err: unknown,
      variables: { caseId: string },
      context?: { previousCase?: RegulatoryCaseSummary },
    ) => {
      if (context?.previousCase) {
        queryClient.setQueryData(queryKeys.cases.detail(variables.caseId), context.previousCase);
      }
      const message =
        err instanceof Error ? err.message : "Failed to update case status. Changes reverted.";
      options?.onToast?.(message, true);
    },
    onSettled: async (_data: unknown, _error: unknown, variables: { caseId: string }) => {
      await invalidateCaseWorkflow(queryClient, variables.caseId);
    },
  };
}

// ---------------------------------------------------------------------------
// PREFETCHING HELPERS
// ---------------------------------------------------------------------------

/**
 * Prefetches regulatory case detail and timeline on hover/focus
 */
export async function prefetchCase(
  queryClient: QueryClient,
  caseId: string,
  fetcher?: (id: string) => Promise<unknown>,
): Promise<void> {
  const key = queryKeys.cases.detail(caseId);
  const existing = queryClient.getQueryState(key);

  if (existing?.data && !existing.isInvalidated && Date.now() - existing.dataUpdatedAt < DEFAULT_STALE_TIME) {
    return;
  }

  await queryClient.prefetchQuery({
    queryKey: key,
    queryFn: () => (fetcher ? fetcher(caseId) : Promise.resolve({ id: caseId })),
    staleTime: DEFAULT_STALE_TIME,
  });
}

/**
 * Prefetches statutory license detail on hover/focus
 */
export async function prefetchLicense(
  queryClient: QueryClient,
  licenseId: string,
  fetcher?: (id: string) => Promise<unknown>,
): Promise<void> {
  const key = queryKeys.licenses.detail(licenseId);
  const existing = queryClient.getQueryState(key);

  if (existing?.data && !existing.isInvalidated && Date.now() - existing.dataUpdatedAt < DEFAULT_STALE_TIME) {
    return;
  }

  await queryClient.prefetchQuery({
    queryKey: key,
    queryFn: () => (fetcher ? fetcher(licenseId) : Promise.resolve({ id: licenseId })),
    staleTime: DEFAULT_STALE_TIME,
  });
}

/**
 * Prefetches organization profile on hover/focus
 */
export async function prefetchOrganization(
  queryClient: QueryClient,
  orgId: string,
  fetcher?: (id: string) => Promise<unknown>,
): Promise<void> {
  const key = queryKeys.organizations.detail(orgId);
  const existing = queryClient.getQueryState(key);

  if (existing?.data && !existing.isInvalidated && Date.now() - existing.dataUpdatedAt < DEFAULT_STALE_TIME) {
    return;
  }

  await queryClient.prefetchQuery({
    queryKey: key,
    queryFn: () => (fetcher ? fetcher(orgId) : Promise.resolve({ id: orgId })),
    staleTime: DEFAULT_STALE_TIME,
  });
}

/**
 * Debounced hover prefetch event handlers generator
 */
export function createHoverPrefetch(
  prefetchFn: () => Promise<unknown>,
  debounceMs = 60,
): {
  onMouseEnter: () => void;
  onFocus: () => void;
} {
  let timer: ReturnType<typeof setTimeout> | null = null;

  const trigger = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      prefetchFn().catch(() => {
        // Silently swallow background prefetch failures
      });
    }, debounceMs);
  };

  return {
    onMouseEnter: trigger,
    onFocus: trigger,
  };
}

// ---------------------------------------------------------------------------
// AUTOMATED CACHE INVALIDATION PIPELINES
// ---------------------------------------------------------------------------

/**
 * Comprehensive regulatory case invalidator:
 * Invalides case detail, timeline, evidence documents, case listings, analytics, and audit trail
 */
export async function invalidateCaseWorkflow(
  queryClient: QueryClient,
  caseId: string,
): Promise<void> {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: queryKeys.cases.detail(caseId) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.cases.timeline(caseId) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.cases.documents(caseId) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.cases.lists() }),
    queryClient.invalidateQueries({ queryKey: queryKeys.analytics.all }),
    queryClient.invalidateQueries({ queryKey: queryKeys.audit.all }),
  ]);
}

/**
 * Statutory license invalidator:
 * Invalidates license detail, renewal records, history, listings, and regulatory metrics
 */
export async function invalidateLicenseWorkflow(
  queryClient: QueryClient,
  licenseId: string,
): Promise<void> {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: queryKeys.licenses.detail(licenseId) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.licenses.renewals(licenseId) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.licenses.history(licenseId) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.licenses.lists() }),
    queryClient.invalidateQueries({ queryKey: queryKeys.analytics.all }),
    queryClient.invalidateQueries({ queryKey: queryKeys.audit.all }),
  ]);
}

/**
 * Organization and member invalidator
 */
export async function invalidateOrganizationWorkflow(
  queryClient: QueryClient,
  orgId: string,
): Promise<void> {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: queryKeys.organizations.detail(orgId) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.organizations.members(orgId) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.organizations.stats(orgId) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.organizations.lists() }),
    queryClient.invalidateQueries({ queryKey: queryKeys.audit.all }),
  ]);
}

/**
 * Invalidate statutory audit trails
 */
export async function invalidateAuditLogs(queryClient: QueryClient): Promise<void> {
  await queryClient.invalidateQueries({ queryKey: queryKeys.audit.all });
}

// ---------------------------------------------------------------------------
// REACT HOOKS
// ---------------------------------------------------------------------------

/**
 * Hook for optimistic case status changes
 */
export function useOptimisticCaseStatus() {
  const queryClient = useQueryClient();
  return useMutation(createOptimisticCaseStatusMutationOptions(queryClient));
}

/**
 * Hook providing onMouseEnter/onFocus prefetching handlers for regulatory case rows/links
 */
export function usePrefetchCase(
  caseId: string,
  fetcher?: (id: string) => Promise<unknown>,
) {
  const queryClient = useQueryClient();
  return React.useMemo(
    () => createHoverPrefetch(() => prefetchCase(queryClient, caseId, fetcher)),
    [queryClient, caseId, fetcher],
  );
}

/**
 * Hook providing onMouseEnter/onFocus prefetching handlers for license cards/links
 */
export function usePrefetchLicense(
  licenseId: string,
  fetcher?: (id: string) => Promise<unknown>,
) {
  const queryClient = useQueryClient();
  return React.useMemo(
    () => createHoverPrefetch(() => prefetchLicense(queryClient, licenseId, fetcher)),
    [queryClient, licenseId, fetcher],
  );
}

// ---------------------------------------------------------------------------
// PROVIDER COMPONENT
// ---------------------------------------------------------------------------

export function QueryProvider({
  children,
  client,
}: {
  children: React.ReactNode;
  client?: QueryClient;
}) {
  const queryClient = client || getQueryClient();
  return React.createElement(QueryClientProvider, { client: queryClient }, children);
}
