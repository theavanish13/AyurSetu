"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
  Building2,
  Search,
  RefreshCw,
  AlertCircle,
  FileWarning,
  Eye,
} from "lucide-react";
import { toast } from "sonner";
import {
  fetchApplications,
  type ApplicationCounts,
  type ApplicationListItem,
  type ApplicationStatus,
  type SellerRole,
} from "@/services/manufacturer-verification.service";
import { ApplicationDossier } from "./application-dossier";
import { LICENCE_LABELS, ROLE_LABELS, STATUS_STYLES } from "./verification-labels";

const EMPTY_COUNTS: ApplicationCounts = {
  all: 0,
  submitted: 0,
  underReview: 0,
  correctionsRequested: 0,
  approved: 0,
  rejected: 0,
  withdrawn: 0,
};

const FILTERS: Array<{ key: ApplicationStatus | "ALL"; label: string; count: keyof ApplicationCounts; active: string }> = [
  { key: "ALL", label: "All applications", count: "all", active: "bg-slate-900 border-slate-900" },
  { key: "SUBMITTED", label: "New", count: "submitted", active: "bg-blue-700 border-blue-700" },
  { key: "UNDER_REVIEW", label: "Under review", count: "underReview", active: "bg-amber-600 border-amber-600" },
  { key: "CORRECTIONS_REQUESTED", label: "Awaiting applicant", count: "correctionsRequested", active: "bg-orange-600 border-orange-600" },
  { key: "APPROVED", label: "Approved", count: "approved", active: "bg-emerald-700 border-emerald-700" },
  { key: "REJECTED", label: "Rejected", count: "rejected", active: "bg-red-700 border-red-700" },
];

const fmtDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export function VerificationsClient() {
  const [items, setItems] = useState<ApplicationListItem[]>([]);
  const [counts, setCounts] = useState<ApplicationCounts>(EMPTY_COUNTS);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | "ALL">("ALL");
  const [roleFilter, setRoleFilter] = useState<SellerRole | "ALL">("ALL");
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const [openId, setOpenId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetchApplications({ status: statusFilter, role: roleFilter, q: appliedSearch, page, limit: 20 });
      setItems(res.items);
      setCounts(res.counts);
      setTotal(res.meta.total);
      setTotalPages(res.meta.totalPages);
    } catch (err) {
      setItems([]);
      setLoadError(err instanceof Error ? err.message : "Could not load the verification queue.");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, roleFilter, appliedSearch, page]);

  useEffect(() => {
    load();
  }, [load]);

  const pendingCount = counts.submitted + counts.underReview;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-emerald-700" />
            Manufacturer &amp; Seller Verifications
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Seller onboarding queue: business KYC, licence checks and document verification before a seller dashboard goes live.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-xs"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <span className="px-3 py-1.5 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold rounded-lg">
            {pendingCount} Pending Review
          </span>
        </div>
      </div>

      {/* Status filters */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {FILTERS.map((f) => {
          const active = statusFilter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => {
                setStatusFilter(f.key);
                setPage(1);
              }}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                active ? `${f.active} text-white shadow-sm` : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"
              }`}
            >
              <div className="text-[11px] font-medium opacity-80 uppercase tracking-wider">{f.label}</div>
              <div className="text-xl font-bold mt-1">{counts[f.count]}</div>
            </button>
          );
        })}
      </div>

      {/* Search & role */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-3 shadow-xs">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setPage(1);
            setAppliedSearch(search.trim());
          }}
          className="relative w-full md:w-96"
        >
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search reference, business, PAN, email or licence..."
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs focus:outline-hidden focus:ring-2 focus:ring-emerald-700 focus:border-transparent"
          />
        </form>
        <select
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value as SellerRole | "ALL");
            setPage(1);
          }}
          className="text-xs px-3 py-2 border border-slate-200 rounded-lg bg-white"
        >
          <option value="ALL">All seller types</option>
          {Object.entries(ROLE_LABELS).map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      </div>

      {loadError && (
        <div className="p-3 rounded-lg border border-red-200 bg-red-50 text-red-800 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4" />
          {loadError}
        </div>
      )}

      {/* Queue table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <span className="font-semibold text-slate-800 text-sm">Verification Queue</span>
          <span className="text-xs text-slate-500">{total} records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Reference</th>
                <th className="px-5 py-3">Organization</th>
                <th className="px-5 py-3">Licence</th>
                <th className="px-5 py-3">Documents</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Submitted</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {!loading && items.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center text-slate-500">
                    <AlertCircle className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                    No applications match the selected filters.
                  </td>
                </tr>
              ) : (
                items.map((item) => {
                  const st = STATUS_STYLES[item.status];
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-5 py-4 font-mono font-bold text-emerald-950">{item.referenceNumber}</td>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-slate-900">{item.tradeName || item.legalName}</div>
                        <div className="text-slate-500 text-[11px] flex items-center gap-1 mt-0.5">
                          <Building2 className="h-3 w-3" /> {ROLE_LABELS[item.registrationRole]} · PAN {item.panNumber} · {item.state}
                        </div>
                      </td>
                      <td className="px-5 py-4 text-slate-600">
                        <div>{LICENCE_LABELS[item.licenceType] || item.licenceType}</div>
                        {item.licenceNumber && <div className="font-mono text-[11px] text-emerald-800">{item.licenceNumber}</div>}
                        {item.needsLicensingSupport && (
                          <span className="inline-block mt-1 bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-[10px] font-semibold">
                            Wants licensing support
                          </span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-slate-800">
                            {item.documentsVerified}/{item.documentsTotal} verified
                          </span>
                          {item.documentsRejected > 0 && (
                            <span className="inline-flex items-center gap-0.5 text-red-700 text-[11px] font-semibold">
                              <FileWarning className="h-3 w-3" /> {item.documentsRejected}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${st.className}`}>
                          {item.status === "APPROVED" && <CheckCircle2 className="h-3 w-3" />}
                          {item.status === "REJECTED" && <XCircle className="h-3 w-3" />}
                          {(item.status === "UNDER_REVIEW" || item.status === "SUBMITTED") && <Clock className="h-3 w-3" />}
                          {st.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-500">{fmtDate(item.submittedAt)}</td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setOpenId(item.id)}
                          className="px-2.5 py-1 bg-emerald-800 text-white rounded text-xs font-semibold hover:bg-emerald-900 inline-flex items-center gap-1"
                        >
                          <Eye className="h-3 w-3" /> Inspect Dossier
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="p-3 border-t border-slate-200 flex items-center justify-end gap-2 text-xs">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
              className="px-2.5 py-1 border border-slate-200 rounded disabled:opacity-40"
            >
              Previous
            </button>
            <span className="text-slate-500">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="px-2.5 py-1 border border-slate-200 rounded disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {openId && (
        <ApplicationDossier
          applicationId={openId}
          onClose={() => setOpenId(null)}
          onChanged={() => {
            load();
          }}
          notify={(msg, kind) => (kind === "error" ? toast.error(msg) : toast.success(msg))}
        />
      )}
    </div>
  );
}
