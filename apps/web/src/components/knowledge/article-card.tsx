import React from "react";
import Link from "next/link";
import { Icon } from "@/components/shared/icons-sprite";
import { KNOWLEDGE_CATEGORY_LABELS, type KnowledgeListItem } from "@/lib/api/knowledge";

export function ArticleCard({ article }: { article: KnowledgeListItem }) {
  const isChecklist = article.contentType === "CHECKLIST";
  return (
    <Link className="art-card" href={`/knowledge/${article.slug}`}>
      <div className="cover">
        {article.coverImage ? (
          <img src={article.coverImage} alt="" loading="lazy" />
        ) : null}
      </div>
      <div className="body">
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          <span className="chip">{KNOWLEDGE_CATEGORY_LABELS[article.category]}</span>
          {isChecklist && <span className="chip gold">Checklist</span>}
        </div>
        <h3>{article.title}</h3>
        <p>{article.summary}</p>
        <div className="foot">
          <span>
            {isChecklist && article.itemCount ? `${article.itemCount} items · ` : ""}
            {article.readMinutes} min read
          </span>
          <span className="link">
            Read <Icon name="arrow" />
          </span>
        </div>
      </div>
    </Link>
  );
}
