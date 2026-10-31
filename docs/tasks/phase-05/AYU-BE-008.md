# AYU-BE-008 – Background Job Queues & Worker Service (BullMQ)

**Phase:** Phase 05 – Backend Architecture & API Design  
**Task ID:** `AYU-BE-008`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Queue workers in apps/api/src/queues/  

---

## 1. Executive Summary & Objective

Implement BullMQ queues and worker processors for asynchronous tasks: email delivery, document virus scanning, order notifications, and payment reconciliation.

This task is part of **Phase 05 (Backend Architecture & API Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-010`
* `AYU-BE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 05 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-BE-008-01` | Configure BullModule with Redis connection pool and queue definitions in apps/api/src/queues/ | `BACKEND` | Implementation, interface wiring, and validation of configure bullmodule with redis connection pool and queue definitions in apps/api/src/queues/. |
| `AYU-BE-008-02` | Implement EmailNotificationWorker processing transactional emails with exponential backoff retries | `BACKEND` | Implementation, interface wiring, and validation of implement emailnotificationworker processing transactional emails with exponential backoff retries. |
| `AYU-BE-008-03` | Implement DocumentProcessingWorker handling checksum generation and virus scanning | `BACKEND` | Implementation, interface wiring, and validation of implement documentprocessingworker handling checksum generation and virus scanning. |
| `AYU-BE-008-04` | Implement LicenseExpiryCronWorker running daily scans for licenses expiring in 30, 15, and 0 days | `BACKEND` | Implementation, interface wiring, and validation of implement licenseexpirycronworker running daily scans for licenses expiring in 30, 15, and 0 days. |
| `AYU-BE-008-05` | Implement PaymentReconciliationWorker checking pending Razorpay orders every 10 minutes | `BACKEND` | Implementation, interface wiring, and validation of implement paymentreconciliationworker checking pending razorpay orders every 10 minutes. |

### Subtask Implementation Deep Dive:
#### `AYU-BE-008-01`: Configure BullModule with Redis connection pool and queue definitions in apps/api/src/queues/
- **Area:** `BACKEND`
- **Objective:** Implement and verify configure bullmodule with redis connection pool and queue definitions in apps/api/src/queues/ within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-008-02`: Implement EmailNotificationWorker processing transactional emails with exponential backoff retries
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement emailnotificationworker processing transactional emails with exponential backoff retries within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-008-03`: Implement DocumentProcessingWorker handling checksum generation and virus scanning
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement documentprocessingworker handling checksum generation and virus scanning within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-008-04`: Implement LicenseExpiryCronWorker running daily scans for licenses expiring in 30, 15, and 0 days
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement licenseexpirycronworker running daily scans for licenses expiring in 30, 15, and 0 days within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-008-05`: Implement PaymentReconciliationWorker checking pending Razorpay orders every 10 minutes
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement paymentreconciliationworker checking pending razorpay orders every 10 minutes within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/queues/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] BullMQ workers process background jobs reliably with retry policies and DLQ routing
- [x] Cron jobs scheduled and executed accurately
- [x] `AYU-BE-008-01`: Configure BullModule with Redis connection pool and queue definitions in apps/api/src/queues/ fully implemented and verified
- [x] `AYU-BE-008-02`: Implement EmailNotificationWorker processing transactional emails with exponential backoff retries fully implemented and verified
- [x] `AYU-BE-008-03`: Implement DocumentProcessingWorker handling checksum generation and virus scanning fully implemented and verified
- [x] `AYU-BE-008-04`: Implement LicenseExpiryCronWorker running daily scans for licenses expiring in 30, 15, and 0 days fully implemented and verified
- [x] `AYU-BE-008-05`: Implement PaymentReconciliationWorker checking pending Razorpay orders every 10 minutes fully implemented and verified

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
