"use client";

import * as React from "react";

export type LivePoliteness = "polite" | "assertive";

export interface AnnounceOptions {
  politeness?: LivePoliteness;
  clearDelayMs?: number;
}

interface LiveRegionContextValue {
  announce: (message: string, options?: AnnounceOptions | LivePoliteness) => void;
  politeMessage: string;
  assertiveMessage: string;
  clearAnnouncements: () => void;
}

const LiveRegionContext = React.createContext<LiveRegionContextValue | null>(null);

export interface LiveRegionProviderProps {
  children: React.ReactNode;
  defaultClearDelayMs?: number;
}

/**
 * Provides an accessible screen reader announcement service across the application.
 * Manages separate polite (`role="status"`) and assertive (`role="alert"`) live regions.
 */
export function LiveRegionProvider({
  children,
  defaultClearDelayMs = 5000,
}: LiveRegionProviderProps) {
  const [politeMessage, setPoliteMessage] = React.useState<string>("");
  const [assertiveMessage, setAssertiveMessage] = React.useState<string>("");

  const politeTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const assertiveTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearAnnouncements = React.useCallback(() => {
    if (politeTimerRef.current) clearTimeout(politeTimerRef.current);
    if (assertiveTimerRef.current) clearTimeout(assertiveTimerRef.current);
    setPoliteMessage("");
    setAssertiveMessage("");
  }, []);

  const announce = React.useCallback(
    (message: string, options?: AnnounceOptions | LivePoliteness) => {
      const politeness: LivePoliteness =
        typeof options === "string" ? options : options?.politeness || "polite";
      const delay =
        typeof options === "object" && options.clearDelayMs !== undefined
          ? options.clearDelayMs
          : defaultClearDelayMs;

      if (politeness === "assertive") {
        if (assertiveTimerRef.current) clearTimeout(assertiveTimerRef.current);
        setAssertiveMessage(message);
        if (delay > 0) {
          assertiveTimerRef.current = setTimeout(() => {
            setAssertiveMessage("");
          }, delay);
        }
      } else {
        if (politeTimerRef.current) clearTimeout(politeTimerRef.current);
        setPoliteMessage(message);
        if (delay > 0) {
          politeTimerRef.current = setTimeout(() => {
            setPoliteMessage("");
          }, delay);
        }
      }
    },
    [defaultClearDelayMs],
  );

  React.useEffect(() => {
    return () => {
      if (politeTimerRef.current) clearTimeout(politeTimerRef.current);
      if (assertiveTimerRef.current) clearTimeout(assertiveTimerRef.current);
    };
  }, []);

  const value = React.useMemo(
    () => ({
      announce,
      politeMessage,
      assertiveMessage,
      clearAnnouncements,
    }),
    [announce, politeMessage, assertiveMessage, clearAnnouncements],
  );

  return (
    <LiveRegionContext.Provider value={value}>
      {children}
      {/* Offscreen Accessible Live Regions */}
      <div
        id="a11y-live-polite"
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {politeMessage}
      </div>
      <div
        id="a11y-live-assertive"
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        className="sr-only"
      >
        {assertiveMessage}
      </div>
    </LiveRegionContext.Provider>
  );
}

/**
 * Hook to trigger screen reader announcements anywhere in the UI.
 *
 * Example:
 * ```tsx
 * const { announce } = useAnnounce();
 * announce("Item added to cart", "polite");
 * announce("Schedule E1 Poison Warning: Active ingredient requires prescription", "assertive");
 * ```
 */
export function useAnnounce() {
  try {
    const context = React.useContext(LiveRegionContext);
    if (!context) {
      // Graceful fallback if provider is not present in test or isolated tree
      return {
        announce: (_message: string, _options?: AnnounceOptions | LivePoliteness) => {},
        politeMessage: "",
        assertiveMessage: "",
        clearAnnouncements: () => {},
      };
    }
    return context;
  } catch {
    return {
      announce: (_message: string, _options?: AnnounceOptions | LivePoliteness) => {},
      politeMessage: "",
      assertiveMessage: "",
      clearAnnouncements: () => {},
    };
  }
}

