"use client";

import { Skeleton, ProductGridSkeleton } from "@ayursetu/ui";

export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading marketplace content"
      className="container mx-auto space-y-12 px-4 py-8 sm:px-6"
    >
      {/* Hero Banner Skeleton */}
      <div className="relative overflow-hidden rounded-[16px] border border-[#e2e9df] bg-[#eff5e9]/50 p-8 md:p-12 dark:border-[#1e3e30] dark:bg-[#11251c]/50">
        <div className="max-w-2xl space-y-4">
          <Skeleton className="h-6 w-36 rounded-full bg-[#dae8c3]" />
          <Skeleton className="h-12 w-full max-w-lg" />
          <Skeleton className="h-5 w-4/5" />
          <div className="flex gap-4 pt-4">
            <Skeleton className="h-11 w-44 rounded-md" />
            <Skeleton className="h-11 w-44 rounded-md" />
          </div>
        </div>
      </div>

      {/* Category Pills Bar Skeleton */}
      <div className="flex flex-wrap items-center gap-3">
        <Skeleton className="h-9 w-28 rounded-full" />
        <Skeleton className="h-9 w-36 rounded-full" />
        <Skeleton className="h-9 w-32 rounded-full" />
        <Skeleton className="h-9 w-40 rounded-full" />
        <Skeleton className="h-9 w-28 rounded-full" />
      </div>

      {/* Product Section Header Skeleton */}
      <div className="flex items-center justify-between border-b border-[#e2e9df] pb-4 dark:border-[#1e3e30]">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-72" />
        </div>
        <Skeleton className="hidden h-9 w-32 rounded-md sm:block" />
      </div>

      {/* Product Grid Skeleton (8 items) */}
      <ProductGridSkeleton count={8} />

      {/* Trust & Compliance Strip Skeleton */}
      <div className="rounded-[14px] border border-[#e2e9df] bg-white p-6 dark:border-[#1e3e30] dark:bg-[#11251c]">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 shrink-0 rounded-full" />
              <div className="space-y-1.5">
                <Skeleton className="h-4 w-28" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

