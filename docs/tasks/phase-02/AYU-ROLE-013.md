# AYU-ROLE-013 – Admin Operations, Product Moderation & Governance Journeys

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-013`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Admin Operations Journeys in docs/architecture/journeys-admin.md  

---

## 1. Executive Summary & Objective

Map internal operational journeys for user governance, catalog moderation, Schedule E1 poison checking, regulatory oversight, and audit logs.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ROLE-002`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-013-01` | Map Product Moderation Journey: Pre-listing queue, label artwork inspection, Schedule E1 check, approval/rejection | `DOCUMENTATION` | Implementation, interface wiring, and validation of map product moderation journey: pre-listing queue, label artwork inspection, schedule e1 check, approval/rejection. |
| `AYU-ROLE-013-02` | Map User & Organization Governance Journey: Role modification, tenant suspension, KYC audit | `DOCUMENTATION` | Implementation, interface wiring, and validation of map user & organization governance journey: role modification, tenant suspension, kyc audit. |
| `AYU-ROLE-013-03` | Map Case Oversight Journey: Caseload balancing, consultant reallocation, fee quotation review | `DOCUMENTATION` | Implementation, interface wiring, and validation of map case oversight journey: caseload balancing, consultant reallocation, fee quotation review. |
| `AYU-ROLE-013-04` | Map Audit Trail Inspection Journey: Security log filtering, JSONB change diff inspection, export | `DOCUMENTATION` | Implementation, interface wiring, and validation of map audit trail inspection journey: security log filtering, jsonb change diff inspection, export. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-013-01`: Map Product Moderation Journey: Pre-listing queue, label artwork inspection, Schedule E1 check, approval/rejection
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map product moderation journey: pre-listing queue, label artwork inspection, schedule e1 check, approval/rejection within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-013-02`: Map User & Organization Governance Journey: Role modification, tenant suspension, KYC audit
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map user & organization governance journey: role modification, tenant suspension, kyc audit within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-013-03`: Map Case Oversight Journey: Caseload balancing, consultant reallocation, fee quotation review
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map case oversight journey: caseload balancing, consultant reallocation, fee quotation review within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-013-04`: Map Audit Trail Inspection Journey: Security log filtering, JSONB change diff inspection, export
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map audit trail inspection journey: security log filtering, jsonb change diff inspection, export within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `Operations`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Back-office governance workflows mapped with explicit authorization checks
- [x] Immutable audit logging triggered on all sensitive administrative actions
- [x] `AYU-ROLE-013-01`: Map Product Moderation Journey: Pre-listing queue, label artwork inspection, Schedule E1 check, approval/rejection fully implemented and verified
- [x] `AYU-ROLE-013-02`: Map User & Organization Governance Journey: Role modification, tenant suspension, KYC audit fully implemented and verified
- [x] `AYU-ROLE-013-03`: Map Case Oversight Journey: Caseload balancing, consultant reallocation, fee quotation review fully implemented and verified
- [x] `AYU-ROLE-013-04`: Map Audit Trail Inspection Journey: Security log filtering, JSONB change diff inspection, export fully implemented and verified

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
