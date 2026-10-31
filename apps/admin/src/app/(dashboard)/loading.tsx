"use client";

import { RegulatoryDashboardSkeleton } from "@ayursetu/ui";

export default function DashboardLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading regulatory dashboard and audit queues"
      className="p-6"
    >
      <RegulatoryDashboardSkeleton />
    </div>
  );
}

