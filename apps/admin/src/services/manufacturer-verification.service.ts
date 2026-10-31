import { apiGet, apiPatch } from "@ayursetu/utils";
import { adminApiClient } from "./catalog-moderation.service";

export type ApplicationStatus =
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "CORRECTIONS_REQUESTED"
  | "APPROVED"
  | "REJECTED"
  | "WITHDRAWN";
export type SellerRole = "MANUFACTURER" | "BRAND_OWNER" | "DISTRIBUTOR";
export type DocumentStatus = "PENDING" | "VERIFIED" | "REJECTED";

export interface ApplicationListItem {
  id: string;
  referenceNumber: string;
  legalName: string;
  tradeName: string | null;
  registrationRole: SellerRole;
  sellerPlan: "STARTER" | "GROWTH" | "ENTERPRISE";
  status: ApplicationStatus;
  verificationLevel: number;
  panNumber: string;
  state: string;
  licenceType: string;
  licenceNumber: string | null;
  needsLicensingSupport: boolean;
  documentsTotal: number;
  documentsVerified: number;
  documentsRejected: number;
  submittedAt: string;
  updatedAt: string;
}

export interface ApplicationCounts {
  all: number;
  submitted: number;
  underReview: number;
  correctionsRequested: number;
  approved: number;
  rejected: number;
  withdrawn: number;
}

export interface ApplicationListResponse {
  items: ApplicationListItem[];
  counts: ApplicationCounts;
  meta: { total: number; page: number; limit: number; totalPages: number };
}

export interface ApplicationDocument {
  id: string;
  documentType: string;
  label: string;
  fileName: string;
  mimeType: string;
  fileSizeBytes: number;
  sha256Checksum: string | null;
  version: number;
  status: DocumentStatus;
  rejectionReason: string | null;
  reviewedAt: string | null;
  uploadedAt: string;
}

export interface ApplicationEvent {
  id: string;
  action: string;
  fromStatus: ApplicationStatus | null;
  toStatus: ApplicationStatus | null;
  note: string | null;
  actorLabel: string | null;
  isPublic: boolean;
  createdAt: string;
}

export interface ApplicationDetail extends Omit<ApplicationListItem, "documentsTotal" | "documentsVerified" | "documentsRejected"> {
  statusLabel: string;
  allowedTransitions: ApplicationStatus[];
  missingRequiredDocuments: string[];
  fullName: string;
  email: string;
  mobile: string;
  constitution: string;
  gstin: string | null;
  registeredAddress: string;
  city: string | null;
  postalCode: string | null;
  contactPerson: string;
  authorisedRepresentative: string;
  facilityAddress: string;
  issuingAuthority: string | null;
  licenceValidUntil: string | null;
  certifications: string[];
  productCategories: string[];
  reviewerNotes: string | null;
  correctionsRequested: string | null;
  rejectionReason: string | null;
  reviewedAt: string | null;
  documents: ApplicationDocument[];
  events: ApplicationEvent[];
  applicant: { id: string; email: string; firstName: string; lastName: string; status: string } | null;
  reviewedBy: { firstName: string; lastName: string; email: string } | null;
  organization: { id: string; tradeName: string; status: string; verificationLevel: number } | null;
}

export async function fetchApplications(params: {
  status?: ApplicationStatus | "ALL";
  role?: SellerRole | "ALL";
  q?: string;
  page?: number;
  limit?: number;
}): Promise<ApplicationListResponse> {
  const qs = new URLSearchParams();
  if (params.status && params.status !== "ALL") qs.set("status", params.status);
  if (params.role && params.role !== "ALL") qs.set("role", params.role);
  if (params.q) qs.set("q", params.q);
  if (params.page) qs.set("page", String(params.page));
  if (params.limit) qs.set("limit", String(params.limit));
  const suffix = qs.toString() ? `?${qs}` : "";
  return apiGet<ApplicationListResponse>(adminApiClient, `/manufacturers/admin/applications${suffix}`);
}

export function fetchApplication(id: string) {
  return apiGet<ApplicationDetail>(adminApiClient, `/manufacturers/admin/applications/${id}`);
}

export function updateApplicationStatus(
  id: string,
  payload: { status: ApplicationStatus; message?: string; internalNotes?: string },
) {
  return apiPatch<ApplicationDetail>(adminApiClient, `/manufacturers/admin/applications/${id}/status`, payload);
}

export function updateApplicationDocument(
  id: string,
  documentId: string,
  payload: { status: DocumentStatus; rejectionReason?: string },
) {
  return apiPatch<ApplicationDetail>(
    adminApiClient,
    `/manufacturers/admin/applications/${id}/documents/${documentId}`,
    payload,
  );
}
