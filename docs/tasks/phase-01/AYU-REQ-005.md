# AYU-REQ-005 – SRS – System Boundaries, Context Diagrams & External Interfaces

**Phase:** Phase 01 – Project Requirements & Technical Documentation  
**Task ID:** `AYU-REQ-005`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** SRS System Boundaries document in docs/requirements/srs-boundaries.md  

---

## 1. Executive Summary & Objective

Create the formal Software Requirements Specification detailing architectural system boundaries, C4 model diagrams, client applications, and external adapter boundaries.

This task is part of **Phase 01 (Project Requirements & Technical Documentation)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REQ-001`
* `AYU-REQ-002`
* `AYU-REQ-003`
* `AYU-REQ-004`

### Downstream Dependents:
* Subsequent tasks in Phase 01 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REQ-005-01` | Author C4 Context Diagram (Level 1) depicting AyurSetu users, monorepo applications, and external systems | `ARCHITECTURE` | Implementation, interface wiring, and validation of author c4 context diagram (level 1) depicting ayursetu users, monorepo applications, and external systems. |
| `AYU-REQ-005-02` | Specify public frontend interface standards (Next.js 16 App Router, port 3000) | `ARCHITECTURE` | Implementation, interface wiring, and validation of specify public frontend interface standards (next.js 16 app router, port 3000). |
| `AYU-REQ-005-03` | Specify admin frontend interface standards (Next.js 16 App Router, port 3001) | `ARCHITECTURE` | Implementation, interface wiring, and validation of specify admin frontend interface standards (next.js 16 app router, port 3001). |
| `AYU-REQ-005-04` | Specify centralized backend REST API interface standards (NestJS, port 4000, prefix /api/v1) | `ARCHITECTURE` | Implementation, interface wiring, and validation of specify centralized backend rest api interface standards (nestjs, port 4000, prefix /api/v1). |
| `AYU-REQ-005-05` | Specify PostgreSQL 16+ database interface and Prisma ORM client boundary | `ARCHITECTURE` | Implementation, interface wiring, and validation of specify postgresql 16+ database interface and prisma orm client boundary. |
| `AYU-REQ-005-06` | Define decoupled abstract adapter interfaces for external services (Payment, Storage, Notifications) | `ARCHITECTURE` | Implementation, interface wiring, and validation of define decoupled abstract adapter interfaces for external services (payment, storage, notifications). |

### Subtask Implementation Deep Dive:
#### `AYU-REQ-005-01`: Author C4 Context Diagram (Level 1) depicting AyurSetu users, monorepo applications, and external systems
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify author c4 context diagram (level 1) depicting ayursetu users, monorepo applications, and external systems within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-005-02`: Specify public frontend interface standards (Next.js 16 App Router, port 3000)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify specify public frontend interface standards (next.js 16 app router, port 3000) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-005-03`: Specify admin frontend interface standards (Next.js 16 App Router, port 3001)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify specify admin frontend interface standards (next.js 16 app router, port 3001) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-005-04`: Specify centralized backend REST API interface standards (NestJS, port 4000, prefix /api/v1)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify specify centralized backend rest api interface standards (nestjs, port 4000, prefix /api/v1) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-005-05`: Specify PostgreSQL 16+ database interface and Prisma ORM client boundary
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify specify postgresql 16+ database interface and prisma orm client boundary within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-005-06`: Define decoupled abstract adapter interfaces for external services (Payment, Storage, Notifications)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify define decoupled abstract adapter interfaces for external services (payment, storage, notifications) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/requirements/srs-boundaries.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] System boundaries clearly established with zero tight coupling to external vendors
- [x] All internal and external communication protocols documented
- [x] `AYU-REQ-005-01`: Author C4 Context Diagram (Level 1) depicting AyurSetu users, monorepo applications, and external systems fully implemented and verified
- [x] `AYU-REQ-005-02`: Specify public frontend interface standards (Next.js 16 App Router, port 3000) fully implemented and verified
- [x] `AYU-REQ-005-03`: Specify admin frontend interface standards (Next.js 16 App Router, port 3001) fully implemented and verified
- [x] `AYU-REQ-005-04`: Specify centralized backend REST API interface standards (NestJS, port 4000, prefix /api/v1) fully implemented and verified
- [x] `AYU-REQ-005-05`: Specify PostgreSQL 16+ database interface and Prisma ORM client boundary fully implemented and verified
- [x] `AYU-REQ-005-06`: Define decoupled abstract adapter interfaces for external services (Payment, Storage, Notifications) fully implemented and verified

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
