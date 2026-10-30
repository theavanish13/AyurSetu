# PHASE 14 – Orders, Payments & Commerce

**Phase Number:** 14  
**Status:** BACKLOG  
**Focus Areas:** ORDERS, PAYMENTS, COMMERCE  

---

## 1. Phase Overview & Objectives

This phase addresses critical commerce, operational administration, quality verification, and technical readiness required for the AyurSetu platform.

---

## 2. Parallel Development Strategy

* **Full-Stack Execution:** Backend services, database state machines, and frontend admin/web interfaces are constructed in parallel.
* **Continuous Testing:** Every task mandates automated unit, integration, and security test coverage.
* **Release Readiness:** Operations and DevOps tasks ensure that the built platform can be packaged, configured, and deployed cleanly.

---

## 3. Tasks & Subtasks Breakdown

### AYU-ORD-001 – Order Checkout & Creation Engine

**Description:** Implement checkout pipeline validating shipping address, stock availability, applying promo discounts, and creating pending orders.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-MKT-005
* AYU-PROD-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-001-01 | Define CreateOrderDto (shippingAddressId, billingAddressId, items, notes) | BACKEND |
| AYU-ORD-001-02 | Implement OrdersService.create in Prisma interactive transaction | BACKEND |
| AYU-ORD-001-03 | Build MultiStepCheckoutPage (Address, Shipping, Payment, Review) in apps/web | FRONTEND |
| AYU-ORD-001-04 | Integrate checkout page with order creation API | INTEGRATION |
| AYU-ORD-001-05 | Write tests verifying atomic order and order item creation | TESTING |


**Acceptance Criteria:**
* Order creation locks unit prices and records snapshot of customer details
* Status initialized as PENDING

**Deliverables:**
* Order creation API
* Multi-step checkout UI in apps/web
* Transaction test suite

---
### AYU-ORD-002 – Order Lifecycle State Machine

**Description:** Implement robust order state machine: PENDING -> CONFIRMED -> PROCESSING -> SHIPPED -> DELIVERED -> CANCELLED.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-002-01 | Implement OrderStateMachine enforcing valid state transitions | BACKEND |
| AYU-ORD-002-02 | Implement OrdersController endpoints (updateStatus, cancelOrder, getOrderDetails) | BACKEND |
| AYU-ORD-002-03 | Build OrderTrackingView with visual progress stepper in apps/web | FRONTEND |
| AYU-ORD-002-04 | Connect order tracking view to API and verify status updates | INTEGRATION |
| AYU-ORD-002-05 | Write unit tests rejecting illegal transitions (e.g. DELIVERED to CANCELLED) | TESTING |


**Acceptance Criteria:**
* All state transitions recorded with timestamp and actor
* Illegal transitions throw 400 Bad Request

**Deliverables:**
* Order state machine backend
* Order tracking UI view
* State transition test suite

---
### AYU-ORD-003 – Pricing Calculation, Taxes & Discount Pipeline

**Description:** Implement calculation pipeline for subtotal, item discounts, shipping charges, and GST breakdown (CGST/SGST/IGST).

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-003-01 | Implement TaxCalculationService computing CGST/SGST (intra-state) vs IGST (inter-state) | BACKEND |
| AYU-ORD-003-02 | Implement PromoCodeService validating discount codes and minimum spend rules | BACKEND |
| AYU-ORD-003-03 | Build OrderSummaryCard displaying itemized subtotal, taxes, shipping, and total in @ayursetu/ui | FRONTEND |
| AYU-ORD-003-04 | Connect tax and discount calculations to checkout summary | INTEGRATION |
| AYU-ORD-003-05 | Write comprehensive calculation tests verifying GST math to 2 decimal places | TESTING |


**Acceptance Criteria:**
* GST calculated accurately based on seller and buyer state codes
* Rounding errors strictly prevented

**Deliverables:**
* TaxCalculationService
* PromoCodeService
* OrderSummaryCard component
* Math test suite

---
### AYU-ORD-004 – Payment Transaction Ledger & Gateway Adapter

**Description:** Implement payment ledger recording transactions, statuses, gateway transaction IDs, and adapter interface for payment processors.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-004-01 | Define PaymentGatewayAdapter interface (createPaymentOrder, verifyPayment, refund) | BACKEND |
| AYU-ORD-004-02 | Implement MockPaymentAdapter for local development and unit tests | BACKEND |
| AYU-ORD-004-03 | Implement PaymentsService recording payment attempts in Payment transaction ledger | BACKEND |
| AYU-ORD-004-04 | Build PaymentSelectionModal with UPI, NetBanking, and Card options in apps/web | FRONTEND |
| AYU-ORD-004-05 | Write tests verifying payment ledger records created on every payment attempt | TESTING |


