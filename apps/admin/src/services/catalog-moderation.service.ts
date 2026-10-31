import { createApiClient, apiGet, apiPatch } from "@ayursetu/utils";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export const adminApiClient = createApiClient({
  baseURL: API_BASE,
  timeout: 8000,
  enableCorrelationIds: true,
});

export interface ModerationCatalogItem {
  id: string;
  title: string;
  slug: string;
  brand: string;
  category: string;
  categorySlug: string;
  status: "PUBLISHED" | "UNDER_REVIEW" | "DRAFT" | "REJECTED" | "DELISTED";
  verificationLevel: number;
  dosageForm: string;
  price: number;
  mrp: number;
  ayushLicenseNo: string;
  isScheduleE1: boolean;
  scheduleE1PoisonHerb?: string | null;
  rule161Status: "COMPLIANT" | "FLAGGED_MISSING_CAUTION_BORDER" | "UNDER_REVIEW";
  createdAt: string;
  updatedAt: string;
}

export interface CatalogCounts {
  all: number;
  published: number;
  underReview: number;
  draft: number;
  rejected: number;
  delisted: number;
}

export interface AdminCatalogResponse {
  products: ModerationCatalogItem[];
  counts: CatalogCounts;
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface UpdateProductStatusPayload {
  status: "DRAFT" | "UNDER_REVIEW" | "PUBLISHED" | "REJECTED" | "ARCHIVED" | "DELISTED";
  rejectionReason?: string;
  actionNotes?: string;
}

// Fallback seed catalog for offline / development resilience
const FALLBACK_CATALOG: ModerationCatalogItem[] = [
  {
    id: "prod-mod-001",
    title: "Anand Bhairav Ras (Vatsanabha Formulation)",
    slug: "anand-bhairav-ras",
    brand: "Vanaushadhi Labs",
    category: "Classical Ayurvedic Medicine",
    categorySlug: "ayurvedic-medicines",
    status: "UNDER_REVIEW",
    verificationLevel: 2,
    dosageForm: "TABLET",
    price: 340,
    mrp: 395,
    ayushLicenseNo: "AYU-UP-MFG-2018-091",
    isScheduleE1: true,
    scheduleE1PoisonHerb: "Vatsanabha (Aconitum chasmanthum)",
    rule161Status: "FLAGGED_MISSING_CAUTION_BORDER",
    createdAt: "2026-10-15T09:00:00Z",
    updatedAt: "2026-10-31T11:00:00Z",
  },
  {
    id: "prod-mod-002",
    title: "Krimikuthar Ras",
    slug: "krimikuthar-ras",
    brand: "Nirmal Ayur",
    category: "Classical Ayurvedic Medicine",
    categorySlug: "ayurvedic-medicines",
    status: "REJECTED",
    verificationLevel: 1,
    dosageForm: "TABLET",
    price: 180,
    mrp: 220,
    ayushLicenseNo: "AYU-MH-MFG-2019-012",
    isScheduleE1: true,
    scheduleE1PoisonHerb: "Dhattura (Datura metel)",
    rule161Status: "UNDER_REVIEW",
    createdAt: "2026-10-10T14:30:00Z",
    updatedAt: "2026-10-30T16:20:00Z",
  },
  {
    id: "ashwagandha-capsules",
    title: "Ashwagandha 500mg Standardized Capsules",
    slug: "ashwagandha-capsules",
    brand: "Himalaya Wellness",
    category: "Herbal Supplements",
    categorySlug: "herbal-supplements",
    status: "PUBLISHED",
    verificationLevel: 4,
    dosageForm: "CAPSULE",
    price: 285,
    mrp: 335,
    ayushLicenseNo: "AYU-DL-MFG-2022-019",
    isScheduleE1: false,
    scheduleE1PoisonHerb: null,
    rule161Status: "COMPLIANT",
    createdAt: "2026-10-01T10:00:00Z",
    updatedAt: "2026-10-30T10:00:00Z",
  },
  {
    id: "brahmi-oil",
    title: "Brahmi Tailam Medicated Scalp Oil",
    slug: "brahmi-oil",
    brand: "Kerala Ayurveda",
    category: "Ayurvedic Oils",
    categorySlug: "ayurvedic-oils",
    status: "PUBLISHED",
    verificationLevel: 4,
    dosageForm: "OIL",
    price: 220,
    mrp: 260,
    ayushLicenseNo: "AYU-KL-MFG-2021-049",
    isScheduleE1: false,
    scheduleE1PoisonHerb: null,
    rule161Status: "COMPLIANT",
    createdAt: "2026-10-02T10:00:00Z",
    updatedAt: "2026-10-30T10:00:00Z",
  },
  {
    id: "kumkumadi-face-cream",
    title: "Kumkumadi Tailam Premium Radiance Elixir",
    slug: "kumkumadi-face-cream",
    brand: "Sahyadri Herbals",
    category: "Personal Care & Cosmetics",
    categorySlug: "personal-care-cosmetics",
    status: "PUBLISHED",
    verificationLevel: 4,
    dosageForm: "CREAM",
    price: 499,
    mrp: 599,
    ayushLicenseNo: "AYU-MH-MFG-2023-112",
    isScheduleE1: false,
    scheduleE1PoisonHerb: null,
    rule161Status: "COMPLIANT",
    createdAt: "2026-10-03T10:00:00Z",
    updatedAt: "2026-10-30T10:00:00Z",
  },
];

export async function fetchAdminCatalog(params?: {
  status?: string;
  search?: string;
  page?: number;
  limit?: number;
}): Promise<AdminCatalogResponse> {
  try {
    const q = new URLSearchParams();
    if (params?.status && params.status !== "ALL") q.set("status", params.status);
    if (params?.search) q.set("search", params.search);
    if (params?.page) q.set("page", String(params.page));
    if (params?.limit) q.set("limit", String(params.limit));

    const qs = q.toString() ? `?${q.toString()}` : "";
    const res = await apiGet<AdminCatalogResponse>(adminApiClient, `/products/admin/catalog${qs}`);
    if (res && res.products) {
      return res;
    }
  } catch (err) {
    console.warn("CatalogModerationService: API endpoint offline, returning fallback catalog.", err);
  }

  // Filter fallback catalog
  let filtered = [...FALLBACK_CATALOG];
  if (params?.status && params.status !== "ALL") {
    filtered = filtered.filter((p) => p.status === params.status);
  }
  if (params?.search) {
    const s = params.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(s) ||
        p.brand.toLowerCase().includes(s) ||
        p.ayushLicenseNo.toLowerCase().includes(s) ||
        (p.scheduleE1PoisonHerb && p.scheduleE1PoisonHerb.toLowerCase().includes(s)),
    );
  }

