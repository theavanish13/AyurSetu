# AYU-VRF-002 – Organization Tenant Guard & Context Injection

**Phase:** Phase 08 – RBAC & Organization Verification  
**Task ID:** `AYU-VRF-002`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** OrganizationTenantGuard in apps/api/src/common/guards/organization-tenant.guard.ts  

---

## 1. Executive Summary & Objective

Implement the tenant scoping guard to extract X-Organization-Id header, verify active membership, and inject organization into request.

This task is part of **Phase 08 (RBAC & Organization Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-VRF-001`
* `AYU-AUTH-007`

### Downstream Dependents:
* Subsequent tasks in Phase 08 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-VRF-002-01` | Implement OrganizationTenantGuard reading X-Organization-Id header from request | `BACKEND` | Implementation, interface wiring, and validation of implement organizationtenantguard reading x-organization-id header from request. |
| `AYU-VRF-002-02` | Query organization_members verifying caller holds ACTIVE membership in requested organization | `BACKEND` | Implementation, interface wiring, and validation of query organization_members verifying caller holds active membership in requested organization. |
| `AYU-VRF-002-03` | Inject req.organization and req.organizationRole into Express execution context | `BACKEND` | Implementation, interface wiring, and validation of inject req.organization and req.organizationrole into express execution context. |
| `AYU-VRF-002-04` | Reject requests with 403 Forbidden if user is suspended, revoked, or not a member | `BACKEND` | Implementation, interface wiring, and validation of reject requests with 403 forbidden if user is suspended, revoked, or not a member. |
| `AYU-VRF-002-05` | Write tests asserting that spoofed or cross-tenant organization headers are blocked | `TESTING` | Implementation, interface wiring, and validation of write tests asserting that spoofed or cross-tenant organization headers are blocked. |

### Subtask Implementation Deep Dive:
#### `AYU-VRF-002-01`: Implement OrganizationTenantGuard reading X-Organization-Id header from request
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement organizationtenantguard reading x-organization-id header from request within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-002-02`: Query organization_members verifying caller holds ACTIVE membership in requested organization
- **Area:** `BACKEND`
- **Objective:** Implement and verify query organization_members verifying caller holds active membership in requested organization within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-002-03`: Inject req.organization and req.organizationRole into Express execution context
- **Area:** `BACKEND`
- **Objective:** Implement and verify inject req.organization and req.organizationrole into express execution context within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-002-04`: Reject requests with 403 Forbidden if user is suspended, revoked, or not a member
- **Area:** `BACKEND`
- **Objective:** Implement and verify reject requests with 403 forbidden if user is suspended, revoked, or not a member within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-002-05`: Write tests asserting that spoofed or cross-tenant organization headers are blocked
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests asserting that spoofed or cross-tenant organization headers are blocked within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/common/guards/organization-tenant.guard.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Valid tenant requests have organization context attached to request object
- [ ] Unauthorized cross-tenant header tampering is blocked immediately
- [ ] `AYU-VRF-002-01`: Implement OrganizationTenantGuard reading X-Organization-Id header from request fully implemented and verified
- [ ] `AYU-VRF-002-02`: Query organization_members verifying caller holds ACTIVE membership in requested organization fully implemented and verified
- [ ] `AYU-VRF-002-03`: Inject req.organization and req.organizationRole into Express execution context fully implemented and verified
- [ ] `AYU-VRF-002-04`: Reject requests with 403 Forbidden if user is suspended, revoked, or not a member fully implemented and verified
- [ ] `AYU-VRF-002-05`: Write tests asserting that spoofed or cross-tenant organization headers are blocked fully implemented and verified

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
