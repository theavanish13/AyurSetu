# AYU-REG-010 – Client Regulatory Dashboard & Milestone Tracker UI

**Phase:** Phase 09 – Regulatory Consultancy Platform  
**Task ID:** `AYU-REG-010`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Client dashboard in apps/web/src/features/regulatory/components/CaseDashboard.tsx  

---

## 1. Executive Summary & Objective

Build the client-facing tracking dashboard in apps/web displaying live progress across all 10 stages with assigned consultant details.

This task is part of **Phase 09 (Regulatory Consultancy Platform)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REG-005`
* `AYU-FE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 09 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REG-010-01` | Implement 10-stage horizontal stepper component with current stage highlighting and completion checkmarks | `FRONTEND` | Implementation, interface wiring, and validation of implement 10-stage horizontal stepper component with current stage highlighting and completion checkmarks. |
| `AYU-REG-010-02` | Display assigned consultant card (e.g. Ramesh Menon, Senior Regulatory Specialist, direct messaging button) | `FRONTEND` | Implementation, interface wiring, and validation of display assigned consultant card (e.g. ramesh menon, senior regulatory specialist, direct messaging button). |
| `AYU-REG-010-03` | Display timeline activity feed with timestamped logs, officer remarks, and document updates | `FRONTEND` | Implementation, interface wiring, and validation of display timeline activity feed with timestamped logs, officer remarks, and document updates. |
| `AYU-REG-010-04` | Display pending action banners (e.g. "Action Required: Authority asked for label revision by 21 Oct") | `FRONTEND` | Implementation, interface wiring, and validation of display pending action banners (e.g. "action required: authority asked for label revision by 21 oct"). |
| `AYU-REG-010-05` | Provide downloadable granted license button upon case reaching COMPLETED stage | `FRONTEND` | Implementation, interface wiring, and validation of provide downloadable granted license button upon case reaching completed stage. |
| `AYU-REG-010-06` | Write Playwright test verifying client dashboard rendering across different case stages | `TESTING` | Implementation, interface wiring, and validation of write playwright test verifying client dashboard rendering across different case stages. |

### Subtask Implementation Deep Dive:
#### `AYU-REG-010-01`: Implement 10-stage horizontal stepper component with current stage highlighting and completion checkmarks
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement 10-stage horizontal stepper component with current stage highlighting and completion checkmarks within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-010-02`: Display assigned consultant card (e.g. Ramesh Menon, Senior Regulatory Specialist, direct messaging button)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display assigned consultant card (e.g. ramesh menon, senior regulatory specialist, direct messaging button) within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-010-03`: Display timeline activity feed with timestamped logs, officer remarks, and document updates
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display timeline activity feed with timestamped logs, officer remarks, and document updates within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-010-04`: Display pending action banners (e.g. "Action Required: Authority asked for label revision by 21 Oct")
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display pending action banners (e.g. "action required: authority asked for label revision by 21 oct") within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-010-05`: Provide downloadable granted license button upon case reaching COMPLETED stage
- **Area:** `FRONTEND`
- **Objective:** Implement and verify provide downloadable granted license button upon case reaching completed stage within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-010-06`: Write Playwright test verifying client dashboard rendering across different case stages
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright test verifying client dashboard rendering across different case stages within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/regulatory/components/CaseDashboard.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Client dashboard provides crystal-clear visibility into case status, SLA countdown, and next steps
- [ ] Granted licenses downloadable immediately upon completion
- [ ] `AYU-REG-010-01`: Implement 10-stage horizontal stepper component with current stage highlighting and completion checkmarks fully implemented and verified
- [ ] `AYU-REG-010-02`: Display assigned consultant card (e.g. Ramesh Menon, Senior Regulatory Specialist, direct messaging button) fully implemented and verified
- [ ] `AYU-REG-010-03`: Display timeline activity feed with timestamped logs, officer remarks, and document updates fully implemented and verified
- [ ] `AYU-REG-010-04`: Display pending action banners (e.g. "Action Required: Authority asked for label revision by 21 Oct") fully implemented and verified
- [ ] `AYU-REG-010-05`: Provide downloadable granted license button upon case reaching COMPLETED stage fully implemented and verified
- [ ] `AYU-REG-010-06`: Write Playwright test verifying client dashboard rendering across different case stages fully implemented and verified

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
