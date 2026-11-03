import { apiGet, apiPatch, apiPost } from "@ayursetu/utils";
import { adminApiClient } from "./catalog-moderation.service";

export interface CategoryRow {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  iconUrl: string | null;
  displayOrder: number;
  isActive: boolean;
  parentId: string | null;
  parentTitle: string | null;
  productCount: number;
  childCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CategoryCounts {
  all: number;
  active: number;
  inactive: number;
}

export interface CategoryInput {
  title: string;
  slug?: string;
  description?: string;
  parentId?: string;
  displayOrder?: number;
  /** https URL, /path or image data URL; null clears it on update */
  iconUrl?: string | null;
  isActive?: boolean;
}

export const fetchAdminCategoryList = () =>
  apiGet<{ items: CategoryRow[]; counts: CategoryCounts }>(adminApiClient, "/categories/admin/all");

export const createCategory = (payload: CategoryInput) =>
  apiPost<CategoryRow>(adminApiClient, "/categories/admin", payload);

export const updateCategory = (id: string, payload: Partial<CategoryInput>) =>
  apiPatch<CategoryRow>(adminApiClient, `/categories/admin/${id}`, payload);

const MAX_ICON_CHARS = 85000; // server cap is 90 000
const ACCEPTED_TYPES = ["image/png", "image/jpeg", "image/webp"];

/**
 * Resizes an uploaded image to fit within 480px and re-encodes it (WebP, falling back
 * to JPEG) until it fits the API's size cap. Returns a data URL.
 */
export async function imageFileToDataUrl(file: File): Promise<string> {
  if (!ACCEPTED_TYPES.includes(file.type)) throw new Error("Use a PNG, JPEG or WebP image.");
  if (file.size > 8 * 1024 * 1024) throw new Error("Image is too large (max 8 MB).");

  const bitmap = await createImageBitmap(file);
  try {
    let dim = 480;
    for (let attempt = 0; attempt < 6; attempt++) {
      const scale = Math.min(1, dim / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Image processing is not supported in this browser.");
      ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      for (const q of [0.85, 0.7, 0.55]) {
        let out = canvas.toDataURL("image/webp", q);
        if (!out.startsWith("data:image/webp")) out = canvas.toDataURL("image/jpeg", q);
        if (out.length <= MAX_ICON_CHARS) return out;
      }
      dim = Math.round(dim * 0.75);
    }
  } finally {
    bitmap.close();
  }
  throw new Error("Could not compress the image enough. Try a simpler or smaller picture.");
}
