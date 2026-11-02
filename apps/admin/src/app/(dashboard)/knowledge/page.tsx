"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Plus, Search, RefreshCw, AlertCircle, Star, Eye, ExternalLink, ListChecks } from "lucide-react";
import { toast } from "sonner";
import {
  CATEGORY_LABELS,
  fetchKnowledgeList,
  updateKnowledgeArticle,
  type KnowledgeCategory,
  type KnowledgeContentType,
  type KnowledgeCounts,
  type KnowledgeRow,
  type KnowledgeStatus,
} from "@/services/knowledge.service";

const STATUS_STYLES: Record<KnowledgeStatus, { label: string; className: string }> = {
  DRAFT: { label: "Draft", className: "bg-amber-100 text-amber-800" },
  PUBLISHED: { label: "Published", className: "bg-emerald-100 text-emerald-800" },
  ARCHIVED: { label: "Archived", className: "bg-slate-100 text-slate-600" },
};

const FILTERS: Array<{ key: KnowledgeStatus | "ALL"; label: string; count: keyof KnowledgeCounts }> = [
  { key: "ALL", label: "All", count: "all" },
  { key: "PUBLISHED", label: "Published", count: "published" },
  { key: "DRAFT", label: "Drafts", count: "draft" },
  { key: "ARCHIVED", label: "Archived", count: "archived" },
];

const WEB_URL = process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3000";

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });

export default function KnowledgeListPage() {
  const [items, setItems] = useState<KnowledgeRow[]>([]);
  const [counts, setCounts] = useState<KnowledgeCounts>({ all: 0, draft: 0, published: 0, archived: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<KnowledgeStatus | "ALL">("ALL");
  const [category, setCategory] = useState<KnowledgeCategory | "ALL">("ALL");
  const [type, setType] = useState<KnowledgeContentType | "ALL">("ALL");
  const [search, setSearch] = useState("");
  const [q, setQ] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchKnowledgeList({ status, category, type, q });
      setItems(res.items);
      setCounts(res.counts);
    } catch (err) {
      setItems([]);
      setError(err instanceof Error ? err.message : "Could not load articles.");
    } finally {
      setLoading(false);
    }
  }, [status, category, type, q]);

  useEffect(() => {
    load();
  }, [load]);

  const setArticleStatus = async (row: KnowledgeRow, next: KnowledgeStatus) => {
    setBusyId(row.id);
    try {
      await updateKnowledgeArticle(row.id, { status: next });
      toast.success(next === "PUBLISHED" ? `“${row.title}” is live` : `“${row.title}” moved to ${STATUS_STYLES[next].label.toLowerCase()}`);
      load();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Update failed");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-emerald-700" />
            Knowledge Hub
          </h1>
          <p className="text-xs text-slate-500 mt-1">Guides and checklists shown on the public Knowledge Hub. Only published items are visible.</p>
        </div>
        <div className="flex gap-2 self-start">
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg flex items-center gap-1.5 shadow-xs"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <Link
            href="/knowledge/new"
            className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5"
          >
            <Plus className="h-3.5 w-3.5" /> New article
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            onClick={() => setStatus(f.key)}
            className={`px-3 py-1.5 rounded-lg border text-xs font-semibold ${
              status === f.key ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
            }`}
          >
            {f.label} <span className="opacity-70">({counts[f.count]})</span>
          </button>
        ))}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as KnowledgeCategory | "ALL")}
          aria-label="Filter by category"
          className="text-xs px-3 py-1.5 border border-slate-200 rounded-lg bg-white"
        >
          <option value="ALL">All categories</option>
          {Object.entries(CATEGORY_LABELS).map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as KnowledgeContentType | "ALL")}
          aria-label="Filter by type"
          className="text-xs px-3 py-1.5 border border-slate-200 rounded-lg bg-white"
        >
          <option value="ALL">Guides &amp; checklists</option>
          <option value="GUIDE">Guides</option>
          <option value="CHECKLIST">Checklists</option>
        </select>
        <form
          className="relative ml-auto w-full sm:w-72"
          onSubmit={(e) => {
            e.preventDefault();
            setQ(search.trim());
          }}
        >
          <Search className="absolute left-3 top-2 h-4 w-4 text-slate-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search title or slug…"
            className="w-full pl-9 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs"
          />
        </form>
      </div>

      {error && (
        <div className="p-3 rounded-lg border border-red-200 bg-red-50 text-red-800 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4" /> {error}
        </div>
      )}

      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-xs min-w-[760px]">
          <thead className="bg-slate-50 text-slate-500 text-left">
            <tr>
              <th className="px-4 py-2.5 font-semibold">Article</th>
              <th className="px-4 py-2.5 font-semibold">Category</th>
              <th className="px-4 py-2.5 font-semibold">Status</th>
              <th className="px-4 py-2.5 font-semibold">Views</th>
              <th className="px-4 py-2.5 font-semibold">Updated</th>
              <th className="px-4 py-2.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {!loading && items.length === 0 && (
              <tr>
                <td colSpan={6} className="p-10 text-center text-slate-500">
                  <AlertCircle className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  No articles match these filters.
                </td>
              </tr>
            )}
            {items.map((a) => (
              <tr key={a.id} className="hover:bg-slate-50/60">
                <td className="px-4 py-3 max-w-md">
                  <Link href={`/knowledge/${a.id}`} className="font-semibold text-slate-900 hover:text-emerald-800 flex items-center gap-1.5">
                    {a.isFeatured && <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-400 shrink-0" aria-label="Featured" />}
                    {a.contentType === "CHECKLIST" && <ListChecks className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-label="Checklist" />}
                    <span className="truncate">{a.title}</span>
                  </Link>
                  <div className="font-mono text-slate-400 truncate">/{a.slug}</div>
                </td>
                <td className="px-4 py-3 text-slate-600">{CATEGORY_LABELS[a.category]}</td>
                <td className="px-4 py-3">
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-semibold ${STATUS_STYLES[a.status].className}`}>
                    {STATUS_STYLES[a.status].label}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">
                  <span className="inline-flex items-center gap-1">
                    <Eye className="h-3 w-3 text-slate-400" /> {a.viewCount.toLocaleString("en-IN")}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-500">{fmt(a.updatedAt)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    {a.status === "PUBLISHED" ? (
                      <>
                        <a
                          href={`${WEB_URL}/knowledge/${a.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-50"
                          title="View on site"
                        >
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        <button
                          type="button"
                          disabled={busyId === a.id}
                          onClick={() => setArticleStatus(a, "DRAFT")}
                          className="px-2 py-1 border border-slate-200 rounded font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                        >
                          Unpublish
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === a.id}
                        onClick={() => setArticleStatus(a, "PUBLISHED")}
                        className="px-2 py-1 bg-emerald-800 text-white rounded font-semibold hover:bg-emerald-900 disabled:opacity-50"
                      >
                        Publish
                      </button>
                    )}
                    <Link href={`/knowledge/${a.id}`} className="px-2 py-1 border border-slate-200 rounded font-semibold text-slate-700 hover:bg-slate-50">
                      Edit
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
