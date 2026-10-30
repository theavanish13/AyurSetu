# AYU-DEP-003 – Automated Database Migration & Production Seeding

**Phase:** Phase 17 – Technical Completion & Deployment Preparation  
**Task ID:** `AYU-DEP-003`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Migration runner in apps/api/scripts/deploy-migrations.sh  

---

## 1. Executive Summary & Objective

Implement the production database migration runner and verified initial master seed pipeline.

This task is part of **Phase 17 (Technical Completion & Deployment Preparation)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DEP-002`
* `AYU-DB-011`

### Downstream Dependents:
* Subsequent tasks in Phase 17 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DEP-003-01` | Implement entrypoint migration script running prisma migrate deploy before API startup | `BACKEND` | Implementation, interface wiring, and validation of implement entrypoint migration script running prisma migrate deploy before api startup. |
| `AYU-DEP-003-02` | Seed essential production data: 8 Categories, 6 Regulatory Services, and Super Admin account | `DATABASE` | Implementation, interface wiring, and validation of seed essential production data: 8 categories, 6 regulatory services, and super admin account. |
| `AYU-DEP-003-03` | Prevent test persona seeds from running in NODE_ENV=production mode | `BACKEND` | Implementation, interface wiring, and validation of prevent test persona seeds from running in node_env=production mode. |
| `AYU-DEP-003-04` | Implement migration lock mechanism preventing concurrent duplicate migration runs | `BACKEND` | Implementation, interface wiring, and validation of implement migration lock mechanism preventing concurrent duplicate migration runs. |
| `AYU-DEP-003-05` | Test zero-downtime migration rollout against live database container | `TESTING` | Implementation, interface wiring, and validation of test zero-downtime migration rollout against live database container. |

### Subtask Implementation Deep Dive:
#### `AYU-DEP-003-01`: Implement entrypoint migration script running prisma migrate deploy before API startup
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement entrypoint migration script running prisma migrate deploy before api startup within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-003-02`: Seed essential production data: 8 Categories, 6 Regulatory Services, and Super Admin account
- **Area:** `DATABASE`
- **Objective:** Implement and verify seed essential production data: 8 categories, 6 regulatory services, and super admin account within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-003-03`: Prevent test persona seeds from running in NODE_ENV=production mode
- **Area:** `BACKEND`
- **Objective:** Implement and verify prevent test persona seeds from running in node_env=production mode within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-003-04`: Implement migration lock mechanism preventing concurrent duplicate migration runs
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement migration lock mechanism preventing concurrent duplicate migration runs within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-003-05`: Test zero-downtime migration rollout against live database container
- **Area:** `TESTING`
- **Objective:** Implement and verify test zero-downtime migration rollout against live database container within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/scripts/deploy-migrations.sh`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Production migrations run safely on container startup before traffic routing
- [ ] Master catalogue and administrative accounts seeded cleanly
- [ ] `AYU-DEP-003-01`: Implement entrypoint migration script running prisma migrate deploy before API startup fully implemented and verified
- [ ] `AYU-DEP-003-02`: Seed essential production data: 8 Categories, 6 Regulatory Services, and Super Admin account fully implemented and verified
- [ ] `AYU-DEP-003-03`: Prevent test persona seeds from running in NODE_ENV=production mode fully implemented and verified
- [ ] `AYU-DEP-003-04`: Implement migration lock mechanism preventing concurrent duplicate migration runs fully implemented and verified
- [ ] `AYU-DEP-003-05`: Test zero-downtime migration rollout against live database container fully implemented and verified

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
