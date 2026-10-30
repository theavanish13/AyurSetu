# AYU-REG-012 – Regulatory State Machine E2E Testing Suite

**Phase:** Phase 09 – Regulatory Consultancy Platform  
**Task ID:** `AYU-REG-012`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** Regulatory E2E tests in apps/api/test/regulatory.e2e-spec.ts  

---

## 1. Executive Summary & Objective

Write comprehensive automated test suites verifying all 10-stage transitions, fee math, SLA triggers, and query handling.

This task is part of **Phase 09 (Regulatory Consultancy Platform)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REG-005`
* `AYU-REG-010`

### Downstream Dependents:
* Subsequent tasks in Phase 09 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REG-012-01` | Write Supertest suite walking a case through all 10 stages from New Enquiry to Completed | `TESTING` | Implementation, interface wiring, and validation of write supertest suite walking a case through all 10 stages from new enquiry to completed. |
| `AYU-REG-012-02` | Write test verifying that illegal backward transitions or skipped stages are rejected | `TESTING` | Implementation, interface wiring, and validation of write test verifying that illegal backward transitions or skipped stages are rejected. |
| `AYU-REG-012-03` | Write test validating fee estimator calculations against all combinations of services and formulation counts | `TESTING` | Implementation, interface wiring, and validation of write test validating fee estimator calculations against all combinations of services and formulation counts. |
| `AYU-REG-012-04` | Write test verifying SLA breach notifications when deadlines are exceeded | `TESTING` | Implementation, interface wiring, and validation of write test verifying sla breach notifications when deadlines are exceeded. |
| `AYU-REG-012-05` | Achieve >90% code coverage across regulatory domain module | `TESTING` | Implementation, interface wiring, and validation of achieve >90% code coverage across regulatory domain module. |

### Subtask Implementation Deep Dive:
#### `AYU-REG-012-01`: Write Supertest suite walking a case through all 10 stages from New Enquiry to Completed
- **Area:** `TESTING`
- **Objective:** Implement and verify write supertest suite walking a case through all 10 stages from new enquiry to completed within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-012-02`: Write test verifying that illegal backward transitions or skipped stages are rejected
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying that illegal backward transitions or skipped stages are rejected within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-012-03`: Write test validating fee estimator calculations against all combinations of services and formulation counts
- **Area:** `TESTING`
- **Objective:** Implement and verify write test validating fee estimator calculations against all combinations of services and formulation counts within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-012-04`: Write test verifying SLA breach notifications when deadlines are exceeded
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying sla breach notifications when deadlines are exceeded within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-012-05`: Achieve >90% code coverage across regulatory domain module
- **Area:** `TESTING`
- **Objective:** Implement and verify achieve >90% code coverage across regulatory domain module within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/test/regulatory.e2e-spec.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] 100% of state machine transitions tested and verified
- [ ] Code coverage exceeds 90% across regulatory services
- [ ] `AYU-REG-012-01`: Write Supertest suite walking a case through all 10 stages from New Enquiry to Completed fully implemented and verified
- [ ] `AYU-REG-012-02`: Write test verifying that illegal backward transitions or skipped stages are rejected fully implemented and verified
- [ ] `AYU-REG-012-03`: Write test validating fee estimator calculations against all combinations of services and formulation counts fully implemented and verified
- [ ] `AYU-REG-012-04`: Write test verifying SLA breach notifications when deadlines are exceeded fully implemented and verified
- [ ] `AYU-REG-012-05`: Achieve >90% code coverage across regulatory domain module fully implemented and verified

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
