# AYU-MKT-009 – Marketplace E2E User Journey Testing Suite

**Phase:** Phase 12 – Public Marketplace  
**Task ID:** `AYU-MKT-009`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** E2E tests in apps/web/e2e/marketplace.spec.ts  

---

## 1. Executive Summary & Objective

Write end-to-end browser journeys validating discovery, 3-way comparison, cart reservation, checkout, and order tracking.

This task is part of **Phase 12 (Public Marketplace)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-MKT-001`
* `AYU-MKT-007`

### Downstream Dependents:
* Subsequent tasks in Phase 12 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-MKT-009-01` | Write Playwright test for complete consumer journey (Search -> Filter -> PDP -> Add to Cart -> Checkout) | `TESTING` | Implementation, interface wiring, and validation of write playwright test for complete consumer journey (search -> filter -> pdp -> add to cart -> checkout). |
| `AYU-MKT-009-02` | Write test verifying 3-way product comparison matrix calculations and rendering | `TESTING` | Implementation, interface wiring, and validation of write test verifying 3-way product comparison matrix calculations and rendering. |
| `AYU-MKT-009-03` | Write test verifying 15-minute stock lock expiry and inventory release | `TESTING` | Implementation, interface wiring, and validation of write test verifying 15-minute stock lock expiry and inventory release. |
| `AYU-MKT-009-04` | Write test verifying 5-stage order fulfillment tracking stepper transitions | `TESTING` | Implementation, interface wiring, and validation of write test verifying 5-stage order fulfillment tracking stepper transitions. |
| `AYU-MKT-009-05` | Achieve >85% E2E test coverage across public marketplace features | `TESTING` | Implementation, interface wiring, and validation of achieve >85% e2e test coverage across public marketplace features. |

### Subtask Implementation Deep Dive:
#### `AYU-MKT-009-01`: Write Playwright test for complete consumer journey (Search -> Filter -> PDP -> Add to Cart -> Checkout)
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright test for complete consumer journey (search -> filter -> pdp -> add to cart -> checkout) within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-009-02`: Write test verifying 3-way product comparison matrix calculations and rendering
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying 3-way product comparison matrix calculations and rendering within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-009-03`: Write test verifying 15-minute stock lock expiry and inventory release
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying 15-minute stock lock expiry and inventory release within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-009-04`: Write test verifying 5-stage order fulfillment tracking stepper transitions
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying 5-stage order fulfillment tracking stepper transitions within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-009-05`: Achieve >85% E2E test coverage across public marketplace features
- **Area:** `TESTING`
- **Objective:** Implement and verify achieve >85% e2e test coverage across public marketplace features within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/e2e/marketplace.spec.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] All core consumer journeys pass automated E2E browser tests
- [ ] Zero regressions in cart locking or checkout flow
- [ ] `AYU-MKT-009-01`: Write Playwright test for complete consumer journey (Search -> Filter -> PDP -> Add to Cart -> Checkout) fully implemented and verified
- [ ] `AYU-MKT-009-02`: Write test verifying 3-way product comparison matrix calculations and rendering fully implemented and verified
- [ ] `AYU-MKT-009-03`: Write test verifying 15-minute stock lock expiry and inventory release fully implemented and verified
- [ ] `AYU-MKT-009-04`: Write test verifying 5-stage order fulfillment tracking stepper transitions fully implemented and verified
- [ ] `AYU-MKT-009-05`: Achieve >85% E2E test coverage across public marketplace features fully implemented and verified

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
