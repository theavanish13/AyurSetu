# AYU-REG-006 – Consultant Workload Balancing & Assignment Service

**Phase:** Phase 09 – Regulatory Consultancy Platform  
**Task ID:** `AYU-REG-006`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Assignment service in apps/api/src/modules/regulatory/  

---

## 1. Executive Summary & Objective

Implement intelligent consultant assignment routing cases based on state licensing expertise and workload limits (max 25 cases).

This task is part of **Phase 09 (Regulatory Consultancy Platform)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REG-005`

### Downstream Dependents:
* Subsequent tasks in Phase 09 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REG-006-01` | Implement ConsultantAssignmentService routing cases by state jurisdiction (e.g. R. Menon for Kerala SLA) | `BACKEND` | Implementation, interface wiring, and validation of implement consultantassignmentservice routing cases by state jurisdiction (e.g. r. menon for kerala sla). |
| `AYU-REG-006-02` | Enforce maximum concurrency limit of 25 active cases per consultant | `BACKEND` | Implementation, interface wiring, and validation of enforce maximum concurrency limit of 25 active cases per consultant. |
| `AYU-REG-006-03` | Provide admin override endpoint (PATCH /regulatory/cases/:id/reassign) for manual reassignment | `BACKEND` | Implementation, interface wiring, and validation of provide admin override endpoint (patch /regulatory/cases/:id/reassign) for manual reassignment. |
| `AYU-REG-006-04` | Dispatch consultant assignment alert via portal notification and email | `BACKEND` | Implementation, interface wiring, and validation of dispatch consultant assignment alert via portal notification and email. |
| `AYU-REG-006-05` | Write tests verifying assignment load balancing across multiple active consultants | `TESTING` | Implementation, interface wiring, and validation of write tests verifying assignment load balancing across multiple active consultants. |

### Subtask Implementation Deep Dive:
#### `AYU-REG-006-01`: Implement ConsultantAssignmentService routing cases by state jurisdiction (e.g. R. Menon for Kerala SLA)
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement consultantassignmentservice routing cases by state jurisdiction (e.g. r. menon for kerala sla) within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-006-02`: Enforce maximum concurrency limit of 25 active cases per consultant
- **Area:** `BACKEND`
- **Objective:** Implement and verify enforce maximum concurrency limit of 25 active cases per consultant within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-006-03`: Provide admin override endpoint (PATCH /regulatory/cases/:id/reassign) for manual reassignment
- **Area:** `BACKEND`
- **Objective:** Implement and verify provide admin override endpoint (patch /regulatory/cases/:id/reassign) for manual reassignment within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-006-04`: Dispatch consultant assignment alert via portal notification and email
- **Area:** `BACKEND`
- **Objective:** Implement and verify dispatch consultant assignment alert via portal notification and email within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-006-05`: Write tests verifying assignment load balancing across multiple active consultants
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests verifying assignment load balancing across multiple active consultants within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/regulatory/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Cases automatically assigned to qualified consultants under workload threshold
- [ ] Admins can reassign cases with full audit trail
- [ ] `AYU-REG-006-01`: Implement ConsultantAssignmentService routing cases by state jurisdiction (e.g. R. Menon for Kerala SLA) fully implemented and verified
- [ ] `AYU-REG-006-02`: Enforce maximum concurrency limit of 25 active cases per consultant fully implemented and verified
- [ ] `AYU-REG-006-03`: Provide admin override endpoint (PATCH /regulatory/cases/:id/reassign) for manual reassignment fully implemented and verified
- [ ] `AYU-REG-006-04`: Dispatch consultant assignment alert via portal notification and email fully implemented and verified
- [ ] `AYU-REG-006-05`: Write tests verifying assignment load balancing across multiple active consultants fully implemented and verified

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