**Acceptance Criteria:**
* Adapter interface decouples business logic from external payment provider
* Ledger is strictly append-only

**Deliverables:**
* Payment adapter interface
* Mock payment gateway
* Payment ledger service
* Payment modal UI

---
### AYU-ORD-005 – Webhook Ingestion & Payment Verification

**Description:** Implement idempotent webhook endpoint for verifying asynchronous payment notifications and updating order status.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-005-01 | Implement WebhooksController endpoint (POST /api/v1/payments/webhook) with signature check | BACKEND |
| AYU-ORD-005-02 | Implement idempotency lock using Redis/Database to prevent duplicate webhook processing | BACKEND |
| AYU-ORD-005-03 | Update Order status to CONFIRMED and trigger stock confirmation on payment success | BACKEND |
| AYU-ORD-005-04 | Write tests for webhook signature validation and duplicate event replay protection | TESTING |


**Acceptance Criteria:**
* Duplicate webhook events processed safely without double-charging or duplicate orders
* Signatures validated

**Deliverables:**
* Payment webhook controller
* Idempotency mechanism
* Webhook security tests

---
### AYU-ORD-006 – Refund & Credit Note Management

**Description:** Implement refund processing for cancelled orders, returning funds to original payment source and generating credit notes.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-004
* AYU-ORD-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-006-01 | Implement PaymentsService.processRefund with full and partial refund support | BACKEND |
| AYU-ORD-006-02 | Build IssueRefundModal in apps/admin with reason selector and amount input | FRONTEND |
| AYU-ORD-006-03 | Integrate refund action with ledger and test credit note generation | INTEGRATION |
| AYU-ORD-006-04 | Write tests ensuring refund amount cannot exceed original payment amount | TESTING |


**Acceptance Criteria:**
* Refunds recorded in ledger with gateway refund ID
* Partial refunds tracked accurately

**Deliverables:**
* Refund API service
* Admin refund modal
* Refund validation test suite

---
### AYU-ORD-007 – Stock Allocation, Reservation & De-allocation

**Description:** Implement stock reservation upon order creation and automatic release if payment expires within 15 minutes.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-001
* AYU-PROD-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-007-01 | Implement InventoryService.reserveStock and releaseStock methods | BACKEND |
| AYU-ORD-007-02 | Implement scheduled background worker releasing expired stock reservations | BACKEND |
| AYU-ORD-007-03 | Commit reserved stock to fulfilled stock upon successful payment | BACKEND |
| AYU-ORD-007-04 | Write concurrency stress tests verifying inventory cannot be oversold under load | TESTING |


**Acceptance Criteria:**
* Stock reserved for 15 minutes during checkout
* Unpaid reservations released back to available pool

**Deliverables:**
* Stock reservation logic
* Reservation expiration worker
* Concurrency tests

---
### AYU-ORD-008 – GST Invoice Generation & PDF Engine

**Description:** Implement compliant GST Tax Invoice generation capturing seller GSTIN, buyer GSTIN, HSN codes, and tax breakdowns.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-008-01 | Define Invoice model and sequential invoice numbering (INV-YYYY-XXXXX) | BACKEND |
| AYU-ORD-008-02 | Implement InvoicesService generating HTML/PDF invoice templates | BACKEND |
| AYU-ORD-008-03 | Build DownloadInvoiceButton in customer portal and admin order views | FRONTEND |
| AYU-ORD-008-04 | Connect invoice download to API and verify PDF rendering | INTEGRATION |
| AYU-ORD-008-05 | Write tests verifying statutory GST invoice mandatory fields | TESTING |


**Acceptance Criteria:**
* Invoices contain all statutory Indian GST fields including HSN code per item
* PDF downloads reliably

**Deliverables:**
* Invoice generation engine
* PDF template
* Download UI component
* Invoice tests

---
### AYU-ORD-009 – Shipment Fulfillment Records & Dispatch Tracking

**Description:** Implement fulfillment dispatch records, AWB/tracking number assignment, and delivery partner status updates.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ORD-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-ORD-009-01 | Define Shipment entity (carrier, trackingNumber, dispatchedAt, estimatedDelivery) | BACKEND |
| AYU-ORD-009-02 | Implement OrdersController.createShipment endpoint updating status to SHIPPED | BACKEND |
| AYU-ORD-009-03 | Build CreateShipmentModal in seller portal with carrier dropdown and AWB input in apps/web | FRONTEND |
| AYU-ORD-009-04 | Connect shipment creation to API and verify customer tracking link updates | INTEGRATION |
| AYU-ORD-009-05 | Write tests for shipment creation and order status synchronization | TESTING |


**Acceptance Criteria:**
* Assigning tracking number advances order to SHIPPED
* Customer receives dispatch notification

**Deliverables:**
* Shipment API endpoints
* Create shipment modal UI
* Shipment integration tests

---
