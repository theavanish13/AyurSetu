import { BaseEntity, ID } from "./common";

export enum RfqStatus {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
  QUOTES_RECEIVED = "QUOTES_RECEIVED",
  ACCEPTED = "ACCEPTED",
  CLOSED = "CLOSED",
  CANCELLED = "CANCELLED",
}

export enum SupplierQuoteStatus {
  SUBMITTED = "SUBMITTED",
  SHORTLISTED = "SHORTLISTED",
  ACCEPTED = "ACCEPTED",
  REJECTED = "REJECTED",
}

export enum MilestoneStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
}

export interface RFQ extends BaseEntity {
  rfqNumber: string;
  buyerOrganizationId: ID;
  title: string;
  deliveryPincode: string;
  deliveryState?: string | null;
  targetDeliveryDate?: Date | string | null;
  paymentTerms?: string | null;
  notes?: string | null;
  status: RfqStatus;
}

export interface RFQItem extends BaseEntity {
  rfqId: ID;
  variantId: ID;
  quantityRequested: number;
  targetUnitPrice?: number | null;
  packagingSpec?: string | null;
}

export interface SupplierQuote extends BaseEntity {
  rfqId: ID;
  supplierOrganizationId: ID;
  quoteNumber: string;
  unitPriceOffered: number;
  moqOffered: number;
  leadTimeDays: number;
  paymentTerms?: string | null;
  notes?: string | null;
  validUntil: Date | string;
  status: SupplierQuoteStatus;
}

export interface PurchaseOrder extends BaseEntity {
  poNumber: string;
  rfqId: ID;
  quoteId: ID;
  buyerOrgId: ID;
  supplierOrgId: ID;
  totalAmount: number;
  advanceAmount: number;
  deliveryTerms?: string | null;
  status: string;
}

export interface ProductionMilestone extends BaseEntity {
  poId: ID;
  title: string;
  description?: string | null;
  targetDate: Date | string;
  status: MilestoneStatus;
  proofDocumentId?: ID | null;
}

export interface WholesalePriceTier extends BaseEntity {
  variantId: ID;
  minQuantity: number;
  unitPrice: number;
  discountPct: number;
}