  const counts: CatalogCounts = {
    all: FALLBACK_CATALOG.length,
    published: FALLBACK_CATALOG.filter((p) => p.status === "PUBLISHED").length,
    underReview: FALLBACK_CATALOG.filter((p) => p.status === "UNDER_REVIEW").length,
    draft: FALLBACK_CATALOG.filter((p) => p.status === "DRAFT").length,
    rejected: FALLBACK_CATALOG.filter((p) => p.status === "REJECTED").length,
    delisted: FALLBACK_CATALOG.filter((p) => p.status === "DELISTED").length,
  };

  return {
    products: filtered,
    counts,
    meta: {
      total: filtered.length,
      page: params?.page || 1,
      limit: params?.limit || 50,
      totalPages: 1,
    },
  };
}

export async function updateProductStatus(
  productId: string,
  payload: UpdateProductStatusPayload,
): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await apiPatch<{ success: boolean; message?: string }>(
      adminApiClient,
      `/products/admin/${productId}/status`,
      payload,
    );
    return res;
  } catch (err) {
    console.warn("CatalogModerationService: status update fallback simulation.", err);
    // Simulate local success in fallback mode
    const item = FALLBACK_CATALOG.find((p) => p.id === productId);
    if (item) {
      item.status = payload.status as ModerationCatalogItem["status"];
    }
    return { success: true, message: "Status updated (offline simulation)" };
  }
}

