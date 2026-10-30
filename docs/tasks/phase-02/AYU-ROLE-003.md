# AYU-ROLE-003 – Organization-Level Multi-Tenant Roles Definition

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-003`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Organization Tenant Roles in docs/architecture/organization-roles.md  

---

## 1. Executive Summary & Objective

Specify tenant-scoped roles, ownership models, departmental delegations, and membership hierarchies for external business entities.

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
| `AYU-ROLE-003-01` | Define SELLER_OWNER root tenant permissions (billing, legal agreements, member invites) | `ARCHITECTURE` | Implementation, interface wiring, and validation of define seller_owner root tenant permissions (billing, legal agreements, member invites). |
| `AYU-ROLE-003-02` | Define SELLER_STAFF catalog management, inventory update, and dispatch permissions | `ARCHITECTURE` | Implementation, interface wiring, and validation of define seller_staff catalog management, inventory update, and dispatch permissions. |
| `AYU-ROLE-003-03` | Define DISTRIBUTOR purchasing, wholesale pricing view, RFQ creation, and PO issuance | `ARCHITECTURE` | Implementation, interface wiring, and validation of define distributor purchasing, wholesale pricing view, rfq creation, and po issuance. |
| `AYU-ROLE-003-04` | Define CONSULTANT advisory workspace, deficiency tagging, and case filing permissions | `ARCHITECTURE` | Implementation, interface wiring, and validation of define consultant advisory workspace, deficiency tagging, and case filing permissions. |
| `AYU-ROLE-003-05` | Define CUSTOMER retail profile, checkout, review submission, and order tracking | `ARCHITECTURE` | Implementation, interface wiring, and validation of define customer retail profile, checkout, review submission, and order tracking. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-003-01`: Define SELLER_OWNER root tenant permissions (billing, legal agreements, member invites)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define seller_owner root tenant permissions (billing, legal agreements, member invites) within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-003-02`: Define SELLER_STAFF catalog management, inventory update, and dispatch permissions
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define seller_staff catalog management, inventory update, and dispatch permissions within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-003-03`: Define DISTRIBUTOR purchasing, wholesale pricing view, RFQ creation, and PO issuance
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define distributor purchasing, wholesale pricing view, rfq creation, and po issuance within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-003-04`: Define CONSULTANT advisory workspace, deficiency tagging, and case filing permissions
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define consultant advisory workspace, deficiency tagging, and case filing permissions within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-003-05`: Define CUSTOMER retail profile, checkout, review submission, and order tracking
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define customer retail profile, checkout, review submission, and order tracking within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/organization-roles.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Multi-tenant role boundaries strictly scoped to organization foreign keys
- [x] Hierarchy of permissions within an organization formalized
- [x] `AYU-ROLE-003-01`: Define SELLER_OWNER root tenant permissions (billing, legal agreements, member invites) fully implemented and verified
- [x] `AYU-ROLE-003-02`: Define SELLER_STAFF catalog management, inventory update, and dispatch permissions fully implemented and verified
- [x] `AYU-ROLE-003-03`: Define DISTRIBUTOR purchasing, wholesale pricing view, RFQ creation, and PO issuance fully implemented and verified
- [x] `AYU-ROLE-003-04`: Define CONSULTANT advisory workspace, deficiency tagging, and case filing permissions fully implemented and verified
- [x] `AYU-ROLE-003-05`: Define CUSTOMER retail profile, checkout, review submission, and order tracking fully implemented and verified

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
