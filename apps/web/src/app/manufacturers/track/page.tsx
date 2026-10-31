"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { ManufacturerHero } from "@/components/manufacturers/manufacturer-hero";
import { DocumentUploader, type StagedDocument } from "@/components/manufacturers/document-uploader";
import { DOCUMENT_STATUS_CHIP, REGISTRATION_ROLES, SELLER_PLANS, STATUS_CHIP } from "@/lib/manufacturers-data";
import {
  describeApiError,
  respondToCorrections,
  trackManufacturerApplication,
  withdrawManufacturerApplication,
  type TrackingView,
} from "@/lib/api/manufacturers";

const SAMPLE_REFERENCE = "AS-MFR-2026-0148";

/** Shown only when the API is unreachable and the visitor asks for the sample reference. */
const SAMPLE_VIEW: TrackingView = {
  referenceNumber: SAMPLE_REFERENCE,
  status: "CORRECTIONS_REQUESTED",
  statusLabel: "Corrections requested",
  registrationRole: "MANUFACTURER",
  sellerPlan: "GROWTH",
  businessName: "Vanaushadhi Labs",
  legalName: "Vanaushadhi Labs Private Limited",
  state: "Maharashtra",
  licenceType: "ASU_DRUG_MANUFACTURING",
  needsLicensingSupport: false,
  submittedAt: "2026-10-27T10:12:00Z",
  updatedAt: "2026-10-29T15:40:00Z",
  reviewedAt: "2026-10-29T15:40:00Z",
  verificationLevel: 1,
  verificationLevels: [
    { level: 1, title: "Account", state: "done" },
    { level: 2, title: "Business", state: "current" },
    { level: 3, title: "Documents", state: "pending" },
    { level: 4, title: "Product", state: "per-product" },
  ],
  stages: [
    { key: "SUBMITTED", title: "Application submitted", done: true, current: false },
    { key: "UNDER_REVIEW", title: "Corrections requested", done: false, current: true },
    { key: "APPROVED", title: "Approved · dashboard live", done: false, current: false },
  ],
  nextAction: "Review the requested corrections below, then submit your response and any replacement documents.",
  responsibleParty: "You (applicant)",
  correctionsRequested:
    "The facility address proof is a utility bill older than 3 months. Please upload a current rent agreement or a bill issued in the last 3 months.",
  rejectionReason: null,
  documents: [
    { id: "s1", documentType: "PAN_CARD", label: "PAN card", fileName: "pan-vanaushadhi.pdf", version: 1, status: "VERIFIED", rejectionReason: null, uploadedAt: "2026-10-27T10:12:00Z" },
    { id: "s2", documentType: "FACILITY_ADDRESS_PROOF", label: "Facility address proof", fileName: "electricity-bill-jun.pdf", version: 1, status: "REJECTED", rejectionReason: "Older than 3 months", uploadedAt: "2026-10-27T10:12:00Z" },
    { id: "s3", documentType: "MANUFACTURING_LICENCE", label: "Manufacturing licence", fileName: "form-25d.pdf", version: 1, status: "PENDING", rejectionReason: null, uploadedAt: "2026-10-27T10:12:00Z" },
  ],
  missingRequiredDocuments: [],
  events: [
    { action: "STATUS_CHANGED_TO_CORRECTIONS_REQUESTED", toStatus: "CORRECTIONS_REQUESTED", note: "The facility address proof is older than 3 months.", actorLabel: "AyurSetu verification team", createdAt: "2026-10-29T15:40:00Z" },
    { action: "STATUS_CHANGED_TO_UNDER_REVIEW", toStatus: "UNDER_REVIEW", note: "A reviewer has started checking your application.", actorLabel: "AyurSetu verification team", createdAt: "2026-10-28T09:05:00Z" },
    { action: "APPLICATION_SUBMITTED", toStatus: "SUBMITTED", note: "Registration submitted with 3 document(s).", actorLabel: "Applicant", createdAt: "2026-10-27T10:12:00Z" },
  ],
  canRespond: false,
  canWithdraw: false,
};

const fmtDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "—";
const fmtDateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

interface TrackPageProps {
  searchParams?: Promise<{ ref?: string }>;
}

