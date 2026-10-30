# AYU-ARCH-002 – Low-Level Design (LLD) & Service Interactions

**Phase:** Phase 03 – System Architecture Design  
**Task ID:** `AYU-ARCH-002`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Low-Level Design document in docs/architecture/low-level-design.md  

---

## 1. Executive Summary & Objective

Produce the Low-Level Design detailing internal module boundaries, dependency injection wiring, service interfaces, and data transformation pipelines.

This task is part of **Phase 03 (System Architecture Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-001`

### Downstream Dependents:
* Subsequent tasks in Phase 03 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ARCH-002-01` | Document inter-module service call boundaries and dependency injection in NestJS | `ARCHITECTURE` | Implementation, interface wiring, and validation of document inter-module service call boundaries and dependency injection in nestjs. |
| `AYU-ARCH-002-02` | Specify data flow from Controller -> DTO Validation -> Service -> Prisma Repository | `ARCHITECTURE` | Implementation, interface wiring, and validation of specify data flow from controller -> dto validation -> service -> prisma repository. |
| `AYU-ARCH-002-03` | Detail event-driven internal notifications pattern and EventEmitter2 configuration | `ARCHITECTURE` | Implementation, interface wiring, and validation of detail event-driven internal notifications pattern and eventemitter2 configuration. |
| `AYU-ARCH-002-04` | Establish transaction demarcation and rollback policies using Prisma interactive transactions | `ARCHITECTURE` | Implementation, interface wiring, and validation of establish transaction demarcation and rollback policies using prisma interactive transactions. |
| `AYU-ARCH-002-05` | Document exception handling, error bubbling, and standardized error transformation | `ARCHITECTURE` | Implementation, interface wiring, and validation of document exception handling, error bubbling, and standardized error transformation. |

### Subtask Implementation Deep Dive:
#### `AYU-ARCH-002-01`: Document inter-module service call boundaries and dependency injection in NestJS
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify document inter-module service call boundaries and dependency injection in nestjs within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-002-02`: Specify data flow from Controller -> DTO Validation -> Service -> Prisma Repository
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify specify data flow from controller -> dto validation -> service -> prisma repository within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-002-03`: Detail event-driven internal notifications pattern and EventEmitter2 configuration
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify detail event-driven internal notifications pattern and eventemitter2 configuration within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-002-04`: Establish transaction demarcation and rollback policies using Prisma interactive transactions
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify establish transaction demarcation and rollback policies using prisma interactive transactions within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-002-05`: Document exception handling, error bubbling, and standardized error transformation
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify document exception handling, error bubbling, and standardized error transformation within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/low-level-design.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] LLD defines exact interface boundaries for all 20 domain modules
- [x] No circular module dependencies permitted
- [x] Transaction boundary and rollback mechanics codified
- [x] `AYU-ARCH-002-01`: Document inter-module service call boundaries and dependency injection in NestJS fully implemented and verified
- [x] `AYU-ARCH-002-02`: Specify data flow from Controller -> DTO Validation -> Service -> Prisma Repository fully implemented and verified
- [x] `AYU-ARCH-002-03`: Detail event-driven internal notifications pattern and EventEmitter2 configuration fully implemented and verified
- [x] `AYU-ARCH-002-04`: Establish transaction demarcation and rollback policies using Prisma interactive transactions fully implemented and verified
- [x] `AYU-ARCH-002-05`: Document exception handling, error bubbling, and standardized error transformation fully implemented and verified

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
