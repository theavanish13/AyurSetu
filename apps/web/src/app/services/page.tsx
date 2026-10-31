"use client";

import React, { useState } from "react";
import Link from "next/link";
import { REGULATORY_SERVICES } from "@/lib/services-data";
import { STATUS_LIST } from "@/lib/prototype-data";
import { Icon } from "@/components/shared/icons-sprite";
import { FeeEstimator } from "@/components/services/fee-estimator";
import { ConsultationModal } from "@/components/services/consultation-modal";

export default function ServicesHubPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState<string | undefined>(undefined);
  const [modalNotes, setModalNotes] = useState<string | undefined>(undefined);

  const openConsultation = (serviceSlug?: string, notes?: string) => {
    setModalService(serviceSlug);
    setModalNotes(notes);
    setModalOpen(true);
  };

  return (
    <div className="services-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="wrap">
          <div className="ph-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span aria-current="page">AYUSH Services</span>
            </nav>

            <span className="eyebrow">AYUSH Regulatory Services</span>
            <h1>Licensing and compliance, handled by specialists</h1>
            <p className="lead">
              We guide manufacturers and brand owners through classification, documentation, testing coordination and submission through the appropriate official channels.
            </p>

            <div className="btns">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => openConsultation()}
              >
                Book a Consultation <Icon name="arrow" />
              </button>
              <a className="btn btn-outline" href="#services-estimate">
                Estimate Your Fee
              </a>
            </div>
          </div>

          <div className="ph-img">
            {/* Visual Decorative Icon Shield */}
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
                <Icon name="doccheck" style={{ width: "42px", height: "42px", color: "var(--gold)" }} />
              </div>
              <h3 style={{ fontSize: "20px", fontWeight: "700", color: "#fff" }}>
                Statutory Compliance Vault
              </h3>
              <p style={{ fontSize: "13px", opacity: 0.85, marginTop: "6px", maxWidth: "280px" }}>
                100% verifiable dossiers filed across State Licensing Authorities (SLA).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Our services</h2>
              <p>Fixed starting fees, a named consultant and a dashboard that shows where your case stands.</p>
            </div>
          </div>

          <div className="grid3">
            {REGULATORY_SERVICES.map((s) => (
              <Link
                key={s.id}
                className="card hover svc-card"
                href={`/services/${s.slug}`}
                style={{ display: "flex", flexDirection: "column", textDecoration: "none" }}
              >
                <div className="ibox">
                  <Icon name={s.icon} />
                </div>
                <h3>{s.title}</h3>
                <p>{s.shortDescription}</p>

                <div className="meta" style={{ marginTop: "auto", paddingTop: "14px" }}>
                  <span>
                    From <b>₹{s.price.toLocaleString("en-IN")}</b>
                  </span>
                  <span>
                    <Icon name="clock" /> {s.time}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Classification Section */}
      <section className="band bg-mist">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Classification comes first</h2>
              <p>
                Not every herbal product follows the same pathway. We confirm the legal category from formulation, intended use and claims before accepting a licensing case.
              </p>
            </div>
            <Link className="btn btn-primary btn-sm" href="/services/classification-checker">
              <Icon name="scale" /> Try the Classification Checker
            </Link>
          </div>

          <div className="pathway">
            <div className="card">
              <div className="ibox">
                <Icon name="flask" />
              </div>
              <h3>Ayurvedic drug</h3>
              <p>ASU drug licensing (Form 25D/25E) and classical pharmacopoeial requirements apply.</p>
            </div>

            <div className="card">
              <div className="ibox">
                <Icon name="leaf" />
              </div>
              <h3>Health supplement</h3>
              <p>Assessed under the applicable FSSAI 2016 nutraceutical food framework.</p>
            </div>

            <div className="card">
              <div className="ibox">
                <Icon name="heart" />
              </div>
              <h3>Cosmetic or personal care</h3>
              <p>Assessed under the cosmetics regulatory pathway (Form 32) without medical claims.</p>
            </div>

            <div className="card">
              <div className="ibox">
                <Icon name="info" />
              </div>
              <h3>Other or unclear</h3>
              <p>Escalated to a regulatory specialist for formulation scrutiny before work begins.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Lifecycle & Tracking Section */}
      <section className="band">
        <div className="wrap grid2" style={{ alignItems: "start" }}>
          <div>
            <h2>How a case moves</h2>
            <p className="muted" style={{ margin: "8px 0 28px" }}>
              Every case has a next action, a responsible person and a due date. You see each change on your dashboard.
            </p>

            <div className="timeline">
              {[
                ["Enquiry & product details", "Share your business and formulation details."],
                ["Classification review", "We confirm the applicable statutory pathway."],
                ["Checklist & assessment", "A category-specific document list; we flag gaps."],
                ["Quotation & authorisation", "Clear scope and treasury fees before work starts."],
                ["Preparation", "Your dedicated consultant prepares and reviews the dossier."],
                ["Submission & tracking", "Filed through the official SLA process; references and queries recorded."],
              ].map(([t, d], k) => (
                <div key={k} className="tl">
                  <div className="dot">{k + 1}</div>
                  <div>
                    <b>{t}</b>
                    <span>{d}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ gap: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3>Case statuses you will see</h3>
              <Link className="link" href="/services/track" style={{ fontSize: "13px", fontWeight: "600" }}>
                Track Your Application &rarr;
              </Link>
            </div>
            <p className="muted" style={{ fontSize: "13px" }}>
              Status labels on your dashboard, from first enquiry to state license grant.
            </p>

            <div className="statuses" style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {STATUS_LIST.map(([s], k) => (
                <span
                  key={s}
                  className={`chip ${k < 2 ? "blue" : k < 6 ? "amber" : k < 8 ? "" : k === 8 ? "red" : ""}`}
                >
                  {s}
                </span>
              ))}
              <span className="chip grey">On hold / withdrawn</span>
            </div>

            <div className="notice" style={{ marginTop: "8px" }}>
              <Icon name="info" />
              <span>
                AyurSetu is an independent regulatory consultancy. Licences and approvals are issued only by the relevant State Licensing Authorities (SLA), and we do not guarantee outcomes. Submissions strictly follow official statutory channels.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Fee Estimator */}
      <section className="band bg-mist">
        <div className="wrap">
          <FeeEstimator
            onRequestQuote={(summary, total) => {
              openConsultation(
                undefined,
                `Estimated Quote: ${summary} — Estimated Total: ₹${total.toLocaleString("en-IN")}`,
              );
            }}
          />
        </div>
      </section>

      {/* CTA Band */}
      <section className="cta-band" style={{ background: "var(--forest)", color: "#fff", padding: "64px 0", textAlign: "center" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <h2 style={{ fontSize: "32px", color: "#fff" }}>Ready to start your licensing journey?</h2>
          <p style={{ maxWidth: "600px", opacity: 0.9, fontSize: "15px", lineHeight: "1.6" }}>
            Tell us about your product. A regulatory consultant will review your query and reply within one working day.
          </p>
          <button
            type="button"
            className="btn btn-light"
            style={{ marginTop: "8px" }}
            onClick={() => openConsultation()}
          >
            Book a Consultation <Icon name="arrow" />
          </button>
        </div>
      </section>

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedService={modalService}
        prefilledNotes={modalNotes}
      />
    </div>
  );
}

