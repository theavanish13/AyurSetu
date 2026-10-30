# AYU-MKT-006 – Checkout Flow & Pincode Serviceability Check

**Phase:** Phase 12 – Public Marketplace  
**Task ID:** `AYU-MKT-006`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Checkout in apps/web/src/features/checkout/  

---

## 1. Executive Summary & Objective

Implement checkout steps including delivery address selection, Indian pincode serviceability validation, and tax calculation.

This task is part of **Phase 12 (Public Marketplace)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-MKT-004`
* `AYU-ORD-001`

### Downstream Dependents:
* Subsequent tasks in Phase 12 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-MKT-006-01` | Implement CheckoutPage with 3 steps: Shipping Address, Delivery Method, Payment | `FRONTEND` | Implementation, interface wiring, and validation of implement checkoutpage with 3 steps: shipping address, delivery method, payment. |
| `AYU-MKT-006-02` | Validate Indian 6-digit PIN code against logistics serviceability API (Shiprocket/Delhivery) | `BACKEND` | Implementation, interface wiring, and validation of validate indian 6-digit pin code against logistics serviceability api (shiprocket/delhivery). |
| `AYU-MKT-006-03` | Calculate accurate shipping rates and estimated delivery turnaround dates based on destination zone | `BACKEND` | Implementation, interface wiring, and validation of calculate accurate shipping rates and estimated delivery turnaround dates based on destination zone. |
| `AYU-MKT-006-04` | Compute itemized order summary (Subtotal, GST 5%/12%/18%, Shipping Fee, Total Amount Payable) | `FRONTEND` | Implementation, interface wiring, and validation of compute itemized order summary (subtotal, gst 5%/12%/18%, shipping fee, total amount payable). |
| `AYU-MKT-006-05` | Enforce pre-checkout validation asserting valid active inventory reservation lock | `BACKEND` | Implementation, interface wiring, and validation of enforce pre-checkout validation asserting valid active inventory reservation lock. |
| `AYU-MKT-006-06` | Write Playwright tests verifying complete checkout sequence up to payment launch | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying complete checkout sequence up to payment launch. |

### Subtask Implementation Deep Dive:
#### `AYU-MKT-006-01`: Implement CheckoutPage with 3 steps: Shipping Address, Delivery Method, Payment
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement checkoutpage with 3 steps: shipping address, delivery method, payment within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-006-02`: Validate Indian 6-digit PIN code against logistics serviceability API (Shiprocket/Delhivery)
- **Area:** `BACKEND`
- **Objective:** Implement and verify validate indian 6-digit pin code against logistics serviceability api (shiprocket/delhivery) within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-006-03`: Calculate accurate shipping rates and estimated delivery turnaround dates based on destination zone
- **Area:** `BACKEND`
- **Objective:** Implement and verify calculate accurate shipping rates and estimated delivery turnaround dates based on destination zone within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-006-04`: Compute itemized order summary (Subtotal, GST 5%/12%/18%, Shipping Fee, Total Amount Payable)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify compute itemized order summary (subtotal, gst 5%/12%/18%, shipping fee, total amount payable) within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-006-05`: Enforce pre-checkout validation asserting valid active inventory reservation lock
- **Area:** `BACKEND`
- **Objective:** Implement and verify enforce pre-checkout validation asserting valid active inventory reservation lock within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-006-06`: Write Playwright tests verifying complete checkout sequence up to payment launch
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying complete checkout sequence up to payment launch within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/checkout/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] PIN code validated against serviceability database before payment initiation
- [ ] Taxes and shipping fees itemized with complete statutory accuracy
- [ ] `AYU-MKT-006-01`: Implement CheckoutPage with 3 steps: Shipping Address, Delivery Method, Payment fully implemented and verified
- [ ] `AYU-MKT-006-02`: Validate Indian 6-digit PIN code against logistics serviceability API (Shiprocket/Delhivery) fully implemented and verified
- [ ] `AYU-MKT-006-03`: Calculate accurate shipping rates and estimated delivery turnaround dates based on destination zone fully implemented and verified
- [ ] `AYU-MKT-006-04`: Compute itemized order summary (Subtotal, GST 5%/12%/18%, Shipping Fee, Total Amount Payable) fully implemented and verified
- [ ] `AYU-MKT-006-05`: Enforce pre-checkout validation asserting valid active inventory reservation lock fully implemented and verified
- [ ] `AYU-MKT-006-06`: Write Playwright tests verifying complete checkout sequence up to payment launch fully implemented and verified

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
