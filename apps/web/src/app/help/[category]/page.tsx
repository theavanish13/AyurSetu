import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/shared/icons-sprite";
import { HELP_CATEGORIES, getCategory, faqsFor } from "@/lib/help-data";
import { FaqList } from "@/components/help/faq-list";

export function generateStaticParams() {
  return HELP_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategory(category);
  if (!cat) {
    return { title: "Topic Not Found · Help Centre · AyurSetu" };
  }
  return {
    title: `${cat.title} · Help Centre · AyurSetu`,
    description: cat.blurb,
  };
}

export default async function HelpCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategory(category);

  if (!cat) {
    notFound();
  }

  const faqs = faqsFor(cat.slug);
  const otherCats = HELP_CATEGORIES.filter((c) => c.slug !== cat.slug);

  return (
    <>
      {/* Category Hero / Header */}
      <section className="page-hero">
        <div className="wrap" style={{ gridTemplateColumns: "1fr", maxWidth: "960px", paddingBlock: "48px 36px" }}>
          <div className="ph-copy" style={{ alignItems: "flex-start", width: "100%" }}>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <Link href="/help">Help Centre</Link>
              <span>/</span>
              <span aria-current="page">{cat.title}</span>
            </nav>

            <div style={{ display: "flex", alignItems: "flex-start", gap: "20px", marginTop: "12px" }}>
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "16px",
                  background: "#ebf7eb",
                  color: "#0b462d",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon name={cat.icon} />
              </div>
              <div>
                <h1 style={{ fontSize: "32px", lineHeight: 1.2, marginBottom: "8px" }}>
                  {cat.title}
                </h1>
                <p className="muted" style={{ fontSize: "16px", lineHeight: 1.5, margin: 0, maxWidth: "680px" }}>
                  {cat.blurb}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: FAQs */}
      <section className="band" style={{ background: "#fff" }}>
        <div className="wrap" style={{ maxWidth: "860px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
            <h2 style={{ fontSize: "22px", margin: 0 }}>Frequently Asked Questions</h2>
            <span
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "var(--mute)",
                background: "var(--mist)",
                padding: "4px 10px",
                borderRadius: "12px",
              }}
            >
              {faqs.length} article{faqs.length === 1 ? "" : "s"}
            </span>
          </div>

          {faqs.length > 0 ? (
            <FaqList items={faqs} openFirst />
          ) : (
            <div className="empty" style={{ padding: "48px 24px", textAlign: "center" }}>
              <Icon name="search" />
              <h3>No articles found in this category</h3>
              <p className="muted">Our team is actively compiling additional resources for this section.</p>
              <Link className="btn btn-primary btn-sm" href="/help">
                Back to Help Centre <Icon name="arrow" />
              </Link>
            </div>
          )}

          {/* Contact or Escalation Box */}
          <div
            style={{
              marginTop: "48px",
              padding: "28px",
              borderRadius: "16px",
              background: "var(--cream)",
              border: "1px solid var(--line)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "24px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h3 style={{ fontSize: "18px", fontWeight: 700, marginBottom: "4px" }}>
                Didn’t find what you need about {cat.title}?
              </h3>
              <p className="muted" style={{ fontSize: "14px", margin: 0 }}>
                Our compliance officers and support team can provide tailored answers for your specific case.
              </p>
            </div>
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link className="btn btn-primary btn-sm" href="/contact">
                Contact Our Team <Icon name="arrow" />
              </Link>
              <Link className="btn btn-outline btn-sm" href="/help">
                All Topics
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other Topics Navigation */}
      <section className="band tight" style={{ background: "#f8faf7", borderTop: "1px solid var(--line)" }}>
        <div className="wrap">
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{ fontSize: "20px", marginBottom: "6px" }}>Other Help Topics</h2>
            <p className="muted" style={{ fontSize: "14px", margin: 0 }}>
              Explore guidance across other areas of the AyurSetu platform.
            </p>
          </div>

          <div className="grid3" style={{ gap: "16px" }}>
            {otherCats.map((other) => (
              <Link
                key={other.slug}
                href={`/help/${other.slug}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                  padding: "16px 20px",
                  borderRadius: "12px",
                  border: "1px solid var(--line)",
                  background: "#fff",
                  textDecoration: "none",
                  color: "inherit",
                  transition: "background 0.15s ease",
                }}
              >
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    background: "#ebf7eb",
                    color: "#0b462d",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Icon name={other.icon} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: "14.5px", color: "var(--forest-2)" }}>
                    {other.title}
                  </div>
                  <div className="muted" style={{ fontSize: "12px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {other.blurb}
                  </div>
                </div>
                <Icon name="right" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

