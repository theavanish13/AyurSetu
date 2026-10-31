"use client";

import * as React from "react";
import { QueryProvider } from "@/lib/react-query";
import { OfflineBanner, LiveRegionProvider } from "@ayursetu/ui";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <LiveRegionProvider>
        <OfflineBanner />
        <Toaster position="top-right" richColors />
        <div id="main-content">{children}</div>
      </LiveRegionProvider>
    </QueryProvider>
  );
}
