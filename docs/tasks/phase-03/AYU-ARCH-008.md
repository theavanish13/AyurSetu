# AYU-ARCH-008 – Authorization & Policy Enforcement Architecture

**Phase:** Phase 03 – System Architecture Design  
**Task ID:** `AYU-ARCH-008`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Authorization Architecture Specification in docs/architecture/authorization-architecture.md  

---

## 1. Executive Summary & Objective

Design the authorization pipeline utilizing NestJS ExecutionContext, Reflector, custom decorators, and RBAC/ABAC policies.

This task is part of **Phase 03 (System Architecture Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-007`
* `AYU-ROLE-004`

### Downstream Dependents:
* Subsequent tasks in Phase 03 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ARCH-008-01` | Design @RequirePermissions() and @RequirePlatformRoles() custom metadata decorators | `ARCHITECTURE` | Implementation, interface wiring, and validation of design @requirepermissions() and @requireplatformroles() custom metadata decorators. |
| `AYU-ARCH-008-02` | Design PermissionsGuard evaluating user permissions against requested actions with Super Admin bypass | `ARCHITECTURE` | Implementation, interface wiring, and validation of design permissionsguard evaluating user permissions against requested actions with super admin bypass. |
| `AYU-ARCH-008-03` | Design OrganizationTenantGuard validating X-Organization-Id and active tenant membership | `ARCHITECTURE` | Implementation, interface wiring, and validation of design organizationtenantguard validating x-organization-id and active tenant membership. |
| `AYU-ARCH-008-04` | Design ResourceOwnershipInterceptor enforcing ABAC ownership assertions on dynamic entities | `ARCHITECTURE` | Implementation, interface wiring, and validation of design resourceownershipinterceptor enforcing abac ownership assertions on dynamic entities. |
| `AYU-ARCH-008-05` | Design client-side <Gatekeeper> wrapper and usePermission hook contract for frontend apps | `ARCHITECTURE` | Implementation, interface wiring, and validation of design client-side <gatekeeper> wrapper and usepermission hook contract for frontend apps. |

### Subtask Implementation Deep Dive:
#### `AYU-ARCH-008-01`: Design @RequirePermissions() and @RequirePlatformRoles() custom metadata decorators
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design @requirepermissions() and @requireplatformroles() custom metadata decorators within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-008-02`: Design PermissionsGuard evaluating user permissions against requested actions with Super Admin bypass
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design permissionsguard evaluating user permissions against requested actions with super admin bypass within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-008-03`: Design OrganizationTenantGuard validating X-Organization-Id and active tenant membership
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design organizationtenantguard validating x-organization-id and active tenant membership within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-008-04`: Design ResourceOwnershipInterceptor enforcing ABAC ownership assertions on dynamic entities
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design resourceownershipinterceptor enforcing abac ownership assertions on dynamic entities within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-008-05`: Design client-side <Gatekeeper> wrapper and usePermission hook contract for frontend apps
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design client-side <gatekeeper> wrapper and usepermission hook contract for frontend apps within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/authorization-architecture.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Authorization flow documented with sequence diagrams and decorator contracts
- [x] Dual-tenancy isolation and ownership policies verified against data leak scenarios
- [x] `AYU-ARCH-008-01`: Design @RequirePermissions() and @RequirePlatformRoles() custom metadata decorators fully implemented and verified
- [x] `AYU-ARCH-008-02`: Design PermissionsGuard evaluating user permissions against requested actions with Super Admin bypass fully implemented and verified
- [x] `AYU-ARCH-008-03`: Design OrganizationTenantGuard validating X-Organization-Id and active tenant membership fully implemented and verified
- [x] `AYU-ARCH-008-04`: Design ResourceOwnershipInterceptor enforcing ABAC ownership assertions on dynamic entities fully implemented and verified
- [x] `AYU-ARCH-008-05`: Design client-side <Gatekeeper> wrapper and usePermission hook contract for frontend apps fully implemented and verified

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
