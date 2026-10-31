"use client";

import React from "react";
import { Settings, Shield, Lock } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Settings className="h-6 w-6 text-emerald-700" />
          Platform Operational Configuration
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          AYUSH regulatory parameters, Schedule T inspection guidelines, automated SLA timers, and security policies.
        </p>
      </div>

      <div className="space-y-5">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
            <Shield className="h-5 w-5 text-emerald-700" />
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Regulatory Compliance Enforcement</h2>
              <p className="text-xs text-slate-500">Drugs and Cosmetics Act 1940 &amp; Rules 1945 settings.</p>
            </div>
          </div>

          <div className="mt-4 space-y-3.5 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-slate-800">Schedule E(1) Automated Flagging</div>
                <div className="text-slate-500 text-[11px]">Automatically block catalog publishing if poisonous ingredients (Vatsanabha, Dhattura, Bhang, etc.) are detected without verified Rule 161 warning labels.</div>
              </div>
              <input type="checkbox" defaultChecked className="h-4 w-4 accent-emerald-800 rounded" />
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100">
              <div>
                <div className="font-semibold text-slate-800">Mandatory Batch Certificate of Analysis (COA)</div>
                <div className="text-slate-500 text-[11px]">Require cryptographically sealed NABL/GLP lab test reports for every batch before order release.</div>
              </div>
              <input type="checkbox" defaultChecked className="h-4 w-4 accent-emerald-800 rounded" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2.5 pb-4 border-b border-slate-100">
            <Lock className="h-5 w-5 text-emerald-700" />
            <div>
              <h2 className="font-bold text-slate-900 text-sm">Security &amp; Forensic Audit Chaining</h2>
              <p className="text-xs text-slate-500">Append-only audit trail and Indian DPDPA 2023 compliance.</p>
            </div>
          </div>

          <div className="mt-4 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-slate-800">SHA-256 Merkle Hash Chaining</div>
                <div className="text-slate-500 text-[11px]">Every audit record references the previous entry&apos;s cryptographic hash.</div>
              </div>
              <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                ACTIVE
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
