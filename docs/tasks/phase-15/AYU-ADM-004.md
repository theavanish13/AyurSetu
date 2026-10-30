# AYU-ADM-004 – Regulatory Case Oversight & Consultant Workload Management UI

**Phase:** Phase 15 – Admin Operations & Platform Management  
**Task ID:** `AYU-ADM-004`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Case oversight in apps/admin/src/features/regulatory/CaseOversight.tsx  

---

## 1. Executive Summary & Objective

Build the centralized operations desk for monitoring active consultancy cases, redistributing caseloads, and handling escalations.

This task is part of **Phase 15 (Admin Operations & Platform Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REG-005`
* `AYU-REG-006`

### Downstream Dependents:
* Subsequent tasks in Phase 15 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ADM-004-01` | Implement CaseMasterQueue table with status filters across all 10 stages, SLA filters, and search | `FRONTEND` | Implementation, interface wiring, and validation of implement casemasterqueue table with status filters across all 10 stages, sla filters, and search. |
| `AYU-ADM-004-02` | Build ConsultantWorkloadCard grid showing active case counts per consultant against the 25-case threshold | `FRONTEND` | Implementation, interface wiring, and validation of build consultantworkloadcard grid showing active case counts per consultant against the 25-case threshold. |
| `AYU-ADM-004-03` | Implement BulkReassignModal allowing transfer of cases from departing or overloaded consultants | `FRONTEND` | Implementation, interface wiring, and validation of implement bulkreassignmodal allowing transfer of cases from departing or overloaded consultants. |
| `AYU-ADM-004-04` | Provide manual stage advance override button with mandatory admin sign-off | `FRONTEND` | Implementation, interface wiring, and validation of provide manual stage advance override button with mandatory admin sign-off. |
| `AYU-ADM-004-05` | Display statutory query countdown timers with red alerts for queries expiring within 48 hours | `FRONTEND` | Implementation, interface wiring, and validation of display statutory query countdown timers with red alerts for queries expiring within 48 hours. |
| `AYU-ADM-004-06` | Write Playwright tests verifying case reassignment and SLA filter operations | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying case reassignment and sla filter operations. |

### Subtask Implementation Deep Dive:
#### `AYU-ADM-004-01`: Implement CaseMasterQueue table with status filters across all 10 stages, SLA filters, and search
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement casemasterqueue table with status filters across all 10 stages, sla filters, and search within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-004-02`: Build ConsultantWorkloadCard grid showing active case counts per consultant against the 25-case threshold
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build consultantworkloadcard grid showing active case counts per consultant against the 25-case threshold within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-004-03`: Implement BulkReassignModal allowing transfer of cases from departing or overloaded consultants
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement bulkreassignmodal allowing transfer of cases from departing or overloaded consultants within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-004-04`: Provide manual stage advance override button with mandatory admin sign-off
- **Area:** `FRONTEND`
- **Objective:** Implement and verify provide manual stage advance override button with mandatory admin sign-off within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-004-05`: Display statutory query countdown timers with red alerts for queries expiring within 48 hours
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display statutory query countdown timers with red alerts for queries expiring within 48 hours within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-004-06`: Write Playwright tests verifying case reassignment and SLA filter operations
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying case reassignment and sla filter operations within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/regulatory/CaseOversight.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Operations heads have complete visibility into consultant workloads and SLA deadlines
- [ ] Cases can be reassigned with zero loss of client history or files
- [ ] `AYU-ADM-004-01`: Implement CaseMasterQueue table with status filters across all 10 stages, SLA filters, and search fully implemented and verified
- [ ] `AYU-ADM-004-02`: Build ConsultantWorkloadCard grid showing active case counts per consultant against the 25-case threshold fully implemented and verified
- [ ] `AYU-ADM-004-03`: Implement BulkReassignModal allowing transfer of cases from departing or overloaded consultants fully implemented and verified
- [ ] `AYU-ADM-004-04`: Provide manual stage advance override button with mandatory admin sign-off fully implemented and verified
- [ ] `AYU-ADM-004-05`: Display statutory query countdown timers with red alerts for queries expiring within 48 hours fully implemented and verified
- [ ] `AYU-ADM-004-06`: Write Playwright tests verifying case reassignment and SLA filter operations fully implemented and verified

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
