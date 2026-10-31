"use client";

import * as React from "react";
import {
  QueryClient,
  QueryClientConfig,
  QueryClientProvider,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { queryKeys, ProductQueryFilters } from "@ayursetu/utils";

// Re-export query keys for convenience across apps/web
export { queryKeys };
export type { ProductQueryFilters };

/**
 * Standard TanStack Query Cache Timing Constants
 * - staleTime: 5 minutes (300,000ms) prevents redundant network refetches
 * - gcTime: 15 minutes (900,000ms) garbage collects unused queries from memory
 */
export const DEFAULT_STALE_TIME = 5 * 60 * 1000;
export const DEFAULT_GC_TIME = 15 * 60 * 1000;

/**
 * Intelligent retry predicate:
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
 * Creates a configured QueryClient with AyurSetu defaults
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
    // Server: always create fresh client
    return createQueryClient(overrides);
  }
  // Browser: initialize singleton once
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
// TYPES FOR OPTIMISTIC STATE
// ---------------------------------------------------------------------------

export interface CartItemModel {
  productId: number | string;
  name: string;
  price: number;
  quantity: number;
  imageUrl?: string;
  scheduleE1?: boolean;
  category?: string;
}

export interface CartModel {
  items: CartItemModel[];
  itemCount: number;
  subtotal: number;
  tax: number;
  total: number;
}

export interface WishlistItemModel {
  productId: number | string;
  name: string;
  price?: number;
  addedAt: string;
}

export interface ComparisonItemModel {
  productId: number | string;
  name: string;
  category?: string;
  dosha?: string;
  keyIngredients?: string[];
}

// ---------------------------------------------------------------------------
// OPTIMISTIC MUTATION HELPERS
// ---------------------------------------------------------------------------

/**
 * Recalculates cart aggregates: itemCount, subtotal, 12% AYUSH GST, and total.
 */
export function computeCartTotals(items: CartItemModel[]): Omit<CartModel, "items"> {
  const itemCount = items.reduce((acc, it) => acc + it.quantity, 0);
  const subtotal = items.reduce((acc, it) => acc + it.price * it.quantity, 0);
  const tax = Math.round(subtotal * 0.12 * 100) / 100; // 12% AYUSH GST standard
  const total = Math.round((subtotal + tax) * 100) / 100;
  return { itemCount, subtotal, tax, total };
}

/**
 * Creates optimistic mutation options for updating cart item quantities.
 * Handles instant UI reflection, cache rollback on error, and queries invalidation.
 */
export function createOptimisticCartMutationOptions(
  queryClient: QueryClient,
  options?: {
    mutationFn?: (variables: {
      productId: number | string;
      quantity: number;
      itemDetails?: Partial<CartItemModel>;
    }) => Promise<CartModel>;
    onToast?: (message: string, isError?: boolean) => void;
  },
) {
  return {
    mutationFn:
      options?.mutationFn ||
      (async (vars) => {
        // Default passthrough fallback for testing / prototyping
        const current = queryClient.getQueryData<CartModel>(queryKeys.cart.detail()) || {
          items: [],
          itemCount: 0,
          subtotal: 0,
          tax: 0,
          total: 0,
        };
        const nextItems = vars.quantity <= 0
          ? current.items.filter((it) => String(it.productId) !== String(vars.productId))
          : current.items.some((it) => String(it.productId) === String(vars.productId))
            ? current.items.map((it) =>
                String(it.productId) === String(vars.productId) ? { ...it, quantity: vars.quantity } : it,
              )
            : [
                ...current.items,
                {
                  productId: vars.productId,
                  name: vars.itemDetails?.name || `Product #${vars.productId}`,
                  price: vars.itemDetails?.price || 0,
                  quantity: vars.quantity,
                  scheduleE1: vars.itemDetails?.scheduleE1,
                },
              ];
        return { items: nextItems, ...computeCartTotals(nextItems) };
      }),
    onMutate: async (variables: {
      productId: number | string;
      quantity: number;
      itemDetails?: Partial<CartItemModel>;
    }) => {
      // 1. Cancel ongoing cart queries to avoid clobbering optimistic state
      await queryClient.cancelQueries({ queryKey: queryKeys.cart.all });

      // 2. Snapshot current state for rollback
      const previousCart = queryClient.getQueryData<CartModel>(queryKeys.cart.detail()) || {
        items: [],
        itemCount: 0,
        subtotal: 0,
        tax: 0,
        total: 0,
      };

      // 3. Calculate next optimistic state
      let updatedItems: CartItemModel[];
      if (variables.quantity <= 0) {
        updatedItems = previousCart.items.filter(
          (it) => String(it.productId) !== String(variables.productId),
        );
      } else {
        const target = previousCart.items.find(
          (it) => String(it.productId) === String(variables.productId),
        );

        if (target) {
          updatedItems = previousCart.items.map((it) =>
            String(it.productId) === String(variables.productId)
              ? { ...it, quantity: variables.quantity }
              : it,
          );
        } else {
          updatedItems = [
            ...previousCart.items,
            {
              productId: variables.productId,
              name: variables.itemDetails?.name || `Product #${variables.productId}`,
              price: variables.itemDetails?.price || 0,
              quantity: variables.quantity,
              scheduleE1: variables.itemDetails?.scheduleE1,
            },
          ];
        }
      }

      const nextCart: CartModel = {
        items: updatedItems,
        ...computeCartTotals(updatedItems),
      };

      // 4. Set optimistic cache data
      queryClient.setQueryData<CartModel>(queryKeys.cart.detail(), nextCart);

      return { previousCart };
    },
    onError: (
      err: unknown,
      _variables: unknown,
      context?: { previousCart?: CartModel },
    ) => {
      // Rollback to prior snapshot
      if (context?.previousCart) {
        queryClient.setQueryData(queryKeys.cart.detail(), context.previousCart);
      }
      const message =
        err instanceof Error ? err.message : "Failed to update cart. Changes reverted.";
      options?.onToast?.(message, true);
    },
    onSettled: async () => {
      // Revalidate to ensure server synchronization
      await queryClient.invalidateQueries({ queryKey: queryKeys.cart.all });
    },
  };
}

/**
 * Creates optimistic mutation options for toggling items in the wishlist.
 */
export function createOptimisticWishlistMutationOptions(
  queryClient: QueryClient,
  options?: {
    mutationFn?: (variables: {
      productId: number | string;
      itemDetails?: Partial<WishlistItemModel>;
    }) => Promise<WishlistItemModel[]>;
    onToast?: (message: string, isError?: boolean) => void;
  },
) {
  return {
    mutationFn:
      options?.mutationFn ||
      (async (vars) => {
        const current = queryClient.getQueryData<WishlistItemModel[]>(queryKeys.wishlist.list()) || [];
        const exists = current.some((it) => String(it.productId) === String(vars.productId));
        return exists
          ? current.filter((it) => String(it.productId) !== String(vars.productId))
          : [
              ...current,
              {
                productId: vars.productId,
                name: vars.itemDetails?.name || `Product #${vars.productId}`,
                price: vars.itemDetails?.price,
                addedAt: new Date().toISOString(),
              },
            ];
      }),
    onMutate: async (variables: {
      productId: number | string;
      itemDetails?: Partial<WishlistItemModel>;
    }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.wishlist.all });

      const previousWishlist =
        queryClient.getQueryData<WishlistItemModel[]>(queryKeys.wishlist.list()) || [];

      const exists = previousWishlist.some(
        (it) => String(it.productId) === String(variables.productId),
      );

      const nextWishlist = exists
        ? previousWishlist.filter((it) => String(it.productId) !== String(variables.productId))
        : [
            ...previousWishlist,
            {
              productId: variables.productId,
              name: variables.itemDetails?.name || `Product #${variables.productId}`,
              price: variables.itemDetails?.price,
              addedAt: new Date().toISOString(),
            },
          ];

      queryClient.setQueryData(queryKeys.wishlist.list(), nextWishlist);

      return { previousWishlist };
    },
    onError: (
      err: unknown,
      _variables: unknown,
      context?: { previousWishlist?: WishlistItemModel[] },
    ) => {
      if (context?.previousWishlist) {
        queryClient.setQueryData(queryKeys.wishlist.list(), context.previousWishlist);
      }
      const message =
        err instanceof Error ? err.message : "Failed to update wishlist. Changes reverted.";
      options?.onToast?.(message, true);
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.wishlist.all });
    },
  };
}

