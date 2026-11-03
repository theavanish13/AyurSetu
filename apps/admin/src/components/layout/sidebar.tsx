"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  TrendingUp,
  ShieldCheck,
  CheckSquare,
  FileText,
  ShoppingBag,
  History,
  Building2,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Inbox,
  BookOpen,
  Handshake,
  Layers,
} from "lucide-react";
import { PlatformRole } from "@ayursetu/types";
import { useAdminStore } from "@/stores/admin-store";

interface NavItem {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  roles: PlatformRole[];
  badge?: number;
  badgeVariant?: "warning" | "critical" | "info";
}

const NAV_ITEMS: NavItem[] = [
  {
    name: "Dashboard",
    href: "/",
    icon: TrendingUp,
    roles: [
      PlatformRole.SUPER_ADMIN,
      PlatformRole.REGULATORY_ADMIN,
      PlatformRole.MARKETPLACE_ADMIN,
      PlatformRole.COMPLIANCE_OFFICER,
      PlatformRole.SENIOR_CONSULTANT,
      PlatformRole.VAIDYA,
      PlatformRole.MANUFACTURER_ADMIN,
      PlatformRole.DISTRIBUTOR_ADMIN,
    ],
  },
  {
    name: "Verifications",
    href: "/verifications",
    icon: ShieldCheck,
    badge: 4,
    badgeVariant: "warning",
    roles: [
      PlatformRole.SUPER_ADMIN,
      PlatformRole.REGULATORY_ADMIN,
      PlatformRole.COMPLIANCE_OFFICER,
    ],
  },
  {
    name: "Catalog Moderation",
    href: "/moderation",
    icon: CheckSquare,
    badge: 12,
    badgeVariant: "critical",
    roles: [
      PlatformRole.SUPER_ADMIN,
      PlatformRole.REGULATORY_ADMIN,
      PlatformRole.MARKETPLACE_ADMIN,
      PlatformRole.COMPLIANCE_OFFICER,
      PlatformRole.VAIDYA,
    ],
  },
  {
    name: "Regulatory Cases",
    href: "/cases",
    icon: FileText,
    badge: 7,
    badgeVariant: "info",
    roles: [
      PlatformRole.SUPER_ADMIN,
      PlatformRole.REGULATORY_ADMIN,
      PlatformRole.COMPLIANCE_OFFICER,
      PlatformRole.SENIOR_CONSULTANT,
      PlatformRole.VAIDYA,
      PlatformRole.MANUFACTURER_ADMIN,
    ],
  },
  {
    name: "Enquiries",
    href: "/enquiries",
    icon: Inbox,
    roles: [
      PlatformRole.SUPER_ADMIN,
      PlatformRole.REGULATORY_ADMIN,
      PlatformRole.MARKETPLACE_ADMIN,
      PlatformRole.COMPLIANCE_OFFICER,
      PlatformRole.SENIOR_CONSULTANT,
    ],
  },
  {
    name: "Wholesale Enquiries",
    href: "/distributors",
    icon: Handshake,
    roles: [
      PlatformRole.SUPER_ADMIN,
      PlatformRole.MARKETPLACE_ADMIN,
      PlatformRole.REGULATORY_ADMIN,
      PlatformRole.COMPLIANCE_OFFICER,
      PlatformRole.SENIOR_CONSULTANT,
    ],
  },
  {
    name: "Categories",
    href: "/categories",
    icon: Layers,
    roles: [
      PlatformRole.SUPER_ADMIN,
      PlatformRole.REGULATORY_ADMIN,
      PlatformRole.MARKETPLACE_ADMIN,
      PlatformRole.COMPLIANCE_OFFICER,
      PlatformRole.SENIOR_CONSULTANT,
      PlatformRole.VAIDYA,
    ],
  },
  {
    name: "Knowledge Hub",
    href: "/knowledge",
    icon: BookOpen,
    roles: [
      PlatformRole.SUPER_ADMIN,
      PlatformRole.REGULATORY_ADMIN,
      PlatformRole.MARKETPLACE_ADMIN,
      PlatformRole.COMPLIANCE_OFFICER,
      PlatformRole.SENIOR_CONSULTANT,
      PlatformRole.VAIDYA,
    ],
  },
  {
    name: "Orders & RFQs",
    href: "/orders",
    icon: ShoppingBag,
    roles: [
      PlatformRole.SUPER_ADMIN,
      PlatformRole.MARKETPLACE_ADMIN,
      PlatformRole.MANUFACTURER_ADMIN,
      PlatformRole.DISTRIBUTOR_ADMIN,
    ],
  },
  {
    name: "Audit Trail Vault",
    href: "/audit",
    icon: History,
    roles: [
      PlatformRole.SUPER_ADMIN,
      PlatformRole.REGULATORY_ADMIN,
      PlatformRole.COMPLIANCE_OFFICER,
    ],
  },
  {
    name: "Organizations",
    href: "/organizations",
    icon: Building2,
    roles: [
      PlatformRole.SUPER_ADMIN,
      PlatformRole.REGULATORY_ADMIN,
      PlatformRole.MARKETPLACE_ADMIN,
    ],
  },
  {
    name: "Platform Settings",
    href: "/settings",
    icon: Settings,
    roles: [PlatformRole.SUPER_ADMIN],
  },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { isSidebarCollapsed, toggleSidebar, activeRole } = useAdminStore();

  const filteredItems = NAV_ITEMS.filter((item) =>
    item.roles.includes(activeRole)
  );

  return (
    <aside
      className={`border-r border-slate-200 bg-white flex flex-col transition-all duration-200 select-none ${
        isSidebarCollapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-slate-200">
        <Link href="/" className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-800 text-white font-bold text-sm shadow-sm">
            AS
          </div>
          {!isSidebarCollapsed && (
            <div className="min-w-0">
              <div className="text-base font-bold text-slate-900 leading-none truncate">
                Ayur<span className="text-emerald-700">Setu</span>
              </div>
              <div className="text-[11px] font-semibold text-slate-400 mt-1 uppercase tracking-wider">
                Ops Console
              </div>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          {!isSidebarCollapsed ? "Operations Management" : "•••"}
        </div>
        {filteredItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.name}
              href={item.href}
              title={isSidebarCollapsed ? item.name : undefined}
              className={`flex items-center ${
                isSidebarCollapsed ? "justify-center" : "justify-between"
              } px-3 py-2.5 text-sm font-medium rounded-lg transition-colors group relative ${
                isActive
                  ? "bg-emerald-50 text-emerald-900 font-semibold"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon
                  className={`h-5 w-5 shrink-0 ${
                    isActive
                      ? "text-emerald-700"
                      : "text-slate-400 group-hover:text-slate-600"
                  }`}
                />
                {!isSidebarCollapsed && (
                  <span className="truncate">{item.name}</span>
                )}
              </div>

              {!isSidebarCollapsed && item.badge !== undefined && (
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                    item.badgeVariant === "critical"
                      ? "bg-red-100 text-red-800"
                      : item.badgeVariant === "warning"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  {item.badge}
                </span>
              )}

              {/* Collapsed dot badge */}
              {isSidebarCollapsed && item.badge !== undefined && (
                <span
                  className={`absolute top-2 right-2 h-2 w-2 rounded-full ${
                    item.badgeVariant === "critical"
                      ? "bg-red-500"
                      : item.badgeVariant === "warning"
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                  }`}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* AYUSH Statutory Compliance Indicator & Toggle */}
      <div className="p-3 border-t border-slate-200">
        {!isSidebarCollapsed && (
          <div className="mb-2 p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-100 text-xs">
            <div className="flex items-center gap-1.5 font-semibold text-emerald-900">
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              AYUSH Standard
            </div>
            <div className="text-[11px] text-emerald-700/90 mt-0.5">
              Drugs &amp; Cosmetics Act 1940
            </div>
          </div>
        )}

        <button
          onClick={toggleSidebar}
          className="flex w-full items-center justify-center gap-2 px-3 py-2 text-xs font-medium text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors"
          aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isSidebarCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              <span>Collapse Sidebar</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

