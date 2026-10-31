"use client";

import * as React from "react";
import { cn } from "@ayursetu/utils";
import { WifiOff, RefreshCw, CheckCircle2 } from "lucide-react";

export interface OfflineBannerProps extends React.HTMLAttributes<HTMLDivElement> {
  autoHideRestoredMs?: number;
}

/**
 * Offline Detection Banner (Subtask AYU-FE-011-05).
 * Listens for browser online/offline events, alerts screen readers assertively,
 * and displays connection restoration feedback.
 */
export function OfflineBanner({
  autoHideRestoredMs = 3000,
  className,
  ...props
}: OfflineBannerProps) {
  const [isOnline, setIsOnline] = React.useState<boolean>(true);
  const [showRestored, setShowRestored] = React.useState<boolean>(false);
  const [isChecking, setIsChecking] = React.useState<boolean>(false);

  React.useEffect(() => {
    // Initial check (client-only)
    if (typeof window !== "undefined") {
      setIsOnline(navigator.onLine);
    }

    const handleOnline = () => {
      setIsOnline(true);
      setShowRestored(true);
      const timer = setTimeout(() => {
        setShowRestored(false);
      }, autoHideRestoredMs);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowRestored(false);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [autoHideRestoredMs]);

  const handleRetry = async () => {
    setIsChecking(true);
    try {
      if (typeof window !== "undefined") {
        // Ping health or root with cache-busting
        const res = await fetch("/api/health", { method: "HEAD", cache: "no-store" });
        if (res.ok) {
          setIsOnline(true);
          setShowRestored(true);
          setTimeout(() => setShowRestored(false), autoHideRestoredMs);
        }
      }
    } catch {
      // Still offline
      setIsOnline(false);
    } finally {
      setIsChecking(false);
    }
  };

  // If online and not showing the restored confirmation toast, render nothing
  if (isOnline && !showRestored) {
    return null;
  }

  if (showRestored) {
    return (
      <div
        role="status"
        aria-live="polite"
        className={cn(
          "sticky top-0 z-50 flex items-center justify-between border-b border-[#c8e6c9] bg-[#eff5e9] px-4 py-2.5 text-xs font-medium text-[#14532d] shadow-sm transition-all duration-300 dark:border-[#166534] dark:bg-[#0f291e] dark:text-[#86efac]",
          className,
        )}
        data-testid="online-restored-banner"
        {...props}
      >
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#2f7d3e]" aria-hidden="true" />
          <span>Connection restored. Syncing latest data from AyurSetu cloud...</span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      className={cn(
        "sticky top-0 z-50 flex flex-wrap items-center justify-between gap-2 border-b border-[#f0dfae] bg-[#fff2d9] px-4 py-2.5 text-xs font-medium text-[#78350f] shadow-sm dark:border-[#854d0e] dark:bg-[#2b200b] dark:text-[#fde68a]",
        className,
      )}
      data-testid="offline-banner"
      {...props}
    >
      <div className="flex items-center gap-2">
        <WifiOff className="h-4 w-4 shrink-0 text-[#a86b00]" aria-hidden="true" />
        <span>
          <strong>Offline Mode:</strong> Network connectivity lost. Catalogue browsing remains cached, but order placements require an active connection.
        </span>
      </div>

      <button
        type="button"
        onClick={handleRetry}
        disabled={isChecking}
        className="inline-flex items-center gap-1.5 rounded bg-[#8b5a09] px-2.5 py-1 text-xs font-semibold text-white shadow-xs transition hover:bg-[#704806] focus:outline-none focus:ring-2 focus:ring-[#8b5a09] disabled:opacity-50"
      >
        <RefreshCw className={cn("h-3 w-3", isChecking && "animate-spin")} aria-hidden="true" />
        {isChecking ? "Checking..." : "Retry"}
      </button>
    </div>
  );
}

