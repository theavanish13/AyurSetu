import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/shared/icons-sprite";
import { ManufacturerHero } from "@/components/manufacturers/manufacturer-hero";
import { FaqAccordion } from "@/components/manufacturers/faq-accordion";
import {
  ONBOARDING_STEPS,
  SELLER_BENEFITS,
  SELLER_FAQS,
  SELLER_PLANS,
  VERIFICATION_LEVELS,
} from "@/lib/manufacturers-data";

export const metadata: Metadata = {
  title: "Sell on AyurSetu | For Manufacturers & Brand Owners",
  description:
    "Licensing support, a secure document vault, application tracking and retail plus B2B sales for Ayurvedic manufacturers and brand owners.",
};

export default function BecomeASellerPage() {
  return (
    <div className="manufacturers-page">
      <ManufacturerHero
        crumbs={[["For Manufacturers"]]}
        eyebrow="For manufacturers & brand owners"
        title="Sell on AyurSetu, with compliance built in"
        lead="Get licensing support, keep your documents in a secure vault, track applications, and sell to customers and distributors across India from one account."
        image="/images/products/svc_mkt.webp"
        warm
      >
        <Link className="btn btn-primary" href="/manufacturers/register">
          Register as Manufacturer <Icon name="arrow" />
        </Link>
        <Link className="btn btn-outline" href="/manufacturers/regulatory-assistance">
          Need a licence first?
        </Link>
      </ManufacturerHero>

      {/* Why sell */}
      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Why sell with AyurSetu</h2>
              <p>One account for compliance and commerce. Your business details carry over from consultancy to product listing.</p>
            </div>
          </div>
          <div className="grid4">
            {SELLER_BENEFITS.map(([icon, title, description]) => (
              <div key={title} className="card">
                <div className="ibox">
                  <Icon name={icon} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Onboarding steps */}
      <section className="band bg-mist">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>How onboarding works</h2>
              <p>Most sellers finish registration in about 15 minutes. Verification usually takes 2–3 working days.</p>
            </div>
            <Link className="btn btn-primary btn-sm" href="/manufacturers/register">
              Start Registration <Icon name="arrow" />
            </Link>
          </div>
          <div className="steps s5">
            {ONBOARDING_STEPS.map(([icon, title, description]) => (
              <div key={title} className="step">
                <div className="si">
                  <Icon name={icon} />
                </div>
                <b>{title}</b>
                <span>{description}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verification levels */}
      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Four levels of verification</h2>
              <p>A verified business does not mean every product is approved. Each product is reviewed on its own.</p>
            </div>
          </div>
          <div className="grid4">
            {VERIFICATION_LEVELS.map((lvl, k) => (
              <div key={lvl.title} className="card">
                <span className={`chip ${lvl.chip}`} style={{ alignSelf: "flex-start" }}>
                  Level {k + 1}
                </span>
                <div className="ibox">
                  <Icon name={lvl.icon} />
                </div>
                <h3>{lvl.title} verification</h3>
                <p>{lvl.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="band bg-cream">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Seller plans</h2>
              <p>
                Start free. Upgrade when you need more listings or wholesale leads. Marketplace commission applies to sales as per the seller agreement.
              </p>
            </div>
          </div>
          <div className="grid3">
            {SELLER_PLANS.map((plan) => (
              <div key={plan.id} className={`card plan ${plan.popular ? "pop" : ""}`}>
                {plan.popular && <span className="tagline">Most popular</span>}
                <h3>{plan.title}</h3>
                <div className="amt">
                  {plan.price} {plan.perMonth && <small>/ month</small>}
                </div>
                <p>{plan.description}</p>
                <ul className="ilist" style={{ margin: "8px 0 14px" }}>
                  {plan.features.map((f) => (
                    <li key={f}>
                      <Icon name="check" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  className={`btn ${plan.popular ? "btn-primary" : "btn-outline"} btn-block`}
                  href={`/manufacturers/register?plan=${plan.id.toLowerCase()}`}
                  style={{ marginTop: "auto" }}
                >
                  Choose {plan.title}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Already applied */}
      <section className="band tight">
        <div className="wrap">
          <div className="card" style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: "20px", flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
              <div className="ibox">
                <Icon name="chart" />
              </div>
              <div>
                <h3>Already applied?</h3>
                <p className="muted">Check your verification status, respond to corrections and see your document history.</p>
              </div>
            </div>
            <Link className="btn btn-outline" href="/manufacturers/track">
              Track Application <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="band tight bg-mist">
        <div className="wrap" style={{ maxWidth: "860px" }}>
          <h2 style={{ marginBottom: "20px" }}>Seller FAQs</h2>
          <FaqAccordion items={SELLER_FAQS} />
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band" style={{ background: "var(--forest)", color: "#fff", padding: "64px 0", textAlign: "center" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <h2 style={{ fontSize: "32px", color: "#fff" }}>Ready to list your range?</h2>
          <p style={{ maxWidth: "600px", opacity: 0.9, fontSize: "15px", lineHeight: "1.6" }}>
            Keep your PAN, GSTIN and licence copies ready. Registration takes about 15 minutes.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
            <Link className="btn btn-light" href="/manufacturers/register">
              Start Registration <Icon name="arrow" />
            </Link>
            <Link className="btn btn-ghost-light" href="/manufacturers/regulatory-assistance">
              Regulatory Assistance
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
