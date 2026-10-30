# AYU-ARCH-009 – Data Storage & Caching Architecture

**Phase:** Phase 03 – System Architecture Design  
**Task ID:** `AYU-ARCH-009`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Data Storage Architecture in docs/architecture/data-storage-architecture.md  

---

## 1. Executive Summary & Objective

Architect primary relational persistence (PostgreSQL 16), in-memory caching (Redis 7), and distributed locks.

This task is part of **Phase 03 (System Architecture Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-006`

### Downstream Dependents:
* Subsequent tasks in Phase 03 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ARCH-009-01` | Design PostgreSQL connection pooling strategy, schema isolation, and index maintenance plan | `ARCHITECTURE` | Implementation, interface wiring, and validation of design postgresql connection pooling strategy, schema isolation, and index maintenance plan. |
| `AYU-ARCH-009-02` | Design Redis key namespacing convention (session, cache, locks, queues, rate-limiting) | `ARCHITECTURE` | Implementation, interface wiring, and validation of design redis key namespacing convention (session, cache, locks, queues, rate-limiting). |
| `AYU-ARCH-009-03` | Design distributed inventory locking (Redis Redlock) for 15m cart reservation and checkout stock holds | `ARCHITECTURE` | Implementation, interface wiring, and validation of design distributed inventory locking (redis redlock) for 15m cart reservation and checkout stock holds. |
| `AYU-ARCH-009-04` | Design cache invalidation strategies (event-driven tag invalidation upon product/catalogue updates) | `ARCHITECTURE` | Implementation, interface wiring, and validation of design cache invalidation strategies (event-driven tag invalidation upon product/catalogue updates). |
| `AYU-ARCH-009-05` | Design read-replica readiness and query routing strategy for future high-read scaling | `ARCHITECTURE` | Implementation, interface wiring, and validation of design read-replica readiness and query routing strategy for future high-read scaling. |

### Subtask Implementation Deep Dive:
#### `AYU-ARCH-009-01`: Design PostgreSQL connection pooling strategy, schema isolation, and index maintenance plan
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design postgresql connection pooling strategy, schema isolation, and index maintenance plan within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-009-02`: Design Redis key namespacing convention (session, cache, locks, queues, rate-limiting)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design redis key namespacing convention (session, cache, locks, queues, rate-limiting) within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-009-03`: Design distributed inventory locking (Redis Redlock) for 15m cart reservation and checkout stock holds
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design distributed inventory locking (redis redlock) for 15m cart reservation and checkout stock holds within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-009-04`: Design cache invalidation strategies (event-driven tag invalidation upon product/catalogue updates)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design cache invalidation strategies (event-driven tag invalidation upon product/catalogue updates) within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-009-05`: Design read-replica readiness and query routing strategy for future high-read scaling
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design read-replica readiness and query routing strategy for future high-read scaling within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/data-storage-architecture.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Data storage and caching blueprint documented
- [x] Redis key namespacing and distributed locking mechanics specified
- [x] `AYU-ARCH-009-01`: Design PostgreSQL connection pooling strategy, schema isolation, and index maintenance plan fully implemented and verified
- [x] `AYU-ARCH-009-02`: Design Redis key namespacing convention (session, cache, locks, queues, rate-limiting) fully implemented and verified
- [x] `AYU-ARCH-009-03`: Design distributed inventory locking (Redis Redlock) for 15m cart reservation and checkout stock holds fully implemented and verified
- [x] `AYU-ARCH-009-04`: Design cache invalidation strategies (event-driven tag invalidation upon product/catalogue updates) fully implemented and verified
- [x] `AYU-ARCH-009-05`: Design read-replica readiness and query routing strategy for future high-read scaling fully implemented and verified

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
