# AYU-AUTH-008 – Organization Member Invitation & Onboarding

**Phase:** Phase 07 – Authentication & Organization Management  
**Task ID:** `AYU-AUTH-008`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Member invitation service in apps/api/src/modules/organizations/  

---

## 1. Executive Summary & Objective

Implement team member invitation by email, role assignment (SELLER_STAFF, DISTRIBUTOR), and acceptance flow.

This task is part of **Phase 07 (Authentication & Organization Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-AUTH-007`

### Downstream Dependents:
* Subsequent tasks in Phase 07 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-AUTH-008-01` | Implement InviteMemberDto with email, role, and permission overrides | `BACKEND` | Implementation, interface wiring, and validation of implement invitememberdto with email, role, and permission overrides. |
| `AYU-AUTH-008-02` | Generate signed invitation token with 7-day expiration and dispatch invitation email | `BACKEND` | Implementation, interface wiring, and validation of generate signed invitation token with 7-day expiration and dispatch invitation email. |
| `AYU-AUTH-008-03` | Implement accept-invitation endpoint adding user to organization_members with ACTIVE status | `BACKEND` | Implementation, interface wiring, and validation of implement accept-invitation endpoint adding user to organization_members with active status. |
| `AYU-AUTH-008-04` | Implement remove-member and change-role endpoints restricted to SELLER_OWNER | `BACKEND` | Implementation, interface wiring, and validation of implement remove-member and change-role endpoints restricted to seller_owner. |
| `AYU-AUTH-008-05` | Write tests ensuring non-owners cannot invite or remove organization members | `TESTING` | Implementation, interface wiring, and validation of write tests ensuring non-owners cannot invite or remove organization members. |

### Subtask Implementation Deep Dive:
#### `AYU-AUTH-008-01`: Implement InviteMemberDto with email, role, and permission overrides
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement invitememberdto with email, role, and permission overrides within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-008-02`: Generate signed invitation token with 7-day expiration and dispatch invitation email
- **Area:** `BACKEND`
- **Objective:** Implement and verify generate signed invitation token with 7-day expiration and dispatch invitation email within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-008-03`: Implement accept-invitation endpoint adding user to organization_members with ACTIVE status
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement accept-invitation endpoint adding user to organization_members with active status within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-008-04`: Implement remove-member and change-role endpoints restricted to SELLER_OWNER
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement remove-member and change-role endpoints restricted to seller_owner within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-008-05`: Write tests ensuring non-owners cannot invite or remove organization members
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests ensuring non-owners cannot invite or remove organization members within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/organizations/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Organization owners can invite staff with specific roles
- [ ] Invited users onboard smoothly with automatic tenant association
- [ ] `AYU-AUTH-008-01`: Implement InviteMemberDto with email, role, and permission overrides fully implemented and verified
- [ ] `AYU-AUTH-008-02`: Generate signed invitation token with 7-day expiration and dispatch invitation email fully implemented and verified
- [ ] `AYU-AUTH-008-03`: Implement accept-invitation endpoint adding user to organization_members with ACTIVE status fully implemented and verified
- [ ] `AYU-AUTH-008-04`: Implement remove-member and change-role endpoints restricted to SELLER_OWNER fully implemented and verified
- [ ] `AYU-AUTH-008-05`: Write tests ensuring non-owners cannot invite or remove organization members fully implemented and verified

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
