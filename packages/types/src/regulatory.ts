import { BaseEntity, ID } from "./common";

export enum ApplicationStatus {
  SUBMITTED = "SUBMITTED",
  CONVERTED_TO_CASE = "CONVERTED_TO_CASE",
  REJECTED = "REJECTED",
  WITHDRAWN = "WITHDRAWN",
}

export enum CaseStage {
  APPLICATION_SUBMITTED = "APPLICATION_SUBMITTED",
  DOCUMENT_VERIFICATION = "DOCUMENT_VERIFICATION",
  TECHNICAL_REVIEW = "TECHNICAL_REVIEW",
  QUERY_RAISED = "QUERY_RAISED",
  QUERY_RESPONDED = "QUERY_RESPONDED",
  STATUTORY_FILING = "STATUTORY_FILING",
  INSPECTION_SCHEDULED = "INSPECTION_SCHEDULED",
  SCRUTINY_PASSED = "SCRUTINY_PASSED",
  LICENSE_GRANTED = "LICENSE_GRANTED",
  CASE_COMPLETED = "CASE_COMPLETED",
}

export enum QuotationStatus {
  DRAFT = "DRAFT",
  SENT = "SENT",
  ACCEPTED = "ACCEPTED",
  PAID = "PAID",
  REVISED = "REVISED",
}

export enum DocumentType {
  FORM_25D_LICENSE = "FORM_25D_LICENSE",
  SCHEDULE_T_GMP = "SCHEDULE_T_GMP",
  NABL_COA_REPORT = "NABL_COA_REPORT",
  GST_CERTIFICATE = "GST_CERTIFICATE",
  PAN_CARD = "PAN_CARD",
  FORMULATION_MASTER = "FORMULATION_MASTER",
}

export enum DocumentVerificationStatus {
  QUARANTINE = "QUARANTINE",
  CLEAN = "CLEAN",
  VERIFIED = "VERIFIED",
  REJECTED = "REJECTED",
  EXPIRED = "EXPIRED",
}

export enum VerificationSubmissionStatus {
  PENDING = "PENDING",
  UNDER_REVIEW = "UNDER_REVIEW",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
}

// Backward compatibility alias
export enum RegulatoryServiceType {
  MANUFACTURING_LICENSE = "MANUFACTURING_LICENSE",
  LOAN_LICENSE = "LOAN_LICENSE",
  PRODUCT_CLASSIFICATION = "PRODUCT_CLASSIFICATION",
  LABEL_CLAIMS_REVIEW = "LABEL_CLAIMS_REVIEW",
  GMP_COMPLIANCE = "GMP_COMPLIANCE",
  EXPORT_DOCUMENTATION = "EXPORT_DOCUMENTATION",
  PRODUCT_REGISTRATION = "PRODUCT_REGISTRATION",
}

export const CaseStatus = CaseStage;
export type CaseStatus = CaseStage;

export interface RegulatoryApplication extends BaseEntity {
  applicationNumber: string;
  applicantId: ID;
  organizationId: ID;
  serviceType: string;
  stateAyushAuthority?: string | null;
  formData: Record<string, unknown>;
  status: ApplicationStatus;
}

export interface RegulatoryCase extends BaseEntity {
  caseNumber: string;
  applicationId?: ID | null;
  organizationId: ID;
  assignedConsultantId?: ID | null;
  currentStage: CaseStage;
  slaDeadline: Date | string;
}

export interface RegulatoryQuotation extends BaseEntity {
  caseId: ID;
  consultantId: ID;
  quotationNumber: string;
  statutoryFee: number;
  consultingFee: number;
  gstAmount: number;
  totalAmount: number;
  status: QuotationStatus;
  validUntil: Date | string;
}

export interface Document extends BaseEntity {
  organizationId: ID;
  uploadedById: ID;
  documentType: DocumentType;
  fileName: string;
  fileSizeBytes: number;
  mimeType: string;
  storageKey: string;
  sha256Hash: string;
  verificationStatus: DocumentVerificationStatus;
  verifiedById?: ID | null;
  verifiedAt?: Date | string | null;
  expiryDate?: Date | string | null;
  rejectionReason?: string | null;
}

export interface VerificationSubmission extends BaseEntity {
  organizationId: ID;
  targetLevel: number;
  status: VerificationSubmissionStatus;
  submittedAt: Date | string;
  reviewedById?: ID | null;
  reviewedAt?: Date | string | null;
  reviewRemarks?: string | null;
}

export interface ApplicationTimelineEvent extends BaseEntity {
  caseId: ID;
  stage: CaseStage;
  actorId?: ID | null;
  title: string;
  description?: string | null;
  metadata?: Record<string, unknown> | null;
  createdAt: Date | string;
}
