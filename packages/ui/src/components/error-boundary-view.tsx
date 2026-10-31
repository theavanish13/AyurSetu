"use client";

import * as React from "react";
import { cn } from "@ayursetu/utils";
import { AlertTriangle, RotateCcw, Home, HelpCircle } from "lucide-react";

export interface ErrorBoundaryViewProps extends React.HTMLAttributes<HTMLDivElement> {
  error: Error & { digest?: string };
  reset: () => void;
  title?: string;
  subtitle?: string;
  homeHref?: string;
  showSupportLink?: boolean;
}

/**
 * Authentic AyurSetu Error Boundary presentation component.
 * Used across apps/web/src/app/error.tsx and apps/admin/src/app/error.tsx.
 */
export function ErrorBoundaryView({
  error,
  reset,
  title = "Something went wrong in the apothecary",
  subtitle = "An unexpected error occurred while preparing this page. Our technical team has been notified.",
  homeHref = "/",
  showSupportLink = true,
  className,
  ...props
}: ErrorBoundaryViewProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopyDigest = () => {
    if (error.digest && typeof navigator !== "undefined") {
      navigator.clipboard.writeText(error.digest);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={cn(
        "flex min-h-[60vh] flex-col items-center justify-center px-4 py-12 text-center",
        className,
      )}
      data-testid="error-boundary-view"
      {...props}
    >
      <div className="w-full max-w-lg rounded-[14px] border border-[#f5c6cb] bg-[#fbfdf9] p-8 shadow-sm dark:border-[#991b1b] dark:bg-[#11251c]">
        {/* Warning Icon Badge */}
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#fbe8e4] text-[#a33a2b] dark:bg-[#2d1515] dark:text-[#f87171]">
          <AlertTriangle className="h-7 w-7" aria-hidden="true" />
        </div>

        {/* Title & Message */}
        <h2 className="font-serif text-2xl font-bold text-[#0f2a1e] dark:text-[#eaf2ec]">
          {title}
        </h2>
        <p className="mt-2 text-sm text-[#5a6a60] dark:text-[#9cb5a5]">
          {subtitle}
        </p>

        {/* Technical Digest / Error Info */}
        {error.message && (
          <div className="mt-4 rounded-md bg-[#eff5e9] p-3 text-left font-mono text-xs text-[#0f2a1e] dark:bg-[#0f291e] dark:text-[#86efac]">
            <p className="font-semibold text-[#a33a2b] dark:text-[#f87171]">
              {error.name || "Error"}: {error.message}
            </p>
            {error.digest && (
              <div className="mt-2 flex items-center justify-between border-t border-[#c8e6c9] pt-2 text-[11px] text-[#5a6a60] dark:border-[#166534] dark:text-[#9cb5a5]">
                <span>Digest: {error.digest}</span>
                <button
                  type="button"
                  onClick={handleCopyDigest}
                  className="font-sans text-[11px] font-medium text-[#297148] hover:underline"
                >
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-md bg-[#0d3d29] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-[#145537] focus:outline-none focus:ring-2 focus:ring-[#8b5a09]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try Again
          </button>

          <a
            href={homeHref}
            className="inline-flex items-center gap-2 rounded-md border border-[#c9d6c6] bg-white px-4 py-2.5 text-sm font-medium text-[#0f2a1e] transition hover:bg-[#eff5e9] dark:border-[#2a4e3a] dark:bg-[#11251c] dark:text-[#eaf2ec]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Go to Home
          </a>
        </div>

        {/* Regulatory / Support Note */}
        {showSupportLink && (
          <div className="mt-6 border-t border-[#e2e9df] pt-4 text-xs text-[#5a6a60] dark:border-[#1e3e30] dark:text-[#9cb5a5]">
            <p className="flex items-center justify-center gap-1.5">
              <HelpCircle className="h-3.5 w-3.5 text-[#8b5a09]" aria-hidden="true" />
              Need statutory assistance? Contact{" "}
              <a
                href="mailto:support@ayursetu.org"
                className="font-medium text-[#297148] underline hover:text-[#0d3d29] dark:text-[#4ade80]"
              >
                support@ayursetu.org
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

