# AYU-ARCH-010 – Event-Driven Architecture & Message Queues

**Phase:** Phase 03 – System Architecture Design  
**Task ID:** `AYU-ARCH-010`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Event & Queue Architecture in docs/architecture/event-queue-architecture.md  

---

## 1. Executive Summary & Objective

Architect asynchronous event processing, background workers, and delayed job scheduling using BullMQ and Redis.

This task is part of **Phase 03 (System Architecture Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-009`

### Downstream Dependents:
* Subsequent tasks in Phase 03 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ARCH-010-01` | Design BullMQ queue topology (email-notifications, document-processing, payment-reconciliation, order-tracking) | `ARCHITECTURE` | Implementation, interface wiring, and validation of design bullmq queue topology (email-notifications, document-processing, payment-reconciliation, order-tracking). |
| `AYU-ARCH-010-02` | Design retry policies with exponential backoff and Dead Letter Queue (DLQ) inspection workflows | `ARCHITECTURE` | Implementation, interface wiring, and validation of design retry policies with exponential backoff and dead letter queue (dlq) inspection workflows. |
| `AYU-ARCH-010-03` | Design cron job scheduling for automated license expiry alerts (T-30/T-15/T-0) and dropped webhook reconciliation | `ARCHITECTURE` | Implementation, interface wiring, and validation of design cron job scheduling for automated license expiry alerts (t-30/t-15/t-0) and dropped webhook reconciliation. |
| `AYU-ARCH-010-04` | Design job idempotency patterns using deterministic job IDs and deduplication keys | `ARCHITECTURE` | Implementation, interface wiring, and validation of design job idempotency patterns using deterministic job ids and deduplication keys. |
| `AYU-ARCH-010-05` | Design queue monitoring dashboard integration (Bull-Board) for operational visibility | `ARCHITECTURE` | Implementation, interface wiring, and validation of design queue monitoring dashboard integration (bull-board) for operational visibility. |

### Subtask Implementation Deep Dive:
#### `AYU-ARCH-010-01`: Design BullMQ queue topology (email-notifications, document-processing, payment-reconciliation, order-tracking)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design bullmq queue topology (email-notifications, document-processing, payment-reconciliation, order-tracking) within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-010-02`: Design retry policies with exponential backoff and Dead Letter Queue (DLQ) inspection workflows
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design retry policies with exponential backoff and dead letter queue (dlq) inspection workflows within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-010-03`: Design cron job scheduling for automated license expiry alerts (T-30/T-15/T-0) and dropped webhook reconciliation
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design cron job scheduling for automated license expiry alerts (t-30/t-15/t-0) and dropped webhook reconciliation within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-010-04`: Design job idempotency patterns using deterministic job IDs and deduplication keys
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design job idempotency patterns using deterministic job ids and deduplication keys within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-010-05`: Design queue monitoring dashboard integration (Bull-Board) for operational visibility
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design queue monitoring dashboard integration (bull-board) for operational visibility within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/event-queue-architecture.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] BullMQ queue blueprint documented with retry, DLQ, and deduplication specifications
- [x] Cron scheduling defined for statutory license monitoring and payment reconciliation
- [x] `AYU-ARCH-010-01`: Design BullMQ queue topology (email-notifications, document-processing, payment-reconciliation, order-tracking) fully implemented and verified
- [x] `AYU-ARCH-010-02`: Design retry policies with exponential backoff and Dead Letter Queue (DLQ) inspection workflows fully implemented and verified
- [x] `AYU-ARCH-010-03`: Design cron job scheduling for automated license expiry alerts (T-30/T-15/T-0) and dropped webhook reconciliation fully implemented and verified
- [x] `AYU-ARCH-010-04`: Design job idempotency patterns using deterministic job IDs and deduplication keys fully implemented and verified
- [x] `AYU-ARCH-010-05`: Design queue monitoring dashboard integration (Bull-Board) for operational visibility fully implemented and verified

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
