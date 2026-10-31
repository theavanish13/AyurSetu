"use client";

import React, { useEffect, useState } from "react";
import {
  X,
  RefreshCw,
  CheckCircle2,
  XCircle,
  FileText,
  ShieldCheck,
  AlertTriangle,
  Lock,
  Building2,
  User,
  Factory,
} from "lucide-react";
import {
  fetchApplication,
  updateApplicationDocument,
  updateApplicationStatus,
  type ApplicationDetail,
  type ApplicationStatus,
} from "@/services/manufacturer-verification.service";
import { LICENCE_LABELS, ROLE_LABELS, STATUS_STYLES } from "./verification-labels";

const DECISION_LABELS: Partial<Record<ApplicationStatus, { label: string; className: string; needsMessage: boolean }>> = {
  UNDER_REVIEW: { label: "Start Review", className: "bg-amber-600 hover:bg-amber-700 text-white", needsMessage: false },
  CORRECTIONS_REQUESTED: {
    label: "Request Corrections",
    className: "bg-white border border-orange-300 text-orange-800 hover:bg-orange-50",
    needsMessage: true,
  },
  APPROVED: { label: "Approve & Create Organization", className: "bg-emerald-800 hover:bg-emerald-900 text-white", needsMessage: false },
  REJECTED: { label: "Reject", className: "bg-white border border-red-300 text-red-700 hover:bg-red-50", needsMessage: true },
};

const DOC_STATUS_STYLES = {
  PENDING: "bg-amber-50 text-amber-800 border-amber-200",
  VERIFIED: "bg-emerald-50 text-emerald-800 border-emerald-200",
  REJECTED: "bg-red-50 text-red-800 border-red-200",
};

const fmt = (iso: string | null) =>
  iso ? new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "numeric", minute: "2-digit" }) : "—";
const fmtSize = (b: number) => (b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex justify-between gap-4 py-1.5 border-b border-slate-100 last:border-0">
      <span className="text-slate-500 shrink-0">{label}</span>
      <span className="font-medium text-slate-900 text-right break-words min-w-0">{value || "—"}</span>
    </div>
  );
}

interface ApplicationDossierProps {
  applicationId: string;
  onClose: () => void;
  onChanged: () => void;
  notify: (message: string, kind: "success" | "error") => void;
}