/**
 * Maximum items allowed in comparison tray according to AyurSetu design specs
 */
export const MAX_COMPARISON_ITEMS = 3;

/**
 * Creates optimistic mutation options for toggling items in the formulation comparison tray.
 */
export function createOptimisticComparisonMutationOptions(
  queryClient: QueryClient,
  options?: {
    mutationFn?: (variables: {
      productId: number | string;
      itemDetails?: Partial<ComparisonItemModel>;
    }) => Promise<ComparisonItemModel[]>;
    onToast?: (message: string, isError?: boolean) => void;
  },
) {
  return {
    mutationFn:
      options?.mutationFn ||
      (async (vars) => {
        const current =
          queryClient.getQueryData<ComparisonItemModel[]>(queryKeys.comparison.list()) || [];
        const exists = current.some((it) => String(it.productId) === String(vars.productId));
        if (exists) {
          return current.filter((it) => String(it.productId) !== String(vars.productId));
        }
        if (current.length >= MAX_COMPARISON_ITEMS) {
          throw new Error(`You can compare up to ${MAX_COMPARISON_ITEMS} products at a time`);
        }
        return [
          ...current,
          {
            productId: vars.productId,
            name: vars.itemDetails?.name || `Formulation #${vars.productId}`,
            category: vars.itemDetails?.category,
            dosha: vars.itemDetails?.dosha,
            keyIngredients: vars.itemDetails?.keyIngredients || [],
          },
        ];
      }),
    onMutate: async (variables: {
      productId: number | string;
      itemDetails?: Partial<ComparisonItemModel>;
    }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.comparison.all });

      const previousComparison =
        queryClient.getQueryData<ComparisonItemModel[]>(queryKeys.comparison.list()) || [];

      const exists = previousComparison.some(
        (it) => String(it.productId) === String(variables.productId),
      );

      if (!exists && previousComparison.length >= MAX_COMPARISON_ITEMS) {
        const errorMsg = `You can compare up to ${MAX_COMPARISON_ITEMS} products at a time`;
        options?.onToast?.(errorMsg, true);
        throw new Error(errorMsg);
      }

      const nextComparison = exists
        ? previousComparison.filter((it) => String(it.productId) !== String(variables.productId))
        : [
            ...previousComparison,
            {
              productId: variables.productId,
              name: variables.itemDetails?.name || `Formulation #${variables.productId}`,
              category: variables.itemDetails?.category,
              dosha: variables.itemDetails?.dosha,
              keyIngredients: variables.itemDetails?.keyIngredients || [],
            },
          ];

      queryClient.setQueryData(queryKeys.comparison.list(), nextComparison);

      return { previousComparison };
    },
    onError: (
      err: unknown,
      _variables: unknown,
      context?: { previousComparison?: ComparisonItemModel[] },
    ) => {
      if (context?.previousComparison) {
        queryClient.setQueryData(queryKeys.comparison.list(), context.previousComparison);
      }
      const message =
        err instanceof Error ? err.message : "Failed to update comparison tray.";
      options?.onToast?.(message, true);
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.comparison.all });
    },
  };
}

