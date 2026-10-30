# AYU-ROLE-010 – Regulatory Consultancy & Advisory Journeys (10-Stage Lifecycle)

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-010`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Regulatory Consultancy Journeys in docs/architecture/journeys-regulatory.md  

---

## 1. Executive Summary & Objective

Map end-to-end user journeys for regulatory service browsing, questionnaire filing, classification checking, fee estimation, quotation acceptance, and consultant case collaboration.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ROLE-006`
* `AYU-ROLE-008`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-010-01` | Map Client Journey: Browsing 6 services, running Fee Estimator, using Classification Checker | `DOCUMENTATION` | Implementation, interface wiring, and validation of map client journey: browsing 6 services, running fee estimator, using classification checker. |
| `AYU-ROLE-010-02` | Map Intake Journey: Dynamic questionnaire completion, document checklist upload, reference generation | `DOCUMENTATION` | Implementation, interface wiring, and validation of map intake journey: dynamic questionnaire completion, document checklist upload, reference generation. |
| `AYU-ROLE-010-03` | Map Admin / Consultant Journey: Case assignment, quotation preparation (18% GST), scope definition | `DOCUMENTATION` | Implementation, interface wiring, and validation of map admin / consultant journey: case assignment, quotation preparation (18% gst), scope definition. |
| `AYU-ROLE-010-04` | Map Review & Query Journey: Consultant deficiency tagging, client revised upload (v1->v2), query response filing | `DOCUMENTATION` | Implementation, interface wiring, and validation of map review & query journey: consultant deficiency tagging, client revised upload (v1->v2), query response filing. |
| `AYU-ROLE-010-05` | Map Completion Journey: Final license deposit into Document Vault, case closing, client review | `DOCUMENTATION` | Implementation, interface wiring, and validation of map completion journey: final license deposit into document vault, case closing, client review. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-010-01`: Map Client Journey: Browsing 6 services, running Fee Estimator, using Classification Checker
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map client journey: browsing 6 services, running fee estimator, using classification checker within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-010-02`: Map Intake Journey: Dynamic questionnaire completion, document checklist upload, reference generation
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map intake journey: dynamic questionnaire completion, document checklist upload, reference generation within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-010-03`: Map Admin / Consultant Journey: Case assignment, quotation preparation (18% GST), scope definition
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map admin / consultant journey: case assignment, quotation preparation (18% gst), scope definition within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-010-04`: Map Review & Query Journey: Consultant deficiency tagging, client revised upload (v1->v2), query response filing
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map review & query journey: consultant deficiency tagging, client revised upload (v1->v2), query response filing within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-010-05`: Map Completion Journey: Final license deposit into Document Vault, case closing, client review
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map completion journey: final license deposit into document vault, case closing, client review within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/journeys-regulatory.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] 10-stage case lifecycle mapped with multi-actor swimlane sequence diagrams
- [x] Real-time tracking and notification touchpoints documented
- [x] `AYU-ROLE-010-01`: Map Client Journey: Browsing 6 services, running Fee Estimator, using Classification Checker fully implemented and verified
- [x] `AYU-ROLE-010-02`: Map Intake Journey: Dynamic questionnaire completion, document checklist upload, reference generation fully implemented and verified
- [x] `AYU-ROLE-010-03`: Map Admin / Consultant Journey: Case assignment, quotation preparation (18% GST), scope definition fully implemented and verified
- [x] `AYU-ROLE-010-04`: Map Review & Query Journey: Consultant deficiency tagging, client revised upload (v1->v2), query response filing fully implemented and verified
- [x] `AYU-ROLE-010-05`: Map Completion Journey: Final license deposit into Document Vault, case closing, client review fully implemented and verified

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
