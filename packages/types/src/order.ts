import { BaseEntity, ID } from "./common";

export enum OrderStatus {
  ORDER_PLACED = "ORDER_PLACED",
  PACKED = "PACKED",
  COURIER = "COURIER",
  IN_TRANSIT = "IN_TRANSIT",
  DELIVERED = "DELIVERED",
  CANCELLED = "CANCELLED",
}

export enum OrderType {
  B2C = "B2C",
  B2B_WHOLESALE = "B2B_WHOLESALE",
}

export enum PaymentStatus {
  CREATED = "CREATED",
  AUTHORIZED = "AUTHORIZED",
  CAPTURED = "CAPTURED",
  REFUNDED = "REFUNDED",
  FAILED = "FAILED",
}

export enum EscrowStatus {
  HELD = "HELD",
  DISBURSED = "DISBURSED",
  REFUNDED = "REFUNDED",
}

export enum PayoutStatus {
  PROCESSED = "PROCESSED",
  FAILED = "FAILED",
}

export interface Cart extends BaseEntity {
  userId?: ID | null;
  guestSessionId?: string | null;
  expiresAt: Date | string;
}

export interface CartItem extends BaseEntity {
  cartId: ID;
  variantId: ID;
  quantity: number;
  reservationLockedUntil?: Date | string | null;
}

export interface Order extends BaseEntity {
  orderNumber: string;
  customerId: ID;
  organizationId?: ID | null;
  orderType: OrderType;
  status: OrderStatus;
  subtotalAmount: number;
  taxAmount: number;
  shippingAmount: number;
  grandTotal: number;
  shippingAddress: Record<string, unknown>;
  billingAddress?: Record<string, unknown> | null;
  gstin?: string | null;
  awbNumber?: string | null;
}

export interface OrderItem extends BaseEntity {
  orderId: ID;
  variantId: ID;
  quantity: number;
  unitPrice: number;
  taxRatePct: number;
  batchCoaId?: ID | null;
}

export interface OrderTrackingEvent extends BaseEntity {
  orderId: ID;
  stage: OrderStatus;
  location?: string | null;
  description?: string | null;
  awbNumber?: string | null;
  courierPartner?: string | null;
  eventTimestamp: Date | string;
  rawPayload?: Record<string, unknown> | null;
}

export interface Payment extends BaseEntity {
  orderId: ID;
  gateway: string;
  razorpayOrderId: string;
  razorpayPaymentId?: string | null;
  razorpaySignature?: string | null;
  amountPaise: number | bigint;
  status: PaymentStatus;
}

export interface EscrowHold extends BaseEntity {
  orderId: ID;
  sellerOrgId: ID;
  amountHeld: number;
  commissionAmount: number;
  status: EscrowStatus;
  disbursedAt?: Date | string | null;
}

export interface PayoutSettlement extends BaseEntity {
  sellerOrgId: ID;
  payoutBatchId: string;
  netAmount: number;
  gstTdsAmount: number;
  utrNumber?: string | null;
  status: PayoutStatus;
  processedAt: Date | string;
}