// ---------------------------------------------------------------------------
// PREFETCHING HELPERS
// ---------------------------------------------------------------------------

/**
 * Prefetches product detail and formulation concordance data on hover/focus
 */
export async function prefetchProduct(
  queryClient: QueryClient,
  productId: number | string,
  fetcher?: (id: string) => Promise<unknown>,
): Promise<void> {
  const key = queryKeys.products.detail(productId);
  const existing = queryClient.getQueryState(key);

  // Skip if data is already fresh in cache
  if (existing?.data && !existing.isInvalidated && (Date.now() - existing.dataUpdatedAt < DEFAULT_STALE_TIME)) {
    return;
  }

  await queryClient.prefetchQuery({
    queryKey: key,
    queryFn: () => (fetcher ? fetcher(String(productId)) : Promise.resolve({ id: productId })),
    staleTime: DEFAULT_STALE_TIME,
  });
}

/**
 * Utility returning onMouseEnter and onFocus event handlers for hover prefetching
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
        // Silently swallow prefetch network errors to not interrupt user interaction
      });
    }, debounceMs);
  };

  return {
    onMouseEnter: trigger,
    onFocus: trigger,
  };
}

// ---------------------------------------------------------------------------
// AUTOMATED CACHE INVALIDATION HELPERS
// ---------------------------------------------------------------------------

/**
 * Invalidates cart and pending orders upon successful checkout
 */
export async function invalidateCartOnCheckout(queryClient: QueryClient): Promise<void> {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: queryKeys.cart.all }),
    queryClient.invalidateQueries({ queryKey: queryKeys.orders.lists() }),
  ]);
}

/**
 * Invalidates product detail and catalog lists upon inventory or price mutation
 */
export async function invalidateProductOnUpdate(
  queryClient: QueryClient,
  productId: number | string,
): Promise<void> {
  await Promise.all([
    queryClient.invalidateQueries({ queryKey: queryKeys.products.detail(productId) }),
    queryClient.invalidateQueries({ queryKey: queryKeys.products.lists() }),
  ]);
}

// ---------------------------------------------------------------------------
// REACT HOOKS
// ---------------------------------------------------------------------------

/**
 * React hook for optimistic cart quantity changes
 */
export function useOptimisticCart() {
  const queryClient = useQueryClient();
  return useMutation(createOptimisticCartMutationOptions(queryClient));
}

/**
 * React hook for optimistic wishlist toggles
 */
export function useOptimisticWishlist() {
  const queryClient = useQueryClient();
  return useMutation(createOptimisticWishlistMutationOptions(queryClient));
}

/**
 * React hook for optimistic comparison tray toggles
 */
export function useOptimisticComparison() {
  const queryClient = useQueryClient();
  return useMutation(createOptimisticComparisonMutationOptions(queryClient));
}

/**
 * React hook providing onMouseEnter/onFocus prefetching handlers for product cards
 */
export function usePrefetchProduct(
  productId: number | string,
  fetcher?: (id: string) => Promise<unknown>,
) {
  const queryClient = useQueryClient();
  return React.useMemo(
    () => createHoverPrefetch(() => prefetchProduct(queryClient, productId, fetcher)),
    [queryClient, productId, fetcher],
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
