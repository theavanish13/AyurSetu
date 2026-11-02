import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Icon } from "@/components/shared/icons-sprite";
import { KnowledgeHub } from "@/components/knowledge/knowledge-hub";
import { KNOWLEDGE_CATEGORY_LABELS, getKnowledgeArticles } from "@/lib/api/knowledge";

export const metadata: Metadata = {
  title: "Knowledge Hub · AyurSetu",
  description:
    "Plain-language explainers on AYUSH licensing, labelling, supplements, cosmetics and export, written by the AyurSetu regulatory team.",
};

// Content is edited in the admin console; re-check the API at most once a minute.
export const revalidate = 60;

export default async function KnowledgePage() {
  const articles = await getKnowledgeArticles({ limit: 100 });
  const featured = articles.find((a) => a.isFeatured && a.contentType === "GUIDE") ?? articles.find((a) => a.contentType === "GUIDE");
  const checklists = articles.filter((a) => a.contentType === "CHECKLIST").slice(0, 3);

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="ph-copy">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span>/</span>
              <span aria-current="page">Knowledge Hub</span>
            </nav>
            <span className="eyebrow">Knowledge Hub</span>
            <h1>Regulatory guides and checklists</h1>
            <p className="lead">
              Plain-language explainers on AYUSH licensing, labelling, supplements, cosmetics and export, written by our regulatory team.
            </p>
          </div>
          <div className="ph-art">
            <img src="/images/products/hero.webp" alt="" />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          {featured && (
            <Link className="feature-art" href={`/knowledge/${featured.slug}`}>
              <div className="fa-img">{featured.coverImage ? <img src={featured.coverImage} alt="" /> : null}</div>
              <div className="body">
                <span className="chip gold" style={{ alignSelf: "flex-start" }}>
                  Start here
                </span>
                <span className="chip" style={{ alignSelf: "flex-start" }}>
                  {KNOWLEDGE_CATEGORY_LABELS[featured.category]}
                </span>
                <h2>{featured.title}</h2>
                <p className="lead">{featured.summary}</p>
                <span className="link">
                  Read the guide <Icon name="arrow" />
                </span>
              </div>
            </Link>
          )}

          {articles.length === 0 ? (
            <div className="card" style={{ marginTop: 40, alignItems: "center", textAlign: "center", padding: "48px 24px" }}>
              <h3>Guides are on the way</h3>
              <p className="muted">We are publishing our first guides shortly. Meanwhile, our consultants can answer questions directly.</p>
              <Link className="btn btn-primary" href="/contact">
                Contact us
              </Link>
            </div>
          ) : (
            <KnowledgeHub articles={articles} />
          )}
        </div>
      </section>

      {checklists.length > 0 && (
        <section className="band bg-mist">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <h2>Checklists</h2>
                <p>Short, printable lists to prepare before you start a case.</p>
              </div>
            </div>
            <div className="grid3">
              {checklists.map((c) => (
                <Link
                  key={c.slug}
                  href={`/knowledge/${c.slug}`}
                  className="card hover"
                  style={{ flexDirection: "row", alignItems: "center", gap: 16 }}
                >
                  <div className="ibox">
                    <Icon name="doccheck" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: 17 }}>{c.title}</h3>
                    <p>
                      {c.itemCount ? `${c.itemCount} items` : "Checklist"}
                      {c.groupNames?.length ? ` · ${c.groupNames.join(", ").toLowerCase()}` : ""}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
