# AYU-VRF-001 – Platform Roles & Permission Guard Pipeline

**Phase:** Phase 08 – RBAC & Organization Verification  
**Task ID:** `AYU-VRF-001`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Guards in apps/api/src/common/guards/  

---

## 1. Executive Summary & Objective

Implement NestJS custom decorators and guards to enforce global platform roles and granular permissions across all controllers.

This task is part of **Phase 08 (RBAC & Organization Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-008`
* `AYU-AUTH-002`

### Downstream Dependents:
* Subsequent tasks in Phase 08 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-VRF-001-01` | Implement @RequirePermissions(...permissions: Permission[]) custom decorator | `BACKEND` | Implementation, interface wiring, and validation of implement @requirepermissions(...permissions: permission[]) custom decorator. |
| `AYU-VRF-001-02` | Implement @RequirePlatformRoles(...roles: PlatformRole[]) custom decorator | `BACKEND` | Implementation, interface wiring, and validation of implement @requireplatformroles(...roles: platformrole[]) custom decorator. |
| `AYU-VRF-001-03` | Implement PermissionsGuard verifying user permissions from JWT payload with Super Admin bypass | `BACKEND` | Implementation, interface wiring, and validation of implement permissionsguard verifying user permissions from jwt payload with super admin bypass. |
| `AYU-VRF-001-04` | Implement PlatformRolesGuard asserting global administrative capabilities | `BACKEND` | Implementation, interface wiring, and validation of implement platformrolesguard asserting global administrative capabilities. |
| `AYU-VRF-001-05` | Write unit tests verifying guard execution and forbidden exception throwing (403 Forbidden) | `TESTING` | Implementation, interface wiring, and validation of write unit tests verifying guard execution and forbidden exception throwing (403 forbidden). |

### Subtask Implementation Deep Dive:
#### `AYU-VRF-001-01`: Implement @RequirePermissions(...permissions: Permission[]) custom decorator
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement @requirepermissions(...permissions: permission[]) custom decorator within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-001-02`: Implement @RequirePlatformRoles(...roles: PlatformRole[]) custom decorator
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement @requireplatformroles(...roles: platformrole[]) custom decorator within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-001-03`: Implement PermissionsGuard verifying user permissions from JWT payload with Super Admin bypass
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement permissionsguard verifying user permissions from jwt payload with super admin bypass within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-001-04`: Implement PlatformRolesGuard asserting global administrative capabilities
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement platformrolesguard asserting global administrative capabilities within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-001-05`: Write unit tests verifying guard execution and forbidden exception throwing (403 Forbidden)
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests verifying guard execution and forbidden exception throwing (403 forbidden) within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/common/guards/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Endpoints protected by decorators reject unauthorized callers with 403 Forbidden
- [ ] Super Admin bypass functions accurately across all protected routes
- [ ] `AYU-VRF-001-01`: Implement @RequirePermissions(...permissions: Permission[]) custom decorator fully implemented and verified
- [ ] `AYU-VRF-001-02`: Implement @RequirePlatformRoles(...roles: PlatformRole[]) custom decorator fully implemented and verified
- [ ] `AYU-VRF-001-03`: Implement PermissionsGuard verifying user permissions from JWT payload with Super Admin bypass fully implemented and verified
- [ ] `AYU-VRF-001-04`: Implement PlatformRolesGuard asserting global administrative capabilities fully implemented and verified
- [ ] `AYU-VRF-001-05`: Write unit tests verifying guard execution and forbidden exception throwing (403 Forbidden) fully implemented and verified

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
