# AYU-ROLE-005 – Role-Permission Mapping Matrix & Access Control Policy

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-005`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Role-Permission Mapping Matrix in docs/architecture/role-permission-matrix.md  

---

## 1. Executive Summary & Objective

Map each platform and organization role to its exact set of authorized atomic permissions, establishing the baseline access control matrix.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ROLE-004`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-005-01` | Construct full tabular matrix mapping platform roles to atomic permissions | `ARCHITECTURE` | Implementation, interface wiring, and validation of construct full tabular matrix mapping platform roles to atomic permissions. |
| `AYU-ROLE-005-02` | Construct full tabular matrix mapping organization tenant roles to atomic permissions | `ARCHITECTURE` | Implementation, interface wiring, and validation of construct full tabular matrix mapping organization tenant roles to atomic permissions. |
| `AYU-ROLE-005-03` | Review matrix against privilege escalation risks and administrative boundary leaks | `ARCHITECTURE` | Implementation, interface wiring, and validation of review matrix against privilege escalation risks and administrative boundary leaks. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-005-01`: Construct full tabular matrix mapping platform roles to atomic permissions
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify construct full tabular matrix mapping platform roles to atomic permissions within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-005-02`: Construct full tabular matrix mapping organization tenant roles to atomic permissions
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify construct full tabular matrix mapping organization tenant roles to atomic permissions within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-005-03`: Review matrix against privilege escalation risks and administrative boundary leaks
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify review matrix against privilege escalation risks and administrative boundary leaks within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/role-permission-matrix.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Complete matrix documented with explicit ALLOW/DENY indicators
- [x] Security audit sign-off verified
- [x] `AYU-ROLE-005-01`: Construct full tabular matrix mapping platform roles to atomic permissions fully implemented and verified
- [x] `AYU-ROLE-005-02`: Construct full tabular matrix mapping organization tenant roles to atomic permissions fully implemented and verified
- [x] `AYU-ROLE-005-03`: Review matrix against privilege escalation risks and administrative boundary leaks fully implemented and verified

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
