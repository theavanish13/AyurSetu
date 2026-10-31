"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { ManufacturerHero } from "@/components/manufacturers/manufacturer-hero";
import { ConsultationModal } from "@/components/services/consultation-modal";
import { FaqAccordion } from "@/components/manufacturers/faq-accordion";
import { getServiceBySlug } from "@/lib/services-data";
import { MANUFACTURER_LICENSING_PATHS } from "@/lib/manufacturers-data";

const JOURNEY: Array<[title: string, description: string]> = [
  ["Register as a seller", "Create your account and submit business details — licence optional at this stage."],
  ["Classification & checklist", "A consultant confirms the pathway and sends a category-specific document list."],
  ["Application preparation", "We draft and review the dossier, premises and staffing records with you."],
  ["Submission & queries", "Filed through the official channel; every reference and authority query is logged."],
  ["Licence granted", "Your licence is added to your seller profile and verified automatically."],
  ["List and sell", "Submit products for listing review and start selling retail and wholesale."],
];

const ASSISTANCE_FAQS: Array<[string, string]> = [
  [
    "Do I need a licence before registering as a seller?",
    "No. You can register and get business-verified first. Product listings are only published once the licence or registration that applies to that product is in place.",
  ],
  [
    "Is the consultancy fee the same as the government fee?",
    "No. Consultancy fees cover our preparation and tracking work. Statutory fees are paid to the authority and shown separately on your quotation.",
  ],
  [
    "Can AyurSetu guarantee approval?",
    "No. Licences are issued only by the relevant State Licensing Authority. We prepare complete, accurate applications and respond to queries quickly, which is what keeps cases moving.",
  ],
  [
    "Will my licensing case and seller account be linked?",
    "Yes, when you use the same email. Licence details from a completed case are attached to your seller profile so you don’t upload them twice.",
  ],
];

export default function RegulatoryAssistancePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalService, setModalService] = useState<string | undefined>(undefined);

  const openConsultation = (slug?: string) => {
    setModalService(slug);
    setModalOpen(true);
  };

  return (
    <div className="manufacturer-assistance-page">
      <ManufacturerHero
        crumbs={[["For Manufacturers", "/manufacturers"], ["Regulatory Assistance"]]}
        eyebrow="Regulatory assistance for sellers"
        title="Get licensed, then start selling"
        lead="Most products on AyurSetu need an AYUSH, FSSAI or cosmetic licence before they can be listed. Tell us where you are and a consultant will take it from there."
        image="/images/products/svc_reg.webp"
      >
        <button type="button" className="btn btn-primary" onClick={() => openConsultation()}>
          Book a Consultation <Icon name="arrow" />
        </button>
        <Link className="btn btn-outline" href="/services/classification-checker">
          Check My Product Category
        </Link>
      </ManufacturerHero>

      {/* Paths */}
      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Where are you starting from?</h2>
              <p>Pick the situation closest to yours. Each service has a fixed starting fee and a named consultant.</p>
            </div>
            <Link className="btn btn-outline btn-sm" href="/services">
              All AYUSH Services <Icon name="arrow" />
            </Link>
          </div>

          <div className="grid3">
            {MANUFACTURER_LICENSING_PATHS.map((p) => {
              const svc = getServiceBySlug(p.serviceSlug);
              return (
                <div key={p.serviceSlug} className="card hover svc-card" style={{ display: "flex", flexDirection: "column" }}>
                  <div className="ibox">
                    <Icon name={p.icon} />
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.whoFor}</p>
                  {svc && (
                    <div className="meta">
                      <span>
                        {svc.title} · From <b>₹{svc.price.toLocaleString("en-IN")}</b>
                      </span>
                      <span>
                        <Icon name="clock" /> {svc.time}
                      </span>
                    </div>
                  )}
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "14px" }}>
                    <Link className="btn btn-outline btn-sm" href={`/services/${p.serviceSlug}`}>
                      Details
                    </Link>
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => openConsultation(p.serviceSlug)}>
                      Request Quote
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="band bg-mist">
        <div className="wrap grid2" style={{ alignItems: "start" }}>
          <div>
            <h2>From registration to first listing</h2>
            <p className="muted" style={{ margin: "8px 0 28px" }}>
              Seller registration and licensing run side by side. You don’t have to wait for one to start the other.
            </p>
            <div className="timeline">
              {JOURNEY.map(([t, d], k) => (
                <div key={t} className="tl">
                  <div className="dot">{k + 1}</div>
                  <div>
                    <b>{t}</b>
                    <span>{d}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div className="card" style={{ gap: "12px" }}>
              <div className="ibox">
                <Icon name="factory" />
              </div>
              <h3>Not registered yet?</h3>
              <p className="muted">
                Register your business now and choose “Not licensed yet”. We’ll flag your account for licensing support automatically.
              </p>
              <Link className="btn btn-primary btn-sm" href="/manufacturers/register" style={{ alignSelf: "flex-start" }}>
                Start Registration <Icon name="arrow" />
              </Link>
            </div>

            <div className="card" style={{ gap: "12px" }}>
              <div className="ibox">
                <Icon name="chart" />
              </div>
              <h3>Already have a case or application?</h3>
              <p className="muted">Licensing cases and seller applications have separate trackers.</p>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <Link className="btn btn-outline btn-sm" href="/services/track">
                  Track Licensing Case
                </Link>
                <Link className="btn btn-outline btn-sm" href="/manufacturers/track">
                  Track Seller Application
                </Link>
              </div>
            </div>

            <div className="notice">
              <Icon name="info" />
              <span>
                AyurSetu is an independent regulatory consultancy. Licences and approvals are issued only by the relevant authorities, and outcomes are never guaranteed.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="band tight">
        <div className="wrap" style={{ maxWidth: "860px" }}>
          <h2 style={{ marginBottom: "20px" }}>Licensing questions from sellers</h2>
          <FaqAccordion items={ASSISTANCE_FAQS} />
        </div>
      </section>

      <section className="cta-band" style={{ background: "var(--forest)", color: "#fff", padding: "64px 0", textAlign: "center" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <h2 style={{ fontSize: "32px", color: "#fff" }}>Talk to a regulatory consultant</h2>
          <p style={{ maxWidth: "600px", opacity: 0.9, fontSize: "15px", lineHeight: "1.6" }}>
            Share your product and facility details. We reply within one working day with the pathway and a fee estimate.
          </p>
          <button type="button" className="btn btn-light" onClick={() => openConsultation()}>
            Book a Consultation <Icon name="arrow" />
          </button>
        </div>
      </section>

      <ConsultationModal
        // Remount so the preselected service is picked up each time the modal opens.
        key={modalService || "general"}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedService={modalService}
        prefilledNotes="Enquiry from For Manufacturers › Regulatory Assistance"
      />
    </div>
  );
}
