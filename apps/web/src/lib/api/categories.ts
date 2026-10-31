import { apiGet } from "@ayursetu/utils";
import { webApiClient } from "./client";
import { CATS } from "../prototype-data";

export interface CategoryItem {
  id: string;
  slug: string;
  title: string;
  description?: string;
  iconUrl?: string;
  displayOrder?: number;
  productCount?: number;
}

export async function getCategories(): Promise<CategoryItem[]> {
  try {
    const res = await apiGet<CategoryItem[]>(webApiClient, "/categories");
    if (res && Array.isArray(res) && res.length > 0) {
      return res;
    }
  } catch {
    // Graceful fallback to static prototype categories if backend is offline during SSR
  }

  return CATS.map(([title, id], index) => {
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    return {
      id,
      slug,
      title,
      description: `Authentic ${title} curated in accordance with classical AYUSH standards.`,
      displayOrder: index + 1,
      productCount: 14,
    };
  });
}

export async function getCategoryBySlug(slug: string): Promise<CategoryItem | null> {
  try {
    const res = await apiGet<CategoryItem>(webApiClient, `/categories/${slug}`);
    if (res) return res;
  } catch {
    // Fallback search
  }

  const all = await getCategories();
  return all.find((c) => c.slug === slug || c.id === slug) || null;
}


