"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getServiceBySlug, REGULATORY_SERVICES } from "@/lib/services-data";
import { Icon } from "@/components/shared/icons-sprite";
import { ConsultationModal } from "@/components/services/consultation-modal";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export default function SingleServicePage({ params }: ServicePageProps) {
  const resolvedParams = use(params);
  const service = getServiceBySlug(resolvedParams.slug);

  if (!service) {
    notFound();
  }

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [modalOpen, setModalOpen] = useState(false);

  const relatedServices = REGULATORY_SERVICES.filter((s) => s.id !== service.id).slice(0, 3);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="single-service-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="wrap">
          <div className="ph-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/services">AYUSH Services</Link>
              <span>/</span>
              <span aria-current="page">{service.title}</span>
            </nav>

            <span className="eyebrow">AYUSH Regulatory Services</span>
            <h1>{service.title}</h1>
            <p className="lead">{service.shortDescription}</p>

            <div style={{ display: "flex", gap: "16px", alignItems: "center", marginTop: "16px", flexWrap: "wrap" }}>
              <span className="chip" style={{ background: "var(--forest)", color: "#fff", padding: "6px 14px", fontSize: "13px" }}>
                Starting at ₹{service.price.toLocaleString("en-IN")} + GST
              </span>
              <span style={{ fontSize: "13px", color: "var(--muted)", display: "flex", alignItems: "center", gap: "6px" }}>
                <Icon name="clock" /> Timeline: {service.time}
              </span>
              <span style={{ fontSize: "13px", color: "var(--muted)", display: "flex", alignItems: "center", gap: "6px" }}>
                <Icon name="shield" /> {service.statutoryRule}
              </span>
            </div>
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
                <Icon name={service.icon} style={{ width: "42px", height: "42px", color: "var(--gold)" }} />
              </div>
              <h3 style={{ fontSize: "20px", fontWeight: "700", color: "#fff" }}>
                {service.title}
              </h3>
              <p style={{ fontSize: "13px", opacity: 0.85, marginTop: "6px", maxWidth: "280px" }}>
                Assigned Senior Regulatory Consultant &amp; Vaidya Review.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="band">
        <div
          className="wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 380px",
            gap: "48px",
            alignItems: "start",
          }}
          id="svcGrid"
        >
          {/* Left Column: Monograph & Checklists */}
          <div style={{ display: "flex", flexDirection: "column", gap: "40px", minWidth: 0 }}>
            {/* Overview */}
            <div>
              <h2>Overview</h2>
              <p className="lead" style={{ marginTop: "12px", lineHeight: "1.7" }}>
                {service.overview}
              </p>
            </div>

            {/* What's Included */}
            <div>
              <h2>What&apos;s included</h2>
              <ul className="ilist two" style={{ marginTop: "18px" }}>
                {service.inclusions.map((item, idx) => (
                  <li key={idx}>
                    <Icon name="check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Documents You'll Need */}
            <div>
              <h2>Documents you&apos;ll need</h2>
              <p className="muted" style={{ margin: "8px 0 16px" }}>
                Your final checklist depends on the exact product category and state licensing rules. Upload these to start your case.
              </p>

              <div className="tbl-wrap">
                <table className="tbl" style={{ minWidth: 0 }}>
                  <thead>
                    <tr>
                      <th>Document</th>
                      <th>Requirement Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {service.documents.map((doc, idx) => (
                      <tr key={idx}>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <Icon name="doc" />
                            <span>{doc.name}</span>
                          </div>
                        </td>
                        <td>
                          <span className={`chip ${doc.required ? "amber" : "grey"}`}>
                            {doc.required ? "Mandatory" : "If applicable"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Typical Timeline */}
            <div>
              <h2>Typical timeline</h2>
              <div className="timeline" style={{ marginTop: "20px" }}>
                {[
                  ["Phase 1: Week 1", "Product classification review, checklist generation and gap analysis"],
                  ["Phase 2: Week 1–2", "Document collection, technical staffing vetting, and formulation validation"],
                  ["Phase 3: Week 2–4", "Statutory application dossier drafting, verification, and SLA filing"],
                  ["Phase 4: Post-Submission", "Authority query handling, mock inspection review, and license grant"],
                ].map(([phase, desc], idx) => (
                  <div key={idx} className="tl">
                    <div className="dot">
                      <Icon name="clock" />
                    </div>
                    <div>
                      <b>{phase}</b>
                      <span>{desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Frequently Asked Questions */}
            <div>
              <h2>Frequently asked questions</h2>
              <div style={{ marginTop: "18px", display: "flex", flexDirection: "column", gap: "8px" }}>
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="card"
                      style={{ padding: "16px 20px", cursor: "pointer", transition: "all 0.15s ease" }}
                      onClick={() => toggleFaq(idx)}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <h4 style={{ fontSize: "15px", fontWeight: "700", color: "var(--ink)", margin: 0 }}>
                          {faq.q}
                        </h4>
                        <Icon
                          name="down"
                          style={{
                            width: "16px",
                            height: "16px",
                            transform: isOpen ? "rotate(180deg)" : "none",
                            transition: "transform 0.2s ease",
                          }}
                        />
                      </div>
                      {isOpen && (
                        <p className="muted" style={{ marginTop: "10px", fontSize: "13.5px", lineHeight: "1.6" }}>
                          {faq.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Quotation Sidebar */}
          <aside
            className="card"
            style={{
              position: "sticky",
              top: "140px",
              border: "2px solid var(--sage)",
              gap: "16px",
              padding: "28px",
            }}
          >
            <span className="chip" style={{ alignSelf: "flex-start", background: "var(--cream)", color: "var(--forest)", fontWeight: "700" }}>
              Starting Retainer Fee
            </span>

            <div className="plan">
              <div className="amt" style={{ fontSize: "32px", fontWeight: "700", color: "var(--forest)" }}>
                ₹{service.price.toLocaleString("en-IN")}{" "}
                <small style={{ fontSize: "13px", fontWeight: "400", color: "var(--muted)" }}>+ 18% GST</small>
              </div>
            </div>

            <p className="muted" style={{ fontSize: "12.5px", lineHeight: "1.5" }}>
              Official government treasury fees and analytical laboratory charges are charged separately per applicable state schedules.
            </p>

            <ul className="ilist" style={{ margin: "8px 0" }}>
              <li>
                <Icon name="clock" />
                <span>Timeline: {service.time}</span>
              </li>
              <li>
                <Icon name="user" />
                <span>Dedicated Named Consultant</span>
              </li>
              <li>
                <Icon name="chart" />
                <span>Online Milestone Tracking</span>
              </li>
              <li>
                <Icon name="lock" />
                <span>Private Document Vault</span>
              </li>
            </ul>

            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={() => setModalOpen(true)}
            >
              Request Formal Quotation <Icon name="arrow" />
            </button>

            <a
              className="btn btn-outline btn-block"
              href="tel:+919876543210"
              style={{ textAlign: "center" }}
            >
              <Icon name="phone" /> Talk to an Expert
            </a>
          </aside>
        </div>
      </section>

      {/* Related Services */}
      <section className="band bg-mist">
        <div className="wrap">
          <div className="sec-head">
            <h2>Related AYUSH services</h2>
            <Link className="link" href="/services">
              All services <Icon name="arrow" />
            </Link>
          </div>

          <div className="grid3">
            {relatedServices.map((r) => (
              <Link
                key={r.id}
                className="card hover"
                href={`/services/${r.slug}`}
                style={{ textDecoration: "none" }}
              >
                <div className="ibox">
                  <Icon name={r.icon} />
                </div>
                <h3>{r.title}</h3>
                <p>{r.shortDescription}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedService={service.slug}
      />
    </div>
  );
}

