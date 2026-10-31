"use client";

import React from "react";
import { CheckSquare, AlertTriangle, CheckCircle2 } from "lucide-react";

const MODERATION_ITEMS = [
  {
    id: "MOD-001",
    productName: "Anand Bhairav Ras (Vatsanabha Formulation)",
    manufacturer: "Vanaushadhi Labs Pvt Ltd",
    category: "Classical Ayurvedic Medicine",
    scheduleE1Trigger: true,
    poisonHerb: "Vatsanabha (Aconitum chasmanthum)",
    rule161Status: "FLAGGED_MISSING_CAUTION_BORDER",
    moderationStatus: "PENDING_VAIDYA_REVIEW",
  },
  {
    id: "MOD-002",
    productName: "Kumkumadi Tailam Premium Elixir",
    manufacturer: "Sahyadri Herbals",
    category: "Ayurvedic Cosmetic (Form 32-A)",
    scheduleE1Trigger: false,
    poisonHerb: "None",
    rule161Status: "COMPLIANT",
    moderationStatus: "APPROVED_FOR_LISTING",
  },
  {
    id: "MOD-003",
    productName: "Krimikuthar Ras",
    manufacturer: "Nirmal Ayur Healthcare",
    category: "Classical Herbomineral Medicine",
    scheduleE1Trigger: true,
    poisonHerb: "Dhattura (Datura metel)",
    rule161Status: "UNDER_REVIEW",
    moderationStatus: "REQUIRES_DOSSIER_AMENDMENT",
  },
  {
    id: "MOD-004",
    productName: "Ashwagandha 500mg Standardized Extract",
    manufacturer: "Himalaya Wellness Company",
    category: "Proprietary Medicine",
    scheduleE1Trigger: false,
    poisonHerb: "None",
    rule161Status: "COMPLIANT",
    moderationStatus: "APPROVED_FOR_LISTING",
  },
];

export default function ModerationPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <CheckSquare className="h-6 w-6 text-emerald-700" />
            Product Catalog Moderation &amp; Schedule E1 Audits
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Gatekeeper for marketplace listings: Rule 161 label declaration verification, Schedule E(1) poison checks, and Vaidya review.
          </p>
        </div>

        <div className="flex gap-2">
          <span className="px-3 py-1.5 bg-red-50 border border-red-200 text-red-800 text-xs font-semibold rounded-lg flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5" /> 2 Schedule E1 Flagged
          </span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <span className="font-semibold text-slate-800 text-sm">Listing Approvals Pipeline</span>
          <span className="text-xs text-slate-500">4 items shown</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Mod ID</th>
                <th className="px-5 py-3">Product &amp; Brand</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Schedule E1 Check</th>
                <th className="px-5 py-3">Rule 161 Label Status</th>
                <th className="px-5 py-3">Review Status</th>
                <th className="px-5 py-3 text-right">Moderator Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MODERATION_ITEMS.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-4 font-mono font-bold text-slate-900">
                    {item.id}
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-semibold text-slate-900">{item.productName}</div>
                    <div className="text-slate-500 text-[11px] mt-0.5">{item.manufacturer}</div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {item.category}
                  </td>
                  <td className="px-5 py-4">
                    {item.scheduleE1Trigger ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-800">
                        <AlertTriangle className="h-3 w-3" /> POISON: {item.poisonHerb}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" /> None (Safe Herb)
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`text-[11px] font-medium ${
                        item.rule161Status === "COMPLIANT"
                          ? "text-emerald-700"
                          : "text-amber-700 font-semibold"
                      }`}
                    >
                      {item.rule161Status.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        item.moderationStatus === "APPROVED_FOR_LISTING"
                          ? "bg-emerald-100 text-emerald-800"
                          : item.moderationStatus === "PENDING_VAIDYA_REVIEW"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {item.moderationStatus.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button className="text-emerald-700 hover:text-emerald-900 font-semibold text-xs mr-3">
                      View Label Proof
                    </button>
                    {item.moderationStatus !== "APPROVED_FOR_LISTING" && (
                      <button className="px-2.5 py-1 bg-emerald-800 text-white rounded text-xs font-medium hover:bg-emerald-900">
                        Clear Listing
                      </button>
                    )}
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
