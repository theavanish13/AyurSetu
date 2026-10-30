# AYU-DB-011 – Prisma Migrations & CI/CD Pipeline Integration

**Phase:** Phase 04 – Database Architecture & Prisma Schema  
**Task ID:** `AYU-DB-011`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** CI database workflow in .github/workflows/database.yml  

---

## 1. Executive Summary & Objective

Establish the automated database migration pipeline for development, staging, and production environments with zero downtime.

This task is part of **Phase 04 (Database Architecture & Prisma Schema)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-010`

### Downstream Dependents:
* Subsequent tasks in Phase 04 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DB-011-01` | Configure npm run db:migrate:dev and npm run db:migrate:deploy scripts in package.json | `DATABASE` | Implementation, interface wiring, and validation of configure npm run db:migrate:dev and npm run db:migrate:deploy scripts in package.json. |
| `AYU-DB-011-02` | Configure GitHub Actions CI workflow to validate Prisma schema formatting, linting, and test migrations | `DEVOPS` | Implementation, interface wiring, and validation of configure github actions ci workflow to validate prisma schema formatting, linting, and test migrations. |
| `AYU-DB-011-03` | Implement migration drift detection command in CI | `DEVOPS` | Implementation, interface wiring, and validation of implement migration drift detection command in ci. |
| `AYU-DB-011-04` | Document zero-downtime schema evolution rules (e.g. expand-and-contract pattern for column renames) | `DOCUMENTATION` | Implementation, interface wiring, and validation of document zero-downtime schema evolution rules (e.g. expand-and-contract pattern for column renames). |
| `AYU-DB-011-05` | Conduct database architecture review and formal sign-off | `DATABASE` | Implementation, interface wiring, and validation of conduct database architecture review and formal sign-off. |

### Subtask Implementation Deep Dive:
#### `AYU-DB-011-01`: Configure npm run db:migrate:dev and npm run db:migrate:deploy scripts in package.json
- **Area:** `DATABASE`
- **Objective:** Implement and verify configure npm run db:migrate:dev and npm run db:migrate:deploy scripts in package.json within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-011-02`: Configure GitHub Actions CI workflow to validate Prisma schema formatting, linting, and test migrations
- **Area:** `DEVOPS`
- **Objective:** Implement and verify configure github actions ci workflow to validate prisma schema formatting, linting, and test migrations within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-011-03`: Implement migration drift detection command in CI
- **Area:** `DEVOPS`
- **Objective:** Implement and verify implement migration drift detection command in ci within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-011-04`: Document zero-downtime schema evolution rules (e.g. expand-and-contract pattern for column renames)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document zero-downtime schema evolution rules (e.g. expand-and-contract pattern for column renames) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-011-05`: Conduct database architecture review and formal sign-off
- **Area:** `DATABASE`
- **Objective:** Implement and verify conduct database architecture review and formal sign-off within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `.github/workflows/database.yml`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] CI pipeline verifies Prisma schema formatting and runs migrations on isolated PostgreSQL container
- [x] Zero-downtime migration guidelines documented
- [x] `AYU-DB-011-01`: Configure npm run db:migrate:dev and npm run db:migrate:deploy scripts in package.json fully implemented and verified
- [x] `AYU-DB-011-02`: Configure GitHub Actions CI workflow to validate Prisma schema formatting, linting, and test migrations fully implemented and verified
- [x] `AYU-DB-011-03`: Implement migration drift detection command in CI fully implemented and verified
- [x] `AYU-DB-011-04`: Document zero-downtime schema evolution rules (e.g. expand-and-contract pattern for column renames) fully implemented and verified
- [x] `AYU-DB-011-05`: Conduct database architecture review and formal sign-off fully implemented and verified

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
