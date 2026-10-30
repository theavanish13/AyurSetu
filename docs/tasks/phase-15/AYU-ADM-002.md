# AYU-ADM-002 – User & Organization Management Console UI

**Phase:** Phase 15 – Admin Operations & Platform Management  
**Task ID:** `AYU-ADM-002`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** User/Org console in apps/admin/src/features/users/ and apps/admin/src/features/organizations/  

---

## 1. Executive Summary & Objective

Build the user and tenant management directory allowing administrators to inspect profiles, memberships, statuses, and permissions.

This task is part of **Phase 15 (Admin Operations & Platform Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-AUTH-007`
* `AYU-FE-002`

### Downstream Dependents:
* Subsequent tasks in Phase 15 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ADM-002-01` | Implement UsersDataTable with search, role filter, status badge (ACTIVE/SUSPENDED), and pagination | `FRONTEND` | Implementation, interface wiring, and validation of implement usersdatatable with search, role filter, status badge (active/suspended), and pagination. |
| `AYU-ADM-002-02` | Implement OrganizationsDataTable displaying legal name, constitution, PAN, GSTIN, and verification level | `FRONTEND` | Implementation, interface wiring, and validation of implement organizationsdatatable displaying legal name, constitution, pan, gstin, and verification level. |
| `AYU-ADM-002-03` | Build UserDetailDrawer allowing admin to suspend/reactivate account and inspect active tenant memberships | `FRONTEND` | Implementation, interface wiring, and validation of build userdetaildrawer allowing admin to suspend/reactivate account and inspect active tenant memberships. |
| `AYU-ADM-002-04` | Build OrganizationDetailDrawer displaying linked members, uploaded documents, and active product listings | `FRONTEND` | Implementation, interface wiring, and validation of build organizationdetaildrawer displaying linked members, uploaded documents, and active product listings. |
| `AYU-ADM-002-05` | Implement administrative status override action requiring mandatory justification memo | `BACKEND` | Implementation, interface wiring, and validation of implement administrative status override action requiring mandatory justification memo. |
| `AYU-ADM-002-06` | Write Playwright tests verifying user search, filtering, and suspension action | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying user search, filtering, and suspension action. |

### Subtask Implementation Deep Dive:
#### `AYU-ADM-002-01`: Implement UsersDataTable with search, role filter, status badge (ACTIVE/SUSPENDED), and pagination
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement usersdatatable with search, role filter, status badge (active/suspended), and pagination within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-002-02`: Implement OrganizationsDataTable displaying legal name, constitution, PAN, GSTIN, and verification level
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement organizationsdatatable displaying legal name, constitution, pan, gstin, and verification level within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-002-03`: Build UserDetailDrawer allowing admin to suspend/reactivate account and inspect active tenant memberships
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build userdetaildrawer allowing admin to suspend/reactivate account and inspect active tenant memberships within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-002-04`: Build OrganizationDetailDrawer displaying linked members, uploaded documents, and active product listings
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build organizationdetaildrawer displaying linked members, uploaded documents, and active product listings within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-002-05`: Implement administrative status override action requiring mandatory justification memo
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement administrative status override action requiring mandatory justification memo within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-002-06`: Write Playwright tests verifying user search, filtering, and suspension action
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying user search, filtering, and suspension action within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/users/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Administrators can search, filter, and inspect all users and organizations
- [ ] Status modifications enforce mandatory justification notes and record audit logs
- [ ] `AYU-ADM-002-01`: Implement UsersDataTable with search, role filter, status badge (ACTIVE/SUSPENDED), and pagination fully implemented and verified
- [ ] `AYU-ADM-002-02`: Implement OrganizationsDataTable displaying legal name, constitution, PAN, GSTIN, and verification level fully implemented and verified
- [ ] `AYU-ADM-002-03`: Build UserDetailDrawer allowing admin to suspend/reactivate account and inspect active tenant memberships fully implemented and verified
- [ ] `AYU-ADM-002-04`: Build OrganizationDetailDrawer displaying linked members, uploaded documents, and active product listings fully implemented and verified
- [ ] `AYU-ADM-002-05`: Implement administrative status override action requiring mandatory justification memo fully implemented and verified
- [ ] `AYU-ADM-002-06`: Write Playwright tests verifying user search, filtering, and suspension action fully implemented and verified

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
