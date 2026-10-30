# AYU-REG-009 – Statutory Query Requisition & Resolution Workflow

**Phase:** Phase 09 – Regulatory Consultancy Platform  
**Task ID:** `AYU-REG-009`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Query workflow in apps/admin/src/features/regulatory/ and apps/web/src/features/regulatory/  

---

## 1. Executive Summary & Objective

Implement handling of State Licensing Authority queries, defect notices, label amendments, and resubmissions.

This task is part of **Phase 09 (Regulatory Consultancy Platform)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REG-008`

### Downstream Dependents:
* Subsequent tasks in Phase 09 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REG-009-01` | Implement consultant query entry form (query text, SLA response deadline, flagged documents) | `FRONTEND` | Implementation, interface wiring, and validation of implement consultant query entry form (query text, sla response deadline, flagged documents). |
| `AYU-REG-009-02` | Transition case to QUERY_RECEIVED and trigger high-priority client alert (SMS, email, portal) | `BACKEND` | Implementation, interface wiring, and validation of transition case to query_received and trigger high-priority client alert (sms, email, portal). |
| `AYU-REG-009-03` | Build client query response portal allowing upload of amended labels or additional affidavits | `FRONTEND` | Implementation, interface wiring, and validation of build client query response portal allowing upload of amended labels or additional affidavits. |
| `AYU-REG-009-04` | Implement consultant review and submission of response dossier back to statutory authority | `BACKEND` | Implementation, interface wiring, and validation of implement consultant review and submission of response dossier back to statutory authority. |
| `AYU-REG-009-05` | Write tests verifying query escalation alerts if response is pending at T-48h before deadline | `TESTING` | Implementation, interface wiring, and validation of write tests verifying query escalation alerts if response is pending at t-48h before deadline. |

### Subtask Implementation Deep Dive:
#### `AYU-REG-009-01`: Implement consultant query entry form (query text, SLA response deadline, flagged documents)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement consultant query entry form (query text, sla response deadline, flagged documents) within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-009-02`: Transition case to QUERY_RECEIVED and trigger high-priority client alert (SMS, email, portal)
- **Area:** `BACKEND`
- **Objective:** Implement and verify transition case to query_received and trigger high-priority client alert (sms, email, portal) within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-009-03`: Build client query response portal allowing upload of amended labels or additional affidavits
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build client query response portal allowing upload of amended labels or additional affidavits within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-009-04`: Implement consultant review and submission of response dossier back to statutory authority
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement consultant review and submission of response dossier back to statutory authority within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-009-05`: Write tests verifying query escalation alerts if response is pending at T-48h before deadline
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests verifying query escalation alerts if response is pending at t-48h before deadline within the Regulatory Consultancy Platform domain.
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

- [ ] Statutory queries tracked with countdown deadlines to prevent application cancellation
- [ ] Clients can submit revised documentation directly against the specific query
- [ ] `AYU-REG-009-01`: Implement consultant query entry form (query text, SLA response deadline, flagged documents) fully implemented and verified
- [ ] `AYU-REG-009-02`: Transition case to QUERY_RECEIVED and trigger high-priority client alert (SMS, email, portal) fully implemented and verified
- [ ] `AYU-REG-009-03`: Build client query response portal allowing upload of amended labels or additional affidavits fully implemented and verified
- [ ] `AYU-REG-009-04`: Implement consultant review and submission of response dossier back to statutory authority fully implemented and verified
- [ ] `AYU-REG-009-05`: Write tests verifying query escalation alerts if response is pending at T-48h before deadline fully implemented and verified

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