export function ApplicationDossier({ applicationId, onClose, onChanged, notify }: ApplicationDossierProps) {
  const [app, setApp] = useState<ApplicationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [decision, setDecision] = useState<ApplicationStatus | null>(null);
  const [message, setMessage] = useState("");
  const [internalNotes, setInternalNotes] = useState("");

  const [rejectingDoc, setRejectingDoc] = useState<string | null>(null);
  const [docReason, setDocReason] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchApplication(applicationId)
      .then((res) => !cancelled && setApp(res))
      .catch((err) => !cancelled && setError(err instanceof Error ? err.message : "Could not load application."))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [applicationId]);

  const submitDecision = async () => {
    if (!app || !decision) return;
    const cfg = DECISION_LABELS[decision];
    if (cfg?.needsMessage && !message.trim()) {
      setError("Write a message to the applicant explaining what is needed.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const updated = await updateApplicationStatus(app.id, {
        status: decision,
        message: message.trim() || undefined,
        internalNotes: internalNotes.trim() || undefined,
      });
      setApp(updated);
      setDecision(null);
      setMessage("");
      setInternalNotes("");
      notify(`${app.referenceNumber}: ${STATUS_STYLES[decision].label}`, "success");
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setBusy(false);
    }
  };

  const reviewDocument = async (documentId: string, status: "VERIFIED" | "REJECTED" | "PENDING") => {
    if (!app) return;
    if (status === "REJECTED" && !docReason.trim()) {
      setError("Give a reason so the applicant knows what to replace.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const updated = await updateApplicationDocument(app.id, documentId, {
        status,
        rejectionReason: status === "REJECTED" ? docReason.trim() : undefined,
      });
      setApp(updated);
      setRejectingDoc(null);
      setDocReason("");
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Document update failed.");
    } finally {
      setBusy(false);
    }
  };

  const isTerminal = app ? app.allowedTransitions.length === 0 : true;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs" onClick={onClose}>
      <aside
        className="bg-white w-full max-w-3xl h-full overflow-y-auto shadow-2xl border-l border-slate-200"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Application dossier"
      >
        <div className="sticky top-0 bg-white z-10 px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-slate-500">{app?.referenceNumber || "Loading…"}</div>
            <h2 className="text-lg font-bold text-slate-900">{app ? app.tradeName || app.legalName : "Application dossier"}</h2>
            {app && (
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${STATUS_STYLES[app.status].className}`}>
                  {STATUS_STYLES[app.status].label}
                </span>
                <span className="text-[11px] text-slate-500">
                  {ROLE_LABELS[app.registrationRole]} · {app.sellerPlan} plan · Level {app.verificationLevel}/4
                </span>
              </div>
            )}
          </div>
          <button type="button" onClick={onClose} className="p-1.5 rounded hover:bg-slate-100 text-slate-500" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        {loading && (
          <div className="p-10 text-center text-slate-500 text-sm">
            <RefreshCw className="h-5 w-5 animate-spin mx-auto mb-2" /> Loading dossier…
          </div>
        )}

        {error && (
          <div className="mx-6 mt-4 p-3 rounded-lg border border-red-200 bg-red-50 text-red-800 text-xs flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0" /> {error}
          </div>
        )}

        {app && (
          <div className="p-6 space-y-6 text-xs">
            {app.missingRequiredDocuments.length > 0 && (
              <div className="p-3 rounded-lg border border-amber-200 bg-amber-50 text-amber-900">
                Missing required documents: {app.missingRequiredDocuments.join(", ")}
              </div>
            )}

            {app.organization && (
              <div className="p-3 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-900 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" />
                Organization <b>{app.organization.tradeName}</b> created · {app.organization.status} · Level {app.organization.verificationLevel}
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <section className="border border-slate-200 rounded-xl p-4">
                <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                  <User className="h-4 w-4 text-emerald-700" /> Account
                </h3>
                <Row label="Applicant" value={app.fullName} />
                <Row label="Email" value={app.email} />
                <Row label="Mobile" value={app.mobile} />
                <Row label="User status" value={app.applicant?.status} />
                <Row label="Submitted" value={fmt(app.submittedAt)} />
              </section>

              <section className="border border-slate-200 rounded-xl p-4">
                <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                  <Building2 className="h-4 w-4 text-emerald-700" /> Business
                </h3>
                <Row label="Legal name" value={app.legalName} />
                <Row label="Constitution" value={app.constitution.replace(/_/g, " ")} />
                <Row label="PAN" value={<span className="font-mono">{app.panNumber}</span>} />
                <Row label="GSTIN" value={app.gstin && <span className="font-mono">{app.gstin}</span>} />
                <Row label="Address" value={[app.registeredAddress, app.city, app.state, app.postalCode].filter(Boolean).join(", ")} />
                <Row label="Contact person" value={app.contactPerson} />
                <Row label="Authorised rep." value={app.authorisedRepresentative} />
              </section>
            </div>

            <section className="border border-slate-200 rounded-xl p-4">
              <h3 className="font-bold text-slate-800 mb-2 flex items-center gap-1.5">
                <Factory className="h-4 w-4 text-emerald-700" /> Facility &amp; licences
              </h3>
              <Row label="Facility address" value={app.facilityAddress} />
              <Row label="Licence type" value={LICENCE_LABELS[app.licenceType] || app.licenceType} />
              <Row label="Licence number" value={app.licenceNumber && <span className="font-mono">{app.licenceNumber}</span>} />
              <Row label="Issuing authority" value={app.issuingAuthority} />
              <Row
                label="Valid until"
                value={
                  app.licenceValidUntil && (
                    <span className={new Date(app.licenceValidUntil) < new Date() ? "text-red-700 font-bold" : ""}>
                      {new Date(app.licenceValidUntil).toLocaleDateString("en-IN")}
                      {new Date(app.licenceValidUntil) < new Date() ? " (expired)" : ""}
                    </span>
                  )
                }
              />
              <Row label="Certifications" value={app.certifications.join(", ")} />
              <Row label="Categories" value={app.productCategories.join(", ")} />
              <Row label="Licensing support" value={app.needsLicensingSupport ? "Requested" : "No"} />
            </section>

            {/* Documents */}
            <section className="border border-slate-200 rounded-xl p-4">
              <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-emerald-700" /> Documents ({app.documents.length})
              </h3>
              <div className="space-y-2">
                {app.documents.map((d) => (
                  <div key={d.id} className="border border-slate-200 rounded-lg p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="font-semibold text-slate-900">
                          {d.label} <span className="text-slate-400 font-normal">v{d.version}</span>
                        </div>
                        <div className="text-slate-500 truncate">
                          {d.fileName} · {d.mimeType} · {fmtSize(d.fileSizeBytes)}
                        </div>
                        {d.sha256Checksum && (
                          <div className="font-mono text-[10px] text-slate-400 truncate" title={d.sha256Checksum}>
                            sha256 {d.sha256Checksum.slice(0, 24)}…
                          </div>
                        )}
                        {d.rejectionReason && <div className="text-red-700 mt-1">Rejected: {d.rejectionReason}</div>}
                      </div>
                      <span className={`shrink-0 px-2 py-0.5 rounded-full border text-[11px] font-semibold ${DOC_STATUS_STYLES[d.status]}`}>
                        {d.status}
                      </span>
                    </div>

                    {!isTerminal || app.status === "APPROVED" ? (
                      rejectingDoc === d.id ? (
                        <div className="mt-2 flex gap-2">
                          <input
                            autoFocus
                            value={docReason}
                            onChange={(e) => setDocReason(e.target.value)}
                            placeholder="Reason shown to the applicant (e.g. older than 3 months)"
                            className="flex-1 px-2 py-1.5 border border-slate-300 rounded text-xs"
                          />
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => reviewDocument(d.id, "REJECTED")}
                            className="px-2.5 py-1 bg-red-700 text-white rounded font-semibold"
                          >
                            Reject
                          </button>
                          <button type="button" onClick={() => setRejectingDoc(null)} className="px-2 py-1 border border-slate-200 rounded">
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="mt-2 flex gap-1.5">
                          {d.status !== "VERIFIED" && (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => reviewDocument(d.id, "VERIFIED")}
                              className="px-2 py-1 bg-emerald-800 text-white rounded font-semibold inline-flex items-center gap-1"
                            >
                              <CheckCircle2 className="h-3 w-3" /> Verify
                            </button>
                          )}
                          {d.status !== "REJECTED" && (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => {
                                setRejectingDoc(d.id);
                                setDocReason("");
                              }}
                              className="px-2 py-1 border border-red-300 text-red-700 rounded font-semibold inline-flex items-center gap-1"
                            >
                              <XCircle className="h-3 w-3" /> Reject
                            </button>
                          )}
                          {d.status !== "PENDING" && (
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => reviewDocument(d.id, "PENDING")}
                              className="px-2 py-1 border border-slate-200 text-slate-600 rounded"
                            >
                              Reset
                            </button>
                          )}
                        </div>
                      )
                    ) : null}
                  </div>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 mt-2">
                File binaries are not yet streamed to storage; verify against the applicant’s originals using the checksum.
              </p>
            </section>

            {/* Decision */}
            {!isTerminal && (
              <section className="border-2 border-emerald-100 rounded-xl p-4 bg-emerald-50/30">
                <h3 className="font-bold text-slate-800 mb-3">Decision</h3>
                <div className="flex flex-wrap gap-2">
                  {app.allowedTransitions.map((t) => {
                    const cfg = DECISION_LABELS[t];
                    if (!cfg) return null;
                    return (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setDecision(t);
                          setError(null);
                        }}
                        className={`px-3 py-1.5 rounded-lg font-semibold ${cfg.className} ${decision === t ? "ring-2 ring-offset-1 ring-emerald-600" : ""}`}
                      >
                        {cfg.label}
                      </button>
                    );
                  })}
                </div>

                {decision && (
                  <div className="mt-4 space-y-3">
                    {decision === "APPROVED" && (
                      <div className="p-2.5 rounded-lg border border-emerald-200 bg-white text-emerald-900">
                        Approving creates the organization (PAN {app.panNumber}), makes the applicant its owner and activates their account.
                        {app.documents.some((d) => d.status !== "VERIFIED") &&
                          " Some documents are not verified yet — the organization will start at Level 2."}
                      </div>
                    )}
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1">
                        Message to applicant {DECISION_LABELS[decision]?.needsMessage ? "*" : "(optional)"}
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          decision === "CORRECTIONS_REQUESTED"
                            ? "List exactly what needs to change or be re-uploaded…"
                            : decision === "REJECTED"
                            ? "Explain why the application can’t be approved…"
                            : "Shown on the applicant’s tracking page"
                        }
                        className="w-full p-2.5 border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1">
                        <Lock className="h-3 w-3" /> Internal notes (never shown to applicant)
                      </label>
                      <textarea
                        rows={2}
                        value={internalNotes}
                        onChange={(e) => setInternalNotes(e.target.value)}
                        className="w-full p-2.5 border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <button type="button" onClick={() => setDecision(null)} className="px-3 py-1.5 border border-slate-300 rounded-lg font-semibold">
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={submitDecision}
                        className="px-3 py-1.5 bg-slate-900 text-white rounded-lg font-semibold inline-flex items-center gap-1.5"
                      >
                        {busy && <RefreshCw className="h-3.5 w-3.5 animate-spin" />}
                        Confirm: {DECISION_LABELS[decision]?.label}
                      </button>
                    </div>
                  </div>
                )}
              </section>
            )}

            {app.reviewerNotes && (
              <section className="border border-slate-200 rounded-xl p-4 bg-slate-50">
                <h3 className="font-bold text-slate-800 mb-1 flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5" /> Latest internal note
                </h3>
                <p className="text-slate-700 whitespace-pre-wrap">{app.reviewerNotes}</p>
              </section>
            )}

            {/* History */}
            <section>
              <h3 className="font-bold text-slate-800 mb-3">History</h3>
              <ol className="space-y-2">
                {app.events.map((ev) => (
                  <li key={ev.id} className={`p-3 rounded-lg border ${ev.isPublic ? "border-slate-200" : "border-dashed border-slate-300 bg-slate-50"}`}>
                    <div className="flex justify-between gap-3">
                      <span className="font-semibold text-slate-800">
                        {ev.action.replace(/_/g, " ").toLowerCase().replace(/^\w/, (c) => c.toUpperCase())}
                        {!ev.isPublic && <span className="ml-2 text-[10px] text-slate-500 uppercase">internal</span>}
                      </span>
                      <span className="text-slate-400 shrink-0">{fmt(ev.createdAt)}</span>
                    </div>
                    {ev.note && <p className="text-slate-600 mt-1 whitespace-pre-wrap">{ev.note}</p>}
                    {ev.actorLabel && <p className="text-[11px] text-slate-400 mt-1">{ev.actorLabel}</p>}
                  </li>
                ))}
              </ol>
            </section>
          </div>
        )}
      </aside>
    </div>
  );
}
