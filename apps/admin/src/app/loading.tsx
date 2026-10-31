"use client";

import { Skeleton } from "@ayursetu/ui";

export default function AdminLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading admin backoffice"
      className="space-y-6 p-6"
    >
      <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="space-y-2">
          <Skeleton className="h-7 w-48 bg-slate-200 dark:bg-slate-800" />
          <Skeleton className="h-4 w-72 bg-slate-200 dark:bg-slate-800" />
        </div>
        <Skeleton className="h-10 w-32 rounded-lg bg-slate-200 dark:bg-slate-800" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
          >
            <Skeleton className="h-4 w-28 bg-slate-200 dark:bg-slate-800" />
            <Skeleton className="mt-3 h-8 w-16 bg-slate-200 dark:bg-slate-800" />
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <Skeleton className="h-6 w-44 bg-slate-200 dark:bg-slate-800" />
        <div className="mt-4 space-y-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full bg-slate-200 dark:bg-slate-800" />
          ))}
        </div>
      </div>
    </div>
  );
}

