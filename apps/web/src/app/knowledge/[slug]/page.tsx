import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/shared/icons-sprite";
import { Markdown } from "@/components/knowledge/markdown";
import { ChecklistView } from "@/components/knowledge/checklist-view";
import { ConsultCard } from "@/components/knowledge/consult-card";
import { KNOWLEDGE_CATEGORY_LABELS, getKnowledgeArticle } from "@/lib/api/knowledge";
import { getServiceBySlug } from "@/lib/services-data";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getKnowledgeArticle(slug);
  if (!article) return { title: "Guide not found · AyurSetu" };
  return {
    title: `${article.metaTitle || article.title} · AyurSetu Knowledge Hub`,
    description: article.metaDescription || article.summary,
    openGraph: {
      title: article.metaTitle || article.title,
      description: article.metaDescription || article.summary,
      type: "article",
      publishedTime: article.publishedAt ?? undefined,
      images: article.coverImage ? [article.coverImage] : undefined,
    },
  };
}

const fmtDate = (iso: string | null) =>
  iso ? new Date(iso).toLocaleDateString("en-IN", { month: "long", year: "numeric" }) : null;

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getKnowledgeArticle(slug);
  if (!article) notFound();

  const categoryLabel = KNOWLEDGE_CATEGORY_LABELS[article.category];
  const isChecklist = article.contentType === "CHECKLIST";
  const service = article.relatedServiceSlug ? getServiceBySlug(article.relatedServiceSlug) : undefined;
  const updated = fmtDate(article.updatedAt);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    author: { "@type": "Organization", name: article.authorName },
    datePublished: article.publishedAt ?? undefined,
    dateModified: article.updatedAt,
    image: article.coverImage ?? undefined,
  };

  return (
    <section className="band tight">
      <script
        type="application/ld+json"
        // Escape "<" so article text can never close the script tag.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="wrap" style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 48 }} id="artLayout">
        <article style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/knowledge">Knowledge Hub</Link>
            <span>/</span>
            <span aria-current="page">{categoryLabel}</span>
          </nav>

          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            <span className="chip">{categoryLabel}</span>
            {isChecklist && <span className="chip gold">Checklist</span>}
          </div>
          <h1 style={{ fontSize: "clamp(30px,3.4vw,44px)" }}>{article.title}</h1>
          <div className="muted" style={{ fontSize: 14 }}>
            {article.authorName} · {article.readMinutes} min read
            {updated ? ` · Updated ${updated}` : ""}
          </div>

          {article.coverImage && (
            <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "16/8" }}>
              <img src={article.coverImage} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          )}

          <div className="prose">
            <Markdown source={article.body} />

            {isChecklist && article.checklistGroups?.length ? (
              <ChecklistView slug={article.slug} groups={article.checklistGroups} />
            ) : null}

            {service && (
              <div className="notice green">
                <Icon name="info" />
                <span>
                  Need a written opinion for your product? Our{" "}
                  <Link className="link" href={`/services/${service.slug}`}>
                    {service.title}
                  </Link>{" "}
                  service takes {service.time}.
                </span>
              </div>
            )}
          </div>
        </article>

        <aside style={{ display: "flex", flexDirection: "column", gap: 16, position: "sticky", top: 140, alignSelf: "start" }}>
          <ConsultCard articleTitle={article.title} categoryLabel={categoryLabel} serviceSlug={article.relatedServiceSlug} />
          {article.related.length > 0 && (
            <>
              <h3>Related guides</h3>
              {article.related.map((r) => (
                <Link key={r.slug} href={`/knowledge/${r.slug}`} className="card hover" style={{ padding: 16, gap: 4 }}>
                  <span className="chip" style={{ alignSelf: "flex-start" }}>
                    {KNOWLEDGE_CATEGORY_LABELS[r.category]}
                  </span>
                  <b>{r.title}</b>
                </Link>
              ))}
            </>
          )}
        </aside>
      </div>
    </section>
  );
}
