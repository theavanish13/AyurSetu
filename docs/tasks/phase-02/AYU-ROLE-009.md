# AYU-ROLE-009 – Credential Verification & Badging Journeys

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-009`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Verification Review Journeys in docs/architecture/journeys-verification.md  

---

## 1. Executive Summary & Objective

Map administrative verification review desk journeys for auditing manufacturer licenses, GMP certificates, and distributor wholesale drug credentials.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ROLE-008`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-009-01` | Map Verification Officer inspection desk workflow (document side-by-side view) | `DOCUMENTATION` | Implementation, interface wiring, and validation of map verification officer inspection desk workflow (document side-by-side view). |
| `AYU-ROLE-009-02` | Map Approval flow: Level 3 status update, certificate generation, and Verified Seller badge display | `DOCUMENTATION` | Implementation, interface wiring, and validation of map approval flow: level 3 status update, certificate generation, and verified seller badge display. |
| `AYU-ROLE-009-03` | Map Rejection / Deficiency loop: Tagging defect reasons, sending client notifications, and resubmission | `DOCUMENTATION` | Implementation, interface wiring, and validation of map rejection / deficiency loop: tagging defect reasons, sending client notifications, and resubmission. |
| `AYU-ROLE-009-04` | Map Verification History and audit trail record creation | `DOCUMENTATION` | Implementation, interface wiring, and validation of map verification history and audit trail record creation. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-009-01`: Map Verification Officer inspection desk workflow (document side-by-side view)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map verification officer inspection desk workflow (document side-by-side view) within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-009-02`: Map Approval flow: Level 3 status update, certificate generation, and Verified Seller badge display
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map approval flow: level 3 status update, certificate generation, and verified seller badge display within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-009-03`: Map Rejection / Deficiency loop: Tagging defect reasons, sending client notifications, and resubmission
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map rejection / deficiency loop: tagging defect reasons, sending client notifications, and resubmission within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-009-04`: Map Verification History and audit trail record creation
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map verification history and audit trail record creation within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/journeys-verification.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Complete verification state transition diagram rendered
- [x] Resubmission loop preserves previous document versions
- [x] `AYU-ROLE-009-01`: Map Verification Officer inspection desk workflow (document side-by-side view) fully implemented and verified
- [x] `AYU-ROLE-009-02`: Map Approval flow: Level 3 status update, certificate generation, and Verified Seller badge display fully implemented and verified
- [x] `AYU-ROLE-009-03`: Map Rejection / Deficiency loop: Tagging defect reasons, sending client notifications, and resubmission fully implemented and verified
- [x] `AYU-ROLE-009-04`: Map Verification History and audit trail record creation fully implemented and verified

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
