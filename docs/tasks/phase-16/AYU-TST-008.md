# AYU-TST-008 – Chaos Engineering & Dropped Webhook Recovery Verification

**Phase:** Phase 16 – Integration, Testing & Technical Hardening  
**Task ID:** `AYU-TST-008`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** Chaos engineering tests in tests/chaos/  

---

## 1. Executive Summary & Objective

Inject failures into payment webhooks, S3 uploads, and email gateways to verify automated background recovery systems.

This task is part of **Phase 16 (Integration, Testing & Technical Hardening)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-003`
* `AYU-BE-008`

### Downstream Dependents:
* Subsequent tasks in Phase 16 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-TST-008-01` | Simulate 100% dropped payment webhooks and verify that BullMQ cron reconciles all paid orders within 15m | `TESTING` | Implementation, interface wiring, and validation of simulate 100% dropped payment webhooks and verify that bullmq cron reconciles all paid orders within 15m. |
| `AYU-TST-008-02` | Simulate S3 presigned upload failure and verify client retry prompt and clean state | `TESTING` | Implementation, interface wiring, and validation of simulate s3 presigned upload failure and verify client retry prompt and clean state. |
| `AYU-TST-008-03` | Simulate email dispatch failure and verify BullMQ exponential backoff retries and DLQ routing | `TESTING` | Implementation, interface wiring, and validation of simulate email dispatch failure and verify bullmq exponential backoff retries and dlq routing. |
| `AYU-TST-008-04` | Simulate sudden consultant reassignment and verify zero orphaned case activities or missing documents | `TESTING` | Implementation, interface wiring, and validation of simulate sudden consultant reassignment and verify zero orphaned case activities or missing documents. |
| `AYU-TST-008-05` | Write automated chaos test scripts in tests/chaos/ | `TESTING` | Implementation, interface wiring, and validation of write automated chaos test scripts in tests/chaos/. |

### Subtask Implementation Deep Dive:
#### `AYU-TST-008-01`: Simulate 100% dropped payment webhooks and verify that BullMQ cron reconciles all paid orders within 15m
- **Area:** `TESTING`
- **Objective:** Implement and verify simulate 100% dropped payment webhooks and verify that bullmq cron reconciles all paid orders within 15m within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-008-02`: Simulate S3 presigned upload failure and verify client retry prompt and clean state
- **Area:** `TESTING`
- **Objective:** Implement and verify simulate s3 presigned upload failure and verify client retry prompt and clean state within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-008-03`: Simulate email dispatch failure and verify BullMQ exponential backoff retries and DLQ routing
- **Area:** `TESTING`
- **Objective:** Implement and verify simulate email dispatch failure and verify bullmq exponential backoff retries and dlq routing within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-008-04`: Simulate sudden consultant reassignment and verify zero orphaned case activities or missing documents
- **Area:** `TESTING`
- **Objective:** Implement and verify simulate sudden consultant reassignment and verify zero orphaned case activities or missing documents within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-008-05`: Write automated chaos test scripts in tests/chaos/
- **Area:** `TESTING`
- **Objective:** Implement and verify write automated chaos test scripts in tests/chaos/ within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `tests/chaos/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Automated reconciliation crons recover 100% of simulated dropped payments
- [ ] Background job retries handle third-party service outages gracefully
- [ ] `AYU-TST-008-01`: Simulate 100% dropped payment webhooks and verify that BullMQ cron reconciles all paid orders within 15m fully implemented and verified
- [ ] `AYU-TST-008-02`: Simulate S3 presigned upload failure and verify client retry prompt and clean state fully implemented and verified
- [ ] `AYU-TST-008-03`: Simulate email dispatch failure and verify BullMQ exponential backoff retries and DLQ routing fully implemented and verified
- [ ] `AYU-TST-008-04`: Simulate sudden consultant reassignment and verify zero orphaned case activities or missing documents fully implemented and verified
- [ ] `AYU-TST-008-05`: Write automated chaos test scripts in tests/chaos/ fully implemented and verified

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
