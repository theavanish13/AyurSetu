"use client";

import * as React from "react";
import { QueryProvider } from "@/lib/react-query";
import { SkipToContent, OfflineBanner, LiveRegionProvider } from "@ayursetu/ui";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <LiveRegionProvider>
        <SkipToContent targetId="main-content" />
        <OfflineBanner />
        <div id="main-content">{children}</div>
      </LiveRegionProvider>
    </QueryProvider>
  );
}
