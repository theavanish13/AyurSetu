import { apiGet, apiPost } from "@ayursetu/utils";
import { webApiClient } from "./client";
import { PRODUCTS } from "../prototype-data";

export type WholesaleBuyerType = "DISTRIBUTOR" | "RETAILER" | "WHOLESALER" | "CLINIC" | "EXPORTER";

export const BUYER_TYPE_LABELS: Record<WholesaleBuyerType, string> = {
  DISTRIBUTOR: "Distributor",
  RETAILER: "Retailer",
  WHOLESALER: "Wholesaler",
  CLINIC: "Hospital / clinic",
  EXPORTER: "Exporter",
};

export interface CatalogueItem {
  /** Real product UUID, or a prototype number when the API is offline. */
  id: string;
  slug: string;
  title: string;
  manufacturer: string;
  isVerified: boolean;
  category: string;
  categorySlug: string;
  image: string | null;
  packagingSize: string;
  moq: number;
  moqPrice: number;
  fiveXPrice: number;
}

export interface CatalogueResponse {
  items: CatalogueItem[];
  categories: Array<{ id: string; title: string; slug: string | null }>;
}

export interface WholesaleEnquiryPayload {
  businessName: string;
  contactPerson: string;
  mobile: string;
  email?: string;
  deliveryCity?: string;
  businessType: WholesaleBuyerType;
  message?: string;
  items: Array<{ productId?: string; productName: string; quantity: number }>;
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (v: string) => UUID_RE.test(v);

const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function fallbackCatalogue(): CatalogueResponse {
  const items: CatalogueItem[] = PRODUCTS.slice(0, 9).map((p) => ({
    id: String(p.id),
    slug: slugify(p.name),
    title: p.name,
    manufacturer: p.brand,
    isVerified: p.v,
    category: p.cat,
    categorySlug: slugify(p.cat),
    image: null,
    packagingSize: p.size,
    moq: p.moq,
    moqPrice: p.bulk,
    fiveXPrice: Math.round(p.bulk * 0.92),
  }));
  const seen = new Map<string, string>();
  items.forEach((i) => seen.set(i.categorySlug, i.category));
  return { items, categories: [...seen].map(([slug, title]) => ({ id: slug, title, slug })) };
}

export async function getWholesaleCatalogue(): Promise<CatalogueResponse> {
  try {
    const res = await apiGet<CatalogueResponse>(webApiClient, "/distributors/catalogue?limit=100");
    if (res && Array.isArray(res.items) && res.items.length > 0) return res;
  } catch {
    // API offline: show indicative prototype pricing instead of an empty table.
  }
  return fallbackCatalogue();
}

export type WholesaleEnquiryStatus = "NEW" | "FORWARDED" | "QUOTED" | "CLOSED";
export type WholesaleQuoteStatus = "SUBMITTED" | "ACCEPTED" | "DECLINED";

export interface TrackedQuote {
  id: string;
  quoteNumber: string;
  supplierName: string;
  leadTimeDays: number;
  validUntil: string;
  paymentTerms: string | null;
  notes: string | null;
  status: WholesaleQuoteStatus;
  expired: boolean;
  lines: Array<{ itemId: string; unitPrice: number }>;
  total: number;
}

export interface TrackedEnquiry {
  referenceNumber: string;
  status: WholesaleEnquiryStatus;
  businessName: string;
  createdAt: string;
  items: Array<{ id: string; productName: string; quantity: number }>;
  quotes: TrackedQuote[];
}

export function trackWholesaleEnquiry(referenceNumber: string, mobile: string) {
  return apiPost<TrackedEnquiry>(webApiClient, "/distributors/enquiries/track", { referenceNumber, mobile });
}

export function respondToWholesaleQuote(quoteId: string, referenceNumber: string, mobile: string, action: "ACCEPT" | "DECLINE") {
  return apiPost<TrackedEnquiry>(webApiClient, `/distributors/quotes/${quoteId}/respond`, { referenceNumber, mobile, action });
}

export function submitWholesaleEnquiry(payload: WholesaleEnquiryPayload) {
  return apiPost<{ success: boolean; referenceNumber: string; itemCount: number; message: string }>(
    webApiClient,
    "/distributors/enquiries",
    payload,
  );
}
