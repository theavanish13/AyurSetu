# AYU-AUTH-010 – Auth & Tenancy Integration Testing Suite

**Phase:** Phase 07 – Authentication & Organization Management  
**Task ID:** `AYU-AUTH-010`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** Auth tests in apps/api/test/auth.e2e-spec.ts  

---

## 1. Executive Summary & Objective

Write end-to-end integration test suites verifying authentication security, token rotation, tenant isolation, and failure modes.

This task is part of **Phase 07 (Authentication & Organization Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-AUTH-009`

### Downstream Dependents:
* Subsequent tasks in Phase 07 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-AUTH-010-01` | Write Supertest suite for complete registration, OTP verification, and login cycle | `TESTING` | Implementation, interface wiring, and validation of write supertest suite for complete registration, otp verification, and login cycle. |
| `AYU-AUTH-010-02` | Write test asserting cross-tenant data isolation: User in Org A cannot access Org B resources | `TESTING` | Implementation, interface wiring, and validation of write test asserting cross-tenant data isolation: user in org a cannot access org b resources. |
| `AYU-AUTH-010-03` | Write test verifying refresh token replay detection and session termination | `TESTING` | Implementation, interface wiring, and validation of write test verifying refresh token replay detection and session termination. |
| `AYU-AUTH-010-04` | Write test verifying password reset token single-use invalidation | `TESTING` | Implementation, interface wiring, and validation of write test verifying password reset token single-use invalidation. |
| `AYU-AUTH-010-05` | Achieve >90% code coverage across auth and organizations modules | `TESTING` | Implementation, interface wiring, and validation of achieve >90% code coverage across auth and organizations modules. |

### Subtask Implementation Deep Dive:
#### `AYU-AUTH-010-01`: Write Supertest suite for complete registration, OTP verification, and login cycle
- **Area:** `TESTING`
- **Objective:** Implement and verify write supertest suite for complete registration, otp verification, and login cycle within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-010-02`: Write test asserting cross-tenant data isolation: User in Org A cannot access Org B resources
- **Area:** `TESTING`
- **Objective:** Implement and verify write test asserting cross-tenant data isolation: user in org a cannot access org b resources within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-010-03`: Write test verifying refresh token replay detection and session termination
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying refresh token replay detection and session termination within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-010-04`: Write test verifying password reset token single-use invalidation
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying password reset token single-use invalidation within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-010-05`: Achieve >90% code coverage across auth and organizations modules
- **Area:** `TESTING`
- **Objective:** Implement and verify achieve >90% code coverage across auth and organizations modules within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/test/auth.e2e-spec.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Complete auth test suite passes with zero failures
- [ ] Code coverage exceeds 90% across authentication logic
- [ ] `AYU-AUTH-010-01`: Write Supertest suite for complete registration, OTP verification, and login cycle fully implemented and verified
- [ ] `AYU-AUTH-010-02`: Write test asserting cross-tenant data isolation: User in Org A cannot access Org B resources fully implemented and verified
- [ ] `AYU-AUTH-010-03`: Write test verifying refresh token replay detection and session termination fully implemented and verified
- [ ] `AYU-AUTH-010-04`: Write test verifying password reset token single-use invalidation fully implemented and verified
- [ ] `AYU-AUTH-010-05`: Achieve >90% code coverage across auth and organizations modules fully implemented and verified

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
