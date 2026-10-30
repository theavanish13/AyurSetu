import { BaseEntity, ID } from "./common";

export enum UserRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  ADMIN = "ADMIN",
  REGULATORY_CONSULTANT = "REGULATORY_CONSULTANT",
  MANUFACTURER = "MANUFACTURER",
  BRAND_OWNER = "BRAND_OWNER",
  DISTRIBUTOR = "DISTRIBUTOR",
  RETAIL_CUSTOMER = "RETAIL_CUSTOMER",
}

export enum UserStatus {
  ACTIVE = "ACTIVE",
  PENDING_VERIFICATION = "PENDING_VERIFICATION",
  SUSPENDED = "SUSPENDED",
  DEACTIVATED = "DEACTIVATED",
}

export interface User extends BaseEntity {
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  status: UserStatus;
  organizationId?: ID;
}
