"use client";

import { useEffect } from "react";
import { ErrorBoundaryView } from "@ayursetu/ui";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin Backoffice Error Boundary caught exception:", error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-6">
      <ErrorBoundaryView
        error={error}
        reset={reset}
        title="Admin Backoffice Session Error"
        subtitle="An unhandled exception occurred in the compliance backoffice. Your organizational session remains intact."
        homeHref="/"
      />
    </div>
  );
}

