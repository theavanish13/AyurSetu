"use client";

import { useEffect } from "react";
import { ErrorBoundaryView } from "@ayursetu/ui";

export default function DashboardError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Dashboard route error caught:", error);
  }, [error]);

  return (
    <div className="p-6">
      <ErrorBoundaryView
        error={error}
        reset={reset}
        title="Dashboard View Error"
        subtitle="Could not load regulatory metric widgets or active verification cases. Please try again."
        homeHref="/"
      />
    </div>
  );
}

