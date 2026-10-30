# AYU-ORD-003 – Payment Webhook Failure & BullMQ Cron Reconciliation

**Phase:** Phase 14 – Orders, Payments & Commerce  
**Task ID:** `AYU-ORD-003`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Webhook & reconciliation in apps/api/src/modules/payments/reconciliation.service.ts  

---

## 1. Executive Summary & Objective

Implement asynchronous webhook handlers and automated 10-minute reconciliation crons resolving dropped or delayed payment callbacks.

This task is part of **Phase 14 (Orders, Payments & Commerce)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-002`
* `AYU-BE-008`

### Downstream Dependents:
* Subsequent tasks in Phase 14 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ORD-003-01` | Implement POST /webhooks/razorpay verifying webhook signature header (x-razorpay-signature) | `BACKEND` | Implementation, interface wiring, and validation of implement post /webhooks/razorpay verifying webhook signature header (x-razorpay-signature). |
| `AYU-ORD-003-02` | Handle payment.captured event: mark order as PAID and dispatch fulfillment notification | `BACKEND` | Implementation, interface wiring, and validation of handle payment.captured event: mark order as paid and dispatch fulfillment notification. |
| `AYU-ORD-003-03` | Handle payment.failed event: mark order as PAYMENT_FAILED and release Redis stock lock | `BACKEND` | Implementation, interface wiring, and validation of handle payment.failed event: mark order as payment_failed and release redis stock lock. |
| `AYU-ORD-003-04` | Implement BullMQ reconciliation cron querying Razorpay API every 10 minutes for pending orders older than 15 minutes | `BACKEND` | Implementation, interface wiring, and validation of implement bullmq reconciliation cron querying razorpay api every 10 minutes for pending orders older than 15 minutes. |
| `AYU-ORD-003-05` | Auto-reconcile orders where customer paid but browser crashed before /verify-payment was reached | `BACKEND` | Implementation, interface wiring, and validation of auto-reconcile orders where customer paid but browser crashed before /verify-payment was reached. |

### Subtask Implementation Deep Dive:
#### `AYU-ORD-003-01`: Implement POST /webhooks/razorpay verifying webhook signature header (x-razorpay-signature)
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement post /webhooks/razorpay verifying webhook signature header (x-razorpay-signature) within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-003-02`: Handle payment.captured event: mark order as PAID and dispatch fulfillment notification
- **Area:** `BACKEND`
- **Objective:** Implement and verify handle payment.captured event: mark order as paid and dispatch fulfillment notification within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-003-03`: Handle payment.failed event: mark order as PAYMENT_FAILED and release Redis stock lock
- **Area:** `BACKEND`
- **Objective:** Implement and verify handle payment.failed event: mark order as payment_failed and release redis stock lock within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-003-04`: Implement BullMQ reconciliation cron querying Razorpay API every 10 minutes for pending orders older than 15 minutes
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement bullmq reconciliation cron querying razorpay api every 10 minutes for pending orders older than 15 minutes within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-003-05`: Auto-reconcile orders where customer paid but browser crashed before /verify-payment was reached
- **Area:** `BACKEND`
- **Objective:** Implement and verify auto-reconcile orders where customer paid but browser crashed before /verify-payment was reached within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/payments/reconciliation.service.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Webhooks processed idempotently with signature verification
- [ ] Automated cron recovers dropped webhooks and confirms orphaned payments
- [ ] `AYU-ORD-003-01`: Implement POST /webhooks/razorpay verifying webhook signature header (x-razorpay-signature) fully implemented and verified
- [ ] `AYU-ORD-003-02`: Handle payment.captured event: mark order as PAID and dispatch fulfillment notification fully implemented and verified
- [ ] `AYU-ORD-003-03`: Handle payment.failed event: mark order as PAYMENT_FAILED and release Redis stock lock fully implemented and verified
- [ ] `AYU-ORD-003-04`: Implement BullMQ reconciliation cron querying Razorpay API every 10 minutes for pending orders older than 15 minutes fully implemented and verified
- [ ] `AYU-ORD-003-05`: Auto-reconcile orders where customer paid but browser crashed before /verify-payment was reached fully implemented and verified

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
