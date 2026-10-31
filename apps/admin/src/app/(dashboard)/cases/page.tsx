"use client";

import React from "react";
import { FileText, Plus, Clock } from "lucide-react";

const REGULATORY_CASES = [
  {
    id: "AS-CAS-2026-001",
    org: "Sahyadri Herbals & Extracts",
    service: "Manufacturing Licence Assistance (Form 24-D)",
    slaState: "Maharashtra SLA (FDA AYUSH Wing, Mumbai)",
    officer: "Dr. Arvind Varma",
    stage: "Preparation & Dossier Compilation",
    status: "IN_PROGRESS",
    feePaid: "₹24,999",
    targetDate: "15 Nov 2026",
  },
  {
    id: "AS-CAS-2026-002",
    org: "Vanaushadhi Labs Pvt Ltd",
    service: "Label & Claims Review (Rule 161 Compliance)",
    slaState: "Central AYUSH Advisory",
    officer: "Dr. K. Nambiar",
    stage: "Query Received - Artwork Markup",
    status: "QUERY_RECEIVED",
    feePaid: "₹4,999",
    targetDate: "05 Nov 2026",
  },
  {
    id: "AS-CAS-2026-003",
    org: "Kerala Ayurveda Limited",
    service: "Export Documentation Support (COPP / WHO-GMP)",
    slaState: "Kerala SLA (Trivandrum)",
    officer: "Meera Nair",
    stage: "Submitted to SLA - Awaiting Endorsement",
    status: "SUBMITTED",
    feePaid: "₹12,999",
    targetDate: "10 Nov 2026",
  },
  {
    id: "AS-CAS-2026-004",
    org: "Ganga Botanicals",
    service: "Product Legal Classification Checker",
    slaState: "FSSAI vs AYUSH Cross-Classification",
    officer: "Dr. S. Patil",
    stage: "Classification Opinion Delivered",
    status: "COMPLETED",
    feePaid: "₹2,999",
    targetDate: "28 Oct 2026",
  },
];

export default function RegulatoryCasesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <FileText className="h-6 w-6 text-emerald-700" />
            AYUSH Regulatory Licensing Dossiers &amp; Cases
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Tracking end-to-end applications across State Licensing Authorities (SLA), technical dossier compilations, and milestone progressions.
          </p>
        </div>

        <button className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold shadow-xs">
          <Plus className="h-4 w-4" /> New Licensing Case
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <span className="font-semibold text-slate-800 text-sm">Active Licensing Cases</span>
          <span className="text-xs text-slate-500">4 active cases</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Case ID</th>
                <th className="px-5 py-3">Applicant Organization</th>
                <th className="px-5 py-3">Service &amp; State SLA</th>
                <th className="px-5 py-3">Current Milestone</th>
                <th className="px-5 py-3">Lead Consultant</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {REGULATORY_CASES.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-4 font-mono font-bold text-emerald-950">
                    {item.id}
                  </td>
                  <td className="px-5 py-4 font-semibold text-slate-900">
                    {item.org}
                  </td>
                  <td className="px-5 py-4">
                    <div className="text-slate-800 font-medium">{item.service}</div>
                    <div className="text-slate-500 text-[11px] mt-0.5">{item.slaState}</div>
                  </td>
                  <td className="px-5 py-4 text-slate-700">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-emerald-600 shrink-0" />
                      <span>{item.stage}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {item.officer}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        item.status === "COMPLETED"
                          ? "bg-emerald-100 text-emerald-800"
                          : item.status === "QUERY_RECEIVED"
                          ? "bg-red-100 text-red-800"
                          : item.status === "SUBMITTED"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.status.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button className="text-emerald-700 hover:text-emerald-900 font-semibold text-xs">
                      Open Casefile →
                    </button>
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