export default function ManufacturerTrackPage({ searchParams }: TrackPageProps) {
  const resolved = searchParams ? use(searchParams) : undefined;

  const [reference, setReference] = useState(resolved?.ref || "");
  const [contact, setContact] = useState("");
  const [view, setView] = useState<TrackingView | null>(null);
  const [isSample, setIsSample] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [responseMessage, setResponseMessage] = useState("");
  const [responseDocs, setResponseDocs] = useState<StagedDocument[]>([]);
  const [actionBusy, setActionBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [confirmWithdraw, setConfirmWithdraw] = useState(false);

  useEffect(() => {
    if (resolved?.ref) setReference(resolved.ref);
  }, [resolved?.ref]);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    const ref = reference.trim().toUpperCase();
    setLoading(true);
    setError(null);
    setActionNotice(null);
    setActionError(null);
    try {
      setView(await trackManufacturerApplication(ref, contact.trim()));
      setIsSample(false);
    } catch (err) {
      const { message, offline } = describeApiError(err);
      if (offline && ref === SAMPLE_REFERENCE) {
        setView(SAMPLE_VIEW);
        setIsSample(true);
      } else {
        setView(null);
        setError(message);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRespond = async () => {
    if (!view || responseMessage.trim().length < 5) {
      setActionError("Describe what you changed (at least a few words).");
      return;
    }
    setActionBusy(true);
    setActionError(null);
    try {
      const updated = await respondToCorrections(
        view.referenceNumber,
        contact.trim(),
        responseMessage.trim(),
        responseDocs.map(({ key: _key, ...d }) => d),
      );
      setView(updated);
      setResponseMessage("");
      setResponseDocs([]);
      setActionNotice("Thanks — your response was sent and the application is back with the reviewer.");
    } catch (err) {
      setActionError(describeApiError(err).message);
    } finally {
      setActionBusy(false);
    }
  };

  const handleWithdraw = async () => {
    if (!view) return;
    setActionBusy(true);
    setActionError(null);
    try {
      setView(await withdrawManufacturerApplication(view.referenceNumber, contact.trim()));
      setConfirmWithdraw(false);
      setActionNotice("Your application has been withdrawn.");
    } catch (err) {
      setActionError(describeApiError(err).message);
    } finally {
      setActionBusy(false);
    }
  };

  const chip = view ? STATUS_CHIP[view.status] : null;

  return (
    <div className="manufacturer-track-page">
      <ManufacturerHero
        crumbs={[["For Manufacturers", "/manufacturers"], ["Application Tracking"]]}
        eyebrow="Seller application tracking"
        title="Track your seller application"
        lead="Enter your AS-MFR reference and the email or mobile you registered with to see verification status, the next action and your document history."
      />

      <section className="band tight">
        <div className="wrap">
          <form
            onSubmit={handleTrack}
            className="card"
            style={{ flexDirection: "row", gap: "16px", alignItems: "flex-end", flexWrap: "wrap", padding: "24px" }}
          >
            <div className="field" style={{ flex: "1 1 240px" }}>
              <label htmlFor="t-ref">Application reference <i>*</i></label>
              <input
                id="t-ref"
                className="input"
                required
                placeholder="e.g. AS-MFR-2026-0148"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                style={{ fontFamily: "monospace", fontWeight: 700, textTransform: "uppercase" }}
              />
            </div>
            <div className="field" style={{ flex: "1 1 240px" }}>
              <label htmlFor="t-contact">Registered email or mobile <i>*</i></label>
              <input
                id="t-contact"
                className="input"
                required
                placeholder="For verification"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ height: "46px" }}>
              {loading ? "Checking…" : "Track"} <Icon name="arrow" />
            </button>
          </form>

          <p className="muted" style={{ fontSize: "13px", marginTop: "10px" }}>
            Looking for a licensing case (AS-REG reference)? Use the <Link className="link" href="/services/track">licensing case tracker</Link>.
          </p>

          {error && (
            <div className="notice" style={{ marginTop: "20px" }} role="alert">
              <Icon name="info" />
              <span>{error}</span>
            </div>
          )}

          {view && chip && (
            <div style={{ marginTop: "28px" }}>
              {isSample && (
                <div className="notice" style={{ marginBottom: "20px" }}>
                  <Icon name="info" />
                  <span>Our servers are unreachable, so you’re seeing sample data for {SAMPLE_REFERENCE}. Actions are disabled.</span>
                </div>
              )}
              {actionNotice && (
                <div className="notice green" style={{ marginBottom: "20px" }} role="status">
                  <Icon name="check" />
                  <span>{actionNotice}</span>
                </div>
              )}

              <div className="case">
                {/* Left: overview & timeline */}
                <div className="card" style={{ padding: "28px", gap: "22px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", flexWrap: "wrap" }}>
                    <div>
                      <span className="muted" style={{ fontSize: "13px", fontFamily: "monospace" }}>
                        {view.referenceNumber}
                      </span>
                      <h2 style={{ fontSize: "24px", marginTop: "4px" }}>{view.businessName}</h2>
                      <span className="muted" style={{ fontSize: "14px" }}>
                        {REGISTRATION_ROLES.find((r) => r.id === view.registrationRole)?.title} ·{" "}
                        {SELLER_PLANS.find((p) => p.id === view.sellerPlan)?.title} plan · {view.state}
                      </span>
                    </div>
                    <span className={`chip ${chip.chip}`} style={{ fontWeight: 700 }}>
                      {chip.label}
                    </span>
                  </div>

                  <div className="kv">
                    <div>
                      <span>Submitted</span>
                      <b>{fmtDate(view.submittedAt)}</b>
                    </div>
                    <div>
                      <span>Last update</span>
                      <b>{fmtDate(view.updatedAt)}</b>
                    </div>
                    <div>
                      <span>Responsible</span>
                      <b>{view.responsibleParty}</b>
                    </div>
                    <div>
                      <span>Verification</span>
                      <b>Level {view.verificationLevel} of 4</b>
                    </div>
                  </div>

                  <div className="notice green">
                    <Icon name="info" />
                    <span>
                      <b>Next action:</b> {view.nextAction}
                    </span>
                  </div>

                  {view.correctionsRequested && (
                    <div className="card" style={{ background: "#fff8ec", borderColor: "#f3d9a4", gap: "8px", padding: "18px" }}>
                      <b>What the reviewer asked for</b>
                      <p style={{ whiteSpace: "pre-wrap" }}>{view.correctionsRequested}</p>
                    </div>
                  )}

                  {view.rejectionReason && (
                    <div className="card" style={{ background: "#fbe8e4", borderColor: "#f1c4bb", gap: "8px", padding: "18px" }}>
                      <b>Reason</b>
                      <p style={{ whiteSpace: "pre-wrap" }}>{view.rejectionReason}</p>
                    </div>
                  )}

                  <div>
                    <h3 style={{ fontSize: "18px", marginBottom: "16px" }}>Progress</h3>
                    <div className="timeline">
                      {view.stages.map((s, i) => (
                        <div key={s.key} className={`tl ${s.done ? "done" : s.current ? "now" : ""}`}>
                          <div className="dot">{s.done ? <Icon name="tick" /> : s.failed ? <Icon name="x" /> : i + 1}</div>
                          <div>
                            <b>{s.title}</b>
                            <span>{s.done ? "Complete" : s.current ? "In progress" : s.failed ? "Closed" : "Pending"}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 style={{ fontSize: "18px", marginBottom: "12px" }}>Verification levels</h3>
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {view.verificationLevels.map((l) => (
                        <span
                          key={l.level}
                          className={`chip ${l.state === "done" ? "" : l.state === "current" ? "amber" : l.state === "per-product" ? "blue" : "grey"}`}
                        >
                          {l.state === "done" && <Icon name="tick" />} Level {l.level} · {l.title}
                          {l.state === "per-product" ? " (per product)" : ""}
                        </span>
                      ))}
                    </div>
                  </div>

                  {view.events.length > 0 && (
                    <div>
                      <h3 style={{ fontSize: "18px", marginBottom: "12px" }}>Activity</h3>
                      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                        {view.events.map((ev, i) => (
                          <div key={i} style={{ background: "var(--mist)", borderRadius: "10px", padding: "12px 14px", fontSize: "13.5px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", gap: "10px", flexWrap: "wrap" }}>
                              <b>{ev.actorLabel || "AyurSetu"}</b>
                              <span className="muted" style={{ fontSize: "12px" }}>{fmtDateTime(ev.createdAt)}</span>
                            </div>
                            {ev.note && <div style={{ marginTop: "4px" }}>{ev.note}</div>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Right: documents & actions */}
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  <div className="card" style={{ padding: "24px", gap: "14px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <h3>Documents</h3>
                      <span className="chip grey">{view.documents.length} files</span>
                    </div>
                    <div className="tbl-wrap" style={{ border: "none" }}>
                      <table className="tbl" style={{ minWidth: 0 }}>
                        <tbody>
                          {view.documents.map((d) => (
                            <tr key={d.id}>
                              <td>
                                <strong style={{ fontSize: "13px" }}>{d.label}</strong>
                                <div className="muted" style={{ fontSize: "11.5px", overflowWrap: "anywhere" }}>
                                  {d.fileName} · v{d.version}
                                </div>
                                {d.rejectionReason && (
                                  <div style={{ fontSize: "11.5px", color: "var(--bad)" }}>{d.rejectionReason}</div>
                                )}
                              </td>
                              <td style={{ textAlign: "right" }}>
                                <span className={`chip ${DOCUMENT_STATUS_CHIP[d.status].chip}`} style={{ fontSize: "11px" }}>
                                  {DOCUMENT_STATUS_CHIP[d.status].label}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {view.missingRequiredDocuments.length > 0 && (
                      <p className="muted" style={{ fontSize: "12.5px" }}>
                        Still needed: {view.missingRequiredDocuments.join(", ")}
                      </p>
                    )}
                  </div>

                  {view.canRespond && !isSample && (
                    <div className="card" style={{ padding: "24px", gap: "14px" }}>
                      <h3>Respond to corrections</h3>
                      <div className="field">
                        <label htmlFor="t-msg">What did you change?</label>
                        <textarea
                          id="t-msg"
                          value={responseMessage}
                          onChange={(e) => setResponseMessage(e.target.value)}
                          placeholder="e.g. Uploaded the current rent agreement for the Pune facility."
                        />
                      </div>
                      <DocumentUploader documents={responseDocs} onChange={setResponseDocs} compact />
                      <button type="button" className="btn btn-primary" disabled={actionBusy} onClick={handleRespond}>
                        {actionBusy ? "Sending…" : "Send Response"} <Icon name="arrow" />
                      </button>
                    </div>
                  )}

                  {view.status === "APPROVED" && (
                    <div className="card" style={{ padding: "24px", gap: "12px" }}>
                      <h3>You’re verified</h3>
                      <p className="muted">Next, submit products for listing review or get help with a new licence.</p>
                      <Link className="btn btn-primary btn-sm" href="/manufacturers/regulatory-assistance" style={{ alignSelf: "flex-start" }}>
                        Regulatory Assistance
                      </Link>
                    </div>
                  )}

                  {view.needsLicensingSupport && view.status !== "REJECTED" && view.status !== "WITHDRAWN" && (
                    <div className="card" style={{ padding: "24px", gap: "12px" }}>
                      <h3>Licensing support</h3>
                      <p className="muted">You asked for help with licensing. A consultant will contact you, or you can request a quote now.</p>
                      <Link className="btn btn-outline btn-sm" href="/services/manufacturing-licence" style={{ alignSelf: "flex-start" }}>
                        Manufacturing Licence Assistance
                      </Link>
                    </div>
                  )}

                  {actionError && (
                    <div className="notice" role="alert">
                      <Icon name="info" />
                      <span>{actionError}</span>
                    </div>
                  )}

                  {view.canWithdraw && !isSample && (
                    <div style={{ textAlign: "right" }}>
                      {confirmWithdraw ? (
                        <div className="card" style={{ padding: "18px", gap: "10px", textAlign: "left" }}>
                          <b>Withdraw this application?</b>
                          <p className="muted" style={{ fontSize: "13px" }}>This can’t be undone. You can start a new registration later.</p>
                          <div style={{ display: "flex", gap: "10px" }}>
                            <button type="button" className="btn btn-outline btn-sm" onClick={() => setConfirmWithdraw(false)}>
                              Keep Application
                            </button>
                            <button type="button" className="btn btn-primary btn-sm" disabled={actionBusy} onClick={handleWithdraw}>
                              Withdraw
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button type="button" className="link" style={{ fontSize: "13px" }} onClick={() => setConfirmWithdraw(true)}>
                          Withdraw application
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
