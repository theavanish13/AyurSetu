# AYU-REG-004 – Regulatory Application Intake & Questionnaire Flow

**Phase:** Phase 09 – Regulatory Consultancy Platform  
**Task ID:** `AYU-REG-004`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Intake flow in apps/web/src/features/regulatory/  

---

## 1. Executive Summary & Objective

Implement the structured application intake form collecting formulation details, factory premises, and business records.

This task is part of **Phase 09 (Regulatory Consultancy Platform)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REG-001`
* `AYU-DOC-002`

### Downstream Dependents:
* Subsequent tasks in Phase 09 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REG-004-01` | Implement ApplicationIntakeDto with serviceCode, businessDetails, formulationList, and contactSignatory | `BACKEND` | Implementation, interface wiring, and validation of implement applicationintakedto with servicecode, businessdetails, formulationlist, and contactsignatory. |
| `AYU-REG-004-02` | Implement POST /api/v1/regulatory/applications generating tracking reference (e.g. AS-REG-2026-0312) | `BACKEND` | Implementation, interface wiring, and validation of implement post /api/v1/regulatory/applications generating tracking reference (e.g. as-reg-2026-0312). |
| `AYU-REG-004-03` | Build multi-step application form in apps/web with file upload zone for initial premise documents | `FRONTEND` | Implementation, interface wiring, and validation of build multi-step application form in apps/web with file upload zone for initial premise documents. |
| `AYU-REG-004-04` | Dispatch confirmation email and SMS with application tracking link upon submission | `BACKEND` | Implementation, interface wiring, and validation of dispatch confirmation email and sms with application tracking link upon submission. |
| `AYU-REG-004-05` | Write E2E test verifying application intake and reference code generation | `TESTING` | Implementation, interface wiring, and validation of write e2e test verifying application intake and reference code generation. |

### Subtask Implementation Deep Dive:
#### `AYU-REG-004-01`: Implement ApplicationIntakeDto with serviceCode, businessDetails, formulationList, and contactSignatory
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement applicationintakedto with servicecode, businessdetails, formulationlist, and contactsignatory within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-004-02`: Implement POST /api/v1/regulatory/applications generating tracking reference (e.g. AS-REG-2026-0312)
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement post /api/v1/regulatory/applications generating tracking reference (e.g. as-reg-2026-0312) within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-004-03`: Build multi-step application form in apps/web with file upload zone for initial premise documents
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build multi-step application form in apps/web with file upload zone for initial premise documents within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-004-04`: Dispatch confirmation email and SMS with application tracking link upon submission
- **Area:** `BACKEND`
- **Objective:** Implement and verify dispatch confirmation email and sms with application tracking link upon submission within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-004-05`: Write E2E test verifying application intake and reference code generation
- **Area:** `TESTING`
- **Objective:** Implement and verify write e2e test verifying application intake and reference code generation within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/regulatory/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Clients can submit detailed regulatory applications with attached premise documents
- [ ] Tracking reference generated and delivered via SMS and email
- [ ] `AYU-REG-004-01`: Implement ApplicationIntakeDto with serviceCode, businessDetails, formulationList, and contactSignatory fully implemented and verified
- [ ] `AYU-REG-004-02`: Implement POST /api/v1/regulatory/applications generating tracking reference (e.g. AS-REG-2026-0312) fully implemented and verified
- [ ] `AYU-REG-004-03`: Build multi-step application form in apps/web with file upload zone for initial premise documents fully implemented and verified
- [ ] `AYU-REG-004-04`: Dispatch confirmation email and SMS with application tracking link upon submission fully implemented and verified
- [ ] `AYU-REG-004-05`: Write E2E test verifying application intake and reference code generation fully implemented and verified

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
