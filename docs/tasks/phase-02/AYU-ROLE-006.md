# AYU-ROLE-006 – Resource Ownership Rules & Tenant Isolation Architecture

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-006`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Resource Ownership Guidelines in docs/architecture/resource-ownership.md  

---

## 1. Executive Summary & Objective

Formalize data boundary rules determining when a user can read or mutate an entity based on organization membership, role delegations, and cross-tenant sharing.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ROLE-003`
* `AYU-ROLE-005`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-006-01` | Specify organization data ownership model (organization_id mandatory column scoping) | `ARCHITECTURE` | Implementation, interface wiring, and validation of specify organization data ownership model (organization_id mandatory column scoping). |
| `AYU-ROLE-006-02` | Specify cross-tenant delegation rules (e.g., Consultant assigned to Client Case, Host Manufacturer for Loan License) | `ARCHITECTURE` | Implementation, interface wiring, and validation of specify cross-tenant delegation rules (e.g., consultant assigned to client case, host manufacturer for loan license). |
| `AYU-ROLE-006-03` | Specify public vs private data exposure rules (B2C retail price vs gated B2B wholesale pricing) | `ARCHITECTURE` | Implementation, interface wiring, and validation of specify public vs private data exposure rules (b2c retail price vs gated b2b wholesale pricing). |
| `AYU-ROLE-006-04` | Define policy guard evaluation logic for NestJS ExecutionContext | `ARCHITECTURE` | Implementation, interface wiring, and validation of define policy guard evaluation logic for nestjs executioncontext. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-006-01`: Specify organization data ownership model (organization_id mandatory column scoping)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify specify organization data ownership model (organization_id mandatory column scoping) within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-006-02`: Specify cross-tenant delegation rules (e.g., Consultant assigned to Client Case, Host Manufacturer for Loan License)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify specify cross-tenant delegation rules (e.g., consultant assigned to client case, host manufacturer for loan license) within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-006-03`: Specify public vs private data exposure rules (B2C retail price vs gated B2B wholesale pricing)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify specify public vs private data exposure rules (b2c retail price vs gated b2b wholesale pricing) within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-006-04`: Define policy guard evaluation logic for NestJS ExecutionContext
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define policy guard evaluation logic for nestjs executioncontext within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/resource-ownership.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Multi-tenant boundary enforcement clearly codified for backend developers
- [x] Cross-tenant sharing policies prevent unauthorized data leakage
- [x] `AYU-ROLE-006-01`: Specify organization data ownership model (organization_id mandatory column scoping) fully implemented and verified
- [x] `AYU-ROLE-006-02`: Specify cross-tenant delegation rules (e.g., Consultant assigned to Client Case, Host Manufacturer for Loan License) fully implemented and verified
- [x] `AYU-ROLE-006-03`: Specify public vs private data exposure rules (B2C retail price vs gated B2B wholesale pricing) fully implemented and verified
- [x] `AYU-ROLE-006-04`: Define policy guard evaluation logic for NestJS ExecutionContext fully implemented and verified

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
