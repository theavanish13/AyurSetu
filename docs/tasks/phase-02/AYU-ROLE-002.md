# AYU-ROLE-002 – Platform-Level Administrative Roles Definition

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-002`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Platform Administrative Roles in docs/architecture/platform-roles.md  

---

## 1. Executive Summary & Objective

Specify system-wide administrative roles, operational boundaries, and segregation of duties across the centralized management suite.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ROLE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-002-01` | Define SUPER_ADMIN root platform powers, tenant recovery, and system config oversight | `ARCHITECTURE` | Implementation, interface wiring, and validation of define super_admin root platform powers, tenant recovery, and system config oversight. |
| `AYU-ROLE-002-02` | Define ADMIN operations, tenant oversight, user suspension, and dispute resolution | `ARCHITECTURE` | Implementation, interface wiring, and validation of define admin operations, tenant oversight, user suspension, and dispute resolution. |
| `AYU-ROLE-002-03` | Define REGULATORY_ADMIN service catalogue, fee structures, and case governance | `ARCHITECTURE` | Implementation, interface wiring, and validation of define regulatory_admin service catalogue, fee structures, and case governance. |
| `AYU-ROLE-002-04` | Define VERIFICATION_OFFICER manufacturer and distributor audit powers | `ARCHITECTURE` | Implementation, interface wiring, and validation of define verification_officer manufacturer and distributor audit powers. |
| `AYU-ROLE-002-05` | Define PRODUCT_MODERATOR catalogue moderation, Schedule E1 check, and label review | `ARCHITECTURE` | Implementation, interface wiring, and validation of define product_moderator catalogue moderation, schedule e1 check, and label review. |
| `AYU-ROLE-002-06` | Define ORDER_MANAGER and SUPPORT_AGENT operational helpdesk permissions | `ARCHITECTURE` | Implementation, interface wiring, and validation of define order_manager and support_agent operational helpdesk permissions. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-002-01`: Define SUPER_ADMIN root platform powers, tenant recovery, and system config oversight
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define super_admin root platform powers, tenant recovery, and system config oversight within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-002-02`: Define ADMIN operations, tenant oversight, user suspension, and dispute resolution
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define admin operations, tenant oversight, user suspension, and dispute resolution within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-002-03`: Define REGULATORY_ADMIN service catalogue, fee structures, and case governance
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define regulatory_admin service catalogue, fee structures, and case governance within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-002-04`: Define VERIFICATION_OFFICER manufacturer and distributor audit powers
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define verification_officer manufacturer and distributor audit powers within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-002-05`: Define PRODUCT_MODERATOR catalogue moderation, Schedule E1 check, and label review
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define product_moderator catalogue moderation, schedule e1 check, and label review within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-002-06`: Define ORDER_MANAGER and SUPPORT_AGENT operational helpdesk permissions
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define order_manager and support_agent operational helpdesk permissions within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/platform-roles.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Platform administrative roles cleanly distinguished from tenant-scoped business roles
- [x] Principle of least privilege and separation of duties strictly codified
- [x] `AYU-ROLE-002-01`: Define SUPER_ADMIN root platform powers, tenant recovery, and system config oversight fully implemented and verified
- [x] `AYU-ROLE-002-02`: Define ADMIN operations, tenant oversight, user suspension, and dispute resolution fully implemented and verified
- [x] `AYU-ROLE-002-03`: Define REGULATORY_ADMIN service catalogue, fee structures, and case governance fully implemented and verified
- [x] `AYU-ROLE-002-04`: Define VERIFICATION_OFFICER manufacturer and distributor audit powers fully implemented and verified
- [x] `AYU-ROLE-002-05`: Define PRODUCT_MODERATOR catalogue moderation, Schedule E1 check, and label review fully implemented and verified
- [x] `AYU-ROLE-002-06`: Define ORDER_MANAGER and SUPPORT_AGENT operational helpdesk permissions fully implemented and verified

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
