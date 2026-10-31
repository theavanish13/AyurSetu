"use client";

import * as React from "react";
import { QueryProvider } from "@/lib/react-query";
import { SkipToContent, OfflineBanner, LiveRegionProvider } from "@ayursetu/ui";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <LiveRegionProvider>
        {/* Skip Navigation Link for Screen Readers (WCAG 2.1 AA) */}
        <SkipToContent targetId="app" />

        {/* Network Offline Detection Banner (AYU-FE-011-05) */}
        <OfflineBanner />

        {children}
      </LiveRegionProvider>
    </QueryProvider>
  );
}
