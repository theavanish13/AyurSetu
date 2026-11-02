import { apiGet } from "@ayursetu/utils";
import { webApiClient } from "./client";
import { ARTICLES } from "../prototype-data";

export type KnowledgeCategory =
  | "LICENSING"
  | "CLASSIFICATION"
  | "LABELLING"
  | "SUPPLEMENTS"
  | "EXPORT"
  | "MARKETPLACE";
export type KnowledgeContentType = "GUIDE" | "CHECKLIST";

export const KNOWLEDGE_CATEGORY_LABELS: Record<KnowledgeCategory, string> = {
  LICENSING: "Licensing",
  CLASSIFICATION: "Classification",
  LABELLING: "Labelling",
  SUPPLEMENTS: "Supplements",
  EXPORT: "Export",
  MARKETPLACE: "Marketplace",
};

export interface KnowledgeListItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: KnowledgeCategory;
  contentType: KnowledgeContentType;
  coverImage: string | null;
  readMinutes: number;
  isFeatured: boolean;
  tags: string[];
  authorName: string;
  publishedAt: string | null;
  itemCount?: number;
  groupNames?: string[];
}

export interface KnowledgeRelated {
  slug: string;
  title: string;
  category: KnowledgeCategory;
  contentType: KnowledgeContentType;
  readMinutes: number;
}

export interface ChecklistGroup {
  group: string;
  items: string[];
}

export interface KnowledgeArticle extends KnowledgeListItem {
  body: string;
  checklistGroups: ChecklistGroup[] | null;
  relatedServiceSlug: string | null;
  metaTitle: string | null;
  metaDescription: string | null;
  updatedAt: string;
  related: KnowledgeRelated[];
}

interface ListResponse {
  items: KnowledgeListItem[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

export interface KnowledgeListParams {
  category?: KnowledgeCategory;
  type?: KnowledgeContentType;
  featured?: boolean;
  q?: string;
  limit?: number;
}

// ---------------------------------------------------------------------------
// Offline fallback built from the static prototype articles, so the hub still
// renders when the API is unreachable (same approach as the category helpers).
// ---------------------------------------------------------------------------

const PROTOTYPE_SLUGS: Record<string, string> = {
  classify: "drug-supplement-or-cosmetic-how-herbal-products-are-classified",
  checklist: "document-checklist-for-a-first-time-manufacturing-licence",
  claims: "label-claims-what-you-can-and-cannot-say",
  portal: "preparing-for-online-licence-applications",
  fssai: "when-a-herbal-product-is-a-health-supplement",
  export: "first-steps-to-exporting-ayurvedic-products",
};

export function knowledgeSlugForPrototypeId(id: string): string {
  return PROTOTYPE_SLUGS[id] ?? "";
}

const FALLBACK_CATEGORY: Record<string, KnowledgeCategory> = {
  Classification: "CLASSIFICATION",
  Checklists: "LICENSING",
  Labelling: "LABELLING",
  Licensing: "LICENSING",
  Supplements: "SUPPLEMENTS",
  Export: "EXPORT",
};

const FALLBACK_COVER: Record<string, string> = {
  svc_reg: "/images/products/svc_reg.webp",
  svc_mkt: "/images/products/svc_mkt.webp",
  hero: "/images/products/hero.webp",
  cat1: "/images/products/cat1.webp",
  cat2: "/images/products/cat2.webp",
  p5: "/images/products/p5.webp",
};

function fallbackItems(): KnowledgeListItem[] {
  return ARTICLES.map((a, i) => ({
    id: a.id,
    slug: PROTOTYPE_SLUGS[a.id],
    title: a.t,
    summary: a.d,
    category: FALLBACK_CATEGORY[a.c] ?? "LICENSING",
    contentType: a.id === "checklist" ? "CHECKLIST" : "GUIDE",
    coverImage: FALLBACK_COVER[a.img] ?? null,
    readMinutes: a.m,
    isFeatured: i === 0,
    tags: [],
    authorName: "AyurSetu Regulatory Team",
    publishedAt: null,
  }));
}

function applyParams(items: KnowledgeListItem[], p: KnowledgeListParams): KnowledgeListItem[] {
  let out = items;
  if (p.category) out = out.filter((i) => i.category === p.category);
  if (p.type) out = out.filter((i) => i.contentType === p.type);
  if (p.featured) out = out.filter((i) => i.isFeatured);
  if (p.q) {
    const q = p.q.toLowerCase();
    out = out.filter((i) => `${i.title} ${i.summary}`.toLowerCase().includes(q));
  }
  return p.limit ? out.slice(0, p.limit) : out;
}

// ---------------------------------------------------------------------------

export async function getKnowledgeArticles(params: KnowledgeListParams = {}): Promise<KnowledgeListItem[]> {
  const qs = new URLSearchParams();
  if (params.category) qs.set("category", params.category);
  if (params.type) qs.set("type", params.type);
  if (params.featured) qs.set("featured", "true");
  if (params.q) qs.set("q", params.q);
  qs.set("limit", String(params.limit ?? 100));

  try {
    const res = await apiGet<ListResponse>(webApiClient, `/knowledge/articles?${qs}`);
    if (res && Array.isArray(res.items)) return res.items;
  } catch {
    // Backend offline: fall through to the static prototype list.
  }
  return applyParams(fallbackItems(), params);
}

/** Returns null when the article does not exist (API 404); falls back to prototype copy only when the API is unreachable. */
export async function getKnowledgeArticle(slug: string): Promise<KnowledgeArticle | null> {
  try {
    return await apiGet<KnowledgeArticle>(webApiClient, `/knowledge/articles/${encodeURIComponent(slug)}`);
  } catch (err) {
    const status = (err as { status?: number; response?: { status?: number } })?.status ?? (err as { response?: { status?: number } })?.response?.status;
    if (status === 404) return null;
  }

  const items = fallbackItems();
  const hit = items.find((i) => i.slug === slug);
  if (!hit) return null;
  return {
    ...hit,
    body: `${hit.summary} This guide explains the idea in plain terms. It is general information, not legal advice for your specific product.\n\n## Why it matters\n\nThe pathway your product follows decides which licence applies, what the label must say and which claims are allowed. Getting it wrong early usually means reprinting packaging or restarting an application.\n\n## What decides the outcome\n\n- The actual formulation and how ingredients are processed.\n- The intended use stated on the label and in marketing.\n- The claims you make, especially anything that sounds like treating a disease.\n\n## What to do next\n\nWrite down your full ingredient list, your draft label and every claim you plan to make. Then ask a regulatory specialist to confirm the category before you spend on licensing or printing.`,
    checklistGroups: null,
    relatedServiceSlug: null,
    metaTitle: null,
    metaDescription: null,
    updatedAt: new Date().toISOString(),
    related: items
      .filter((i) => i.slug !== slug)
      .slice(0, 3)
      .map(({ slug: s, title, category, contentType, readMinutes }) => ({ slug: s, title, category, contentType, readMinutes })),
  };
}
