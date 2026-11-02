"use client";

import React, { useEffect, useState } from "react";
import { ArticleCard } from "./article-card";
import { getKnowledgeArticles, type KnowledgeListItem } from "@/lib/api/knowledge";

/** Home-page strip: three newest guides from the API (static fallback while loading or offline). */
export function LatestGuides() {
  const [items, setItems] = useState<KnowledgeListItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    getKnowledgeArticles({ type: "GUIDE", limit: 3 }).then((res) => {
      if (!cancelled) setItems(res.slice(0, 3));
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <div className="grid3">
      {items.map((a) => (
        <ArticleCard key={a.slug} article={a} />
      ))}
    </div>
  );
}
