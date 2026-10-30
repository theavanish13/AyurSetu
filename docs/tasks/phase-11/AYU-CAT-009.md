# AYU-CAT-009 – Product Moderation & Safety E2E Testing Suite

**Phase:** Phase 11 – Product Catalogue & Verification  
**Task ID:** `AYU-CAT-009`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** Product tests in apps/api/test/products.e2e-spec.ts  

---

## 1. Executive Summary & Objective

Write comprehensive automated test suites verifying product creation, Schedule E1 detection, moderation, and inventory locks.

This task is part of **Phase 11 (Product Catalogue & Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-CAT-003`
* `AYU-CAT-006`

### Downstream Dependents:
* Subsequent tasks in Phase 11 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-CAT-009-01` | Write test verifying that newly created products are hidden from public search until approved | `TESTING` | Implementation, interface wiring, and validation of write test verifying that newly created products are hidden from public search until approved. |
| `AYU-CAT-009-02` | Write test verifying that Schedule E1 ingredients trigger statutory warning labels automatically | `TESTING` | Implementation, interface wiring, and validation of write test verifying that schedule e1 ingredients trigger statutory warning labels automatically. |
| `AYU-CAT-009-03` | Write test verifying that admin rejection prevents product listing and sends rejection memo | `TESTING` | Implementation, interface wiring, and validation of write test verifying that admin rejection prevents product listing and sends rejection memo. |
| `AYU-CAT-009-04` | Write test verifying atomic stock deduction under concurrent purchase requests | `TESTING` | Implementation, interface wiring, and validation of write test verifying atomic stock deduction under concurrent purchase requests. |
| `AYU-CAT-009-05` | Achieve >90% code coverage across product catalogue and moderation modules | `TESTING` | Implementation, interface wiring, and validation of achieve >90% code coverage across product catalogue and moderation modules. |

### Subtask Implementation Deep Dive:
#### `AYU-CAT-009-01`: Write test verifying that newly created products are hidden from public search until approved
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying that newly created products are hidden from public search until approved within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-009-02`: Write test verifying that Schedule E1 ingredients trigger statutory warning labels automatically
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying that schedule e1 ingredients trigger statutory warning labels automatically within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-009-03`: Write test verifying that admin rejection prevents product listing and sends rejection memo
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying that admin rejection prevents product listing and sends rejection memo within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-009-04`: Write test verifying atomic stock deduction under concurrent purchase requests
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying atomic stock deduction under concurrent purchase requests within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-009-05`: Achieve >90% code coverage across product catalogue and moderation modules
- **Area:** `TESTING`
- **Objective:** Implement and verify achieve >90% code coverage across product catalogue and moderation modules within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/test/products.e2e-spec.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] 100% of product moderation and safety checks validated by tests
- [ ] Zero security or compliance regressions
- [ ] `AYU-CAT-009-01`: Write test verifying that newly created products are hidden from public search until approved fully implemented and verified
- [ ] `AYU-CAT-009-02`: Write test verifying that Schedule E1 ingredients trigger statutory warning labels automatically fully implemented and verified
- [ ] `AYU-CAT-009-03`: Write test verifying that admin rejection prevents product listing and sends rejection memo fully implemented and verified
- [ ] `AYU-CAT-009-04`: Write test verifying atomic stock deduction under concurrent purchase requests fully implemented and verified
- [ ] `AYU-CAT-009-05`: Achieve >90% code coverage across product catalogue and moderation modules fully implemented and verified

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
