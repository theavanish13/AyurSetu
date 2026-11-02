import { apiDelete, apiGet, apiPatch, apiPost } from "@ayursetu/utils";
import { adminApiClient } from "./catalog-moderation.service";

export type KnowledgeCategory = "LICENSING" | "CLASSIFICATION" | "LABELLING" | "SUPPLEMENTS" | "EXPORT" | "MARKETPLACE";
export type KnowledgeContentType = "GUIDE" | "CHECKLIST";
export type KnowledgeStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export const CATEGORY_LABELS: Record<KnowledgeCategory, string> = {
  LICENSING: "Licensing",
  CLASSIFICATION: "Classification",
  LABELLING: "Labelling",
  SUPPLEMENTS: "Supplements",
  EXPORT: "Export",
  MARKETPLACE: "Marketplace",
};

export interface ChecklistGroup {
  group: string;
  items: string[];
}

export interface KnowledgeRow {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: KnowledgeCategory;
  contentType: KnowledgeContentType;
  status: KnowledgeStatus;
  isFeatured: boolean;
  readMinutes: number;
  viewCount: number;
  coverImage: string | null;
  publishedAt: string | null;
  updatedAt: string;
  author: { id: string; firstName: string; lastName: string } | null;
}

export interface KnowledgeCounts {
  all: number;
  draft: number;
  published: number;
  archived: number;
}

export interface KnowledgeArticleFull extends KnowledgeRow {
  body: string;
  checklistGroups: ChecklistGroup[] | null;
  tags: string[];
  relatedServiceSlug: string | null;
  authorName: string;
  metaTitle: string | null;
  metaDescription: string | null;
}

export interface KnowledgeInput {
  title: string;
  slug?: string;
  summary: string;
  body: string;
  category: KnowledgeCategory;
  contentType: KnowledgeContentType;
  status: KnowledgeStatus;
  /** null clears the field */
  coverImage?: string | null;
  readMinutes?: number;
  isFeatured: boolean;
  tags: string[];
  relatedServiceSlug?: string | null;
  authorName?: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  checklistGroups?: ChecklistGroup[];
}

export function fetchKnowledgeList(params: {
  status?: KnowledgeStatus | "ALL";
  category?: KnowledgeCategory | "ALL";
  type?: KnowledgeContentType | "ALL";
  q?: string;
}) {
  const qs = new URLSearchParams();
  if (params.status && params.status !== "ALL") qs.set("status", params.status);
  if (params.category && params.category !== "ALL") qs.set("category", params.category);
  if (params.type && params.type !== "ALL") qs.set("type", params.type);
  if (params.q) qs.set("q", params.q);
  qs.set("limit", "100");
  return apiGet<{ items: KnowledgeRow[]; counts: KnowledgeCounts }>(adminApiClient, `/knowledge/admin/articles?${qs}`);
}

export const fetchKnowledgeArticle = (id: string) =>
  apiGet<KnowledgeArticleFull>(adminApiClient, `/knowledge/admin/articles/${id}`);

export const createKnowledgeArticle = (payload: KnowledgeInput) =>
  apiPost<KnowledgeArticleFull>(adminApiClient, "/knowledge/admin/articles", payload);

export const updateKnowledgeArticle = (id: string, payload: Partial<KnowledgeInput>) =>
  apiPatch<KnowledgeArticleFull>(adminApiClient, `/knowledge/admin/articles/${id}`, payload);

export const deleteKnowledgeArticle = (id: string) =>
  apiDelete<{ success: boolean }>(adminApiClient, `/knowledge/admin/articles/${id}`);
