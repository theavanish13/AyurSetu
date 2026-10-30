# AYU-ADM-012 – Admin Operations E2E Test Suite

**Phase:** Phase 15 – Admin Operations & Platform Management  
**Task ID:** `AYU-ADM-012`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** Admin tests in apps/admin/e2e/admin.spec.ts  

---

## 1. Executive Summary & Objective

Write comprehensive automated test suites verifying all administrative workflows, moderation actions, and governance controls.

This task is part of **Phase 15 (Admin Operations & Platform Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ADM-001`
* `AYU-ADM-010`

### Downstream Dependents:
* Subsequent tasks in Phase 15 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ADM-012-01` | Write Playwright test verifying seller verification approval and verified badge grant | `TESTING` | Implementation, interface wiring, and validation of write playwright test verifying seller verification approval and verified badge grant. |
| `AYU-ADM-012-02` | Write Playwright test verifying product moderation approval and Schedule E1 flag detection | `TESTING` | Implementation, interface wiring, and validation of write playwright test verifying product moderation approval and schedule e1 flag detection. |
| `AYU-ADM-012-03` | Write Playwright test verifying case reassignment and consultant caseload update | `TESTING` | Implementation, interface wiring, and validation of write playwright test verifying case reassignment and consultant caseload update. |
| `AYU-ADM-012-04` | Write test asserting that non-admin callers cannot access administrative endpoints (403 Forbidden) | `TESTING` | Implementation, interface wiring, and validation of write test asserting that non-admin callers cannot access administrative endpoints (403 forbidden). |
| `AYU-ADM-012-05` | Achieve >85% E2E test coverage across admin operations console | `TESTING` | Implementation, interface wiring, and validation of achieve >85% e2e test coverage across admin operations console. |

### Subtask Implementation Deep Dive:
#### `AYU-ADM-012-01`: Write Playwright test verifying seller verification approval and verified badge grant
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright test verifying seller verification approval and verified badge grant within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-012-02`: Write Playwright test verifying product moderation approval and Schedule E1 flag detection
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright test verifying product moderation approval and schedule e1 flag detection within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-012-03`: Write Playwright test verifying case reassignment and consultant caseload update
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright test verifying case reassignment and consultant caseload update within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-012-04`: Write test asserting that non-admin callers cannot access administrative endpoints (403 Forbidden)
- **Area:** `TESTING`
- **Objective:** Implement and verify write test asserting that non-admin callers cannot access administrative endpoints (403 forbidden) within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-012-05`: Achieve >85% E2E test coverage across admin operations console
- **Area:** `TESTING`
- **Objective:** Implement and verify achieve >85% e2e test coverage across admin operations console within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `tests`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] All administrative operations pass automated E2E tests
- [ ] Security boundaries strictly enforced across all back-office routes
- [ ] `AYU-ADM-012-01`: Write Playwright test verifying seller verification approval and verified badge grant fully implemented and verified
- [ ] `AYU-ADM-012-02`: Write Playwright test verifying product moderation approval and Schedule E1 flag detection fully implemented and verified
- [ ] `AYU-ADM-012-03`: Write Playwright test verifying case reassignment and consultant caseload update fully implemented and verified
- [ ] `AYU-ADM-012-04`: Write test asserting that non-admin callers cannot access administrative endpoints (403 Forbidden) fully implemented and verified
- [ ] `AYU-ADM-012-05`: Achieve >85% E2E test coverage across admin operations console fully implemented and verified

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
