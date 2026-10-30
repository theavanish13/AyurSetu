# PHASE 14 – Orders, Payments & Commerce

**Phase Number:** 14  
**Status:** BACKLOG  
**Focus Areas:** BACKEND, FRONTEND, INTEGRATION, TESTING  

---

## 1. Phase Overview & Objectives

This phase implements the commercial engine of AyurSetu: the 5-stage order state machine, Razorpay payment gateway integration, dropped webhook reconciliation crons, B2B milestone escrow holding, T+3 seller settlement payouts, automated GST-compliant invoicing, and courier integrations (Shiprocket/Delhivery).

---

## 2. Parallel Development Strategy

* **Payment & Webhook Pipeline First:** Razorpay signature verification and automated reconciliation crons are completed and tested against mock webhooks before UI integration.
* **Fulfillment & Invoicing Workstream:** Logistics integration and PDF tax invoice generation are built in parallel with buyer checkout screens.

---

## 3. Tasks & Subtasks Breakdown

### AYU-ORD-001 – Order State Machine & Fulfillment Lifecycle Service

**Description:** Implement the 5-stage order fulfillment state machine (ORDER_PLACED -> PACKED -> COURIER -> IN_TRANSIT -> DELIVERED) from the prototype.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-007
* AYU-BE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-001-01 | Codify OrderStatus enum: PENDING_PAYMENT, ORDER_PLACED, PACKED, COURIER, IN_TRANSIT, DELIVERED, CANCELLED, REFUNDED | BACKEND |
| AYU-ORD-001-02 | Implement OrderStateMachine enforcing valid forward transitions and logging state change events | BACKEND |
| AYU-ORD-001-03 | Implement batch number allocation upon order advancing to PACKED stage | BACKEND |
| AYU-ORD-001-04 | Automatically trigger stock deduction and cart clearing upon successful payment transition | BACKEND |
| AYU-ORD-001-05 | Write unit tests verifying legal transitions and rejection of invalid jumps | TESTING |

**Acceptance Criteria:**
* Order fulfillment advances strictly through the 5 standardized stages
* Batch numbers allocated and inventory permanently deducted upon payment

**Deliverables:**
* Order service in apps/api/src/modules/orders/

---
### AYU-ORD-002 – Razorpay Payment Gateway Integration & Signature Verification

**Description:** Implement Razorpay payment order creation, client SDK checkout integration, and HMAC-SHA256 signature verification.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-002-01 | Implement RazorpayService wrapping Razorpay Node SDK with API key and secret | BACKEND |
| AYU-ORD-002-02 | Implement POST /orders/create-intent creating Razorpay order with amount in paise, currency INR, and receipt ID | BACKEND |
| AYU-ORD-002-03 | Integrate Razorpay Checkout modal in apps/web supporting UPI, Cards, NetBanking, and Wallets | FRONTEND |
| AYU-ORD-002-04 | Implement POST /orders/verify-payment verifying crypto HMAC-SHA256 signature matching secret | BACKEND |
| AYU-ORD-002-05 | Persist Payment record and transition order to ORDER_PLACED upon valid signature | BACKEND |
| AYU-ORD-002-06 | Write unit tests asserting that tampered signatures are rejected with 400 Bad Request | TESTING |

**Acceptance Criteria:**
* Razorpay checkout modal opens smoothly and completes payment
* Cryptographic signature verification blocks fraudulent payment attempts

**Deliverables:**
* Payment module in apps/api/src/modules/payments/

---
### AYU-ORD-003 – Payment Webhook Failure & BullMQ Cron Reconciliation

**Description:** Implement asynchronous webhook handlers and automated 10-minute reconciliation crons resolving dropped or delayed payment callbacks.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-002
* AYU-BE-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-003-01 | Implement POST /webhooks/razorpay verifying webhook signature header (x-razorpay-signature) | BACKEND |
| AYU-ORD-003-02 | Handle payment.captured event: mark order as PAID and dispatch fulfillment notification | BACKEND |
| AYU-ORD-003-03 | Handle payment.failed event: mark order as PAYMENT_FAILED and release Redis stock lock | BACKEND |
| AYU-ORD-003-04 | Implement BullMQ reconciliation cron querying Razorpay API every 10 minutes for pending orders older than 15 minutes | BACKEND |
| AYU-ORD-003-05 | Auto-reconcile orders where customer paid but browser crashed before /verify-payment was reached | BACKEND |

**Acceptance Criteria:**
* Webhooks processed idempotently with signature verification
* Automated cron recovers dropped webhooks and confirms orphaned payments

**Deliverables:**
* Webhook & reconciliation in apps/api/src/modules/payments/reconciliation.service.ts

---
### AYU-ORD-004 – Escrow Holding & Milestone Release Engine

**Description:** Implement escrow account management holding buyer funds and releasing milestone disbursements for B2B orders and regulatory cases.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-002
* AYU-B2B-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-004-01 | Implement EscrowService tracking held funds, disbursement schedules, and release triggers | BACKEND |
| AYU-ORD-004-02 | Hold 30% advance for custom B2B production and release to manufacturer upon QC lab report approval | BACKEND |
| AYU-ORD-004-03 | Hold remaining 70% balance and release upon confirmed delivery and warehouse receipt | BACKEND |
| AYU-ORD-004-04 | Support administrative escrow freeze in the event of an active dispute | BACKEND |
| AYU-ORD-004-05 | Write tests simulating complete milestone escrow deposit and disbursement cycle | TESTING |

**Acceptance Criteria:**
* Escrow engine protects buyer funds until production and delivery milestones are verified
* Administrative freezes stop unauthorized fund disbursements during disputes

**Deliverables:**
* Escrow service in apps/api/src/modules/payments/escrow.service.ts

