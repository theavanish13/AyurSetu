# AYU-VRF-003 – ABAC Resource Ownership Interceptor

**Phase:** Phase 08 – RBAC & Organization Verification  
**Task ID:** `AYU-VRF-003`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** ResourceOwnershipInterceptor in apps/api/src/common/interceptors/  

---

## 1. Executive Summary & Objective

Implement Attribute-Based Access Control policies asserting resource ownership (organization ID matching or assigned consultant ID).

This task is part of **Phase 08 (RBAC & Organization Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-VRF-002`

### Downstream Dependents:
* Subsequent tasks in Phase 08 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-VRF-003-01` | Implement @CheckOwnership({ resource, entityIdParam }) method decorator | `BACKEND` | Implementation, interface wiring, and validation of implement @checkownership({ resource, entityidparam }) method decorator. |
| `AYU-VRF-003-02` | Implement ResourceOwnershipInterceptor resolving target entity from Prisma by ID param | `BACKEND` | Implementation, interface wiring, and validation of implement resourceownershipinterceptor resolving target entity from prisma by id param. |
| `AYU-VRF-003-03` | Verify that entity.organizationId matches req.organization.id (or entity.userId matches req.user.sub) | `BACKEND` | Implementation, interface wiring, and validation of verify that entity.organizationid matches req.organization.id (or entity.userid matches req.user.sub). |
| `AYU-VRF-003-04` | Support regulatory consultant override: allow read/write if req.user.sub === entity.assignedConsultantId | `BACKEND` | Implementation, interface wiring, and validation of support regulatory consultant override: allow read/write if req.user.sub === entity.assignedconsultantid. |
| `AYU-VRF-003-05` | Write tests ensuring users cannot modify other organizations' orders, products, or RFQs | `TESTING` | Implementation, interface wiring, and validation of write tests ensuring users cannot modify other organizations' orders, products, or rfqs. |

### Subtask Implementation Deep Dive:
#### `AYU-VRF-003-01`: Implement @CheckOwnership({ resource, entityIdParam }) method decorator
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement @checkownership({ resource, entityidparam }) method decorator within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-003-02`: Implement ResourceOwnershipInterceptor resolving target entity from Prisma by ID param
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement resourceownershipinterceptor resolving target entity from prisma by id param within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-003-03`: Verify that entity.organizationId matches req.organization.id (or entity.userId matches req.user.sub)
- **Area:** `BACKEND`
- **Objective:** Implement and verify verify that entity.organizationid matches req.organization.id (or entity.userid matches req.user.sub) within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-003-04`: Support regulatory consultant override: allow read/write if req.user.sub === entity.assignedConsultantId
- **Area:** `BACKEND`
- **Objective:** Implement and verify support regulatory consultant override: allow read/write if req.user.sub === entity.assignedconsultantid within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-003-05`: Write tests ensuring users cannot modify other organizations' orders, products, or RFQs
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests ensuring users cannot modify other organizations' orders, products, or rfqs within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/common/interceptors/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Dynamic resource ownership enforced with zero cross-tenant leak
- [ ] Regulatory consultants granted scoped access to assigned client cases only
- [ ] `AYU-VRF-003-01`: Implement @CheckOwnership({ resource, entityIdParam }) method decorator fully implemented and verified
- [ ] `AYU-VRF-003-02`: Implement ResourceOwnershipInterceptor resolving target entity from Prisma by ID param fully implemented and verified
- [ ] `AYU-VRF-003-03`: Verify that entity.organizationId matches req.organization.id (or entity.userId matches req.user.sub) fully implemented and verified
- [ ] `AYU-VRF-003-04`: Support regulatory consultant override: allow read/write if req.user.sub === entity.assignedConsultantId fully implemented and verified
- [ ] `AYU-VRF-003-05`: Write tests ensuring users cannot modify other organizations' orders, products, or RFQs fully implemented and verified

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
