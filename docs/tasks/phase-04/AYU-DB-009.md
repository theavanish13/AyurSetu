# AYU-DB-009 – High-Performance Indexes & Full-Text Search

**Phase:** Phase 04 – Database Architecture & Prisma Schema  
**Task ID:** `AYU-DB-009`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Data Architecture & Database Team  
**Primary Deliverables:** Index definitions in apps/api/prisma/migrations/  

---

## 1. Executive Summary & Objective

Create optimized B-tree, GIN, and composite indexes to support high-throughput catalog browsing and administrative filtering.

This task is part of **Phase 04 (Database Architecture & Prisma Schema)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-008`

### Downstream Dependents:
* Subsequent tasks in Phase 04 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DB-009-01` | Create composite index on products(category_id, status, verified_level) for rapid marketplace faceted filtering | `DATABASE` | Implementation, interface wiring, and validation of create composite index on products(category_id, status, verified_level) for rapid marketplace faceted filtering. |
| `AYU-DB-009-02` | Create PostgreSQL GIN index on product names, Latin binomials, and ingredient arrays for full-text search | `DATABASE` | Implementation, interface wiring, and validation of create postgresql gin index on product names, latin binomials, and ingredient arrays for full-text search. |
| `AYU-DB-009-03` | Create composite index on regulatory_cases(status, assigned_consultant_id, sla_deadline) | `DATABASE` | Implementation, interface wiring, and validation of create composite index on regulatory_cases(status, assigned_consultant_id, sla_deadline). |
| `AYU-DB-009-04` | Create index on audit_logs(actor_id, target_resource, created_at DESC) for forensic filtering | `DATABASE` | Implementation, interface wiring, and validation of create index on audit_logs(actor_id, target_resource, created_at desc) for forensic filtering. |
| `AYU-DB-009-05` | Benchmark query execution plans (EXPLAIN ANALYZE) ensuring index scans under 5ms on 100k rows | `DATABASE` | Implementation, interface wiring, and validation of benchmark query execution plans (explain analyze) ensuring index scans under 5ms on 100k rows. |

### Subtask Implementation Deep Dive:
#### `AYU-DB-009-01`: Create composite index on products(category_id, status, verified_level) for rapid marketplace faceted filtering
- **Area:** `DATABASE`
- **Objective:** Implement and verify create composite index on products(category_id, status, verified_level) for rapid marketplace faceted filtering within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-009-02`: Create PostgreSQL GIN index on product names, Latin binomials, and ingredient arrays for full-text search
- **Area:** `DATABASE`
- **Objective:** Implement and verify create postgresql gin index on product names, latin binomials, and ingredient arrays for full-text search within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-009-03`: Create composite index on regulatory_cases(status, assigned_consultant_id, sla_deadline)
- **Area:** `DATABASE`
- **Objective:** Implement and verify create composite index on regulatory_cases(status, assigned_consultant_id, sla_deadline) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-009-04`: Create index on audit_logs(actor_id, target_resource, created_at DESC) for forensic filtering
- **Area:** `DATABASE`
- **Objective:** Implement and verify create index on audit_logs(actor_id, target_resource, created_at desc) for forensic filtering within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-009-05`: Benchmark query execution plans (EXPLAIN ANALYZE) ensuring index scans under 5ms on 100k rows
- **Area:** `DATABASE`
- **Objective:** Implement and verify benchmark query execution plans (explain analyze) ensuring index scans under 5ms on 100k rows within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/prisma/migrations/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] GIN and B-Tree indexes created and verified with EXPLAIN ANALYZE
- [x] Query latency for catalogue search and case queue is sub-10ms
- [x] `AYU-DB-009-01`: Create composite index on products(category_id, status, verified_level) for rapid marketplace faceted filtering fully implemented and verified
- [x] `AYU-DB-009-02`: Create PostgreSQL GIN index on product names, Latin binomials, and ingredient arrays for full-text search fully implemented and verified
- [x] `AYU-DB-009-03`: Create composite index on regulatory_cases(status, assigned_consultant_id, sla_deadline) fully implemented and verified
- [x] `AYU-DB-009-04`: Create index on audit_logs(actor_id, target_resource, created_at DESC) for forensic filtering fully implemented and verified
- [x] `AYU-DB-009-05`: Benchmark query execution plans (EXPLAIN ANALYZE) ensuring index scans under 5ms on 100k rows fully implemented and verified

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
