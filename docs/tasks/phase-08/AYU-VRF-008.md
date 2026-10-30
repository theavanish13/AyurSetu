# AYU-VRF-008 – Verification & RBAC E2E Testing Suite

**Phase:** Phase 08 – RBAC & Organization Verification  
**Task ID:** `AYU-VRF-008`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** Verification tests in apps/api/test/verification.e2e-spec.ts  

---

## 1. Executive Summary & Objective

Write end-to-end integration test suites verifying RBAC permissions, progressive verification progression, and tenant security.

This task is part of **Phase 08 (RBAC & Organization Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-VRF-001`
* `AYU-VRF-006`

### Downstream Dependents:
* Subsequent tasks in Phase 08 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-VRF-008-01` | Write test verifying that unverified sellers cannot list products or access wholesale quotes | `TESTING` | Implementation, interface wiring, and validation of write test verifying that unverified sellers cannot list products or access wholesale quotes. |
| `AYU-VRF-008-02` | Write test verifying Level 1 to 4 sequential progression under admin officer approval | `TESTING` | Implementation, interface wiring, and validation of write test verifying level 1 to 4 sequential progression under admin officer approval. |
| `AYU-VRF-008-03` | Write test verifying that license expiration cron drops verification level and revokes badge | `TESTING` | Implementation, interface wiring, and validation of write test verifying that license expiration cron drops verification level and revokes badge. |
| `AYU-VRF-008-04` | Write test verifying that non-admin callers cannot approve verification submissions (403 Forbidden) | `TESTING` | Implementation, interface wiring, and validation of write test verifying that non-admin callers cannot approve verification submissions (403 forbidden). |
| `AYU-VRF-008-05` | Achieve >90% code coverage across verification module | `TESTING` | Implementation, interface wiring, and validation of achieve >90% code coverage across verification module. |

### Subtask Implementation Deep Dive:
#### `AYU-VRF-008-01`: Write test verifying that unverified sellers cannot list products or access wholesale quotes
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying that unverified sellers cannot list products or access wholesale quotes within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-008-02`: Write test verifying Level 1 to 4 sequential progression under admin officer approval
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying level 1 to 4 sequential progression under admin officer approval within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-008-03`: Write test verifying that license expiration cron drops verification level and revokes badge
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying that license expiration cron drops verification level and revokes badge within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-008-04`: Write test verifying that non-admin callers cannot approve verification submissions (403 Forbidden)
- **Area:** `TESTING`
- **Objective:** Implement and verify write test verifying that non-admin callers cannot approve verification submissions (403 forbidden) within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-008-05`: Achieve >90% code coverage across verification module
- **Area:** `TESTING`
- **Objective:** Implement and verify achieve >90% code coverage across verification module within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/test/verification.e2e-spec.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Full verification test suite passes
- [ ] Code coverage exceeds 90% across verification engine
- [ ] `AYU-VRF-008-01`: Write test verifying that unverified sellers cannot list products or access wholesale quotes fully implemented and verified
- [ ] `AYU-VRF-008-02`: Write test verifying Level 1 to 4 sequential progression under admin officer approval fully implemented and verified
- [ ] `AYU-VRF-008-03`: Write test verifying that license expiration cron drops verification level and revokes badge fully implemented and verified
- [ ] `AYU-VRF-008-04`: Write test verifying that non-admin callers cannot approve verification submissions (403 Forbidden) fully implemented and verified
- [ ] `AYU-VRF-008-05`: Achieve >90% code coverage across verification module fully implemented and verified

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
