# AYU-ARCH-003 – Modular Monolith Architecture & Boundaries

**Phase:** Phase 03 – System Architecture Design  
**Task ID:** `AYU-ARCH-003`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Modular Monolith Guidelines in docs/architecture/modular-monolith.md  

---

## 1. Executive Summary & Objective

Define strict modular boundary enforcement policies to ensure clean domain decoupling inside the single backend application.

This task is part of **Phase 03 (System Architecture Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-002`

### Downstream Dependents:
* Subsequent tasks in Phase 03 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ARCH-003-01` | Establish module export rules (only export public services, DTOs, and interfaces) | `ARCHITECTURE` | Implementation, interface wiring, and validation of establish module export rules (only export public services, dtos, and interfaces). |
| `AYU-ARCH-003-02` | Document shared cross-cutting concerns (logging, audit, security guards, interceptors) | `ARCHITECTURE` | Implementation, interface wiring, and validation of document shared cross-cutting concerns (logging, audit, security guards, interceptors). |
| `AYU-ARCH-003-03` | Configure ESLint boundary enforcement rules to block illegal deep module imports | `ARCHITECTURE` | Implementation, interface wiring, and validation of configure eslint boundary enforcement rules to block illegal deep module imports. |
| `AYU-ARCH-003-04` | Establish refactoring path for future microservices extraction if domain scaling requires it | `ARCHITECTURE` | Implementation, interface wiring, and validation of establish refactoring path for future microservices extraction if domain scaling requires it. |
| `AYU-ARCH-003-05` | Define shared package dependency graph across apps and packages | `ARCHITECTURE` | Implementation, interface wiring, and validation of define shared package dependency graph across apps and packages. |

### Subtask Implementation Deep Dive:
#### `AYU-ARCH-003-01`: Establish module export rules (only export public services, DTOs, and interfaces)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify establish module export rules (only export public services, dtos, and interfaces) within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-003-02`: Document shared cross-cutting concerns (logging, audit, security guards, interceptors)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify document shared cross-cutting concerns (logging, audit, security guards, interceptors) within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-003-03`: Configure ESLint boundary enforcement rules to block illegal deep module imports
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify configure eslint boundary enforcement rules to block illegal deep module imports within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-003-04`: Establish refactoring path for future microservices extraction if domain scaling requires it
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify establish refactoring path for future microservices extraction if domain scaling requires it within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-003-05`: Define shared package dependency graph across apps and packages
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define shared package dependency graph across apps and packages within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/modular-monolith.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Module isolation rules codified in architectural standards
- [x] Linting rules prevent illegal cross-module private imports
- [x] Shared packages (@ayursetu/types, @ayursetu/ui, @ayursetu/utils) decoupled from app business logic
- [x] `AYU-ARCH-003-01`: Establish module export rules (only export public services, DTOs, and interfaces) fully implemented and verified
- [x] `AYU-ARCH-003-02`: Document shared cross-cutting concerns (logging, audit, security guards, interceptors) fully implemented and verified
- [x] `AYU-ARCH-003-03`: Configure ESLint boundary enforcement rules to block illegal deep module imports fully implemented and verified
- [x] `AYU-ARCH-003-04`: Establish refactoring path for future microservices extraction if domain scaling requires it fully implemented and verified
- [x] `AYU-ARCH-003-05`: Define shared package dependency graph across apps and packages fully implemented and verified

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
