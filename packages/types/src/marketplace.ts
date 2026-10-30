import { BaseEntity, ID } from "./common";

export enum FormulationType {
  CLASSICAL = "CLASSICAL",
  PATENT_PROPRIETARY = "PATENT_PROPRIETARY",
  COSMETIC = "COSMETIC",
  FOOD_SUPPLEMENT = "FOOD_SUPPLEMENT",
}

export enum ProductStatus {
  DRAFT = "DRAFT",
  UNDER_REVIEW = "UNDER_REVIEW",
  PUBLISHED = "PUBLISHED",
  REJECTED = "REJECTED",
  DELISTED = "DELISTED",
}

export enum PricingTier {
  RETAIL = "RETAIL",
  WHOLESALE = "WHOLESALE",
  INSTITUTIONAL = "INSTITUTIONAL",
}

export interface Category extends BaseEntity {
  name: string;
  slug: string;
  description?: string | null;
  parentId?: ID | null;
  displayOrder: number;
}

export interface Brand extends BaseEntity {
  name: string;
  slug: string;
  logoUrl?: string | null;
  organizationId: ID;
}

export interface Product extends BaseEntity {
  organizationId: ID;
  brandId?: ID | null;
  categoryId: ID;
  title: string;
  ayurvedicName?: string | null;
  slug: string;
  shortDescription?: string | null;
  fullDescription?: string | null;
  formulationType: FormulationType;
  classicalTextRef?: string | null;
  latinBinomials: string[];
  activeIngredients?: Record<string, unknown> | null;
  dosageForm?: string | null;
  indications: string[];
  contraindications: string[];
  isScheduleE1: boolean;
  scheduleE1Warning?: string | null;
  ayushLicenseNo?: string | null;
  verificationLevel: number;
  status: ProductStatus;
  rejectionReason?: string | null;
  images: string[];
}

export interface ProductVariant extends BaseEntity {
  productId: ID;
  sku: string;
  barcode?: string | null;
  packagingSize: string;
  retailMrp: number;
  sellingPrice: number;
  baseMoq: number;
  bulk5xDiscountPct: number;
  stockQuantity: number;
}

export interface BatchCOA extends BaseEntity {
  variantId: ID;
  batchNumber: string;
  manufacturingDate: Date | string;
  expiryDate: Date | string;
  nablLabName: string;
  nablReportNo: string;
  heavyMetalsPass: boolean;
  microbiologicalPass: boolean;
  pesticideResiduesPass?: boolean;
  assayParameters?: Record<string, unknown> | null;
  documentId?: ID | null;
}

export interface ProductModerationLog extends BaseEntity {
  productId: ID;
  auditorId: ID;
  action: string;
  comments: string;
}

export interface Review extends BaseEntity {
  productId: ID;
  userId: ID;
  rating: number; // 1 to 5
  comment?: string | null;
  isVerifiedBuyer: boolean;
}

export interface ComparisonTray extends BaseEntity {
  userId: ID;
  productIds: ID[];
}
