import { BaseEntity, ID } from "./common";

export enum BusinessConstitution {
  PROPRIETORSHIP = "PROPRIETORSHIP",
  PARTNERSHIP = "PARTNERSHIP",
  LLP = "LLP",
  PVT_LTD = "PVT_LTD",
  PUBLIC_LTD = "PUBLIC_LTD",
  TRUST = "TRUST",
}

export enum OrgRole {
  ORG_OWNER = "ORG_OWNER",
  ORG_ADMIN = "ORG_ADMIN",
  REGULATORY_OFFICER = "REGULATORY_OFFICER",
  QUALITY_MANAGER = "QUALITY_MANAGER",
  SALES_MANAGER = "SALES_MANAGER",
  MEMBER = "MEMBER",
}

export enum OrganizationStatus {
  ACTIVE = "ACTIVE",
  PENDING = "PENDING",
  SUSPENDED = "SUSPENDED",
  REJECTED = "REJECTED",
}

// Backward compatibility alias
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
  legalName: string;
  tradeName: string;
  constitution: BusinessConstitution;
  panNumber: string;
  gstin?: string | null;
  ayushLicenseNo?: string | null;
  licenseValidUntil?: Date | string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  state?: string | null;
  postalCode?: string | null;
  verificationLevel: number; // 1 to 4
  isVerified: boolean;
  status: OrganizationStatus;
}

export interface OrganizationMember extends BaseEntity {
  userId: ID;
  organizationId: ID;
  role: OrgRole;
  status: string;
}

export interface Warehouse extends BaseEntity {
  organizationId: ID;
  code: string;
  name: string;
  addressLine1: string;
  addressLine2?: string | null;
  city: string;
  state: string;
  postalCode: string;
  contactName?: string | null;
  contactPhone?: string | null;
  isActive: boolean;
}

export interface InventoryItem extends BaseEntity {
  warehouseId: ID;
  variantId: ID;
  batchNumber?: string | null;
  quantityOnHand: number;
  quantityReserved: number;
  reorderThreshold: number;
  reorderQuantity: number;
  aisleLocation?: string | null;
}
