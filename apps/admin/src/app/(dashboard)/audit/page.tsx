"use client";

import React from "react";
import { History, ShieldCheck, CheckCircle2 } from "lucide-react";

const AUDIT_LOGS = [
  {
    id: "AUD-001",
    action: "COA_SEALED",
    entity: "Batch #AYU-2026-B1",
    actor: "QC In-Charge: Dr. R. Kulkarni",
    hash: "a8f5c2d3e91b4072f861e38947b2c5a019483e0129fbcde4938210394821a0be",
    prevHash: "0000000000000000000000000000000000000000000000000000000000000000",
    verified: true,
    timestamp: "2026-10-31T07:15:20Z",
  },
  {
    id: "AUD-002",
    action: "POISON_WARNING_APPLIED",
    entity: "Product #AS-ANB-450ML",
    actor: "Vaidya Reviewer: Dr. V. Joshi",
    hash: "3b71e84a92c018274d6f83910283471928471928374619283746192837461928",
    prevHash: "a8f5c2d3e91b4072f861e38947b2c5a019483e0129fbcde4938210394821a0be",
    verified: true,
    timestamp: "2026-10-31T08:30:11Z",
  },
  {
    id: "AUD-003",
    action: "STATUS_TRANSITION_SUBMITTED",
    entity: "Case #AS-CAS-2026-001",
    actor: "Regulatory Admin: Dr. Arvind Varma",
    hash: "9182374619283746192837461928374619283746192837461928374619283746",
    prevHash: "3b71e84a92c018274d6f83910283471928471928374619283746192837461928",
    verified: true,
    timestamp: "2026-10-31T09:45:00Z",
  },
];

export default function AuditPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <History className="h-6 w-6 text-emerald-700" />
            Forensic Regulatory Audit Trail Vault
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Tamper-evident append-only cryptographic log. Every regulatory decision, status transition, and COA sealing is bound by SHA-256 hash chaining.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-lg">
          <ShieldCheck className="h-4 w-4" /> SHA-256 Chain Verified: 100% Intact
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <span className="font-semibold text-slate-800 text-sm">Cryptographic Audit Sequence</span>
          <span className="text-xs text-slate-500">Append-Only Sequence</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Audit ID</th>
                <th className="px-5 py-3">Action Type</th>
                <th className="px-5 py-3">Target Entity</th>
                <th className="px-5 py-3">Authenticated Actor</th>
                <th className="px-5 py-3">Cryptographic SHA-256 Digest</th>
                <th className="px-5 py-3">Integrity</th>
                <th className="px-5 py-3 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono">
              {AUDIT_LOGS.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-4 font-bold text-emerald-950 font-sans">
                    {item.id}
                  </td>
                  <td className="px-5 py-4 font-sans font-semibold text-slate-800">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px]">
                      {item.action}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-sans text-slate-900">
                    {item.entity}
                  </td>
                  <td className="px-5 py-4 font-sans text-slate-600">
                    {item.actor}
                  </td>
                  <td className="px-5 py-4 text-[10px] text-slate-500 max-w-xs truncate" title={item.hash}>
                    {item.hash.slice(0, 16)}...{item.hash.slice(-16)}
                  </td>
                  <td className="px-5 py-4 font-sans">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" /> Valid
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right font-sans text-slate-500 text-[11px]">
                    {item.timestamp}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
