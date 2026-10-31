# AYU-BE-001 – NestJS Modular Monolith Scaffolding & Module Topology

**Phase:** Phase 05 – Backend Architecture & API Design  
**Task ID:** `AYU-BE-001`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Module scaffolding in apps/api/src/modules/  

---

## 1. Executive Summary & Objective

Scaffold the complete directory structure and module wiring for all 20 business domains inside the centralized NestJS API application.

This task is part of **Phase 05 (Backend Architecture & API Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-006`

### Downstream Dependents:
* Subsequent tasks in Phase 05 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-BE-001-01` | Create module directories under apps/api/src/modules/ for all 20 domains | `BACKEND` | Implementation, interface wiring, and validation of create module directories under apps/api/src/modules/ for all 20 domains. |
| `AYU-BE-001-02` | Wire all domain modules into AppModule with clean dependency imports | `BACKEND` | Implementation, interface wiring, and validation of wire all domain modules into appmodule with clean dependency imports. |
| `AYU-BE-001-03` | Configure NestJS CLI schematics and path alias mappings in tsconfig.json | `BACKEND` | Implementation, interface wiring, and validation of configure nestjs cli schematics and path alias mappings in tsconfig.json. |
| `AYU-BE-001-04` | Configure NestJS lifecycle hooks and graceful shutdown handlers | `BACKEND` | Implementation, interface wiring, and validation of configure nestjs lifecycle hooks and graceful shutdown handlers. |
| `AYU-BE-001-05` | Implement module boundary testing ensuring no unauthorized cross-module imports | `TESTING` | Implementation, interface wiring, and validation of implement module boundary testing ensuring no unauthorized cross-module imports. |

### Subtask Implementation Deep Dive:
#### `AYU-BE-001-01`: Create module directories under apps/api/src/modules/ for all 20 domains
- **Area:** `BACKEND`
- **Objective:** Implement and verify create module directories under apps/api/src/modules/ for all 20 domains within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-001-02`: Wire all domain modules into AppModule with clean dependency imports
- **Area:** `BACKEND`
- **Objective:** Implement and verify wire all domain modules into appmodule with clean dependency imports within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-001-03`: Configure NestJS CLI schematics and path alias mappings in tsconfig.json
- **Area:** `BACKEND`
- **Objective:** Implement and verify configure nestjs cli schematics and path alias mappings in tsconfig.json within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-001-04`: Configure NestJS lifecycle hooks and graceful shutdown handlers
- **Area:** `BACKEND`
- **Objective:** Implement and verify configure nestjs lifecycle hooks and graceful shutdown handlers within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-001-05`: Implement module boundary testing ensuring no unauthorized cross-module imports
- **Area:** `TESTING`
- **Objective:** Implement and verify implement module boundary testing ensuring no unauthorized cross-module imports within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] All 23 domain modules scaffolded and registered in AppModule
- [x] App starts cleanly on port 4000 with zero circular dependency warnings
- [x] `AYU-BE-001-01`: Create module directories under apps/api/src/modules/ for all 20 domains fully implemented and verified
- [x] `AYU-BE-001-02`: Wire all domain modules into AppModule with clean dependency imports fully implemented and verified
- [x] `AYU-BE-001-03`: Configure NestJS CLI schematics and path alias mappings in tsconfig.json fully implemented and verified
- [x] `AYU-BE-001-04`: Configure NestJS lifecycle hooks and graceful shutdown handlers fully implemented and verified
- [x] `AYU-BE-001-05`: Implement module boundary testing ensuring no unauthorized cross-module imports fully implemented and verified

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
