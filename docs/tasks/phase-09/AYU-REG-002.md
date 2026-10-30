# AYU-REG-002 – Dynamic Fee Estimator & Cost Calculation Engine

**Phase:** Phase 09 – Regulatory Consultancy Platform  
**Task ID:** `AYU-REG-002`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Fee estimator in apps/web/src/features/regulatory/components/FeeEstimator.tsx  

---

## 1. Executive Summary & Objective

Implement the dynamic fee estimator replicating the exact pricing formula from the prototype.

This task is part of **Phase 09 (Regulatory Consultancy Platform)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REG-001`

### Downstream Dependents:
* Subsequent tasks in Phase 09 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REG-002-01` | Codify fee formula: Total = Service Base Fee + (Number of Formulations * Formulation Fee) + Govt Statutory Fee | `BACKEND` | Implementation, interface wiring, and validation of codify fee formula: total = service base fee + (number of formulations * formulation fee) + govt statutory fee. |
| `AYU-REG-002-02` | Implement POST /api/v1/regulatory/estimate-fee calculating itemized fee breakdowns and 18% GST | `BACKEND` | Implementation, interface wiring, and validation of implement post /api/v1/regulatory/estimate-fee calculating itemized fee breakdowns and 18% gst. |
| `AYU-REG-002-03` | Build interactive FeeEstimatorWidget in apps/web with service dropdown, formulation slider, and live total | `FRONTEND` | Implementation, interface wiring, and validation of build interactive feeestimatorwidget in apps/web with service dropdown, formulation slider, and live total. |
| `AYU-REG-002-04` | Display itemized breakdown (Consultancy Fee, SLA Statutory Application Fee, Inspection Prep, GST) | `FRONTEND` | Implementation, interface wiring, and validation of display itemized breakdown (consultancy fee, sla statutory application fee, inspection prep, gst). |
| `AYU-REG-002-05` | Connect "Proceed with this Estimate" CTA directly into regulatory application intake flow | `FRONTEND` | Implementation, interface wiring, and validation of connect "proceed with this estimate" cta directly into regulatory application intake flow. |
| `AYU-REG-002-06` | Write unit tests verifying calculation accuracy against prototype reference figures | `TESTING` | Implementation, interface wiring, and validation of write unit tests verifying calculation accuracy against prototype reference figures. |

### Subtask Implementation Deep Dive:
#### `AYU-REG-002-01`: Codify fee formula: Total = Service Base Fee + (Number of Formulations * Formulation Fee) + Govt Statutory Fee
- **Area:** `BACKEND`
- **Objective:** Implement and verify codify fee formula: total = service base fee + (number of formulations * formulation fee) + govt statutory fee within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-002-02`: Implement POST /api/v1/regulatory/estimate-fee calculating itemized fee breakdowns and 18% GST
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement post /api/v1/regulatory/estimate-fee calculating itemized fee breakdowns and 18% gst within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-002-03`: Build interactive FeeEstimatorWidget in apps/web with service dropdown, formulation slider, and live total
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build interactive feeestimatorwidget in apps/web with service dropdown, formulation slider, and live total within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-002-04`: Display itemized breakdown (Consultancy Fee, SLA Statutory Application Fee, Inspection Prep, GST)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display itemized breakdown (consultancy fee, sla statutory application fee, inspection prep, gst) within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-002-05`: Connect "Proceed with this Estimate" CTA directly into regulatory application intake flow
- **Area:** `FRONTEND`
- **Objective:** Implement and verify connect "proceed with this estimate" cta directly into regulatory application intake flow within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-002-06`: Write unit tests verifying calculation accuracy against prototype reference figures
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests verifying calculation accuracy against prototype reference figures within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/regulatory/components/FeeEstimator.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Fee calculator math matches prototype outputs exactly
- [ ] Itemized statutory vs consultancy fee breakdown clearly visible to clients
- [ ] `AYU-REG-002-01`: Codify fee formula: Total = Service Base Fee + (Number of Formulations * Formulation Fee) + Govt Statutory Fee fully implemented and verified
- [ ] `AYU-REG-002-02`: Implement POST /api/v1/regulatory/estimate-fee calculating itemized fee breakdowns and 18% GST fully implemented and verified
- [ ] `AYU-REG-002-03`: Build interactive FeeEstimatorWidget in apps/web with service dropdown, formulation slider, and live total fully implemented and verified
- [ ] `AYU-REG-002-04`: Display itemized breakdown (Consultancy Fee, SLA Statutory Application Fee, Inspection Prep, GST) fully implemented and verified
- [ ] `AYU-REG-002-05`: Connect "Proceed with this Estimate" CTA directly into regulatory application intake flow fully implemented and verified
- [ ] `AYU-REG-002-06`: Write unit tests verifying calculation accuracy against prototype reference figures fully implemented and verified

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
