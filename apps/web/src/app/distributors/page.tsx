import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/shared/icons-sprite";
import { CatalogueSection, QuoteBuilderProvider, QuoteForm, QuoteTray } from "@/components/distributors/quote-builder";
import { getWholesaleCatalogue } from "@/lib/api/distributors";

export const metadata: Metadata = {
  title: "Distributors & Wholesale · AyurSetu",
  description:
    "Source directly from verified Ayurvedic manufacturers: bulk price tiers, clear minimum order quantities and direct supplier quotes for distributors, retailers and wholesalers.",
};

export const revalidate = 60;

const FEATURES: Array<[icon: string, title: string, text: string]> = [
  ["badge", "Verified suppliers", "Every supplier passes business and document verification."],
  ["tag", "Tiered pricing", "Prices drop as order quantity rises. No hidden margins."],
  ["chat", "Direct quotes", "Talk to the manufacturer and compare responses in one place."],
  ["chart", "Enquiry history", "See every quote, reply and follow-up from your dashboard."],
];

const STEPS: Array<[icon: string, title: string, text: string]> = [
  ["user", "Register", "Create a distributor account"],
  ["search", "Browse", "Filter by category and MOQ"],
  ["chat", "Request quote", "Suppliers reply within 2 days"],
  ["truck", "Order", "Confirm and track dispatch"],
];

export default async function DistributorsPage() {
  const catalogue = await getWholesaleCatalogue();

  return (
    <QuoteBuilderProvider>
      <section className="page-hero warm">
        <div className="wrap">
          <div className="ph-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span aria-current="page">Distributors</span>
            </nav>
            <span className="eyebrow">Wholesale &amp; partnerships</span>
            <h1>Source directly from verified manufacturers</h1>
            <p className="lead">
              Bulk price tiers, clear minimum order quantities and direct supplier quotes for distributors, retailers and wholesalers.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-primary" href="#quote">
                Request a Quote <Icon name="arrow" />
              </a>
              <Link className="btn btn-outline" href="/register">
                Join the Network
              </Link>
              <Link className="link" href="/distributors/track" style={{ alignSelf: "center" }}>
                Track an enquiry <Icon name="arrow" />
              </Link>
            </div>
          </div>
          <div className="ph-art">
            <img src="/images/products/svc_mkt.webp" alt="" />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="grid4">
            {FEATURES.map(([icon, title, text]) => (
              <div className="card" key={title}>
                <div className="ibox">
                  <Icon name={icon} />
                </div>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band bg-cream" id="catalogue">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <h2>Wholesale catalogue</h2>
              <p>Indicative distributor pricing. Final prices are confirmed in the supplier’s quote.</p>
            </div>
            <Link className="link" href="/shop">
              Retail catalogue <Icon name="arrow" />
            </Link>
          </div>
          <CatalogueSection catalogue={catalogue} />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="sec-head">
            <h2>How wholesale ordering works</h2>
          </div>
          <div className="steps s4">
            {STEPS.map(([icon, title, text], i) => (
              <div className="step" key={title}>
                <div className="si">
                  <Icon name={icon} />
                </div>
                <b>
                  {i + 1}. {title}
                </b>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band bg-mist" id="quote">
        <div className="wrap grid2" style={{ alignItems: "start" }}>
          <div>
            <h2>Request a quote</h2>
            <p className="lead" style={{ margin: "12px 0 22px" }}>
              Tell us what you need. We’ll forward your enquiry to matching verified manufacturers.
            </p>
            <ul className="ilist">
              {["Replies from suppliers within 2 working days", "Compare quotes side by side", "No obligation to order"].map((x) => (
                <li key={x}>
                  <Icon name="check" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <QuoteForm catalogue={catalogue} />
        </div>
      </section>
      <QuoteTray />
    </QuoteBuilderProvider>
  );
}
