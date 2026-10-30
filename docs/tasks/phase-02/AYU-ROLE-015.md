# AYU-ROLE-015 – Access Control Evaluation Engine Design & Token Claim Schema

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-015`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Access Control Architecture in docs/architecture/access-control-engine.md  

---

## 1. Executive Summary & Objective

Design the programmatic access control evaluation engine: JWT payload claims, ExecutionContext guard pipeline, and client-side permission evaluation hooks.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ROLE-004`
* `AYU-ROLE-005`
* `AYU-ROLE-006`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-015-01` | Design JWT Token Payload Schema (sub, email, platformRole, activeOrgId, orgRole, permissions) | `ARCHITECTURE` | Implementation, interface wiring, and validation of design jwt token payload schema (sub, email, platformrole, activeorgid, orgrole, permissions). |
| `AYU-ROLE-015-02` | Design NestJS Guard Execution Pipeline (JwtAuthGuard -> OrganizationTenancyGuard -> PermissionsGuard) | `ARCHITECTURE` | Implementation, interface wiring, and validation of design nestjs guard execution pipeline (jwtauthguard -> organizationtenancyguard -> permissionsguard). |
| `AYU-ROLE-015-03` | Design client-side usePermission hook and <Gatekeeper> wrapper component for @ayursetu/ui | `ARCHITECTURE` | Implementation, interface wiring, and validation of design client-side usepermission hook and <gatekeeper> wrapper component for @ayursetu/ui. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-015-01`: Design JWT Token Payload Schema (sub, email, platformRole, activeOrgId, orgRole, permissions)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design jwt token payload schema (sub, email, platformrole, activeorgid, orgrole, permissions) within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-015-02`: Design NestJS Guard Execution Pipeline (JwtAuthGuard -> OrganizationTenancyGuard -> PermissionsGuard)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design nestjs guard execution pipeline (jwtauthguard -> organizationtenancyguard -> permissionsguard) within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-015-03`: Design client-side usePermission hook and <Gatekeeper> wrapper component for @ayursetu/ui
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design client-side usepermission hook and <gatekeeper> wrapper component for @ayursetu/ui within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/access-control-engine.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Programmatic access control engine documented with token claims and guard execution order
- [x] Client-side element gating specified
- [x] `AYU-ROLE-015-01`: Design JWT Token Payload Schema (sub, email, platformRole, activeOrgId, orgRole, permissions) fully implemented and verified
- [x] `AYU-ROLE-015-02`: Design NestJS Guard Execution Pipeline (JwtAuthGuard -> OrganizationTenancyGuard -> PermissionsGuard) fully implemented and verified
- [x] `AYU-ROLE-015-03`: Design client-side usePermission hook and <Gatekeeper> wrapper component for @ayursetu/ui fully implemented and verified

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
