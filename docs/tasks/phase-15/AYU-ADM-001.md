# AYU-ADM-001 – Admin Executive KPI Dashboard & Operations Metrics

**Phase:** Phase 15 – Admin Operations & Platform Management  
**Task ID:** `AYU-ADM-001`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Admin dashboard in apps/admin/src/features/dashboard/  

---

## 1. Executive Summary & Objective

Build the primary executive dashboard in apps/admin displaying real-time platform KPIs, volume charts, SLA countdowns, and alerts.

This task is part of **Phase 15 (Admin Operations & Platform Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-002`
* `AYU-BE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 15 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ADM-001-01` | Implement GET /admin/analytics/overview aggregating GMV, active cases, pending verifications, and SLA breaches | `BACKEND` | Implementation, interface wiring, and validation of implement get /admin/analytics/overview aggregating gmv, active cases, pending verifications, and sla breaches. |
| `AYU-ADM-001-02` | Build StatCards widget row (Gross Merchandise Value, Active Regulatory Cases, Verified Sellers, Monthly Growth) | `FRONTEND` | Implementation, interface wiring, and validation of build statcards widget row (gross merchandise value, active regulatory cases, verified sellers, monthly growth). |
| `AYU-ADM-001-03` | Implement revenue and order volume trend charts using Recharts | `FRONTEND` | Implementation, interface wiring, and validation of implement revenue and order volume trend charts using recharts. |
| `AYU-ADM-001-04` | Build UrgentAlertsPanel highlighting cases with <24h SLA remaining and stalled verification submissions | `FRONTEND` | Implementation, interface wiring, and validation of build urgentalertspanel highlighting cases with <24h sla remaining and stalled verification submissions. |
| `AYU-ADM-001-05` | Implement auto-refresh toggle polling analytics data every 60 seconds | `FRONTEND` | Implementation, interface wiring, and validation of implement auto-refresh toggle polling analytics data every 60 seconds. |
| `AYU-ADM-001-06` | Write Playwright tests verifying dashboard loading and metric card rendering | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying dashboard loading and metric card rendering. |

### Subtask Implementation Deep Dive:
#### `AYU-ADM-001-01`: Implement GET /admin/analytics/overview aggregating GMV, active cases, pending verifications, and SLA breaches
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement get /admin/analytics/overview aggregating gmv, active cases, pending verifications, and sla breaches within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-001-02`: Build StatCards widget row (Gross Merchandise Value, Active Regulatory Cases, Verified Sellers, Monthly Growth)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build statcards widget row (gross merchandise value, active regulatory cases, verified sellers, monthly growth) within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-001-03`: Implement revenue and order volume trend charts using Recharts
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement revenue and order volume trend charts using recharts within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-001-04`: Build UrgentAlertsPanel highlighting cases with <24h SLA remaining and stalled verification submissions
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build urgentalertspanel highlighting cases with <24h sla remaining and stalled verification submissions within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-001-05`: Implement auto-refresh toggle polling analytics data every 60 seconds
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement auto-refresh toggle polling analytics data every 60 seconds within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-001-06`: Write Playwright tests verifying dashboard loading and metric card rendering
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying dashboard loading and metric card rendering within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `dashboard`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Executive dashboard renders real-time platform metrics and volume trends
- [ ] Urgent SLA alerts clearly surfaced to prevent operational delays
- [ ] `AYU-ADM-001-01`: Implement GET /admin/analytics/overview aggregating GMV, active cases, pending verifications, and SLA breaches fully implemented and verified
- [ ] `AYU-ADM-001-02`: Build StatCards widget row (Gross Merchandise Value, Active Regulatory Cases, Verified Sellers, Monthly Growth) fully implemented and verified
- [ ] `AYU-ADM-001-03`: Implement revenue and order volume trend charts using Recharts fully implemented and verified
- [ ] `AYU-ADM-001-04`: Build UrgentAlertsPanel highlighting cases with <24h SLA remaining and stalled verification submissions fully implemented and verified
- [ ] `AYU-ADM-001-05`: Implement auto-refresh toggle polling analytics data every 60 seconds fully implemented and verified
- [ ] `AYU-ADM-001-06`: Write Playwright tests verifying dashboard loading and metric card rendering fully implemented and verified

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
