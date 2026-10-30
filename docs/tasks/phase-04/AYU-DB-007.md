# AYU-DB-007 – Orders, Commerce, Escrow & Payment Prisma Models

**Phase:** Phase 04 – Database Architecture & Prisma Schema  
**Task ID:** `AYU-DB-007`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Data Architecture & Database Team  
**Primary Deliverables:** Commerce and payment schema additions in apps/api/prisma/schema.prisma  

---

## 1. Executive Summary & Objective

Implement Prisma models for shopping carts, 5-stage order fulfillment, Razorpay transactions, escrow, and seller payouts.

This task is part of **Phase 04 (Database Architecture & Prisma Schema)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-005`
* `AYU-DB-006`

### Downstream Dependents:
* Subsequent tasks in Phase 04 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DB-007-01` | Implement Cart and CartItem models supporting guest carts and 15-minute stock reservation locks | `DATABASE` | Implementation, interface wiring, and validation of implement cart and cartitem models supporting guest carts and 15-minute stock reservation locks. |
| `AYU-DB-007-02` | Implement Order model with 5-stage status enum (ORDER_PLACED, PACKED, COURIER, IN_TRANSIT, DELIVERED) | `DATABASE` | Implementation, interface wiring, and validation of implement order model with 5-stage status enum (order_placed, packed, courier, in_transit, delivered). |
| `AYU-DB-007-03` | Implement OrderItem model capturing unitPrice, taxAmount (GST 5%/12%/18%), and allocated batchNumber | `DATABASE` | Implementation, interface wiring, and validation of implement orderitem model capturing unitprice, taxamount (gst 5%/12%/18%), and allocated batchnumber. |
| `AYU-DB-007-04` | Implement Payment model tracking Razorpay orderId, paymentId, signatureHash, and status | `DATABASE` | Implementation, interface wiring, and validation of implement payment model tracking razorpay orderid, paymentid, signaturehash, and status. |
| `AYU-DB-007-05` | Implement EscrowHold and PayoutSettlement models tracking T+3 seller payouts, platform commission, and GST ITC | `DATABASE` | Implementation, interface wiring, and validation of implement escrowhold and payoutsettlement models tracking t+3 seller payouts, platform commission, and gst itc. |
| `AYU-DB-007-06` | Implement OrderTrackingEvent model recording AWB number, courier updates, and timestamped milestone events | `DATABASE` | Implementation, interface wiring, and validation of implement ordertrackingevent model recording awb number, courier updates, and timestamped milestone events. |

### Subtask Implementation Deep Dive:
#### `AYU-DB-007-01`: Implement Cart and CartItem models supporting guest carts and 15-minute stock reservation locks
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement cart and cartitem models supporting guest carts and 15-minute stock reservation locks within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-007-02`: Implement Order model with 5-stage status enum (ORDER_PLACED, PACKED, COURIER, IN_TRANSIT, DELIVERED)
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement order model with 5-stage status enum (order_placed, packed, courier, in_transit, delivered) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-007-03`: Implement OrderItem model capturing unitPrice, taxAmount (GST 5%/12%/18%), and allocated batchNumber
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement orderitem model capturing unitprice, taxamount (gst 5%/12%/18%), and allocated batchnumber within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-007-04`: Implement Payment model tracking Razorpay orderId, paymentId, signatureHash, and status
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement payment model tracking razorpay orderid, paymentid, signaturehash, and status within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-007-05`: Implement EscrowHold and PayoutSettlement models tracking T+3 seller payouts, platform commission, and GST ITC
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement escrowhold and payoutsettlement models tracking t+3 seller payouts, platform commission, and gst itc within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-007-06`: Implement OrderTrackingEvent model recording AWB number, courier updates, and timestamped milestone events
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement ordertrackingevent model recording awb number, courier updates, and timestamped milestone events within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/prisma/schema.prisma`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] 5-stage order fulfillment lifecycle and Razorpay payment tracking fully represented
- [x] Financial models enforce exact GST and commission arithmetic
- [x] `AYU-DB-007-01`: Implement Cart and CartItem models supporting guest carts and 15-minute stock reservation locks fully implemented and verified
- [x] `AYU-DB-007-02`: Implement Order model with 5-stage status enum (ORDER_PLACED, PACKED, COURIER, IN_TRANSIT, DELIVERED) fully implemented and verified
- [x] `AYU-DB-007-03`: Implement OrderItem model capturing unitPrice, taxAmount (GST 5%/12%/18%), and allocated batchNumber fully implemented and verified
- [x] `AYU-DB-007-04`: Implement Payment model tracking Razorpay orderId, paymentId, signatureHash, and status fully implemented and verified
- [x] `AYU-DB-007-05`: Implement EscrowHold and PayoutSettlement models tracking T+3 seller payouts, platform commission, and GST ITC fully implemented and verified
- [x] `AYU-DB-007-06`: Implement OrderTrackingEvent model recording AWB number, courier updates, and timestamped milestone events fully implemented and verified

---

## 7. Quality Assurance & Verification Steps

### Automated Testing:
```bash
# Run unit and integration tests covering this task
npm run test --workspace=apps/api
npm run typecheck
```

### Manual Verification Checklist:
1. Verify that all subtasks are executed and code compiles with zero TypeScript errors (`npm run typecheck`).
2. Verify that unit and integration tests pass cleanly with high test coverage.
3. Verify that all file touchpoints exist and conform to repository standards.
