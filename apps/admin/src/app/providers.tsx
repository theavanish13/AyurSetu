"use client";

import * as React from "react";
import { QueryProvider } from "@/lib/react-query";

export function Providers({ children }: { children: React.ReactNode }) {
  return <QueryProvider>{children}</QueryProvider>;
}
