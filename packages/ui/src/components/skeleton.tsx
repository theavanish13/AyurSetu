import * as React from "react";
import { cn } from "@ayursetu/utils";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  shimmer?: boolean;
}

/**
 * Basic animated Skeleton component for layout-shift-free loading states.
 */
export function Skeleton({ className, shimmer = true, ...props }: SkeletonProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading content"
      className={cn(
        "rounded-md bg-[#e2e9df]/70 dark:bg-[#1e3e30]/50",
        shimmer && "animate-pulse",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Product Card Skeleton matching authentic AyurSetu product card geometry.
 */
export function ProductCardSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-[14px] border border-[#e2e9df] bg-[#ffffff] p-3 shadow-sm dark:border-[#1e3e30] dark:bg-[#11251c]",
        className,
      )}
      data-testid="product-card-skeleton"
    >
      {/* Product Image Placeholder */}
      <Skeleton className="aspect-square w-full rounded-[10px] bg-[#eff5e9] dark:bg-[#1e3e30]/40" />

      {/* Product Details */}
      <div className="mt-3 flex flex-1 flex-col gap-2">
        {/* Category & Badge */}
        <div className="flex items-center justify-between">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-4 w-16 rounded-full" />
        </div>

        {/* Product Title */}
        <Skeleton className="h-5 w-4/5" />
        <Skeleton className="h-3.5 w-3/5" />

        {/* Price & MOQ */}
        <div className="mt-auto flex items-center justify-between pt-3">
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-8 w-20 rounded-md" />
        </div>
      </div>
    </div>
  );
}

/**
 * Product Grid Skeleton matching marketplace multi-column layouts.
 */
export function ProductGridSkeleton({ count = 8, className }: { count?: number; className?: string }) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
        className,
      )}
      data-testid="product-grid-skeleton"
    >
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

/**
 * Product Detail Page (PDP) Skeleton.
 */
export function ProductDetailSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("mx-auto max-w-6xl px-4 py-8", className)}
      data-testid="pdp-skeleton"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Left: Gallery Skeleton */}
        <div className="space-y-4">
          <Skeleton className="aspect-square w-full rounded-[14px]" />
          <div className="flex gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-20 w-20 rounded-md" />
            ))}
          </div>
        </div>

        {/* Right: Info & Purchase Form */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-5 w-32 rounded-full" />
          </div>
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-8 w-36" />
          <div className="space-y-2 py-4">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <div className="flex gap-4 pt-4">
            <Skeleton className="h-11 w-32 rounded-md" />
            <Skeleton className="h-11 flex-1 rounded-md" />
            <Skeleton className="h-11 w-36 rounded-md" />
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Admin / Regulatory Table Skeleton with filter bar and table rows.
 */
export function AdminTableSkeleton({
  rows = 6,
  columns = 5,
  className,
}: {
  rows?: number;
  columns?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[14px] border border-[#e2e9df] bg-white p-4 shadow-sm dark:border-[#1e3e30] dark:bg-[#11251c]",
        className,
      )}
      data-testid="admin-table-skeleton"
    >
      {/* Top Filter Bar Skeleton */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-9 w-64 rounded-md" />
        <div className="flex gap-2">
          <Skeleton className="h-9 w-28 rounded-md" />
          <Skeleton className="h-9 w-24 rounded-md" />
        </div>
      </div>

      {/* Table Header */}
      <div className="border-b border-[#e2e9df] pb-3 dark:border-[#1e3e30]">
        <div className="flex gap-4">
          {Array.from({ length: columns }).map((_, i) => (
            <Skeleton key={i} className="h-4 flex-1" />
          ))}
        </div>
      </div>

      {/* Table Rows */}
      <div className="divide-y divide-[#e2e9df] dark:divide-[#1e3e30]">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="flex items-center gap-4 py-3.5">
            {Array.from({ length: columns }).map((_, c) => (
              <Skeleton
                key={c}
                className={cn(
                  "h-4 flex-1",
                  c === 0 && "w-1/4 flex-none",
                  c === columns - 1 && "h-7 w-20 flex-none rounded-md",
                )}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Stat Card / KPI Metrics Skeleton for Regulatory & Admin Dashboards.
 */
export function StatCardSkeleton({ count = 4, className }: { count?: number; className?: string }) {
  return (
    <div
      className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}
      data-testid="stat-card-skeleton"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-[14px] border border-[#e2e9df] bg-white p-5 shadow-sm dark:border-[#1e3e30] dark:bg-[#11251c]"
        >
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-9 w-9 rounded-full" />
          </div>
          <Skeleton className="mt-3 h-8 w-20" />
          <Skeleton className="mt-2 h-3.5 w-32" />
        </div>
      ))}
    </div>
  );
}

/**
 * Regulatory Dashboard Complete Skeleton (Stats + Intake Queue + Recent Cases).
 */
export function RegulatoryDashboardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("space-y-6", className)} data-testid="regulatory-dashboard-skeleton">
      <StatCardSkeleton count={4} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AdminTableSkeleton rows={5} columns={5} />
        </div>
        <div className="rounded-[14px] border border-[#e2e9df] bg-white p-5 dark:border-[#1e3e30] dark:bg-[#11251c]">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="mt-2 h-4 w-56" />
          <div className="mt-6 space-y-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

