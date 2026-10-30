import { BaseEntity, ID } from "./common";

export enum RegulatoryServiceType {
  MANUFACTURING_LICENSE = "MANUFACTURING_LICENSE",
  LOAN_LICENSE = "LOAN_LICENSE",
  PRODUCT_CLASSIFICATION = "PRODUCT_CLASSIFICATION",
  LABEL_CLAIMS_REVIEW = "LABEL_CLAIMS_REVIEW",
  GMP_COMPLIANCE = "GMP_COMPLIANCE",
  EXPORT_DOCUMENTATION = "EXPORT_DOCUMENTATION",
  PRODUCT_REGISTRATION = "PRODUCT_REGISTRATION",
}

export enum CaseStatus {
  DRAFT = "DRAFT",
  SUBMITTED = "SUBMITTED",
  UNDER_REVIEW = "UNDER_REVIEW",
  DOCUMENT_REQUESTED = "DOCUMENT_REQUESTED",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  REJECTED = "REJECTED",
}

export interface RegulatoryCase extends BaseEntity {
  caseNumber: string;
  organizationId: ID;
  serviceType: RegulatoryServiceType;
  status: CaseStatus;
  assignedConsultantId?: ID;
  title: string;
  description?: string;
}