---
### AYU-ORD-005 – Seller Payout Calculation & T+3 Settlement Engine

**Description:** Implement automated seller payouts on standard T+3 business day cycles post-delivery, deducting platform commission and GST.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-001
* AYU-BE-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-005-01 | Codify payout math: Net Seller Payout = Order Total - Platform Commission (8% B2C / 3.5% B2B) - Commission GST (18%) - Gateway Fee (2%) | BACKEND |
| AYU-ORD-005-02 | Implement daily BullMQ settlement worker scanning orders delivered >= 3 business days ago | BACKEND |
| AYU-ORD-005-03 | Generate automated payout batch instructions (NEFT/IMPS) via bank integration API | BACKEND |
| AYU-ORD-005-04 | Generate seller Input Tax Credit (ITC) tax invoice for platform commission services | BACKEND |
| AYU-ORD-005-05 | Build seller PayoutsDashboard in apps/web showing pending settlements, historical payouts, and invoices | FRONTEND |
| AYU-ORD-005-06 | Write unit tests verifying payout calculation arithmetic across tax slabs | TESTING |

**Acceptance Criteria:**
* Payout calculations deduct exact commission and GST amounts
* Automated settlement batches generated on T+3 schedule

**Deliverables:**
* Settlement engine in apps/api/src/modules/payments/settlement.service.ts

---
### AYU-ORD-006 – Automated GST Invoicing & Tax Breakdown Engine

**Description:** Implement automated tax invoice generation producing compliant GST invoices with HSN codes, SGST/CGST/IGST breakdown, and QR codes.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-006-01 | Implement GSTCalculationService determining intra-state (CGST + SGST) vs inter-state (IGST) tax rules | BACKEND |
| AYU-ORD-006-02 | Generate consecutive statutory invoice numbers (e.g. AS-INV-2026-00892) per financial year | BACKEND |
| AYU-ORD-006-03 | Implement PDF invoice generation worker using PDFKit/Puppeteer with seller and buyer GSTIN details | BACKEND |
| AYU-ORD-006-04 | Store generated invoice PDFs in private S3 bucket and link presigned download URL on order page | BACKEND |
| AYU-ORD-006-05 | Write tests validating GST tax splits across different state destinations | TESTING |

**Acceptance Criteria:**
* Compliant GST tax invoices generated automatically for all completed orders
* Intra-state vs inter-state tax splits computed accurately

**Deliverables:**
* Invoice service in apps/api/src/modules/orders/invoice.service.ts

---
### AYU-ORD-007 – Returns, Refunds & Cancellation Service

**Description:** Implement customer order cancellation before dispatch, return requests within statutory window, and automated Razorpay refunds.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-001
* AYU-ORD-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-007-01 | Allow 1-click customer cancellation if order status is ORDER_PLACED (prior to PACKED) | BACKEND |
| AYU-ORD-007-02 | Automatically initiate 100% Razorpay refund upon cancellation and restock inventory | BACKEND |
| AYU-ORD-007-03 | Implement return request workflow allowing buyers to report damaged goods or seal tampering with photo upload | FRONTEND |
| AYU-ORD-007-04 | Build seller return approval desk with options: "Accept Return & Refund", "Offer Replacement", "Reject Claim" | FRONTEND |
| AYU-ORD-007-05 | Write tests asserting refund API execution and inventory restock behavior | TESTING |

**Acceptance Criteria:**
* Pre-dispatch cancellations refund customers automatically and restock inventory
* Return requests supported with photo proof uploads and merchant review

**Deliverables:**
* Returns module in apps/api/src/modules/orders/returns.service.ts

---
### AYU-ORD-008 – Shipping & Logistics Courier Integration (Shiprocket / Delhivery)

**Description:** Integrate third-party logistics APIs for automated AWB generation, pickup scheduling, label printing, and tracking webhooks.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-008-01 | Implement LogisticsService interface with Shiprocket and Delhivery adapters | BACKEND |
| AYU-ORD-008-02 | Automatically generate AWB shipping label when seller marks order as PACKED | BACKEND |
| AYU-ORD-008-03 | Implement printable shipping label (4x6 thermal format) with barcode and consignee address | FRONTEND |
| AYU-ORD-008-04 | Implement logistics webhook endpoint (/webhooks/courier) capturing pickup, transit, and delivery events | BACKEND |
| AYU-ORD-008-05 | Write integration tests validating courier order creation and tracking event mapping | TESTING |

**Acceptance Criteria:**
* Shipping labels and AWBs generated automatically upon packing
* Logistics webhooks advance order fulfillment stages in real-time

**Deliverables:**
* Logistics module in apps/api/src/modules/logistics/

---
### AYU-ORD-009 – Order & Commerce E2E Integration Testing Suite

**Description:** Write end-to-end integration test suites verifying checkout, payment authorization, webhook reconciliation, and fulfillment.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-001
* AYU-ORD-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-009-01 | Write test simulating full order lifecycle from cart checkout through payment, packing, and delivery | TESTING |
| AYU-ORD-009-02 | Write test verifying HMAC signature verification and payment capture | TESTING |
| AYU-ORD-009-03 | Write test simulating network drop and verifying BullMQ reconciliation cron marks order paid | TESTING |
| AYU-ORD-009-04 | Write test verifying seller payout calculation and T+3 batch disbursement | TESTING |
| AYU-ORD-009-05 | Achieve >85% code coverage across orders, payments, and commerce modules | TESTING |

**Acceptance Criteria:**
* Complete order commerce lifecycle tested and verified
* Zero financial reconciliation errors or inventory leaks

**Deliverables:**
* Order tests in apps/api/test/orders.e2e-spec.ts
