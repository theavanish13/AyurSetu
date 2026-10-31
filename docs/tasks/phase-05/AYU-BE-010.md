# AYU-BE-010 – Forensic Audit Logging Interceptor & Service

**Phase:** Phase 05 – Backend Architecture & API Design  
**Task ID:** `AYU-BE-010`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Audit logging module in apps/api/src/modules/audit/  

---

## 1. Executive Summary & Objective

Implement the automatic audit logging interceptor capturing actor ID, IP address, user agent, action, target resource, and JSON diff for privileged operations.

This task is part of **Phase 05 (Backend Architecture & API Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-BE-003`
* `AYU-BE-004`

### Downstream Dependents:
* Subsequent tasks in Phase 05 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-BE-010-01` | Implement @AuditLog({ action, resource }) custom method decorator | `BACKEND` | Implementation, interface wiring, and validation of implement @auditlog({ action, resource }) custom method decorator. |
| `AYU-BE-010-02` | Implement AuditLogInterceptor extracting HTTP metadata, caller identity, and entity changes | `BACKEND` | Implementation, interface wiring, and validation of implement auditloginterceptor extracting http metadata, caller identity, and entity changes. |
| `AYU-BE-010-03` | Implement AuditLogService writing immutable records to audit_logs PostgreSQL table | `BACKEND` | Implementation, interface wiring, and validation of implement auditlogservice writing immutable records to audit_logs postgresql table. |
| `AYU-BE-010-04` | Ensure audit logging runs asynchronously without delaying user request response time | `BACKEND` | Implementation, interface wiring, and validation of ensure audit logging runs asynchronously without delaying user request response time. |
| `AYU-BE-010-05` | Write tests verifying that sensitive data (passwords, card numbers) are redacted before persisting | `TESTING` | Implementation, interface wiring, and validation of write tests verifying that sensitive data (passwords, card numbers) are redacted before persisting. |

### Subtask Implementation Deep Dive:
#### `AYU-BE-010-01`: Implement @AuditLog({ action, resource }) custom method decorator
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement @auditlog({ action, resource }) custom method decorator within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-010-02`: Implement AuditLogInterceptor extracting HTTP metadata, caller identity, and entity changes
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement auditloginterceptor extracting http metadata, caller identity, and entity changes within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-010-03`: Implement AuditLogService writing immutable records to audit_logs PostgreSQL table
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement auditlogservice writing immutable records to audit_logs postgresql table within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-010-04`: Ensure audit logging runs asynchronously without delaying user request response time
- **Area:** `BACKEND`
- **Objective:** Implement and verify ensure audit logging runs asynchronously without delaying user request response time within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-BE-010-05`: Write tests verifying that sensitive data (passwords, card numbers) are redacted before persisting
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests verifying that sensitive data (passwords, card numbers) are redacted before persisting within the Backend Architecture & API Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/audit/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] All privileged mutations (user edits, verification approvals, case updates, order refunds) recorded in audit log
- [x] Zero sensitive credentials logged
- [x] `AYU-BE-010-01`: Implement @AuditLog({ action, resource }) custom method decorator fully implemented and verified
- [x] `AYU-BE-010-02`: Implement AuditLogInterceptor extracting HTTP metadata, caller identity, and entity changes fully implemented and verified
- [x] `AYU-BE-010-03`: Implement AuditLogService writing immutable records to audit_logs PostgreSQL table fully implemented and verified
- [x] `AYU-BE-010-04`: Ensure audit logging runs asynchronously without delaying user request response time fully implemented and verified
- [x] `AYU-BE-010-05`: Write tests verifying that sensitive data (passwords, card numbers) are redacted before persisting fully implemented and verified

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
