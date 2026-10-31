"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { SAMPLE_TRACKING_CASES, TrackingCaseDetail } from "@/lib/services-data";
import { Icon } from "@/components/shared/icons-sprite";
import { ConsultationModal } from "@/components/services/consultation-modal";

interface TrackPageProps {
  searchParams?: Promise<{ ref?: string }>;
}

export default function TrackApplicationPage({ searchParams }: TrackPageProps) {
  const resolvedSearchParams = searchParams ? use(searchParams) : undefined;
  const initialRef = resolvedSearchParams?.ref || "AS-REG-2026-0312";

  const [caseRef, setCaseRef] = useState(initialRef);
  const [mobileOrEmail, setMobileOrEmail] = useState("");
  const [activeCase, setActiveCase] = useState<TrackingCaseDetail | null>(
    SAMPLE_TRACKING_CASES[initialRef] || SAMPLE_TRACKING_CASES["AS-REG-2026-0312"],
  );
  const [modalOpen, setModalOpen] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  useEffect(() => {
    if (resolvedSearchParams?.ref) {
      const match = SAMPLE_TRACKING_CASES[resolvedSearchParams.ref];
      if (match) {
        setCaseRef(resolvedSearchParams.ref);
        setActiveCase(match);
      }
    }
  }, [resolvedSearchParams?.ref]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = caseRef.trim().toUpperCase();
    const found =
      SAMPLE_TRACKING_CASES[clean] ||
      SAMPLE_TRACKING_CASES["AS-REG-2026-0312"];

    setActiveCase(found);
    setUploadSuccess(false);
  };

  const handleSelectSample = (refId: string) => {
    setCaseRef(refId);
    setActiveCase(SAMPLE_TRACKING_CASES[refId]);
    setUploadSuccess(false);
  };

  return (
    <div className="track-application-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="wrap">
          <div className="ph-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/services">AYUSH Services</Link>
              <span>/</span>
              <span aria-current="page">Track Application</span>
            </nav>

            <span className="eyebrow">Case Tracking &amp; Dossier Vault</span>
            <h1>Track your application</h1>
            <p className="lead">
              Enter your case reference to see real-time statutory milestones, SLA review stages, assigned consultant communications, and versioned document history.
            </p>
          </div>

          <div className="ph-img">
            <div
              style={{
                width: "100%",
                aspectRatio: "4/3",
                borderRadius: "20px",
                background: "linear-gradient(135deg, var(--forest) 0%, #1e3a29 100%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                padding: "32px",
                textAlign: "center",
                boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
              }}
            >
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "20px",
                  background: "rgba(255,255,255,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px",
                }}
              >
                <Icon name="chart" style={{ width: "42px", height: "42px", color: "var(--gold)" }} />
              </div>
              <h3 style={{ fontSize: "20px", fontWeight: "700", color: "#fff" }}>
                Real-Time SLA Pipeline
              </h3>
              <p style={{ fontSize: "13px", opacity: 0.85, marginTop: "6px", maxWidth: "280px" }}>
                Every official query, reference number, and hearing date is logged here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar Section */}
      <section className="band tight">
        <div className="wrap">
          <form
            onSubmit={handleSearch}
            className="card"
            style={{
              padding: "24px",
              display: "flex",
              flexDirection: "row",
              gap: "16px",
              alignItems: "flex-end",
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: "1 1 240px" }}>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px" }}>
                Case Reference Number *
              </label>
              <input
                type="text"
                required
                value={caseRef}
                onChange={(e) => setCaseRef(e.target.value)}
                placeholder="e.g. AS-REG-2026-0312"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  border: "1px solid var(--line)",
                  fontFamily: "monospace",
                  fontWeight: "700",
                }}
              />
            </div>

            <div style={{ flex: "1 1 240px" }}>
              <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px" }}>
                Registered Mobile or Email
              </label>
              <input
                type="text"
                value={mobileOrEmail}
                onChange={(e) => setMobileOrEmail(e.target.value)}
                placeholder="For security verification"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  border: "1px solid var(--line)",
                }}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ height: "42px" }}>
              Track Case <Icon name="arrow" />
            </button>
          </form>

          {/* Quick Select Demo Cases */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "12px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "12px", color: "var(--muted)", fontWeight: "600" }}>
              Quick preview sample cases:
            </span>
            {Object.keys(SAMPLE_TRACKING_CASES).map((refKey) => (
              <button
                key={refKey}
                type="button"
                onClick={() => handleSelectSample(refKey)}
                style={{
                  fontSize: "12px",
                  padding: "4px 10px",
                  borderRadius: "6px",
                  border: caseRef === refKey ? "1px solid var(--forest)" : "1px solid var(--line)",
                  background: caseRef === refKey ? "var(--cream)" : "#fff",
                  color: caseRef === refKey ? "var(--forest)" : "var(--ink)",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                {refKey}
              </button>
            ))}
          </div>

          {/* Active Case Viewer */}
          {activeCase && (
            <div style={{ marginTop: "32px" }}>
              <div className="notice green" style={{ marginBottom: "20px" }}>
                <Icon name="info" />
                <span>
                  Active case dossier retrieved. Live sync with State Licensing Authority gateway.
                </span>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 380px",
                  gap: "32px",
                  alignItems: "start",
                }}
              >
                {/* Left Column: Timeline & Overview */}
                <div className="card" style={{ padding: "32px", gap: "24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
                    <div>
                      <span className="muted" style={{ fontSize: "13px", fontFamily: "monospace" }}>
                        {activeCase.id} • App No: {activeCase.applicationNumber}
                      </span>
                      <h2 style={{ fontSize: "24px", marginTop: "4px" }}>{activeCase.serviceTitle}</h2>
                      <span className="muted" style={{ fontSize: "14px" }}>
                        {activeCase.org} • {activeCase.slaAuthority}
                      </span>
                    </div>

                    <span className={`chip ${activeCase.statusChipClass}`} style={{ fontWeight: "700" }}>
                      {activeCase.status}
                    </span>
                  </div>

                  {/* Key-Value Matrix */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))",
                      gap: "16px",
                      padding: "16px",
                      borderRadius: "12px",
                      background: "var(--mist)",
                      border: "1px solid var(--line)",
                    }}
                  >
                    <div>
                      <span className="muted" style={{ fontSize: "11px", display: "block" }}>
                        Assigned Consultant
                      </span>
                      <strong style={{ fontSize: "13px", color: "var(--ink)" }}>{activeCase.officer}</strong>
                    </div>
                    <div>
                      <span className="muted" style={{ fontSize: "11px", display: "block" }}>
                        Next Action
                      </span>
                      <strong style={{ fontSize: "13px", color: "var(--forest)" }}>{activeCase.nextAction}</strong>
                    </div>
                    <div>
                      <span className="muted" style={{ fontSize: "11px", display: "block" }}>
                        Action Responsible
                      </span>
                      <strong style={{ fontSize: "13px", color: "var(--ink)" }}>{activeCase.responsible}</strong>
                    </div>
                    <div>
                      <span className="muted" style={{ fontSize: "11px", display: "block" }}>
                        Target SLA Deadline
                      </span>
                      <strong style={{ fontSize: "13px", color: "var(--ink)" }}>{activeCase.dueDate}</strong>
                    </div>
                  </div>

                  {/* Milestone Timeline */}
                  <div>
                    <h3 style={{ fontSize: "18px", marginBottom: "16px" }}>Statutory Milestones</h3>
                    <div className="timeline">
                      {activeCase.timeline.map((step, idx) => (
                        <div key={idx} className={`tl ${step.done ? "done" : step.isCurrent ? "now" : ""}`}>
                          <div className="dot">
                            {step.done ? <Icon name="check" /> : idx + 1}
                          </div>
                          <div>
                            <b>{step.step}</b>
                            <span>
                              {step.description} {step.date ? `• ${step.date}` : ""}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Document Vault & Communications */}
                <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                  {/* Documents Vault */}
                  <div className="card" style={{ padding: "24px", gap: "16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <h3>Document Vault</h3>
                      <span className="chip grey">{activeCase.documents.length} files</span>
                    </div>

                    <div className="tbl-wrap" style={{ border: "none" }}>
                      <table className="tbl" style={{ minWidth: 0 }}>
                        <tbody>
                          {activeCase.documents.map((doc, idx) => (
                            <tr key={idx}>
                              <td>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                  <Icon name="doc" />
                                  <div>
                                    <strong style={{ fontSize: "13px", color: "var(--ink)" }}>{doc.name}</strong>
                                    <div className="muted" style={{ fontSize: "11px" }}>
                                      Version {doc.version}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td style={{ textAlign: "right" }}>
                                <span className={`chip ${doc.statusClass}`} style={{ fontSize: "11px" }}>
                                  {doc.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Upload revised file dropzone */}
                    <div
                      onClick={() => setUploadSuccess(!uploadSuccess)}
                      style={{
                        border: "2px dashed var(--line)",
                        borderRadius: "10px",
                        padding: "16px",
                        textAlign: "center",
                        cursor: "pointer",
                        background: uploadSuccess ? "var(--cream)" : "var(--mist)",
                      }}
                    >
                      <Icon name="upload" style={{ width: "22px", height: "22px", color: "var(--muted)" }} />
                      <div style={{ fontSize: "12px", fontWeight: "700", marginTop: "4px" }}>
                        {uploadSuccess ? "Uploaded v4_Artwork_Revised.pdf" : "Upload Revised File"}
                      </div>
                      <div className="muted" style={{ fontSize: "11px" }}>
                        Click to stage corrected artwork for your consultant.
                      </div>
                    </div>
                  </div>

                  {/* Latest Message Card */}
                  <div className="card" style={{ padding: "24px", gap: "12px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <h3>Consultant Notes</h3>
                      <span className="muted" style={{ fontSize: "12px" }}>
                        {activeCase.latestMessage.date}
                      </span>
                    </div>

                    <div style={{ fontSize: "13px", color: "var(--ink)", lineHeight: "1.6", background: "var(--mist)", padding: "12px", borderRadius: "8px" }}>
                      <strong style={{ color: "var(--forest)", display: "block", marginBottom: "4px" }}>
                        {activeCase.latestMessage.sender}
                      </strong>
                      {activeCase.latestMessage.content}
                    </div>

                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      style={{ alignSelf: "flex-start", marginTop: "6px" }}
                      onClick={() => setModalOpen(true)}
                    >
                      <Icon name="chat" /> Reply to Consultant
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedService={activeCase?.serviceSlug || "manufacturing-licence"}
        prefilledNotes={activeCase ? `Regarding Case Ref: ${activeCase.id} (${activeCase.serviceTitle})` : undefined}
      />
    </div>
  );
}

