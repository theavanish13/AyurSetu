import { apiPost } from "@ayursetu/utils";
import { webApiClient } from "./client";
export { describeApiError } from "./errors";
import type {
  ApplicationStatus,
  Constitution,
  DocumentStatus,
  LicenceType,
  OnboardingDocType,
  SellerPlanId,
  SellerRole,
} from "../manufacturers-data";

export interface OnboardingDocumentPayload {
  documentType: OnboardingDocType;
  fileName: string;
  mimeType: string;
  fileSizeBytes: number;
  sha256Checksum?: string;
}

export interface ManufacturerApplicationPayload {
  fullName: string;
  email: string;
  mobile: string;
  password: string;
  registrationRole: SellerRole;
  sellerPlan: SellerPlanId;
  legalName: string;
  tradeName?: string;
  constitution: Constitution;
  panNumber: string;
  gstin?: string;
  registeredAddress: string;
  city?: string;
  state: string;
  postalCode?: string;
  contactPerson: string;
  authorisedRepresentative: string;
  facilityAddress: string;
  licenceType: LicenceType;
  licenceNumber?: string;
  issuingAuthority?: string;
  licenceValidUntil?: string;
  certifications: string[];
  productCategories: string[];
  needsLicensingSupport: boolean;
  documents: OnboardingDocumentPayload[];
  consentAccepted: boolean;
}

export interface SubmitApplicationResult {
  success: boolean;
  referenceNumber: string;
  status: ApplicationStatus;
  submittedAt: string;
  message: string;
}

export interface TrackingView {
  referenceNumber: string;
  status: ApplicationStatus;
  statusLabel: string;
  registrationRole: SellerRole;
  sellerPlan: SellerPlanId;
  businessName: string;
  legalName: string;
  state: string;
  licenceType: LicenceType;
  needsLicensingSupport: boolean;
  submittedAt: string;
  updatedAt: string;
  reviewedAt: string | null;
  verificationLevel: number;
  verificationLevels: Array<{ level: number; title: string; state: "done" | "current" | "pending" | "per-product" }>;
  stages: Array<{ key: string; title: string; done: boolean; current: boolean; failed?: boolean }>;
  nextAction: string;
  responsibleParty: string;
  correctionsRequested: string | null;
  rejectionReason: string | null;
  documents: Array<{
    id: string;
    documentType: OnboardingDocType;
    label: string;
    fileName: string;
    version: number;
    status: DocumentStatus;
    rejectionReason: string | null;
    uploadedAt: string;
  }>;
  missingRequiredDocuments: string[];
  events: Array<{ action: string; toStatus: ApplicationStatus | null; note: string | null; actorLabel: string | null; createdAt: string }>;
  canRespond: boolean;
  canWithdraw: boolean;
}

/** SHA-256 of a file computed in the browser, used as a tamper-evidence checksum on the server. */
export async function sha256OfFile(file: File): Promise<string | undefined> {
  try {
    if (typeof crypto === "undefined" || !crypto.subtle) return undefined;
    const digest = await crypto.subtle.digest("SHA-256", await file.arrayBuffer());
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  } catch {
    return undefined;
  }
}

export function submitManufacturerApplication(payload: ManufacturerApplicationPayload) {
  return apiPost<SubmitApplicationResult>(webApiClient, "/manufacturers/applications", payload);
}

export function trackManufacturerApplication(reference: string, contact: string) {
  return apiPost<TrackingView>(webApiClient, "/manufacturers/applications/track", { reference, contact });
}

export function respondToCorrections(
  reference: string,
  contact: string,
  message: string,
  documents: OnboardingDocumentPayload[],
) {
  return apiPost<TrackingView>(webApiClient, "/manufacturers/applications/respond", {
    reference,
    contact,
    message,
    documents: documents.length ? documents : undefined,
  });
}

export function withdrawManufacturerApplication(reference: string, contact: string, reason?: string) {
  return apiPost<TrackingView>(webApiClient, "/manufacturers/applications/withdraw", {
    reference,
    contact,
    reason: reason || undefined,
  });
}
