import { BaseEntity, ID } from "./common";

export enum PlatformRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  REGULATORY_ADMIN = "REGULATORY_ADMIN",
  MARKETPLACE_ADMIN = "MARKETPLACE_ADMIN",
  COMPLIANCE_OFFICER = "COMPLIANCE_OFFICER",
  SENIOR_CONSULTANT = "SENIOR_CONSULTANT",
  VAIDYA = "VAIDYA",
  MANUFACTURER_ADMIN = "MANUFACTURER_ADMIN",
  DISTRIBUTOR_ADMIN = "DISTRIBUTOR_ADMIN",
  CONSUMER = "CONSUMER",
}

// Backward compatibility alias
export const UserRole = {
  ...PlatformRole,
  ADMIN: PlatformRole.SUPER_ADMIN,
  REGULATORY_CONSULTANT: PlatformRole.SENIOR_CONSULTANT,
  MANUFACTURER: PlatformRole.MANUFACTURER_ADMIN,
  BRAND_OWNER: PlatformRole.MANUFACTURER_ADMIN,
  DISTRIBUTOR: PlatformRole.DISTRIBUTOR_ADMIN,
  RETAIL_CUSTOMER: PlatformRole.CONSUMER,
} as const;
export type UserRole = PlatformRole;

export enum UserStatus {
  ACTIVE = "ACTIVE",
  PENDING_VERIFICATION = "PENDING_VERIFICATION",
  SUSPENDED = "SUSPENDED",
  DEACTIVATED = "DEACTIVATED",
}

export enum OtpPurpose {
  REGISTRATION = "REGISTRATION",
  LOGIN_2FA = "LOGIN_2FA",
  LICENSE_SUBMIT = "LICENSE_SUBMIT",
  PASSWORD_RESET = "PASSWORD_RESET",
}

export enum Permission {
  ORG_VIEW = "org:view",
  ORG_EDIT = "org:edit",
  ORG_MANAGE_MEMBERS = "org:manage_members",
  REGULATORY_CASE_CREATE = "regulatory:case:create",
  REGULATORY_CASE_VIEW = "regulatory:case:view",
  REGULATORY_CASE_UPDATE = "regulatory:case:update",
  REGULATORY_CASE_ASSIGN = "regulatory:case:assign",
  PRODUCT_CREATE = "product:create",
  PRODUCT_UPDATE = "product:update",
  PRODUCT_DELETE = "product:delete",
  PRODUCT_MODERATE = "product:moderate",
  RFQ_CREATE = "rfq:create",
  RFQ_VIEW = "rfq:view",
  QUOTE_SUBMIT = "quote:submit",
  ORDER_MANAGE = "order:manage",
  AUDIT_LOG_VIEW = "audit:view",
  PLATFORM_SETTINGS_MANAGE = "platform:settings",
}

export interface User extends BaseEntity {
  email: string;
  phone?: string | null;
  firstName: string;
  lastName: string;
  platformRole: PlatformRole;
  status: UserStatus;
  emailVerified: boolean;
  phoneVerified: boolean;
  avatarUrl?: string | null;
  deletedAt?: Date | string | null;
}

export interface UserSession extends BaseEntity {
  userId: ID;
  ipAddress?: string | null;
  userAgent?: string | null;
  isActive: boolean;
  lastActiveAt: Date | string;
}

export interface OtpRecord extends BaseEntity {
  phoneOrEmail: string;
  otpHash: string;
  purpose: OtpPurpose;
  expiresAt: Date | string;
  attempts: number;
  consumed: boolean;
}
