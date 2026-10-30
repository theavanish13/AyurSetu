import { BaseEntity, ID } from "./common";

export enum ProductStatus {
  DRAFT = "DRAFT",
  PENDING_APPROVAL = "PENDING_APPROVAL",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
  ARCHIVED = "ARCHIVED",
}

export enum PricingTier {
  RETAIL = "RETAIL",
  WHOLESALE = "WHOLESALE",
  INSTITUTIONAL = "INSTITUTIONAL",
}

export interface Product extends BaseEntity {
  name: string;
  slug: string;
  description: string;
  manufacturerId: ID;
  ayushLicenseNumber?: string;
  status: ProductStatus;
  retailPrice: number;
  wholesalePrice?: number;
  moq: number;
  inStock: boolean;
}
