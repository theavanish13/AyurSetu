# AYU-REQ-007 – Project Scope Definition & In-Scope / Out-of-Scope Demarcation

**Phase:** Phase 01 – Project Requirements & Technical Documentation  
**Task ID:** `AYU-REQ-007`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Scope Demarcation Document in docs/requirements/project-scope.md  

---

## 1. Executive Summary & Objective

Formulate the definitive project scope boundary document to safeguard engineering sprints from scope creep, establishing clear in-scope features, out-of-scope items, and foundational assumptions.

This task is part of **Phase 01 (Project Requirements & Technical Documentation)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REQ-001`

### Downstream Dependents:
* Subsequent tasks in Phase 01 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REQ-007-01` | Detail complete in-scope functional inventory across Regulatory, Marketplace, and Admin domains | `DOCUMENTATION` | Implementation, interface wiring, and validation of detail complete in-scope functional inventory across regulatory, marketplace, and admin domains. |
| `AYU-REQ-007-02` | Document out-of-scope boundaries (direct clinical lab testing, physical drug delivery fleet, custom IoT hardware) | `DOCUMENTATION` | Implementation, interface wiring, and validation of document out-of-scope boundaries (direct clinical lab testing, physical drug delivery fleet, custom iot hardware). |
| `AYU-REQ-007-03` | Document technical architectural assumptions (Modular Monolith, Single PostgreSQL DB, npm Workspaces) | `DOCUMENTATION` | Implementation, interface wiring, and validation of document technical architectural assumptions (modular monolith, single postgresql db, npm workspaces). |
| `AYU-REQ-007-04` | Document organizational and regulatory assumptions (Indian AYUSH jurisdiction, DPDPA compliance) | `DOCUMENTATION` | Implementation, interface wiring, and validation of document organizational and regulatory assumptions (indian ayush jurisdiction, dpdpa compliance). |
| `AYU-REQ-007-05` | Establish change control protocol for adjusting scope during development | `DOCUMENTATION` | Implementation, interface wiring, and validation of establish change control protocol for adjusting scope during development. |

### Subtask Implementation Deep Dive:
#### `AYU-REQ-007-01`: Detail complete in-scope functional inventory across Regulatory, Marketplace, and Admin domains
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify detail complete in-scope functional inventory across regulatory, marketplace, and admin domains within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-007-02`: Document out-of-scope boundaries (direct clinical lab testing, physical drug delivery fleet, custom IoT hardware)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document out-of-scope boundaries (direct clinical lab testing, physical drug delivery fleet, custom iot hardware) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-007-03`: Document technical architectural assumptions (Modular Monolith, Single PostgreSQL DB, npm Workspaces)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document technical architectural assumptions (modular monolith, single postgresql db, npm workspaces) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-007-04`: Document organizational and regulatory assumptions (Indian AYUSH jurisdiction, DPDPA compliance)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document organizational and regulatory assumptions (indian ayush jurisdiction, dpdpa compliance) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-007-05`: Establish change control protocol for adjusting scope during development
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify establish change control protocol for adjusting scope during development within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/requirements/project-scope.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] In-scope and out-of-scope lists validated with business and engineering leads
- [x] Change control protocol codified
- [x] `AYU-REQ-007-01`: Detail complete in-scope functional inventory across Regulatory, Marketplace, and Admin domains fully implemented and verified
- [x] `AYU-REQ-007-02`: Document out-of-scope boundaries (direct clinical lab testing, physical drug delivery fleet, custom IoT hardware) fully implemented and verified
- [x] `AYU-REQ-007-03`: Document technical architectural assumptions (Modular Monolith, Single PostgreSQL DB, npm Workspaces) fully implemented and verified
- [x] `AYU-REQ-007-04`: Document organizational and regulatory assumptions (Indian AYUSH jurisdiction, DPDPA compliance) fully implemented and verified
- [x] `AYU-REQ-007-05`: Establish change control protocol for adjusting scope during development fully implemented and verified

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
