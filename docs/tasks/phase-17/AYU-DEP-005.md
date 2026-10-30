# AYU-DEP-005 – Prometheus Metrics, Health Checks & Sentry Error Tracking

**Phase:** Phase 17 – Technical Completion & Deployment Preparation  
**Task ID:** `AYU-DEP-005`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Telemetry configuration in apps/api/src/monitoring/  

---

## 1. Executive Summary & Objective

Configure production telemetry: Prometheus scrapers, Grafana dashboards, health checks, and Sentry error monitoring.

This task is part of **Phase 17 (Technical Completion & Deployment Preparation)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DEP-002`
* `AYU-ARCH-012`

### Downstream Dependents:
* Subsequent tasks in Phase 17 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DEP-005-01` | Integrate Sentry SDK in apps/api, apps/web, and apps/admin with release tracking | `BACKEND` | Implementation, interface wiring, and validation of integrate sentry sdk in apps/api, apps/web, and apps/admin with release tracking. |
| `AYU-DEP-005-02` | Configure Prometheus metrics endpoint (/metrics) scraping HTTP latency, DB pool, and BullMQ depth | `BACKEND` | Implementation, interface wiring, and validation of configure prometheus metrics endpoint (/metrics) scraping http latency, db pool, and bullmq depth. |
| `AYU-DEP-005-03` | Configure Docker healthchecks in docker-compose.prod.yml with auto-restart on container unresponsiveness | `DEVOPS` | Implementation, interface wiring, and validation of configure docker healthchecks in docker-compose.prod.yml with auto-restart on container unresponsiveness. |
| `AYU-DEP-005-04` | Provide sample Grafana dashboard JSON visualizing platform health and API request throughput | `DEVOPS` | Implementation, interface wiring, and validation of provide sample grafana dashboard json visualizing platform health and api request throughput. |
| `AYU-DEP-005-05` | Test alerting thresholds for error rate spikes (> 1% 5xx errors) | `TESTING` | Implementation, interface wiring, and validation of test alerting thresholds for error rate spikes (> 1% 5xx errors). |

### Subtask Implementation Deep Dive:
#### `AYU-DEP-005-01`: Integrate Sentry SDK in apps/api, apps/web, and apps/admin with release tracking
- **Area:** `BACKEND`
- **Objective:** Implement and verify integrate sentry sdk in apps/api, apps/web, and apps/admin with release tracking within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-005-02`: Configure Prometheus metrics endpoint (/metrics) scraping HTTP latency, DB pool, and BullMQ depth
- **Area:** `BACKEND`
- **Objective:** Implement and verify configure prometheus metrics endpoint (/metrics) scraping http latency, db pool, and bullmq depth within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-005-03`: Configure Docker healthchecks in docker-compose.prod.yml with auto-restart on container unresponsiveness
- **Area:** `DEVOPS`
- **Objective:** Implement and verify configure docker healthchecks in docker-compose.prod.yml with auto-restart on container unresponsiveness within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-005-04`: Provide sample Grafana dashboard JSON visualizing platform health and API request throughput
- **Area:** `DEVOPS`
- **Objective:** Implement and verify provide sample grafana dashboard json visualizing platform health and api request throughput within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DEP-005-05`: Test alerting thresholds for error rate spikes (> 1% 5xx errors)
- **Area:** `TESTING`
- **Objective:** Implement and verify test alerting thresholds for error rate spikes (> 1% 5xx errors) within the Technical Completion & Deployment Preparation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/monitoring/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Production errors tracked in Sentry with source maps and breadcrumbs
- [ ] Prometheus metrics accurately scraped with automated container healthchecks
- [ ] `AYU-DEP-005-01`: Integrate Sentry SDK in apps/api, apps/web, and apps/admin with release tracking fully implemented and verified
- [ ] `AYU-DEP-005-02`: Configure Prometheus metrics endpoint (/metrics) scraping HTTP latency, DB pool, and BullMQ depth fully implemented and verified
- [ ] `AYU-DEP-005-03`: Configure Docker healthchecks in docker-compose.prod.yml with auto-restart on container unresponsiveness fully implemented and verified
- [ ] `AYU-DEP-005-04`: Provide sample Grafana dashboard JSON visualizing platform health and API request throughput fully implemented and verified
- [ ] `AYU-DEP-005-05`: Test alerting thresholds for error rate spikes (> 1% 5xx errors) fully implemented and verified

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
