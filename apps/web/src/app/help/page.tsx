import React from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { HELP_CATEGORIES, POPULAR_FAQS, faqsFor } from "@/lib/help-data";
import { HelpSearch } from "@/components/help/help-search";
import { FaqList } from "@/components/help/faq-list";

export const metadata = {
  title: "Help Centre · AyurSetu",
  description:
    "Find answers to frequently asked questions about AYUSH licensing, seller registration, orders, returns, and platform policies.",
};

export default function HelpPage() {
  return (
    <>
      {/* Help Hero & Search Section */}
      <section className="page-hero">
        <div className="wrap" style={{ gridTemplateColumns: "1fr", maxWidth: "960px", paddingBlock: "48px 40px" }}>
          <div className="ph-copy" style={{ alignItems: "flex-start", width: "100%" }}>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span aria-current="page">Help Centre</span>
            </nav>

            <div style={{ maxWidth: "700px" }}>
              <h1 style={{ fontSize: "36px", lineHeight: 1.15, marginBottom: "12px" }}>
                How can we help you?
              </h1>
              <p className="muted" style={{ fontSize: "16px", lineHeight: 1.5, margin: 0 }}>
                Find verified answers on AYUSH manufacturing licences, seller onboarding, product classification, orders, returns, and compliance.
              </p>
            </div>

            {/* Interactive Realtime Search */}
            <div style={{ width: "100%", marginTop: "12px" }}>
              <HelpSearch />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="band tight" style={{ background: "#fff", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap">
          <div style={{ marginBottom: "32px" }}>
            <h2 style={{ fontSize: "24px", marginBottom: "8px" }}>Browse by topic</h2>
            <p className="muted" style={{ fontSize: "15px", margin: 0 }}>
              Select a category to explore detailed guides and regulatory answers.
            </p>
          </div>

          <div className="grid3" style={{ gap: "20px" }}>
            {HELP_CATEGORIES.map((cat) => {
              const count = faqsFor(cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/help/${cat.slug}`}
                  className="card"
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    padding: "24px",
                    borderRadius: "14px",
                    border: "1px solid var(--line)",
                    background: "#fff",
                    textDecoration: "none",
                    color: "inherit",
                    transition: "transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
                    <div
                      style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        background: "#ebf7eb",
                        color: "#0b462d",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon name={cat.icon} />
                    </div>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "var(--mute)",
                        background: "var(--mist)",
                        padding: "3px 8px",
                        borderRadius: "10px",
                      }}
                    >
                      {count} articles
                    </span>
                  </div>

                  <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px", color: "var(--forest-2)" }}>
                    {cat.title}
                  </h3>
                  <p className="muted" style={{ fontSize: "14px", lineHeight: 1.5, flex: 1, margin: 0 }}>
                    {cat.blurb}
                  </p>

                  <div
                    style={{
                      marginTop: "16px",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      fontSize: "13.5px",
                      fontWeight: 600,
                      color: "var(--forest)",
                    }}
                  >
                    <span>View all questions</span>
                    <Icon name="arrow" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="band" style={{ background: "var(--cream)" }}>
        <div className="wrap" style={{ maxWidth: "860px" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <span
              style={{
                display: "inline-block",
                padding: "4px 12px",
                borderRadius: "20px",
                background: "#e3edd2",
                color: "#183d24",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                marginBottom: "10px",
              }}
            >
              Popular Queries
            </span>
            <h2 style={{ fontSize: "28px", marginBottom: "10px" }}>Frequently Asked Questions</h2>
            <p className="muted" style={{ fontSize: "15px", margin: 0 }}>
              Quick answers to our most common questions across AYUSH licensing and the AyurSetu marketplace.
            </p>
          </div>

          <FaqList items={POPULAR_FAQS} openFirst />
        </div>
      </section>

      {/* Still Need Help? Support Contact Band */}
      <section className="band" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="wrap">
          <div style={{ textAlign: "center", maxWidth: "680px", margin: "0 auto 40px" }}>
            <h2 style={{ fontSize: "28px", marginBottom: "10px" }}>Still have questions?</h2>
            <p className="muted" style={{ fontSize: "15.5px", margin: 0 }}>
              Our team of regulatory advisors, compliance officers, and platform specialists are ready to help you navigate every step.
            </p>
          </div>

          <div className="grid3" style={{ gap: "24px" }}>
            {/* Regulatory Advice Card */}
            <div
              className="card"
              style={{
                padding: "28px",
                borderRadius: "16px",
                border: "1px solid var(--line)",
                background: "#fcfdfc",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "#ebf7eb",
                  color: "#0b462d",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px",
                }}
              >
                <Icon name="doccheck" />
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Licensing Consultation</h3>
              <p className="muted" style={{ fontSize: "14px", lineHeight: 1.5, flex: 1, marginBottom: "18px" }}>
                Unsure whether your product is an Ayurvedic drug, food supplement, or cosmetic? Speak with our regulatory desk.
              </p>
              <Link className="btn btn-primary btn-sm" href="/services/classification-checker">
                Classification Checker <Icon name="arrow" />
              </Link>
            </div>

            {/* Direct Contact Card */}
            <div
              className="card"
              style={{
                padding: "28px",
                borderRadius: "16px",
                border: "1px solid var(--line)",
                background: "#fcfdfc",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "#ebf7eb",
                  color: "#0b462d",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px",
                }}
              >
                <Icon name="chat" />
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Submit an Enquiry</h3>
              <p className="muted" style={{ fontSize: "14px", lineHeight: 1.5, flex: 1, marginBottom: "18px" }}>
                Send us your enquiry with files or documentation. Our support desk acknowledges queries within 24 hours.
              </p>
              <Link className="btn btn-primary btn-sm" href="/contact">
                Contact Our Team <Icon name="arrow" />
              </Link>
            </div>

            {/* Track Application Card */}
            <div
              className="card"
              style={{
                padding: "28px",
                borderRadius: "16px",
                border: "1px solid var(--line)",
                background: "#fcfdfc",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "#ebf7eb",
                  color: "#0b462d",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "16px",
                }}
              >
                <Icon name="shield" />
              </div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "8px" }}>Track an Application</h3>
              <p className="muted" style={{ fontSize: "14px", lineHeight: 1.5, flex: 1, marginBottom: "18px" }}>
                Already have an AS-REG or AS-MFR application number? Check real-time status and action items online.
              </p>
              <Link className="btn btn-outline btn-sm" href="/services/track">
                Track Application <Icon name="arrow" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

