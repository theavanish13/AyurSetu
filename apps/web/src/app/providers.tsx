"use client";

import * as React from "react";
import { QueryProvider } from "@/lib/react-query";
import { OfflineBanner, LiveRegionProvider } from "@ayursetu/ui";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <LiveRegionProvider>
        {/* Network Offline Detection Banner (AYU-FE-011-05) */}
        <OfflineBanner />

        {children}
      </LiveRegionProvider>
    </QueryProvider>
  );
}
