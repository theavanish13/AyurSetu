"use client";

import React, { use, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Send, Trash2, Plus, X, AlertCircle, ExternalLink } from "lucide-react";
import { toast } from "sonner";
import { PlatformRole } from "@ayursetu/types";
import { useAdminStore } from "@/stores/admin-store";
import { KnowledgePreview } from "@/components/knowledge-preview";
import {
  CATEGORY_LABELS,
  createKnowledgeArticle,
  deleteKnowledgeArticle,
  fetchKnowledgeArticle,
  updateKnowledgeArticle,
  type KnowledgeCategory,
  type KnowledgeContentType,
  type KnowledgeInput,
  type KnowledgeStatus,
} from "@/services/knowledge.service";

const WEB_URL = process.env.NEXT_PUBLIC_WEB_URL || "http://localhost:3000";

const COVER_PRESETS = [
  ["hero", "Hero"],
  ["svc_reg", "Regulatory"],
  ["svc_mkt", "Marketplace"],
  ["cat1", "Medicines"],
  ["cat2", "Supplements"],
  ["cat3", "Oils"],
  ["cat4", "Personal care"],
  ["p1", "Product 1"],
  ["p3", "Product 3"],
  ["p5", "Product 5"],
].map(([k, l]) => ({ value: `/images/products/${k}.webp`, label: l }));

const SERVICE_SLUGS = [
  "manufacturing-licence",
  "loan-licence",
  "product-classification",
  "label-claims-review",
  "gmp-compliance",
  "export-documentation",
];

interface FormState {
  title: string;
  slug: string;
  summary: string;
  body: string;
  category: KnowledgeCategory;
  contentType: KnowledgeContentType;
  status: KnowledgeStatus;
  coverImage: string;
  readMinutes: string;
  isFeatured: boolean;
  tags: string;
  relatedServiceSlug: string;
  authorName: string;
  metaTitle: string;
  metaDescription: string;
  groups: Array<{ group: string; itemsText: string }>;
}

const EMPTY: FormState = {
  title: "",
  slug: "",
  summary: "",
  body: "",
  category: "LICENSING",
  contentType: "GUIDE",
  status: "DRAFT",
  coverImage: "/images/products/hero.webp",
  readMinutes: "",
  isFeatured: false,
  tags: "",
  relatedServiceSlug: "",
  authorName: "AyurSetu Regulatory Team",
  metaTitle: "",
  metaDescription: "",
  groups: [],
};

const inputCls = "w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-600";
const labelCls = "block text-xs font-semibold text-slate-700 mb-1";

