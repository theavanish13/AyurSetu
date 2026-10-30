# AYU-ADM-011 – System Health, Queues & Error Monitoring UI

**Phase:** Phase 15 – Admin Operations & Platform Management  
**Task ID:** `AYU-ADM-011`  
**Status:** `BACKLOG`  
**Priority:** `MEDIUM`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Health dashboard in apps/admin/src/features/health/  

---

## 1. Executive Summary & Objective

Implement real-time monitoring of BullMQ queue depths, database connection pool metrics, and error rates.

This task is part of **Phase 15 (Admin Operations & Platform Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-BE-008`
* `AYU-ARCH-012`

### Downstream Dependents:
* Subsequent tasks in Phase 15 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ADM-011-01` | Implement BullBoard dashboard integration accessible to administrators at /admin/queues | `FRONTEND` | Implementation, interface wiring, and validation of implement bullboard dashboard integration accessible to administrators at /admin/queues. |
| `AYU-ADM-011-02` | Display active, waiting, completed, and failed job counts across all background workers | `FRONTEND` | Implementation, interface wiring, and validation of display active, waiting, completed, and failed job counts across all background workers. |
| `AYU-ADM-011-03` | Provide one-click "Retry Failed Job" and "Purge Dead Letter Queue" controls | `FRONTEND` | Implementation, interface wiring, and validation of provide one-click "retry failed job" and "purge dead letter queue" controls. |
| `AYU-ADM-011-04` | Display PostgreSQL active connection pool gauge and slow query log summary | `FRONTEND` | Implementation, interface wiring, and validation of display postgresql active connection pool gauge and slow query log summary. |
| `AYU-ADM-011-05` | Test queue monitoring under simulated background job failures | `TESTING` | Implementation, interface wiring, and validation of test queue monitoring under simulated background job failures. |

### Subtask Implementation Deep Dive:
#### `AYU-ADM-011-01`: Implement BullBoard dashboard integration accessible to administrators at /admin/queues
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement bullboard dashboard integration accessible to administrators at /admin/queues within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-011-02`: Display active, waiting, completed, and failed job counts across all background workers
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display active, waiting, completed, and failed job counts across all background workers within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-011-03`: Provide one-click "Retry Failed Job" and "Purge Dead Letter Queue" controls
- **Area:** `FRONTEND`
- **Objective:** Implement and verify provide one-click "retry failed job" and "purge dead letter queue" controls within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-011-04`: Display PostgreSQL active connection pool gauge and slow query log summary
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display postgresql active connection pool gauge and slow query log summary within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-011-05`: Test queue monitoring under simulated background job failures
- **Area:** `TESTING`
- **Objective:** Implement and verify test queue monitoring under simulated background job failures within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/health/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Real-time visibility into BullMQ queue health and worker performance
- [ ] Failed jobs inspectable and retryable from dashboard
- [ ] `AYU-ADM-011-01`: Implement BullBoard dashboard integration accessible to administrators at /admin/queues fully implemented and verified
- [ ] `AYU-ADM-011-02`: Display active, waiting, completed, and failed job counts across all background workers fully implemented and verified
- [ ] `AYU-ADM-011-03`: Provide one-click "Retry Failed Job" and "Purge Dead Letter Queue" controls fully implemented and verified
- [ ] `AYU-ADM-011-04`: Display PostgreSQL active connection pool gauge and slow query log summary fully implemented and verified
- [ ] `AYU-ADM-011-05`: Test queue monitoring under simulated background job failures fully implemented and verified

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
