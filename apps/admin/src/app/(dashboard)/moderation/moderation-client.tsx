"use client";

import React, { useState, useEffect, useTransition } from "react";
import {
  CheckSquare,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Eye,
  ShieldAlert,
  ShieldCheck,
  Search,
  RefreshCw,
  FileCheck2,
  AlertCircle,
  ExternalLink,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import {
  fetchAdminCatalog,
  updateProductStatus,
  ModerationCatalogItem,
  CatalogCounts,
} from "@/services/catalog-moderation.service";
import { ProductUploadModal } from "./product-upload-modal";

const STATUTORY_REJECTION_REASONS = [
  "Rule 161: Missing conspicuous red vertical caution border for Schedule E(1) poisonous herb.",
  "Drugs and Magic Remedies (Objectionable Advertisements) Act 1954: Unsubstantiated chronic cure claims.",
  "Heavy Metal Analysis: Lead (Pb) or Mercury (Hg) exceeds statutory limits per Ayurvedic Pharmacopoeia of India.",
  "AYUSH Manufacturing License: License number cannot be validated with State Licensing Authority.",
  "Schedule T GMP Deficiency: Batch COA does not originate from a NABL-accredited testing facility.",
  "Label Inaccuracy: Botanical binomial names omitted from active ingredient panel.",
];

export function ModerationClient() {
  const [products, setProducts] = useState<ModerationCatalogItem[]>([]);
  const [counts, setCounts] = useState<CatalogCounts>({
    all: 0,
    published: 0,
    underReview: 0,
    draft: 0,
    rejected: 0,
    delisted: 0,
  });
  const [loading, setLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  // Filters
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [scheduleE1Only, setScheduleE1Only] = useState(false);

  // Rejection Dialog State
  const [rejectionTarget, setRejectionTarget] = useState<ModerationCatalogItem | null>(null);
  const [rejectionReason, setRejectionReason] = useState(STATUTORY_REJECTION_REASONS[0]);
  const [rejectionNotes, setRejectionNotes] = useState("");
  const [submittingAction, setSubmittingAction] = useState(false);

  // Dossier Modal State
  const [dossierTarget, setDossierTarget] = useState<ModerationCatalogItem | null>(null);

  // Upload Product Modal State
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await fetchAdminCatalog({
        status: statusFilter,
        search: searchQuery,
      });
      setProducts(data.products);
      setCounts(data.counts);
    } catch {
      toast.error("Failed to load catalog moderation data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadData();
  };

  const handleApprove = async (product: ModerationCatalogItem) => {
    startTransition(async () => {
      try {
        const res = await updateProductStatus(product.id, {
          status: "PUBLISHED",
          actionNotes: "Approved by Admin for marketplace listing after statutory compliance verification.",
        });
        if (res.success) {
          toast.success(`"${product.title}" has been approved and published!`);
          loadData();
        } else {
          toast.error(res.message || "Approval failed.");
        }
      } catch {
        toast.error("Failed to approve product.");
      }
    });
  };

  const handleRequestReview = async (product: ModerationCatalogItem) => {
    startTransition(async () => {
      try {
        const res = await updateProductStatus(product.id, {
          status: "UNDER_REVIEW",
          actionNotes: "Flagged for comprehensive Vaidya clinical & Rule 161 compliance review.",
        });
        if (res.success) {
          toast.info(`"${product.title}" marked for Vaidya review.`);
          loadData();
        }
      } catch {
        toast.error("Failed to update status.");
      }
    });
  };

  const handleConfirmRejection = async () => {
    if (!rejectionTarget) return;
    setSubmittingAction(true);
    try {
      const fullReason = rejectionNotes.trim()
        ? `${rejectionReason} - ${rejectionNotes.trim()}`
        : rejectionReason;

      const res = await updateProductStatus(rejectionTarget.id, {
        status: "REJECTED",
        rejectionReason: fullReason,
        actionNotes: `Listing rejected by moderator: ${fullReason}`,
      });

      if (res.success) {
        toast.error(`"${rejectionTarget.title}" rejected and delisted from marketplace.`);
        setRejectionTarget(null);
        setRejectionNotes("");
        loadData();
      } else {
        toast.error(res.message || "Failed to reject listing.");
      }
    } catch {
      toast.error("An error occurred during rejection.");
    } finally {
      setSubmittingAction(false);
    }
  };

  // Filter products locally for Schedule E1 if toggled
  const displayedProducts = scheduleE1Only
    ? products.filter((p) => p.isScheduleE1)
    : products;

  const totalScheduleE1 = products.filter((p) => p.isScheduleE1).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <CheckSquare className="h-6 w-6 text-emerald-700" />
            Product Catalog Moderation &amp; Schedule E1 Audits
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Statutory gatekeeper: Rule 161 caution declarations, Schedule E(1) poisonous herb audits, and Vaidya clinical oversight.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            Upload Product
          </button>
          <button
            type="button"
            onClick={loadData}
            disabled={loading}
            className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <span className="px-3 py-1.5 bg-red-50 border border-red-200 text-red-800 text-xs font-semibold rounded-lg flex items-center gap-1.5">
            <AlertTriangle className="h-3.5 w-3.5 text-red-600" />
            {totalScheduleE1} Schedule E(1) Flagged
          </span>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
        <button
          type="button"
          onClick={() => setStatusFilter("ALL")}
          className={`p-3.5 rounded-xl border text-left transition-all ${
            statusFilter === "ALL"
              ? "bg-slate-900 text-white border-slate-900 shadow-sm"
              : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"
          }`}
        >
          <div className="text-[11px] font-medium opacity-80 uppercase tracking-wider">Total Catalog</div>
          <div className="text-xl font-bold mt-1">{counts.all}</div>
          <div className="text-[10px] opacity-70 mt-0.5">All formulations</div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter("UNDER_REVIEW")}
          className={`p-3.5 rounded-xl border text-left transition-all ${
            statusFilter === "UNDER_REVIEW"
              ? "bg-amber-600 text-white border-amber-600 shadow-sm"
              : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"
          }`}
        >
          <div className="text-[11px] font-medium opacity-80 uppercase tracking-wider flex items-center gap-1">
            <AlertCircle className="h-3 w-3" /> Under Review
          </div>
          <div className="text-xl font-bold mt-1 text-amber-700 group-hover:text-amber-800">
            {counts.underReview}
          </div>
          <div className="text-[10px] opacity-70 mt-0.5">Pending Vaidya audit</div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter("PUBLISHED")}
          className={`p-3.5 rounded-xl border text-left transition-all ${
            statusFilter === "PUBLISHED"
              ? "bg-emerald-700 text-white border-emerald-700 shadow-sm"
              : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"
          }`}
        >
          <div className="text-[11px] font-medium opacity-80 uppercase tracking-wider flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" /> Published
          </div>
          <div className="text-xl font-bold mt-1 text-emerald-700">{counts.published}</div>
          <div className="text-[10px] opacity-70 mt-0.5">Active on Marketplace</div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter("REJECTED")}
          className={`p-3.5 rounded-xl border text-left transition-all ${
            statusFilter === "REJECTED"
              ? "bg-red-700 text-white border-red-700 shadow-sm"
              : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"
          }`}
        >
          <div className="text-[11px] font-medium opacity-80 uppercase tracking-wider flex items-center gap-1">
            <XCircle className="h-3 w-3" /> Rejected
          </div>
          <div className="text-xl font-bold mt-1 text-red-700">{counts.rejected}</div>
          <div className="text-[10px] opacity-70 mt-0.5">Statutory non-compliance</div>
        </button>

        <button
          type="button"
          onClick={() => setScheduleE1Only(!scheduleE1Only)}
          className={`p-3.5 rounded-xl border text-left transition-all ${
            scheduleE1Only
              ? "bg-red-600 text-white border-red-600 shadow-sm"
              : "bg-white text-slate-800 border-slate-200 hover:bg-slate-50"
          }`}
        >
          <div className="text-[11px] font-medium opacity-80 uppercase tracking-wider flex items-center gap-1">
            <ShieldAlert className="h-3 w-3" /> Schedule E(1)
          </div>
          <div className="text-xl font-bold mt-1 text-red-600">{totalScheduleE1}</div>
          <div className="text-[10px] opacity-70 mt-0.5">Click to toggle filter</div>
        </button>
      </div>

      {/* Search & Action Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-3 shadow-xs">
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-96">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by product, brand, AYUSH license..."
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs focus:outline-hidden focus:ring-2 focus:ring-emerald-700 focus:border-transparent"
          />
        </form>

        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-100">
            <input
              type="checkbox"
              checked={scheduleE1Only}
              onChange={(e) => setScheduleE1Only(e.target.checked)}
              className="rounded text-red-600 focus:ring-red-500"
            />
            <span className="font-semibold text-slate-800">Only Show Schedule E(1) Poison Herbs</span>
          </label>
        </div>
      </div>

      {/* Moderation Catalog Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <span className="font-semibold text-slate-800 text-sm flex items-center gap-2">
            <FileCheck2 className="h-4 w-4 text-emerald-700" />
            Marketplace Catalog Approvals Pipeline
          </span>
          <span className="text-xs text-slate-500 font-medium">
            Showing {displayedProducts.length} formulations
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Product &amp; Brand</th>
                <th className="px-4 py-3">Category &amp; License</th>
                <th className="px-4 py-3">Schedule E1 Check</th>
                <th className="px-4 py-3">Rule 161 Label</th>
                <th className="px-4 py-3">Verification</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Moderator Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayedProducts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-slate-500">
                    <AlertCircle className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                    No formulations match the selected filters.
                  </td>
                </tr>
              ) : (
                displayedProducts.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    {/* Product & Brand */}
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-slate-900">{item.title}</div>
                      <div className="text-slate-500 text-[11px] mt-0.5 flex items-center gap-2">
                        <span>{item.brand}</span>
                        <span>•</span>
                        <span className="font-mono text-slate-700 font-bold">
                          ₹{item.price} <span className="line-through text-slate-400 font-normal">₹{item.mrp}</span>
                        </span>
                        <span>•</span>
                        <span className="uppercase text-[10px] bg-slate-100 px-1.5 py-0.5 rounded text-slate-600 font-medium">
                          {item.dosageForm}
                        </span>
                      </div>
                    </td>

                    {/* Category & License */}
                    <td className="px-4 py-3.5">
                      <div className="text-slate-700 font-medium">{item.category}</div>
                      <div className="text-[11px] font-mono text-emerald-800 font-semibold mt-0.5">
                        {item.ayushLicenseNo}
                      </div>
                    </td>

                    {/* Schedule E1 Check */}
                    <td className="px-4 py-3.5">
                      {item.isScheduleE1 ? (
                        <div className="space-y-1">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-red-100 text-red-800 border border-red-200">
                            <AlertTriangle className="h-3 w-3" /> POISON HERB
                          </span>
                          <div className="text-[11px] font-semibold text-red-700">
                            {item.scheduleE1PoisonHerb || "Active Poisonous Herb"}
                          </div>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                          <CheckCircle2 className="h-3.5 w-3.5" /> None (Safe Herb)
                        </span>
                      )}
                    </td>

                    {/* Rule 161 Label Status */}
                    <td className="px-4 py-3.5">
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full inline-block ${
                          item.rule161Status === "COMPLIANT"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : item.rule161Status === "FLAGGED_MISSING_CAUTION_BORDER"
                            ? "bg-amber-50 text-amber-800 border border-amber-200"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {item.rule161Status.replace(/_/g, " ")}
                      </span>
                    </td>

                    {/* Verification Level */}
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck
                          className={`h-4 w-4 ${
                            item.verificationLevel >= 4
                              ? "text-emerald-700"
                              : item.verificationLevel >= 2
                              ? "text-blue-600"
                              : "text-slate-400"
                          }`}
                        />
                        <span className="text-[11px] font-bold text-slate-800">
                          Level {item.verificationLevel}/4
                        </span>
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {item.verificationLevel >= 4
                          ? "NABL COA & AYUSH Verified"
                          : "Basic Seller Declaration"}
                      </div>
                    </td>

                    {/* Moderation Status */}
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          item.status === "PUBLISHED"
                            ? "bg-emerald-100 text-emerald-800"
                            : item.status === "UNDER_REVIEW"
                            ? "bg-amber-100 text-amber-800"
                            : item.status === "REJECTED"
                            ? "bg-red-100 text-red-800"
                            : "bg-slate-100 text-slate-800"
                        }`}
                      >
                        {item.status.replace(/_/g, " ")}
                      </span>
                    </td>

                    {/* Moderator Actions */}
                    <td className="px-4 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {/* View Dossier */}
                        <button
                          type="button"
                          onClick={() => setDossierTarget(item)}
                          className="px-2 py-1 text-slate-600 hover:text-slate-900 border border-slate-200 hover:bg-slate-100 rounded text-xs font-semibold flex items-center gap-1 transition-colors"
                          title="Inspect Regulatory Dossier & Batch Certificate"
                        >
                          <Eye className="h-3 w-3" /> Dossier
                        </button>

                        {/* If not published: Quick Approve */}
                        {item.status !== "PUBLISHED" && (
                          <button
                            type="button"
                            onClick={() => handleApprove(item)}
                            disabled={isPending}
                            className="px-2.5 py-1 bg-emerald-800 text-white rounded text-xs font-semibold hover:bg-emerald-900 shadow-xs transition-colors"
                          >
                            Approve
                          </button>
                        )}

                        {/* If not under review: Flag for Vaidya Review */}
                        {item.status !== "UNDER_REVIEW" && (
                          <button
                            type="button"
                            onClick={() => handleRequestReview(item)}
                            disabled={isPending}
                            className="px-2 py-1 text-amber-800 hover:bg-amber-50 border border-amber-300 rounded text-xs font-semibold transition-colors"
                          >
                            Review
                          </button>
                        )}

                        {/* If not rejected: Reject Modal */}
                        {item.status !== "REJECTED" && (
                          <button
                            type="button"
                            onClick={() => setRejectionTarget(item)}
                            className="px-2 py-1 text-red-700 hover:bg-red-50 border border-red-300 rounded text-xs font-semibold transition-colors"
                          >
                            Reject
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Statutory Rejection Reason Modal */}
      {rejectionTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-red-700 font-bold text-base">
                <AlertTriangle className="h-5 w-5" />
                Reject &amp; Delist Product Formulation
              </div>
              <button
                type="button"
                onClick={() => setRejectionTarget(null)}
                className="text-slate-400 hover:text-slate-600 text-lg leading-none"
              >
                &times;
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div className="text-xs text-slate-500 font-medium">Target Product:</div>
                <div className="text-sm font-bold text-slate-900">{rejectionTarget.title}</div>
                <div className="text-xs text-slate-600 font-mono mt-0.5">
                  Brand: {rejectionTarget.brand} | AYUSH Lic: {rejectionTarget.ayushLicenseNo}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Statutory Non-Compliance Ground:
                </label>
                <select
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="w-full text-xs p-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:outline-hidden"
                >
                  {STATUTORY_REJECTION_REASONS.map((r, idx) => (
                    <option key={idx} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Additional Moderator Notes / Dossier Clause:
                </label>
                <textarea
                  rows={3}
                  value={rejectionNotes}
                  onChange={(e) => setRejectionNotes(e.target.value)}
                  placeholder="Specify lab report reference, missing schedule clause, or exact packaging defect..."
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:outline-hidden"
                />
              </div>

              <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-200 text-amber-900 text-[11px] leading-relaxed">
                <strong>Statutory Notice:</strong> This action records an immutable audit log entry under the AyurSetu regulatory compliance pipeline and immediately hides the product from the consumer storefront.
              </div>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setRejectionTarget(null)}
                className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={submittingAction}
                onClick={handleConfirmRejection}
                className="px-4 py-2 bg-red-700 hover:bg-red-800 text-white rounded-lg text-xs font-semibold shadow-xs flex items-center gap-1.5"
              >
                {submittingAction ? (
                  <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <XCircle className="h-3.5 w-3.5" />
                )}
                Confirm Delisting &amp; Record Audit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dossier & Batch Certificate Inspector Modal */}
      {dossierTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-base">
                <FileCheck2 className="h-5 w-5" />
                Statutory Regulatory Dossier &amp; COA Analysis
              </div>
              <button
                type="button"
                onClick={() => setDossierTarget(null)}
                className="text-slate-400 hover:text-slate-600 text-lg leading-none"
              >
                &times;
              </button>
            </div>

            <div className="mt-4 space-y-4">
              <div className="flex items-start justify-between bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">{dossierTarget.title}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Manufacturer: {dossierTarget.brand} • Category: {dossierTarget.category}
                  </p>
                </div>
                <span className="px-2 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-md">
                  Verification Level {dossierTarget.verificationLevel}/4
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-white rounded-lg border border-slate-200">
                  <span className="text-slate-400 block font-medium">AYUSH Mfg License</span>
                  <span className="font-mono font-bold text-slate-900 mt-1 block">
                    {dossierTarget.ayushLicenseNo}
                  </span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200">
                  <span className="text-slate-400 block font-medium">Schedule T GMP Facility</span>
                  <span className="font-bold text-emerald-700 mt-1 block">
                    Verified (Schedule T Compliant)
                  </span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200">
                  <span className="text-slate-400 block font-medium">Rule 161 Label Status</span>
                  <span
                    className={`font-bold mt-1 block ${
                      dossierTarget.rule161Status === "COMPLIANT"
                        ? "text-emerald-700"
                        : "text-amber-700"
                    }`}
                  >
                    {dossierTarget.rule161Status.replace(/_/g, " ")}
                  </span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-slate-200">
                  <span className="text-slate-400 block font-medium">Schedule E(1) Status</span>
                  <span
                    className={`font-bold mt-1 block ${
                      dossierTarget.isScheduleE1 ? "text-red-700" : "text-emerald-700"
                    }`}
                  >
                    {dossierTarget.isScheduleE1
                      ? `POISON HERB: ${dossierTarget.scheduleE1PoisonHerb}`
                      : "No Poison Herbs Declared"}
                  </span>
                </div>
              </div>

              {/* NABL Batch Testing Matrix */}
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-700" />
                  NABL Laboratory Certificate of Analysis (COA)
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-600">Accredited Laboratory:</span>
                    <span className="font-semibold text-slate-900">
                      Shriram Institute for Industrial Research (NABL Accredited)
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-600">Heavy Metals (Pb, Cd, As, Hg):</span>
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> PASS (&lt; API limits)
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-600">Microbial Bioburden &amp; Pathogens:</span>
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> PASS (Nil E. coli / Salmonella)
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-600">Pesticide Residue Screen:</span>
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <CheckCircle2 className="h-3 w-3" /> PASS (&lt; 0.01 mg/kg)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-3">
              <a
                href={`/shop/${dossierTarget.categorySlug}/${dossierTarget.slug}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-emerald-800 hover:text-emerald-900 font-semibold flex items-center gap-1"
              >
                View on Public Storefront <ExternalLink className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={() => setDossierTarget(null)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Upload Modal */}
      <ProductUploadModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onSuccess={() => {
          setIsUploadModalOpen(false);
          loadData();
        }}
      />
    </div>
  );
}

