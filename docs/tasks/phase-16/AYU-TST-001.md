# AYU-TST-001 – NestJS Unit & RBAC Guard Test Suite

**Phase:** Phase 16 – Integration, Testing & Technical Hardening  
**Task ID:** `AYU-TST-001`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** Unit tests in apps/api/src/**/*.spec.ts  

---

## 1. Executive Summary & Objective

Build complete unit test coverage across all controllers, domain services, custom decorators, and authorization guards.

This task is part of **Phase 16 (Integration, Testing & Technical Hardening)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-VRF-001`
* `AYU-BE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 16 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-TST-001-01` | Write Jest unit tests for all 20 domain module services with mocked Prisma repositories | `TESTING` | Implementation, interface wiring, and validation of write jest unit tests for all 20 domain module services with mocked prisma repositories. |
| `AYU-TST-001-02` | Write unit tests for JwtAuthGuard, PermissionsGuard, and OrganizationTenantGuard | `TESTING` | Implementation, interface wiring, and validation of write unit tests for jwtauthguard, permissionsguard, and organizationtenantguard. |
| `AYU-TST-001-03` | Write unit tests for ScheduleE1CheckerService and Drugs & Magic Remedies keyword scanner | `TESTING` | Implementation, interface wiring, and validation of write unit tests for schedulee1checkerservice and drugs & magic remedies keyword scanner. |
| `AYU-TST-001-04` | Write unit tests for fee estimator math, wholesale MOQ discount formula, and GST calculations | `TESTING` | Implementation, interface wiring, and validation of write unit tests for fee estimator math, wholesale moq discount formula, and gst calculations. |
| `AYU-TST-001-05` | Enforce minimum 85% branch and line coverage threshold in CI configuration | `TESTING` | Implementation, interface wiring, and validation of enforce minimum 85% branch and line coverage threshold in ci configuration. |

### Subtask Implementation Deep Dive:
#### `AYU-TST-001-01`: Write Jest unit tests for all 20 domain module services with mocked Prisma repositories
- **Area:** `TESTING`
- **Objective:** Implement and verify write jest unit tests for all 20 domain module services with mocked prisma repositories within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-001-02`: Write unit tests for JwtAuthGuard, PermissionsGuard, and OrganizationTenantGuard
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests for jwtauthguard, permissionsguard, and organizationtenantguard within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-001-03`: Write unit tests for ScheduleE1CheckerService and Drugs & Magic Remedies keyword scanner
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests for schedulee1checkerservice and drugs & magic remedies keyword scanner within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-001-04`: Write unit tests for fee estimator math, wholesale MOQ discount formula, and GST calculations
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests for fee estimator math, wholesale moq discount formula, and gst calculations within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-001-05`: Enforce minimum 85% branch and line coverage threshold in CI configuration
- **Area:** `TESTING`
- **Objective:** Implement and verify enforce minimum 85% branch and line coverage threshold in ci configuration within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Unit test suite executes in under 60 seconds with zero failures
- [ ] Code coverage exceeds 85% across backend application
- [ ] `AYU-TST-001-01`: Write Jest unit tests for all 20 domain module services with mocked Prisma repositories fully implemented and verified
- [ ] `AYU-TST-001-02`: Write unit tests for JwtAuthGuard, PermissionsGuard, and OrganizationTenantGuard fully implemented and verified
- [ ] `AYU-TST-001-03`: Write unit tests for ScheduleE1CheckerService and Drugs & Magic Remedies keyword scanner fully implemented and verified
- [ ] `AYU-TST-001-04`: Write unit tests for fee estimator math, wholesale MOQ discount formula, and GST calculations fully implemented and verified
- [ ] `AYU-TST-001-05`: Enforce minimum 85% branch and line coverage threshold in CI configuration fully implemented and verified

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
