# AYU-AUTH-007 – Multi-Tenant Organization Management Service

**Phase:** Phase 07 – Authentication & Organization Management  
**Task ID:** `AYU-AUTH-007`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Organization module in apps/api/src/modules/organizations/  

---

## 1. Executive Summary & Objective

Implement organization creation, business profile management, PAN/GSTIN validation, and tenant isolation rules.

This task is part of **Phase 07 (Authentication & Organization Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-003`
* `AYU-AUTH-002`

### Downstream Dependents:
* Subsequent tasks in Phase 07 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-AUTH-007-01` | Implement CreateOrganizationDto validating business constitution, PAN, GSTIN, and registered address | `BACKEND` | Implementation, interface wiring, and validation of implement createorganizationdto validating business constitution, pan, gstin, and registered address. |
| `AYU-AUTH-007-02` | Implement OrganizationService.create allocating UUID, setting status: PENDING_REVIEW, and level: 1 | `BACKEND` | Implementation, interface wiring, and validation of implement organizationservice.create allocating uuid, setting status: pending_review, and level: 1. |
| `AYU-AUTH-007-03` | Automatically assign creator as SELLER_OWNER in organization_members table | `BACKEND` | Implementation, interface wiring, and validation of automatically assign creator as seller_owner in organization_members table. |
| `AYU-AUTH-007-04` | Implement tenant profile update endpoint with validation preventing PAN/GSTIN modification post-verification | `BACKEND` | Implementation, interface wiring, and validation of implement tenant profile update endpoint with validation preventing pan/gstin modification post-verification. |
| `AYU-AUTH-007-05` | Implement GET /organizations/my listing all organizations the user belongs to with role badges | `BACKEND` | Implementation, interface wiring, and validation of implement get /organizations/my listing all organizations the user belongs to with role badges. |
| `AYU-AUTH-007-06` | Write unit tests verifying multi-tenant creation and creator ownership assignment | `TESTING` | Implementation, interface wiring, and validation of write unit tests verifying multi-tenant creation and creator ownership assignment. |

### Subtask Implementation Deep Dive:
#### `AYU-AUTH-007-01`: Implement CreateOrganizationDto validating business constitution, PAN, GSTIN, and registered address
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement createorganizationdto validating business constitution, pan, gstin, and registered address within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-007-02`: Implement OrganizationService.create allocating UUID, setting status: PENDING_REVIEW, and level: 1
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement organizationservice.create allocating uuid, setting status: pending_review, and level: 1 within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-007-03`: Automatically assign creator as SELLER_OWNER in organization_members table
- **Area:** `BACKEND`
- **Objective:** Implement and verify automatically assign creator as seller_owner in organization_members table within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-007-04`: Implement tenant profile update endpoint with validation preventing PAN/GSTIN modification post-verification
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement tenant profile update endpoint with validation preventing pan/gstin modification post-verification within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-007-05`: Implement GET /organizations/my listing all organizations the user belongs to with role badges
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement get /organizations/my listing all organizations the user belongs to with role badges within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-007-06`: Write unit tests verifying multi-tenant creation and creator ownership assignment
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests verifying multi-tenant creation and creator ownership assignment within the Authentication & Organization Management domain.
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

- [ ] Organization creation establishes tenant workspace with creator as owner
- [ ] Verified PAN/GSTIN fields locked from unauthorized post-approval edits
- [ ] `AYU-AUTH-007-01`: Implement CreateOrganizationDto validating business constitution, PAN, GSTIN, and registered address fully implemented and verified
- [ ] `AYU-AUTH-007-02`: Implement OrganizationService.create allocating UUID, setting status: PENDING_REVIEW, and level: 1 fully implemented and verified
- [ ] `AYU-AUTH-007-03`: Automatically assign creator as SELLER_OWNER in organization_members table fully implemented and verified
- [ ] `AYU-AUTH-007-04`: Implement tenant profile update endpoint with validation preventing PAN/GSTIN modification post-verification fully implemented and verified
- [ ] `AYU-AUTH-007-05`: Implement GET /organizations/my listing all organizations the user belongs to with role badges fully implemented and verified
- [ ] `AYU-AUTH-007-06`: Write unit tests verifying multi-tenant creation and creator ownership assignment fully implemented and verified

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
