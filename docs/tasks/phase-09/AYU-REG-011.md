# AYU-REG-011 – Consultant Case Management Desk UI

**Phase:** Phase 09 – Regulatory Consultancy Platform  
**Task ID:** `AYU-REG-011`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Consultant desk in apps/admin/src/features/regulatory/  

---

## 1. Executive Summary & Objective

Build the operational workspace in apps/admin for regulatory consultants to manage caseloads, audit files, and update stages.

This task is part of **Phase 09 (Regulatory Consultancy Platform)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REG-005`
* `AYU-FE-002`

### Downstream Dependents:
* Subsequent tasks in Phase 09 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REG-011-01` | Implement consultant caseload dashboard showing active cases, pending audits, and urgent SLA deadlines | `FRONTEND` | Implementation, interface wiring, and validation of implement consultant caseload dashboard showing active cases, pending audits, and urgent sla deadlines. |
| `AYU-REG-011-02` | Build case detail workspace with client overview, uploaded documents list, and stage transition controls | `FRONTEND` | Implementation, interface wiring, and validation of build case detail workspace with client overview, uploaded documents list, and stage transition controls. |
| `AYU-REG-011-03` | Implement stage advance modal requiring mandatory justification notes and document verification check | `FRONTEND` | Implementation, interface wiring, and validation of implement stage advance modal requiring mandatory justification notes and document verification check. |
| `AYU-REG-011-04` | Implement client messaging drawer for direct case inquiries and document requests | `FRONTEND` | Implementation, interface wiring, and validation of implement client messaging drawer for direct case inquiries and document requests. |
| `AYU-REG-011-05` | Implement granted license upload modal advancing case to COMPLETED and triggering celebration alert | `FRONTEND` | Implementation, interface wiring, and validation of implement granted license upload modal advancing case to completed and triggering celebration alert. |
| `AYU-REG-011-06` | Write Playwright tests verifying consultant stage transitions and document audits | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying consultant stage transitions and document audits. |

### Subtask Implementation Deep Dive:
#### `AYU-REG-011-01`: Implement consultant caseload dashboard showing active cases, pending audits, and urgent SLA deadlines
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement consultant caseload dashboard showing active cases, pending audits, and urgent sla deadlines within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-011-02`: Build case detail workspace with client overview, uploaded documents list, and stage transition controls
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build case detail workspace with client overview, uploaded documents list, and stage transition controls within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-011-03`: Implement stage advance modal requiring mandatory justification notes and document verification check
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement stage advance modal requiring mandatory justification notes and document verification check within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-011-04`: Implement client messaging drawer for direct case inquiries and document requests
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement client messaging drawer for direct case inquiries and document requests within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-011-05`: Implement granted license upload modal advancing case to COMPLETED and triggering celebration alert
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement granted license upload modal advancing case to completed and triggering celebration alert within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-011-06`: Write Playwright tests verifying consultant stage transitions and document audits
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying consultant stage transitions and document audits within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/regulatory/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Consultants have high-efficiency tools to advance cases, inspect files, and communicate with clients
- [ ] Stage transitions enforce mandatory checklist completion
- [ ] `AYU-REG-011-01`: Implement consultant caseload dashboard showing active cases, pending audits, and urgent SLA deadlines fully implemented and verified
- [ ] `AYU-REG-011-02`: Build case detail workspace with client overview, uploaded documents list, and stage transition controls fully implemented and verified
- [ ] `AYU-REG-011-03`: Implement stage advance modal requiring mandatory justification notes and document verification check fully implemented and verified
- [ ] `AYU-REG-011-04`: Implement client messaging drawer for direct case inquiries and document requests fully implemented and verified
- [ ] `AYU-REG-011-05`: Implement granted license upload modal advancing case to COMPLETED and triggering celebration alert fully implemented and verified
- [ ] `AYU-REG-011-06`: Write Playwright tests verifying consultant stage transitions and document audits fully implemented and verified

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
