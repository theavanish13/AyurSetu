# AYU-REG-005 – 10-Stage Regulatory Case State Machine

**Phase:** Phase 09 – Regulatory Consultancy Platform  
**Task ID:** `AYU-REG-005`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** State machine in apps/api/src/modules/regulatory/case-state-machine.ts  

---

## 1. Executive Summary & Objective

Implement the centralized state machine governing all 10 lifecycle stages from New Enquiry through Licence Grant.

This task is part of **Phase 09 (Regulatory Consultancy Platform)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REG-004`
* `AYU-DB-004`

### Downstream Dependents:
* Subsequent tasks in Phase 09 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REG-005-01` | Codify CaseStatus enum: NEW_ENQUIRY, CLASSIFICATION_REVIEW, DOCUMENTS_PENDING, FILE_AUDIT, QUOTATION_SENT, PAYMENT_PENDING, IN_PROGRESS, SUBMITTED, QUERY_RECEIVED, COMPLETED | `BACKEND` | Implementation, interface wiring, and validation of codify casestatus enum: new_enquiry, classification_review, documents_pending, file_audit, quotation_sent, payment_pending, in_progress, submitted, query_received, completed. |
| `AYU-REG-005-02` | Implement CaseStateMachine service enforcing legal state transitions and blocking invalid jumps | `BACKEND` | Implementation, interface wiring, and validation of implement casestatemachine service enforcing legal state transitions and blocking invalid jumps. |
| `AYU-REG-005-03` | Implement transition hooks updating SLA timers, dispatching notifications, and recording case activities | `BACKEND` | Implementation, interface wiring, and validation of implement transition hooks updating sla timers, dispatching notifications, and recording case activities. |
| `AYU-REG-005-04` | Implement SLA breach calculation engine tracking hours remaining per stage | `BACKEND` | Implementation, interface wiring, and validation of implement sla breach calculation engine tracking hours remaining per stage. |
| `AYU-REG-005-05` | Implement CaseActivity timeline logger capturing all state changes and actor comments | `BACKEND` | Implementation, interface wiring, and validation of implement caseactivity timeline logger capturing all state changes and actor comments. |
| `AYU-REG-005-06` | Write unit tests asserting state transition constraints and timeline recording | `TESTING` | Implementation, interface wiring, and validation of write unit tests asserting state transition constraints and timeline recording. |

### Subtask Implementation Deep Dive:
#### `AYU-REG-005-01`: Codify CaseStatus enum: NEW_ENQUIRY, CLASSIFICATION_REVIEW, DOCUMENTS_PENDING, FILE_AUDIT, QUOTATION_SENT, PAYMENT_PENDING, IN_PROGRESS, SUBMITTED, QUERY_RECEIVED, COMPLETED
- **Area:** `BACKEND`
- **Objective:** Implement and verify codify casestatus enum: new_enquiry, classification_review, documents_pending, file_audit, quotation_sent, payment_pending, in_progress, submitted, query_received, completed within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-005-02`: Implement CaseStateMachine service enforcing legal state transitions and blocking invalid jumps
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement casestatemachine service enforcing legal state transitions and blocking invalid jumps within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-005-03`: Implement transition hooks updating SLA timers, dispatching notifications, and recording case activities
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement transition hooks updating sla timers, dispatching notifications, and recording case activities within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-005-04`: Implement SLA breach calculation engine tracking hours remaining per stage
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement sla breach calculation engine tracking hours remaining per stage within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-005-05`: Implement CaseActivity timeline logger capturing all state changes and actor comments
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement caseactivity timeline logger capturing all state changes and actor comments within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-005-06`: Write unit tests asserting state transition constraints and timeline recording
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests asserting state transition constraints and timeline recording within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/regulatory/case-state-machine.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Case transitions strictly follow the 10-stage state machine
- [ ] Invalid transitions rejected with 400 Bad Request
- [ ] SLA timers accurately record duration in each stage
- [ ] `AYU-REG-005-01`: Codify CaseStatus enum: NEW_ENQUIRY, CLASSIFICATION_REVIEW, DOCUMENTS_PENDING, FILE_AUDIT, QUOTATION_SENT, PAYMENT_PENDING, IN_PROGRESS, SUBMITTED, QUERY_RECEIVED, COMPLETED fully implemented and verified
- [ ] `AYU-REG-005-02`: Implement CaseStateMachine service enforcing legal state transitions and blocking invalid jumps fully implemented and verified
- [ ] `AYU-REG-005-03`: Implement transition hooks updating SLA timers, dispatching notifications, and recording case activities fully implemented and verified
- [ ] `AYU-REG-005-04`: Implement SLA breach calculation engine tracking hours remaining per stage fully implemented and verified
- [ ] `AYU-REG-005-05`: Implement CaseActivity timeline logger capturing all state changes and actor comments fully implemented and verified
- [ ] `AYU-REG-005-06`: Write unit tests asserting state transition constraints and timeline recording fully implemented and verified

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
