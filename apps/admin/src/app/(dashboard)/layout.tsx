"use client";

import React from "react";
import { AdminSidebar } from "@/components/layout/sidebar";
import { AdminHeader } from "@/components/layout/header";
import { SessionGate } from "@/components/layout/session-gate";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionGate>
      <div className="flex min-h-screen bg-slate-50 text-slate-900">
        {/* Collapsible Role-filtered Sidebar */}
        <AdminSidebar />

        {/* Main Content Column */}
        <div className="flex-1 flex flex-col min-w-0 min-h-screen">
          {/* Admin Operational Header with Tenant & Role switchers */}
          <AdminHeader />

          {/* Dashboard Operational Body */}
          <main className="flex-1 p-6 md:p-8 overflow-y-auto">{children}</main>
        </div>
      </div>
    </SessionGate>
  );
}