export default function KnowledgeEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const isNew = id === "new";
  const router = useRouter();
  const activeRole = useAdminStore((s) => s.activeRole);
  const canDelete = activeRole === PlatformRole.SUPER_ADMIN || activeRole === PlatformRole.REGULATORY_ADMIN;

  const [form, setForm] = useState<FormState>(EMPTY);
  const [slugTouched, setSlugTouched] = useState(false);
  const [loading, setLoading] = useState(!isNew);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [articleSlug, setArticleSlug] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (isNew) return;
    let cancelled = false;
    fetchKnowledgeArticle(id)
      .then((a) => {
        if (cancelled) return;
        setArticleSlug(a.slug);
        setSlugTouched(true);
        setForm({
          title: a.title,
          slug: a.slug,
          summary: a.summary,
          body: a.body,
          category: a.category,
          contentType: a.contentType,
          status: a.status,
          coverImage: a.coverImage || "",
          readMinutes: String(a.readMinutes),
          isFeatured: a.isFeatured,
          tags: a.tags.join(", "),
          relatedServiceSlug: a.relatedServiceSlug || "",
          authorName: a.authorName,
          metaTitle: a.metaTitle || "",
          metaDescription: a.metaDescription || "",
          groups: (a.checklistGroups || []).map((g) => ({ group: g.group, itemsText: g.items.join("\n") })),
        });
      })
      .catch((err) => !cancelled && setError(err instanceof Error ? err.message : "Could not load article."))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [id, isNew]);

  // Warn before leaving with unsaved edits.
  useEffect(() => {
    if (!dirty) return;
    const handler = (e: BeforeUnloadEvent) => {
      e.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setDirty(true);
    setForm((f) => ({ ...f, [key]: value }));
  };

  const onTitle = (title: string) => {
    setDirty(true);
    setForm((f) => ({
      ...f,
      title,
      slug: !slugTouched && isNew ? title.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 120) : f.slug,
    }));
  };

  const checklistCount = useMemo(
    () => form.groups.reduce((n, g) => n + g.itemsText.split("\n").filter((l) => l.trim()).length, 0),
    [form.groups],
  );

  const buildPayload = (status: KnowledgeStatus): KnowledgeInput => {
    const groups =
      form.contentType === "CHECKLIST"
        ? form.groups
            .map((g) => ({ group: g.group.trim(), items: g.itemsText.split("\n").map((l) => l.trim()).filter(Boolean) }))
            .filter((g) => g.group && g.items.length)
        : undefined;
    return {
      title: form.title.trim(),
      slug: form.slug.trim() || undefined,
      summary: form.summary.trim(),
      body: form.body,
      category: form.category,
      contentType: form.contentType,
      status,
      coverImage: form.coverImage.trim() || null,
      readMinutes: form.readMinutes ? Number(form.readMinutes) : undefined,
      isFeatured: form.isFeatured,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      relatedServiceSlug: form.relatedServiceSlug.trim() || null,
      authorName: form.authorName.trim() || undefined,
      metaTitle: form.metaTitle.trim() || null,
      metaDescription: form.metaDescription.trim() || null,
      checklistGroups: groups,
    };
  };

  const validate = (status: KnowledgeStatus): string | null => {
    if (form.title.trim().length < 5) return "Title must be at least 5 characters.";
    if (form.summary.trim().length < 10) return "Add a summary of at least 10 characters.";
    if (status === "PUBLISHED") {
      if (form.body.trim().length < 50) return "Write at least 50 characters of body text before publishing.";
      if (form.contentType === "CHECKLIST" && checklistCount === 0) return "Add at least one checklist item before publishing.";
    }
    return null;
  };

  const save = async (status: KnowledgeStatus) => {
    const problem = validate(status);
    if (problem) {
      setError(problem);
      toast.error(problem);
      return;
    }
    setError(null);
    setSaving(true);
    try {
      const payload = buildPayload(status);
      if (isNew) {
        const created = await createKnowledgeArticle(payload);
        setDirty(false);
        toast.success(status === "PUBLISHED" ? "Article published" : "Draft created");
        router.replace(`/knowledge/${created.id}`);
      } else {
        const updated = await updateKnowledgeArticle(id, payload);
        setDirty(false);
        setArticleSlug(updated.slug);
        setForm((f) => ({ ...f, slug: updated.slug, status: updated.status, readMinutes: String(updated.readMinutes) }));
        toast.success(status === "PUBLISHED" && form.status !== "PUBLISHED" ? "Article published" : "Changes saved");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Save failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!window.confirm(`Permanently delete “${form.title}”? This cannot be undone.`)) return;
    setSaving(true);
    try {
      await deleteKnowledgeArticle(id);
      setDirty(false);
      toast.success("Article deleted");
      router.replace("/knowledge");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Delete failed");
      setSaving(false);
    }
  };

  if (loading) return <div className="p-10 text-center text-xs text-slate-500">Loading article…</div>;

  const published = form.status === "PUBLISHED";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link href="/knowledge" className="text-xs text-slate-500 hover:text-slate-900 inline-flex items-center gap-1">
            <ArrowLeft className="h-3.5 w-3.5" /> All articles
          </Link>
          <h1 className="text-xl font-bold text-slate-900 mt-1">{isNew ? "New article" : "Edit article"}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {published && articleSlug && (
            <a
              href={`${WEB_URL}/knowledge/${articleSlug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5"
            >
              <ExternalLink className="h-3.5 w-3.5" /> View live
            </a>
          )}
          {canDelete && !isNew && (
            <button
              type="button"
              onClick={remove}
              disabled={saving}
              className="px-3 py-1.5 border border-red-200 text-red-700 bg-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-red-50"
            >
              <Trash2 className="h-3.5 w-3.5" /> Delete
            </button>
          )}
          <button
            type="button"
            onClick={() => save(published ? "PUBLISHED" : form.status === "ARCHIVED" ? "ARCHIVED" : "DRAFT")}
            disabled={saving}
            className="px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5 hover:bg-slate-50 disabled:opacity-50"
          >
            <Save className="h-3.5 w-3.5" /> {published ? "Save changes" : "Save draft"}
          </button>
          {!published && (
            <button
              type="button"
              onClick={() => save("PUBLISHED")}
              disabled={saving}
              className="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" /> Publish
            </button>
          )}
        </div>
      </div>

      {error && (
        <div role="alert" className="p-3 rounded-lg border border-red-200 bg-red-50 text-red-800 text-xs flex items-center gap-2">
          <AlertCircle className="h-4 w-4 shrink-0" /> {error}
        </div>
      )}

      <div className="grid lg:grid-cols-[1fr_320px] gap-5 items-start">
        <div className="space-y-5">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div>
              <label htmlFor="k-title" className={labelCls}>Title</label>
              <input id="k-title" className={inputCls} value={form.title} onChange={(e) => onTitle(e.target.value)} maxLength={255} />
            </div>
            <div>
              <label htmlFor="k-slug" className={labelCls}>URL slug</label>
              <div className="flex items-center gap-1 text-xs text-slate-400">
                <span className="shrink-0">/knowledge/</span>
                <input
                  id="k-slug"
                  className={`${inputCls} font-mono text-xs`}
                  value={form.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set("slug", e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"));
                  }}
                  placeholder="generated from the title"
                />
              </div>
              {!isNew && published && <p className="text-[11px] text-amber-700 mt-1">Changing the slug of a live article breaks existing links.</p>}
            </div>
            <div>
              <label htmlFor="k-summary" className={labelCls}>Summary <span className="font-normal text-slate-400">({form.summary.length}/500)</span></label>
              <textarea id="k-summary" rows={2} maxLength={500} className={inputCls} value={form.summary} onChange={(e) => set("summary", e.target.value)} />
              <p className="text-[11px] text-slate-400 mt-1">Shown on cards and as the search-engine description.</p>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="k-body" className="text-xs font-semibold text-slate-700">
                {form.contentType === "CHECKLIST" ? "Introduction" : "Article body"}
              </label>
              <div className="inline-flex rounded-lg border border-slate-200 overflow-hidden text-xs font-semibold" role="tablist">
                {(["write", "preview"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    aria-selected={tab === t}
                    onClick={() => setTab(t)}
                    className={`px-3 py-1 ${tab === t ? "bg-slate-900 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
                  >
                    {t === "write" ? "Write" : "Preview"}
                  </button>
                ))}
              </div>
            </div>
            {tab === "write" ? (
              <>
                <textarea
                  id="k-body"
                  rows={18}
                  className={`${inputCls} font-mono text-xs leading-relaxed`}
                  value={form.body}
                  onChange={(e) => set("body", e.target.value)}
                  placeholder={"## Heading\n\nA paragraph with **bold** text.\n\n- A bullet\n- Another bullet\n\n> A highlighted note"}
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Supports <code>## Heading</code>, <code>### Subheading</code>, <code>- list</code>, <code>1. numbered</code>, <code>**bold**</code>, <code>*italic*</code>,{" "}
                  <code>[link](https://…)</code> and <code>&gt; callout</code>. HTML is removed on save.
                </p>
              </>
            ) : (
              <div className="min-h-[18rem] p-4 border border-slate-200 rounded-lg bg-slate-50/50">
                <KnowledgePreview source={form.body} />
              </div>
            )}
          </div>

          {form.contentType === "CHECKLIST" && (
            <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-bold text-slate-900">Checklist items</h2>
                  <p className="text-[11px] text-slate-500">{checklistCount} items in {form.groups.length} groups. One item per line.</p>
                </div>
                <button
                  type="button"
                  onClick={() => set("groups", [...form.groups, { group: "", itemsText: "" }])}
                  className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold inline-flex items-center gap-1 hover:bg-slate-50"
                >
                  <Plus className="h-3.5 w-3.5" /> Add group
                </button>
              </div>
              {form.groups.length === 0 && <p className="text-xs text-slate-400 text-center py-4">No groups yet. Add one to start the checklist.</p>}
              {form.groups.map((g, gi) => (
                <div key={gi} className="border border-slate-200 rounded-lg p-3 space-y-2">
                  <div className="flex gap-2">
                    <input
                      aria-label={`Group ${gi + 1} name`}
                      className={inputCls}
                      placeholder="Group name, e.g. Business"
                      value={g.group}
                      maxLength={120}
                      onChange={(e) => set("groups", form.groups.map((x, i) => (i === gi ? { ...x, group: e.target.value } : x)))}
                    />
                    <button
                      type="button"
                      aria-label={`Remove group ${gi + 1}`}
                      onClick={() => set("groups", form.groups.filter((_, i) => i !== gi))}
                      className="px-2 border border-slate-200 rounded-lg text-slate-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <textarea
                    aria-label={`Group ${gi + 1} items`}
                    rows={6}
                    className={`${inputCls} text-xs`}
                    placeholder={"One item per line"}
                    value={g.itemsText}
                    onChange={(e) => set("groups", form.groups.map((x, i) => (i === gi ? { ...x, itemsText: e.target.value } : x)))}
                  />
                </div>
              ))}
            </div>
          )}

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <h2 className="text-sm font-bold text-slate-900">Search &amp; sharing</h2>
            <div>
              <label htmlFor="k-mt" className={labelCls}>SEO title <span className="font-normal text-slate-400">(optional, defaults to the title)</span></label>
              <input id="k-mt" className={inputCls} maxLength={160} value={form.metaTitle} onChange={(e) => set("metaTitle", e.target.value)} />
            </div>
            <div>
              <label htmlFor="k-md" className={labelCls}>SEO description <span className="font-normal text-slate-400">(optional, defaults to the summary)</span></label>
              <textarea id="k-md" rows={2} className={inputCls} maxLength={320} value={form.metaDescription} onChange={(e) => set("metaDescription", e.target.value)} />
            </div>
          </div>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-4">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div>
              <label htmlFor="k-status" className={labelCls}>Status</label>
              <select id="k-status" className={inputCls} value={form.status} onChange={(e) => set("status", e.target.value as KnowledgeStatus)}>
                <option value="DRAFT">Draft (hidden)</option>
                <option value="PUBLISHED">Published (live)</option>
                <option value="ARCHIVED">Archived (hidden)</option>
              </select>
            </div>
            <div>
              <label htmlFor="k-type" className={labelCls}>Type</label>
              <select id="k-type" className={inputCls} value={form.contentType} onChange={(e) => set("contentType", e.target.value as KnowledgeContentType)}>
                <option value="GUIDE">Guide / article</option>
                <option value="CHECKLIST">Checklist</option>
              </select>
            </div>
            <div>
              <label htmlFor="k-cat" className={labelCls}>Category</label>
              <select id="k-cat" className={inputCls} value={form.category} onChange={(e) => set("category", e.target.value as KnowledgeCategory)}>
                {Object.entries(CATEGORY_LABELS).map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </div>
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <input type="checkbox" checked={form.isFeatured} onChange={(e) => set("isFeatured", e.target.checked)} className="h-4 w-4 accent-emerald-700" />
              Feature on the hub (“Start here”)
            </label>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
            <div>
              <label htmlFor="k-cover" className={labelCls}>Cover image</label>
              <select
                id="k-cover"
                className={inputCls}
                value={COVER_PRESETS.some((p) => p.value === form.coverImage) ? form.coverImage : "custom"}
                onChange={(e) => set("coverImage", e.target.value === "custom" ? "https://" : e.target.value)}
              >
                {COVER_PRESETS.map((p) => (
                  <option key={p.value} value={p.value}>{p.label}</option>
                ))}
                <option value="custom">Custom URL…</option>
              </select>
              {!COVER_PRESETS.some((p) => p.value === form.coverImage) && (
                <input
                  aria-label="Custom cover image URL"
                  className={`${inputCls} mt-2 text-xs`}
                  placeholder="https://…"
                  value={form.coverImage}
                  onChange={(e) => set("coverImage", e.target.value)}
                />
              )}
              {form.coverImage && form.coverImage !== "https://" && (
                <img src={form.coverImage} alt="" className="mt-2 w-full aspect-[16/8] object-cover rounded-lg border border-slate-200 bg-slate-50" />
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="k-read" className={labelCls}>Read time (min)</label>
                <input id="k-read" type="number" min={1} max={120} className={inputCls} value={form.readMinutes} onChange={(e) => set("readMinutes", e.target.value)} placeholder="auto" />
              </div>
              <div>
                <label htmlFor="k-svc" className={labelCls}>Related service</label>
                <input id="k-svc" list="k-svc-list" className={inputCls} value={form.relatedServiceSlug} onChange={(e) => set("relatedServiceSlug", e.target.value)} placeholder="none" />
                <datalist id="k-svc-list">
                  {SERVICE_SLUGS.map((s) => (
                    <option key={s} value={s} />
                  ))}
                </datalist>
              </div>
            </div>
            <div>
              <label htmlFor="k-tags" className={labelCls}>Tags</label>
              <input id="k-tags" className={inputCls} value={form.tags} onChange={(e) => set("tags", e.target.value)} placeholder="label, claims, marketing" />
            </div>
            <div>
              <label htmlFor="k-author" className={labelCls}>Byline</label>
              <input id="k-author" className={inputCls} value={form.authorName} maxLength={150} onChange={(e) => set("authorName", e.target.value)} />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
