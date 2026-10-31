# AYU-BE-003 – Prisma Service, Repository Pattern & Transaction Manager

**Phase:** Phase 05 – Backend Architecture & API Design  
**Task ID:** `AYU-BE-003`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** PrismaService, BaseRepository, and TransactionManager in apps/api/src/database/ and apps/api/src/prisma/  

---

## 1. Executive Summary & Objective

Wrap PrismaClient in an injectable NestJS service with connection management, query logging, soft delete middleware, and transaction helpers.

This task is part of **Phase 05 (Backend Architecture & API Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-003`
* `AYU-BE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 05 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-BE-003-01` | Implement PrismaService with onModuleInit connection pool and onModuleDestroy cleanup | `BACKEND` | Implementation, interface wiring, and validation of implement prismaservice with onmoduleinit connection pool and onmoduledestroy cleanup. |
| `AYU-BE-003-02` | Implement Prisma query logging middleware with execution duration tracking and slow query alerts (>200ms) | `BACKEND` | Implementation, interface wiring, and validation of implement prisma query logging middleware with execution duration tracking and slow query alerts (>200ms). |
| `AYU-BE-003-03` | Implement generic BaseRepository providing common CRUD, pagination, and multi-tenant scoping methods | `BACKEND` | Implementation, interface wiring, and validation of implement generic baserepository providing common crud, pagination, and multi-tenant scoping methods. |
| `AYU-BE-003-04` | Implement TransactionManager helper for managing multi-table Prisma interactive transactions | `BACKEND` | Implementation, interface wiring, and validation of implement transactionmanager helper for managing multi-table prisma interactive transactions. |
| `AYU-BE-003-05` | Write integration test verifying connection pooling, transaction rollbacks, and query timeout handling | `TESTING` | Implementation, interface wiring, and validation of write integration test verifying connection pooling, transaction rollbacks, and query timeout handling. |

### Subtask Implementation Deep Dive:
#### `AYU-BE-003-01`: Implement PrismaService with onModuleInit connection pool and onModuleDestroy cleanup
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement prismaservice with onmoduleinit connection pool and onmoduledestroy cleanup within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-003-02`: Implement Prisma query logging middleware with execution duration tracking and slow query alerts (>200ms)
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement prisma query logging middleware with execution duration tracking and slow query alerts (>200ms) within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-003-03`: Implement generic BaseRepository providing common CRUD, pagination, and multi-tenant scoping methods
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement generic baserepository providing common crud, pagination, and multi-tenant scoping methods within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-003-04`: Implement TransactionManager helper for managing multi-table Prisma interactive transactions
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement transactionmanager helper for managing multi-table prisma interactive transactions within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-003-05`: Write integration test verifying connection pooling, transaction rollbacks, and query timeout handling
- **Area:** `TESTING`
- **Objective:** Implement and verify write integration test verifying connection pooling, transaction rollbacks, and query timeout handling within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/database/types.ts`
* `apps/api/src/database/prisma.service.ts`
* `apps/api/src/database/base.repository.ts`
* `apps/api/src/database/transaction.manager.ts`
* `apps/api/src/database/prisma.module.ts`
* `apps/api/src/database/index.ts`
* `apps/api/src/database/tests/prisma.service.spec.ts`
* `apps/api/src/prisma/index.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] PrismaService injectable in all modules with clean transaction management
- [x] Slow query warnings logged with execution duration (>200ms)
- [x] `AYU-BE-003-01`: Implement PrismaService with onModuleInit connection pool and onModuleDestroy cleanup fully implemented and verified
- [x] `AYU-BE-003-02`: Implement Prisma query logging middleware with execution duration tracking and slow query alerts (>200ms) fully implemented and verified
- [x] `AYU-BE-003-03`: Implement generic BaseRepository providing common CRUD, pagination, and multi-tenant scoping methods fully implemented and verified
- [x] `AYU-BE-003-04`: Implement TransactionManager helper for managing multi-table Prisma interactive transactions fully implemented and verified
- [x] `AYU-BE-003-05`: Write integration test verifying connection pooling, transaction rollbacks, and query timeout handling fully implemented and verified

---

## 7. Quality Assurance & Verification Steps

### Automated Testing:
```bash
# Run unit and integration tests covering this task
npm run test --workspace=@ayursetu/api
npm run typecheck
npm run lint
```

### Manual Verification Checklist:
1. Verify that all subtasks are executed and code compiles with zero TypeScript errors (`npm run typecheck`).
2. Verify that unit and integration tests pass cleanly with high test coverage (113 tests passed across 28 suites).
3. Verify that all file touchpoints exist and conform to repository standards.
