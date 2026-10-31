"use client";

import React, { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { redirectToLogin, refreshAdminSession, useAdminAuth } from "@/lib/admin-auth";

/** Restores the in-memory admin session from the refresh cookie before rendering the console. */
export function SessionGate({ children }: { children: React.ReactNode }) {
  const hasToken = useAdminAuth((s) => Boolean(s.accessToken));
  const [checking, setChecking] = useState(!hasToken);

  useEffect(() => {
    if (hasToken) {
      setChecking(false);
      return;
    }
    refreshAdminSession().then((token) => {
      if (token) setChecking(false);
      else redirectToLogin();
    });
  }, [hasToken]);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center text-sm text-slate-500 gap-2">
        <RefreshCw className="h-4 w-4 animate-spin" /> Restoring your session…
      </div>
    );
  }
  return <>{children}</>;
}
