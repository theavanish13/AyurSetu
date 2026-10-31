"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

const ROUTE_LABELS: Record<string, string> = {
  verifications: "Verifications & KYC",
  moderation: "Catalog Moderation",
  cases: "Regulatory Cases",
  orders: "Orders & Wholesale RFQs",
  audit: "Audit Trail Vault",
  organizations: "Organizations & Facilities",
  settings: "Platform Settings",
  users: "User Administration",
  manufacturers: "Manufacturer Directory",
  distributors: "Distributor Network",
  products: "Product Directory",
  regulatory: "Licensing Dossiers",
  consultancy: "Advisory Projects",
};

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0) {
    return (
      <div className="flex items-center gap-2 text-sm text-slate-500">
        <Home className="h-4 w-4 text-slate-400" />
        <span className="font-semibold text-slate-800">Operational Dashboard</span>
      </div>
    );
  }

  return (
    <nav className="flex items-center gap-2 text-sm text-slate-500" aria-label="Breadcrumb">
      <Link
        href="/"
        className="flex items-center gap-1.5 hover:text-emerald-700 transition-colors"
      >
        <Home className="h-3.5 w-3.5" />
        <span>Console</span>
      </Link>

      {segments.map((segment, index) => {
        const href = `/${segments.slice(0, index + 1).join("/")}`;
        const isLast = index === segments.length - 1;
        const label = ROUTE_LABELS[segment] || segment.replace(/-/g, " ");

        return (
          <React.Fragment key={href}>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300 shrink-0" />
            {isLast ? (
              <span className="font-semibold text-slate-900 capitalize">
                {label}
              </span>
            ) : (
              <Link
                href={href}
                className="hover:text-emerald-700 transition-colors capitalize"
              >
                {label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

