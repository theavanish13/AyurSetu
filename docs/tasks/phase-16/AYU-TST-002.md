# AYU-TST-002 – Multi-Tenant API Supertest Integration Suite

**Phase:** Phase 16 – Integration, Testing & Technical Hardening  
**Task ID:** `AYU-TST-002`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** Integration tests in apps/api/test/  

---

## 1. Executive Summary & Objective

Build comprehensive API integration test suites verifying multi-tenant isolation, cross-organization data boundaries, and token lifecycles.

This task is part of **Phase 16 (Integration, Testing & Technical Hardening)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-TST-001`
* `AYU-DB-003`

### Downstream Dependents:
* Subsequent tasks in Phase 16 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-TST-002-01` | Configure dedicated PostgreSQL test database container with automated migration and teardown | `TESTING` | Implementation, interface wiring, and validation of configure dedicated postgresql test database container with automated migration and teardown. |
| `AYU-TST-002-02` | Write Supertest e2e suite verifying complete user registration, OTP verification, and login cycle | `TESTING` | Implementation, interface wiring, and validation of write supertest e2e suite verifying complete user registration, otp verification, and login cycle. |
| `AYU-TST-002-03` | Write test asserting cross-tenant data isolation: User in Org A receives 403 when requesting Org B resources | `TESTING` | Implementation, interface wiring, and validation of write test asserting cross-tenant data isolation: user in org a receives 403 when requesting org b resources. |
| `AYU-TST-002-04` | Write test asserting that deactivated organizations have all API access blocked immediately | `TESTING` | Implementation, interface wiring, and validation of write test asserting that deactivated organizations have all api access blocked immediately. |
| `AYU-TST-002-05` | Write test validating token refresh rotation, replay detection, and session invalidation | `TESTING` | Implementation, interface wiring, and validation of write test validating token refresh rotation, replay detection, and session invalidation. |

### Subtask Implementation Deep Dive:
#### `AYU-TST-002-01`: Configure dedicated PostgreSQL test database container with automated migration and teardown
- **Area:** `TESTING`
- **Objective:** Implement and verify configure dedicated postgresql test database container with automated migration and teardown within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-002-02`: Write Supertest e2e suite verifying complete user registration, OTP verification, and login cycle
- **Area:** `TESTING`
- **Objective:** Implement and verify write supertest e2e suite verifying complete user registration, otp verification, and login cycle within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-002-03`: Write test asserting cross-tenant data isolation: User in Org A receives 403 when requesting Org B resources
- **Area:** `TESTING`
- **Objective:** Implement and verify write test asserting cross-tenant data isolation: user in org a receives 403 when requesting org b resources within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-002-04`: Write test asserting that deactivated organizations have all API access blocked immediately
- **Area:** `TESTING`
- **Objective:** Implement and verify write test asserting that deactivated organizations have all api access blocked immediately within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-002-05`: Write test validating token refresh rotation, replay detection, and session invalidation
- **Area:** `TESTING`
- **Objective:** Implement and verify write test validating token refresh rotation, replay detection, and session invalidation within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/test/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Integration test suite validates multi-tenant isolation across all domain endpoints
- [ ] All tests pass on isolated test database
- [ ] `AYU-TST-002-01`: Configure dedicated PostgreSQL test database container with automated migration and teardown fully implemented and verified
- [ ] `AYU-TST-002-02`: Write Supertest e2e suite verifying complete user registration, OTP verification, and login cycle fully implemented and verified
- [ ] `AYU-TST-002-03`: Write test asserting cross-tenant data isolation: User in Org A receives 403 when requesting Org B resources fully implemented and verified
- [ ] `AYU-TST-002-04`: Write test asserting that deactivated organizations have all API access blocked immediately fully implemented and verified
- [ ] `AYU-TST-002-05`: Write test validating token refresh rotation, replay detection, and session invalidation fully implemented and verified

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
