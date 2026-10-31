import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/shared/icons-sprite";
import { ManufacturerHero } from "@/components/manufacturers/manufacturer-hero";

export const metadata: Metadata = {
  title: "About AyurSetu | A bridge between tradition and compliance",
  description:
    "AyurSetu connects authentic Ayurvedic makers with the regulations that protect consumers and the buyers who value quality.",
};

const STATS: Array<[value: string, label: string]> = [
  ["500+", "Products"],
  ["200+", "Verified brands"],
  ["50+", "Licensing projects"],
  ["10,000+", "Customers"],
];

const PRINCIPLES: Array<[icon: string, title: string, description: string]> = [
  ["scale", "Classification first", "We confirm the legal category before taking on a case or a listing."],
  ["lock", "Private by default", "Documents are stored privately and shared only with people on your case."],
  ["info", "No promises we can’t keep", "Authorities decide approvals. We never guarantee outcomes."],
  ["shield", "Claims checked", "Listings with unsupported treatment claims are held for review."],
];

const TEAMS: Array<[icon: string, title: string, description: string]> = [
  ["scale", "Regulatory specialists", "Classification, checklists and review"],
  ["users", "Case consultants", "Preparation, submissions and follow-up"],
  ["store", "Marketplace operations", "Seller onboarding and listing review"],
  ["chat", "Customer support", "Orders, returns and grievances"],
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <ManufacturerHero
        crumbs={[["About Us"]]}
        eyebrow="About AyurSetu"
        title="A bridge between tradition and compliance"
        lead="Setu means bridge. We connect authentic Ayurvedic makers with the regulations that protect consumers and the buyers who value quality."
        image="/images/products/hero.webp"
      />

      <section className="band">
        <div className="wrap grid2" style={{ alignItems: "center" }}>
          <div style={{ borderRadius: "18px", overflow: "hidden", aspectRatio: "4/3" }}>
            <img src="/images/products/svc_reg.webp" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <h2>Why we started</h2>
            <p className="lead">
              Small Ayurvedic manufacturers often have good products and no clear route through licensing, labelling and online
              selling. Large marketplaces don’t check what they list, and consultancies stop once the paperwork is filed.
            </p>
            <p className="muted">
              AyurSetu joins both. A manufacturer can get licensing help, keep records in one place, and move straight to selling
              once the product is ready, without re-entering the same details.
            </p>
            <div className="statrow" style={{ color: "var(--ink)", marginTop: "8px" }}>
              {STATS.map(([value, label]) => (
                <div key={label}>
                  <b style={{ color: "var(--forest)" }}>{value}</b>
                  <span className="muted">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band bg-mist">
        <div className="wrap">
          <div className="sec-head">
            <h2>Two businesses, one platform</h2>
          </div>
          <div className="duo">
            <article className="panel reg" style={{ minHeight: 0 }}>
              <div className="body" style={{ maxWidth: "100%" }}>
                <div className="ibox">
                  <Icon name="doccheck" />
                </div>
                <h3>AYUSH Regulatory Services</h3>
                <p className="muted">Paid consultancy with case management, document checklists and tracked submissions.</p>
                <Link className="link" href="/services">
                  Explore services <Icon name="arrow" />
                </Link>
              </div>
            </article>
            <article className="panel mkt" style={{ minHeight: 0 }}>
              <div className="body" style={{ maxWidth: "100%" }}>
                <div className="ibox gold">
                  <Icon name="store" />
                </div>
                <h3>Ayurvedic Marketplace</h3>
                <p className="muted">Retail and wholesale sales from onboarded sellers, with every listing reviewed first.</p>
                <Link className="link" href="/shop">
                  Visit the shop <Icon name="arrow" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <h2>How we work</h2>
          </div>
          <div className="grid4">
            {PRINCIPLES.map(([icon, title, description]) => (
              <div key={title} className="card">
                <div className="ibox">
                  <Icon name={icon} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
          <div className="notice" style={{ marginTop: "28px" }}>
            <Icon name="info" />
            <span>
              AyurSetu is an independent private business. It is not a government website and is not affiliated with the Ministry
              of AYUSH or any licensing authority.
            </span>
          </div>
        </div>
      </section>

      <section className="band bg-cream">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>The team behind your case</h2>
              <p>Each case and listing passes through people with clear, separate responsibilities.</p>
            </div>
          </div>
          <div className="grid4">
            {TEAMS.map(([icon, title, description]) => (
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

      <section className="cta-band" style={{ background: "var(--forest)", color: "#fff", padding: "64px 0", textAlign: "center" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px" }}>
          <h2 style={{ fontSize: "32px", color: "#fff" }}>Work with AyurSetu</h2>
          <p style={{ maxWidth: "600px", opacity: 0.9, fontSize: "15px", lineHeight: "1.6" }}>
            Register your business or speak to our team about licensing.
          </p>
          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", justifyContent: "center" }}>
            <Link className="btn btn-light" href="/manufacturers/register">
              Register as Manufacturer <Icon name="arrow" />
            </Link>
            <Link className="btn btn-ghost-light" href="/contact">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
