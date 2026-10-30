# AYU-ORD-005 – Seller Payout Calculation & T+3 Settlement Engine

**Phase:** Phase 14 – Orders, Payments & Commerce  
**Task ID:** `AYU-ORD-005`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Settlement engine in apps/api/src/modules/payments/settlement.service.ts  

---

## 1. Executive Summary & Objective

Implement automated seller payouts on standard T+3 business day cycles post-delivery, deducting platform commission and GST.

This task is part of **Phase 14 (Orders, Payments & Commerce)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-001`
* `AYU-BE-008`

### Downstream Dependents:
* Subsequent tasks in Phase 14 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ORD-005-01` | Codify payout math: Net Seller Payout = Order Total - Platform Commission (8% B2C / 3.5% B2B) - Commission GST (18%) - Gateway Fee (2%) | `BACKEND` | Implementation, interface wiring, and validation of codify payout math: net seller payout = order total - platform commission (8% b2c / 3.5% b2b) - commission gst (18%) - gateway fee (2%). |
| `AYU-ORD-005-02` | Implement daily BullMQ settlement worker scanning orders delivered >= 3 business days ago | `BACKEND` | Implementation, interface wiring, and validation of implement daily bullmq settlement worker scanning orders delivered >= 3 business days ago. |
| `AYU-ORD-005-03` | Generate automated payout batch instructions (NEFT/IMPS) via bank integration API | `BACKEND` | Implementation, interface wiring, and validation of generate automated payout batch instructions (neft/imps) via bank integration api. |
| `AYU-ORD-005-04` | Generate seller Input Tax Credit (ITC) tax invoice for platform commission services | `BACKEND` | Implementation, interface wiring, and validation of generate seller input tax credit (itc) tax invoice for platform commission services. |
| `AYU-ORD-005-05` | Build seller PayoutsDashboard in apps/web showing pending settlements, historical payouts, and invoices | `FRONTEND` | Implementation, interface wiring, and validation of build seller payoutsdashboard in apps/web showing pending settlements, historical payouts, and invoices. |
| `AYU-ORD-005-06` | Write unit tests verifying payout calculation arithmetic across tax slabs | `TESTING` | Implementation, interface wiring, and validation of write unit tests verifying payout calculation arithmetic across tax slabs. |

### Subtask Implementation Deep Dive:
#### `AYU-ORD-005-01`: Codify payout math: Net Seller Payout = Order Total - Platform Commission (8% B2C / 3.5% B2B) - Commission GST (18%) - Gateway Fee (2%)
- **Area:** `BACKEND`
- **Objective:** Implement and verify codify payout math: net seller payout = order total - platform commission (8% b2c / 3.5% b2b) - commission gst (18%) - gateway fee (2%) within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-005-02`: Implement daily BullMQ settlement worker scanning orders delivered >= 3 business days ago
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement daily bullmq settlement worker scanning orders delivered >= 3 business days ago within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-005-03`: Generate automated payout batch instructions (NEFT/IMPS) via bank integration API
- **Area:** `BACKEND`
- **Objective:** Implement and verify generate automated payout batch instructions (neft/imps) via bank integration api within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-005-04`: Generate seller Input Tax Credit (ITC) tax invoice for platform commission services
- **Area:** `BACKEND`
- **Objective:** Implement and verify generate seller input tax credit (itc) tax invoice for platform commission services within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-005-05`: Build seller PayoutsDashboard in apps/web showing pending settlements, historical payouts, and invoices
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build seller payoutsdashboard in apps/web showing pending settlements, historical payouts, and invoices within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-005-06`: Write unit tests verifying payout calculation arithmetic across tax slabs
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests verifying payout calculation arithmetic across tax slabs within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/payments/settlement.service.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Payout calculations deduct exact commission and GST amounts
- [ ] Automated settlement batches generated on T+3 schedule
- [ ] `AYU-ORD-005-01`: Codify payout math: Net Seller Payout = Order Total - Platform Commission (8% B2C / 3.5% B2B) - Commission GST (18%) - Gateway Fee (2%) fully implemented and verified
- [ ] `AYU-ORD-005-02`: Implement daily BullMQ settlement worker scanning orders delivered >= 3 business days ago fully implemented and verified
- [ ] `AYU-ORD-005-03`: Generate automated payout batch instructions (NEFT/IMPS) via bank integration API fully implemented and verified
- [ ] `AYU-ORD-005-04`: Generate seller Input Tax Credit (ITC) tax invoice for platform commission services fully implemented and verified
- [ ] `AYU-ORD-005-05`: Build seller PayoutsDashboard in apps/web showing pending settlements, historical payouts, and invoices fully implemented and verified
- [ ] `AYU-ORD-005-06`: Write unit tests verifying payout calculation arithmetic across tax slabs fully implemented and verified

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
