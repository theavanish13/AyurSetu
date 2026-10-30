# AYU-MKT-007 – 5-Stage Order Tracking UI & Notifications

**Phase:** Phase 12 – Public Marketplace  
**Task ID:** `AYU-MKT-007`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Order tracking in apps/web/src/features/orders/OrderTracker.tsx  

---

## 1. Executive Summary & Objective

Implement customer-facing order tracking displaying live progression across the 5 fulfillment stages from the prototype.

This task is part of **Phase 12 (Public Marketplace)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-001`
* `AYU-FE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 12 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-MKT-007-01` | Implement 5-stage tracker component: Order Placed -> Packed -> Handed to Courier -> In Transit -> Delivered | `FRONTEND` | Implementation, interface wiring, and validation of implement 5-stage tracker component: order placed -> packed -> handed to courier -> in transit -> delivered. |
| `AYU-MKT-007-02` | Display courier partner name, AWB tracking number, and live tracking webview link | `FRONTEND` | Implementation, interface wiring, and validation of display courier partner name, awb tracking number, and live tracking webview link. |
| `AYU-MKT-007-03` | Display allocated batch numbers and downloadable tax invoice PDF | `FRONTEND` | Implementation, interface wiring, and validation of display allocated batch numbers and downloadable tax invoice pdf. |
| `AYU-MKT-007-04` | Dispatch milestone notification emails and SMS upon each stage transition | `BACKEND` | Implementation, interface wiring, and validation of dispatch milestone notification emails and sms upon each stage transition. |
| `AYU-MKT-007-05` | Write Playwright test verifying order tracking stepper rendering across all 5 stages | `TESTING` | Implementation, interface wiring, and validation of write playwright test verifying order tracking stepper rendering across all 5 stages. |

### Subtask Implementation Deep Dive:
#### `AYU-MKT-007-01`: Implement 5-stage tracker component: Order Placed -> Packed -> Handed to Courier -> In Transit -> Delivered
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement 5-stage tracker component: order placed -> packed -> handed to courier -> in transit -> delivered within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-007-02`: Display courier partner name, AWB tracking number, and live tracking webview link
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display courier partner name, awb tracking number, and live tracking webview link within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-007-03`: Display allocated batch numbers and downloadable tax invoice PDF
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display allocated batch numbers and downloadable tax invoice pdf within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-007-04`: Dispatch milestone notification emails and SMS upon each stage transition
- **Area:** `BACKEND`
- **Objective:** Implement and verify dispatch milestone notification emails and sms upon each stage transition within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-007-05`: Write Playwright test verifying order tracking stepper rendering across all 5 stages
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright test verifying order tracking stepper rendering across all 5 stages within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/orders/OrderTracker.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Order tracking stepper matches prototype 5-stage lifecycle
- [ ] AWB links and tax invoices accessible directly from tracking screen
- [ ] `AYU-MKT-007-01`: Implement 5-stage tracker component: Order Placed -> Packed -> Handed to Courier -> In Transit -> Delivered fully implemented and verified
- [ ] `AYU-MKT-007-02`: Display courier partner name, AWB tracking number, and live tracking webview link fully implemented and verified
- [ ] `AYU-MKT-007-03`: Display allocated batch numbers and downloadable tax invoice PDF fully implemented and verified
- [ ] `AYU-MKT-007-04`: Dispatch milestone notification emails and SMS upon each stage transition fully implemented and verified
- [ ] `AYU-MKT-007-05`: Write Playwright test verifying order tracking stepper rendering across all 5 stages fully implemented and verified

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
