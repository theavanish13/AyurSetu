import { BaseEntity } from "./common";

export enum OrganizationType {
  MANUFACTURER = "MANUFACTURER",
  BRAND_OWNER = "BRAND_OWNER",
  DISTRIBUTOR = "DISTRIBUTOR",
  CONSULTANCY_FIRM = "CONSULTANCY_FIRM",
  LABORATORY = "LABORATORY",
}

export enum VerificationStatus {
  UNVERIFIED = "UNVERIFIED",
  PENDING = "PENDING",
  VERIFIED = "VERIFIED",
  REJECTED = "REJECTED",
}

export interface Organization extends BaseEntity {
  name: string;
  legalName: string;
  type: OrganizationType;
  registrationNumber?: string;
  gstin?: string;
  ayushLicenseNumber?: string;
  verificationStatus: VerificationStatus;
  isVerified: boolean;
}
