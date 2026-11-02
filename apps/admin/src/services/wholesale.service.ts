import { apiDelete, apiGet, apiPatch, apiPost } from "@ayursetu/utils";
import { adminApiClient } from "./catalog-moderation.service";

export type WholesaleStatus = "NEW" | "FORWARDED" | "QUOTED" | "CLOSED";
export type WholesaleBuyerType = "DISTRIBUTOR" | "RETAILER" | "WHOLESALER" | "CLINIC" | "EXPORTER";

export const BUYER_TYPE_LABELS: Record<WholesaleBuyerType, string> = {
  DISTRIBUTOR: "Distributor",
  RETAILER: "Retailer",
  WHOLESALER: "Wholesaler",
  CLINIC: "Hospital / clinic",
  EXPORTER: "Exporter",
};

export type WholesaleQuoteStatus = "SUBMITTED" | "ACCEPTED" | "DECLINED";

export interface WholesaleQuote {
  id: string;
  quoteNumber: string;
  supplierName: string;
  leadTimeDays: number;
  validUntil: string;
  paymentTerms: string | null;
  notes: string | null;
  status: WholesaleQuoteStatus;
  createdAt: string;
  lines: Array<{ id: string; itemId: string; unitPrice: string | number }>;
}

export interface WholesaleQuoteInput {
  supplierName: string;
  leadTimeDays: number;
  validUntil: string;
  paymentTerms?: string;
  notes?: string;
  lines: Array<{ itemId: string; unitPrice: number }>;
}

export interface WholesaleEnquiry {
  id: string;
  referenceNumber: string;
  status: WholesaleStatus;
  businessName: string;
  contactPerson: string;
  mobile: string;
  email: string | null;
  deliveryCity: string | null;
  businessType: WholesaleBuyerType;
  message: string | null;
  internalNotes: string | null;
  forwardedAt: string | null;
  closedAt: string | null;
  createdAt: string;
  items: Array<{ id: string; productId: string | null; productName: string; quantity: number }>;
  quotes: WholesaleQuote[];
  assignedTo: { id: string; firstName: string; lastName: string } | null;
}

export interface WholesaleCounts {
  all: number;
  new: number;
  forwarded: number;
  quoted: number;
  closed: number;
}

export function fetchWholesaleEnquiries(params: { status?: WholesaleStatus | "ALL"; businessType?: WholesaleBuyerType | "ALL"; q?: string }) {
  const qs = new URLSearchParams();
  if (params.status && params.status !== "ALL") qs.set("status", params.status);
  if (params.businessType && params.businessType !== "ALL") qs.set("businessType", params.businessType);
  if (params.q) qs.set("q", params.q);
  qs.set("limit", "100");
  return apiGet<{ items: WholesaleEnquiry[]; counts: WholesaleCounts }>(adminApiClient, `/distributors/admin/enquiries?${qs}`);
}

export function updateWholesaleEnquiry(id: string, payload: { status?: WholesaleStatus; internalNotes?: string; assignToMe?: boolean }) {
  return apiPatch<WholesaleEnquiry>(adminApiClient, `/distributors/admin/enquiries/${id}`, payload);
}

export const addWholesaleQuote = (enquiryId: string, payload: WholesaleQuoteInput) =>
  apiPost<WholesaleEnquiry>(adminApiClient, `/distributors/admin/enquiries/${enquiryId}/quotes`, payload);

export const withdrawWholesaleQuote = (quoteId: string) =>
  apiDelete<WholesaleEnquiry>(adminApiClient, `/distributors/admin/quotes/${quoteId}`);
