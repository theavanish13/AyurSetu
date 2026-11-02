"use client";

import React, { useMemo, useState } from "react";
import { Icon } from "@/components/shared/icons-sprite";
import { ArticleCard } from "./article-card";
import { KNOWLEDGE_CATEGORY_LABELS, type KnowledgeCategory, type KnowledgeListItem } from "@/lib/api/knowledge";

type Filter = "ALL" | "CHECKLISTS" | KnowledgeCategory;

export function KnowledgeHub({ articles }: { articles: KnowledgeListItem[] }) {
  const [filter, setFilter] = useState<Filter>("ALL");
  const [query, setQuery] = useState("");

  // Only offer chips that have content, so users never land on an empty filter.
  const chips = useMemo(() => {
    const cats = (Object.keys(KNOWLEDGE_CATEGORY_LABELS) as KnowledgeCategory[]).filter((c) =>
      articles.some((a) => a.category === c),
    );
    const out: Array<{ key: Filter; label: string }> = [{ key: "ALL", label: "All" }];
    cats.forEach((c) => out.push({ key: c, label: KNOWLEDGE_CATEGORY_LABELS[c] }));
    if (articles.some((a) => a.contentType === "CHECKLIST")) out.push({ key: "CHECKLISTS", label: "Checklists" });
    return out;
  }, [articles]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((a) => {
      if (filter === "CHECKLISTS" && a.contentType !== "CHECKLIST") return false;
      if (filter !== "ALL" && filter !== "CHECKLISTS" && a.category !== filter) return false;
      if (q && !`${a.title} ${a.summary} ${a.tags.join(" ")}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [articles, filter, query]);

  return (
    <>
      <div
        style={{
          display: "flex",
          gap: "16px",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          margin: "40px 0 24px",
        }}
      >
        <div className="chips-row" role="tablist" aria-label="Filter by topic">
          {chips.map((c) => (
            <button
              key={c.key}
              type="button"
              role="tab"
              aria-selected={filter === c.key}
              className={`chip-btn ${filter === c.key ? "on" : ""}`}
              onClick={() => setFilter(c.key)}
            >
              {c.label}
            </button>
          ))}
        </div>
        <label className="kh-search">
          <Icon name="search" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides…"
            aria-label="Search guides"
          />
        </label>
      </div>

      {visible.length === 0 ? (
        <div className="card" style={{ alignItems: "center", textAlign: "center", padding: "48px 24px" }}>
          <h3>No guides found</h3>
          <p className="muted">
            Try a different topic or search term.{" "}
            <button
              type="button"
              className="link"
              onClick={() => {
                setFilter("ALL");
                setQuery("");
              }}
            >
              Clear filters
            </button>
          </p>
        </div>
      ) : (
        <div className="grid3" id="artGrid" aria-live="polite">
          {visible.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      )}
    </>
  );
}
