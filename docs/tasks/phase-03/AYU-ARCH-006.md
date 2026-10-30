# AYU-ARCH-006 – NestJS Modular Backend Architecture

**Phase:** Phase 03 – System Architecture Design  
**Task ID:** `AYU-ARCH-006`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** NestJS Architecture Blueprint in docs/architecture/backend-nestjs-architecture.md  

---

## 1. Executive Summary & Objective

Design the structural blueprint for NestJS modular composition, dependency injection, lifecycle hooks, and configuration loading.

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
| `AYU-ARCH-006-01` | Design ConfigModule environment schema validation using Joi/Zod with fail-fast startup checks | `ARCHITECTURE` | Implementation, interface wiring, and validation of design configmodule environment schema validation using joi/zod with fail-fast startup checks. |
| `AYU-ARCH-006-02` | Design global filter, interceptor, guard, and pipe registration order in main.ts | `ARCHITECTURE` | Implementation, interface wiring, and validation of design global filter, interceptor, guard, and pipe registration order in main.ts. |
| `AYU-ARCH-006-03` | Design database connection pooling, query timeouts, and graceful shutdown lifecycle hooks | `ARCHITECTURE` | Implementation, interface wiring, and validation of design database connection pooling, query timeouts, and graceful shutdown lifecycle hooks. |
| `AYU-ARCH-006-04` | Design health check endpoints (/health/live, /health/ready) monitoring PostgreSQL and Redis | `ARCHITECTURE` | Implementation, interface wiring, and validation of design health check endpoints (/health/live, /health/ready) monitoring postgresql and redis. |
| `AYU-ARCH-006-05` | Design structured JSON logging architecture with correlation ID propagation across async contexts | `ARCHITECTURE` | Implementation, interface wiring, and validation of design structured json logging architecture with correlation id propagation across async contexts. |

### Subtask Implementation Deep Dive:
#### `AYU-ARCH-006-01`: Design ConfigModule environment schema validation using Joi/Zod with fail-fast startup checks
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design configmodule environment schema validation using joi/zod with fail-fast startup checks within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-006-02`: Design global filter, interceptor, guard, and pipe registration order in main.ts
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design global filter, interceptor, guard, and pipe registration order in main.ts within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-006-03`: Design database connection pooling, query timeouts, and graceful shutdown lifecycle hooks
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design database connection pooling, query timeouts, and graceful shutdown lifecycle hooks within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-006-04`: Design health check endpoints (/health/live, /health/ready) monitoring PostgreSQL and Redis
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design health check endpoints (/health/live, /health/ready) monitoring postgresql and redis within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-006-05`: Design structured JSON logging architecture with correlation ID propagation across async contexts
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design structured json logging architecture with correlation id propagation across async contexts within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/backend-nestjs-architecture.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Backend architecture blueprint completed with lifecycle handling and failure recovery
- [x] Connection pool sizing and query performance guardrails documented
- [x] `AYU-ARCH-006-01`: Design ConfigModule environment schema validation using Joi/Zod with fail-fast startup checks fully implemented and verified
- [x] `AYU-ARCH-006-02`: Design global filter, interceptor, guard, and pipe registration order in main.ts fully implemented and verified
- [x] `AYU-ARCH-006-03`: Design database connection pooling, query timeouts, and graceful shutdown lifecycle hooks fully implemented and verified
- [x] `AYU-ARCH-006-04`: Design health check endpoints (/health/live, /health/ready) monitoring PostgreSQL and Redis fully implemented and verified
- [x] `AYU-ARCH-006-05`: Design structured JSON logging architecture with correlation ID propagation across async contexts fully implemented and verified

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
