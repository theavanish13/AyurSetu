# AYU-ARCH-012 – Observability, Telemetry & Audit Architecture

**Phase:** Phase 03 – System Architecture Design  
**Task ID:** `AYU-ARCH-012`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Observability Blueprint in docs/architecture/observability-architecture.md  

---

## 1. Executive Summary & Objective

Design end-to-end monitoring, distributed tracing, application performance monitoring (APM), structured logging, and immutable statutory audit trails.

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
| `AYU-ARCH-012-01` | Design Winston/Pino structured JSON logger with request correlation IDs and sensitive data masking | `ARCHITECTURE` | Implementation, interface wiring, and validation of design winston/pino structured json logger with request correlation ids and sensitive data masking. |
| `AYU-ARCH-012-02` | Design OpenTelemetry tracing instrumentation across HTTP, Prisma, Redis, and BullMQ calls | `ARCHITECTURE` | Implementation, interface wiring, and validation of design opentelemetry tracing instrumentation across http, prisma, redis, and bullmq calls. |
| `AYU-ARCH-012-03` | Design Prometheus metrics exporter (/metrics) capturing request latency, queue depth, and DB connections | `ARCHITECTURE` | Implementation, interface wiring, and validation of design prometheus metrics exporter (/metrics) capturing request latency, queue depth, and db connections. |
| `AYU-ARCH-012-04` | Design immutable forensic audit logging schema capturing actorId, IP, action, resource, and JSON diff | `ARCHITECTURE` | Implementation, interface wiring, and validation of design immutable forensic audit logging schema capturing actorid, ip, action, resource, and json diff. |
| `AYU-ARCH-012-05` | Design alerting thresholds for SLA breaches, failed webhooks, authentication spikes, and license lapses | `ARCHITECTURE` | Implementation, interface wiring, and validation of design alerting thresholds for sla breaches, failed webhooks, authentication spikes, and license lapses. |

### Subtask Implementation Deep Dive:
#### `AYU-ARCH-012-01`: Design Winston/Pino structured JSON logger with request correlation IDs and sensitive data masking
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design winston/pino structured json logger with request correlation ids and sensitive data masking within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-012-02`: Design OpenTelemetry tracing instrumentation across HTTP, Prisma, Redis, and BullMQ calls
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design opentelemetry tracing instrumentation across http, prisma, redis, and bullmq calls within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-012-03`: Design Prometheus metrics exporter (/metrics) capturing request latency, queue depth, and DB connections
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design prometheus metrics exporter (/metrics) capturing request latency, queue depth, and db connections within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-012-04`: Design immutable forensic audit logging schema capturing actorId, IP, action, resource, and JSON diff
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design immutable forensic audit logging schema capturing actorid, ip, action, resource, and json diff within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-012-05`: Design alerting thresholds for SLA breaches, failed webhooks, authentication spikes, and license lapses
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design alerting thresholds for sla breaches, failed webhooks, authentication spikes, and license lapses within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/observability-architecture.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Observability and telemetry blueprint documented
- [x] Immutable audit trail architecture defined with tamper-evident log specifications
- [x] `AYU-ARCH-012-01`: Design Winston/Pino structured JSON logger with request correlation IDs and sensitive data masking fully implemented and verified
- [x] `AYU-ARCH-012-02`: Design OpenTelemetry tracing instrumentation across HTTP, Prisma, Redis, and BullMQ calls fully implemented and verified
- [x] `AYU-ARCH-012-03`: Design Prometheus metrics exporter (/metrics) capturing request latency, queue depth, and DB connections fully implemented and verified
- [x] `AYU-ARCH-012-04`: Design immutable forensic audit logging schema capturing actorId, IP, action, resource, and JSON diff fully implemented and verified
- [x] `AYU-ARCH-012-05`: Design alerting thresholds for SLA breaches, failed webhooks, authentication spikes, and license lapses fully implemented and verified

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
