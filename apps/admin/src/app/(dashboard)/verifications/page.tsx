"use client";

import React from "react";
import { ShieldCheck, CheckCircle2, XCircle, Clock, Building2 } from "lucide-react";

const VERIFICATIONS_DATA = [
  {
    id: "VER-2026-001",
    orgName: "Sahyadri Herbals & Extracts",
    type: "MANUFACTURER",
    submittedDate: "28 Oct 2026",
    licenseType: "ASU Drug Manufacturing (Form 25-D)",
    licenseNo: "AYUSH/MH/MFG/2026/894",
    status: "UNDER_REVIEW",
    documents: ["Form 24-D Dossier", "GMP Schedule T Certificate", "Technical Staff CVs", "Machinery Blueprint"],
  },
  {
    id: "VER-2026-002",
    orgName: "South India Herbal Distributors",
    type: "DISTRIBUTOR",
    submittedDate: "27 Oct 2026",
    licenseType: "Wholesale Drug Licence (Form 20-B/21-B)",
    licenseNo: "KA/BLR/WHL/2026/112",
    status: "DOCUMENTS_PENDING",
    documents: ["GSTIN Certificate", "Storage Facility Inspection", "Cold Chain Proof"],
  },
  {
    id: "VER-2026-003",
    orgName: "Vanaushadhi Labs Pvt Ltd",
    type: "MANUFACTURER",
    submittedDate: "25 Oct 2026",
    licenseType: "Loan Licence (Form 25-E)",
    licenseNo: "AYUSH/MH/LN/2026/043",
    status: "VERIFIED",
    documents: ["Agreement with Host Facility", "QC Chemist Qualification", "Master Batch Records"],
  },
  {
    id: "VER-2026-004",
    orgName: "Nirmal Ayur Healthcare",
    type: "BRAND_OWNER",
    submittedDate: "24 Oct 2026",
    licenseType: "Ayurvedic Proprietary Brand Authorization",
    licenseNo: "AYUSH/DL/BR/2026/009",
    status: "REJECTED",
    documents: ["Trademark Certificate", "Label Artwork Draft"],
  },
];

export default function VerificationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-emerald-700" />
            Manufacturer &amp; Distributor Verifications
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Statutory KYC, Schedule T GMP inspection readiness, and official state manufacturing license validations.
          </p>
        </div>

        <div className="flex gap-2">
          <span className="px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold rounded-lg">
            2 Pending Review
          </span>
          <span className="px-3 py-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold rounded-lg">
            1 Verified Today
          </span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <span className="font-semibold text-slate-800 text-sm">Verification Queue</span>
          <span className="text-xs text-slate-500">4 total records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Verification ID</th>
                <th className="px-5 py-3">Organization</th>
                <th className="px-5 py-3">Licence Category</th>
                <th className="px-5 py-3">Uploaded Dossiers</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {VERIFICATIONS_DATA.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-4 font-mono font-bold text-emerald-950">
                    {item.id}
                  </td>
                  <td className="px-5 py-4">
                    <div className="font-semibold text-slate-900">{item.orgName}</div>
                    <div className="text-slate-500 text-[11px] flex items-center gap-1 mt-0.5">
                      <Building2 className="h-3 w-3" /> {item.type} · License: {item.licenseNo}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {item.licenseType}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1">
                      {item.documents.map((doc, idx) => (
                        <span key={idx} className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[10px]">
                          {doc}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        item.status === "VERIFIED"
                          ? "bg-emerald-100 text-emerald-800"
                          : item.status === "REJECTED"
                          ? "bg-red-100 text-red-800"
                          : item.status === "DOCUMENTS_PENDING"
                          ? "bg-slate-100 text-slate-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.status === "VERIFIED" && <CheckCircle2 className="h-3 w-3" />}
                      {item.status === "REJECTED" && <XCircle className="h-3 w-3" />}
                      {item.status === "UNDER_REVIEW" && <Clock className="h-3 w-3" />}
                      {item.status.replace(/_/g, " ")}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button className="text-emerald-700 hover:text-emerald-900 font-semibold text-xs mr-3">
                      Inspect Dossier
                    </button>
                    {item.status === "UNDER_REVIEW" && (
                      <button className="px-2.5 py-1 bg-emerald-800 text-white rounded text-xs font-medium hover:bg-emerald-900">
                        Approve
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

