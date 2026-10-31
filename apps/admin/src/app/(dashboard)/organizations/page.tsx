"use client";

import React from "react";
import { Building2, Plus, ShieldCheck } from "lucide-react";
import { DEMO_ORGANIZATIONS } from "@/stores/admin-store";

export default function OrganizationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="h-6 w-6 text-emerald-700" />
            Registered AYUSH Organizations &amp; Manufacturing Facilities
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Enterprise multi-tenancy management: Licensed manufacturers, brand owners, testing laboratories, and wholesale distributors.
          </p>
        </div>

        <button className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold shadow-xs">
          <Plus className="h-4 w-4" /> Add Organization
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {DEMO_ORGANIZATIONS.filter((o) => o.id !== "all").map((org) => (
          <div key={org.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  {org.type}
                </span>
                <span className="text-xs text-slate-400 font-mono">{org.id}</span>
              </div>
              <h3 className="font-bold text-slate-900 text-base mt-2.5">
                {org.name}
              </h3>
              <div className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-700" />
                License: {org.licenseNumber || "Pending"}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-emerald-700 font-semibold">Active &amp; Compliant</span>
              <button className="text-slate-600 hover:text-slate-900 font-medium">
                Manage Details →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
