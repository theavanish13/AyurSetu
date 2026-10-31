"use client";

import { useEffect } from "react";
import { ErrorBoundaryView } from "@ayursetu/ui";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console / observability pipeline
    console.error("Next.js Global Web Error Boundary caught exception:", error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-16">
      <ErrorBoundaryView
        error={error}
        reset={reset}
        title="Unexpected issue in AyurSetu Marketplace"
        subtitle="Our dispensary application encountered an unhandled exception. Your cart data and authentication status remain safely preserved in local storage."
        homeHref="/"
      />
    </div>
  );
}

