# AYU-DB-008 – Database Constraints, Check Enums & Referential Integrity

**Phase:** Phase 04 – Database Architecture & Prisma Schema  
**Task ID:** `AYU-DB-008`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Data Architecture & Database Team  
**Primary Deliverables:** SQL migration scripts in apps/api/prisma/migrations/  

---

## 1. Executive Summary & Objective

Codify PostgreSQL check constraints, unique constraints, and foreign key deletion rules in raw SQL migrations.

This task is part of **Phase 04 (Database Architecture & Prisma Schema)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-007`

### Downstream Dependents:
* Subsequent tasks in Phase 04 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DB-008-01` | Add CHECK constraint on products table: stock >= 0 to prevent inventory overselling | `DATABASE` | Implementation, interface wiring, and validation of add check constraint on products table: stock >= 0 to prevent inventory overselling. |
| `AYU-DB-008-02` | Add CHECK constraints on PAN and GSTIN regex formats | `DATABASE` | Implementation, interface wiring, and validation of add check constraints on pan and gstin regex formats. |
| `AYU-DB-008-03` | Configure ON DELETE RESTRICT on audit logs, orders, and regulatory documents to prevent accidental data loss | `DATABASE` | Implementation, interface wiring, and validation of configure on delete restrict on audit logs, orders, and regulatory documents to prevent accidental data loss. |
| `AYU-DB-008-04` | Configure ON DELETE CASCADE on non-critical child records (e.g. cart items, session tokens) | `DATABASE` | Implementation, interface wiring, and validation of configure on delete cascade on non-critical child records (e.g. cart items, session tokens). |
| `AYU-DB-008-05` | Verify referential integrity with automated constraint violation test scripts | `DATABASE` | Implementation, interface wiring, and validation of verify referential integrity with automated constraint violation test scripts. |

### Subtask Implementation Deep Dive:
#### `AYU-DB-008-01`: Add CHECK constraint on products table: stock >= 0 to prevent inventory overselling
- **Area:** `DATABASE`
- **Objective:** Implement and verify add check constraint on products table: stock >= 0 to prevent inventory overselling within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-008-02`: Add CHECK constraints on PAN and GSTIN regex formats
- **Area:** `DATABASE`
- **Objective:** Implement and verify add check constraints on pan and gstin regex formats within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-008-03`: Configure ON DELETE RESTRICT on audit logs, orders, and regulatory documents to prevent accidental data loss
- **Area:** `DATABASE`
- **Objective:** Implement and verify configure on delete restrict on audit logs, orders, and regulatory documents to prevent accidental data loss within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-008-04`: Configure ON DELETE CASCADE on non-critical child records (e.g. cart items, session tokens)
- **Area:** `DATABASE`
- **Objective:** Implement and verify configure on delete cascade on non-critical child records (e.g. cart items, session tokens) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-008-05`: Verify referential integrity with automated constraint violation test scripts
- **Area:** `DATABASE`
- **Objective:** Implement and verify verify referential integrity with automated constraint violation test scripts within the Database Architecture & Prisma Schema domain.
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

- [x] Raw SQL migration adds all domain check constraints
- [x] Database rejects negative stock and malformed PAN/GSTIN strings
- [x] `AYU-DB-008-01`: Add CHECK constraint on products table: stock >= 0 to prevent inventory overselling fully implemented and verified
- [x] `AYU-DB-008-02`: Add CHECK constraints on PAN and GSTIN regex formats fully implemented and verified
- [x] `AYU-DB-008-03`: Configure ON DELETE RESTRICT on audit logs, orders, and regulatory documents to prevent accidental data loss fully implemented and verified
- [x] `AYU-DB-008-04`: Configure ON DELETE CASCADE on non-critical child records (e.g. cart items, session tokens) fully implemented and verified
- [x] `AYU-DB-008-05`: Verify referential integrity with automated constraint violation test scripts fully implemented and verified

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
