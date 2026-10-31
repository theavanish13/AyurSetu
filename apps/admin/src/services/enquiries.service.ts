import { apiGet, apiPatch } from "@ayursetu/utils";
import { adminApiClient } from "./catalog-moderation.service";

export type EnquiryStatus = "NEW" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
export type EnquiryTopic = "REGULATORY" | "MARKETPLACE" | "DISTRIBUTOR" | "OTHER";

export interface Enquiry {
  id: string;
  referenceNumber: string;
  topic: EnquiryTopic;
  status: EnquiryStatus;
  fullName: string;
  email: string;
  mobile: string;
  companyName: string | null;
  serviceSlug: string | null;
  preferredCallbackDate: string | null;
  message: string;
  attachments: Array<{ fileName: string; mimeType: string; fileSizeBytes: number }> | null;
  internalNotes: string | null;
  resolvedAt: string | null;
  createdAt: string;
  assignedTo: { id: string; firstName: string; lastName: string } | null;
}

export interface EnquiryCounts {
  all: number;
  new: number;
  inProgress: number;
  resolved: number;
  closed: number;
}

export function fetchEnquiries(params: { status?: EnquiryStatus | "ALL"; topic?: EnquiryTopic | "ALL"; q?: string; page?: number }) {
  const qs = new URLSearchParams();
  if (params.status && params.status !== "ALL") qs.set("status", params.status);
  if (params.topic && params.topic !== "ALL") qs.set("topic", params.topic);
  if (params.q) qs.set("q", params.q);
  if (params.page) qs.set("page", String(params.page));
  const suffix = qs.toString() ? `?${qs}` : "";
  return apiGet<{ items: Enquiry[]; counts: EnquiryCounts; meta: { total: number; page: number; totalPages: number } }>(
    adminApiClient,
    `/support/admin/enquiries${suffix}`,
  );
}

export function updateEnquiry(id: string, payload: { status?: EnquiryStatus; internalNotes?: string; assignToMe?: boolean }) {
  return apiPatch<Enquiry>(adminApiClient, `/support/admin/enquiries/${id}`, payload);
}
