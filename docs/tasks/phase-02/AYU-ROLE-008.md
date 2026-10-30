# AYU-ROLE-008 – Organization Onboarding Journeys (5-Step Wizard & Verification Levels)

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-008`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Organization Onboarding Journeys in docs/architecture/journeys-onboarding.md  

---

## 1. Executive Summary & Objective

Map onboarding journeys for AYUSH Manufacturers, Brand Owners, and Distributors using the 5-step registration wizard and 4-tier verification model from the prototype.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ROLE-007`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-008-01` | Map Step 1 (Account Setup): Role selection (Manufacturer vs Brand Owner vs Distributor) | `DOCUMENTATION` | Implementation, interface wiring, and validation of map step 1 (account setup): role selection (manufacturer vs brand owner vs distributor). |
| `AYU-ROLE-008-02` | Map Step 2 (Business Information): Legal business name, business type, PAN, GSTIN, registered address | `DOCUMENTATION` | Implementation, interface wiring, and validation of map step 2 (business information): legal business name, business type, pan, gstin, registered address. |
| `AYU-ROLE-008-03` | Map Step 3 (Facility & Licences): Facility address, license type (ASU drug, loan, FSSAI, cosmetic), validity | `DOCUMENTATION` | Implementation, interface wiring, and validation of map step 3 (facility & licences): facility address, license type (asu drug, loan, fssai, cosmetic), validity. |
| `AYU-ROLE-008-04` | Map Step 4 (Document Upload): Drag-and-drop vault for PAN, GSTIN, manufacturing license, GMP certificate | `DOCUMENTATION` | Implementation, interface wiring, and validation of map step 4 (document upload): drag-and-drop vault for pan, gstin, manufacturing license, gmp certificate. |
| `AYU-ROLE-008-05` | Map Step 5 (Review & Submission): Agreement consent, summary review, and generation of AS-MFR-YYYY-XXXX tracking code | `DOCUMENTATION` | Implementation, interface wiring, and validation of map step 5 (review & submission): agreement consent, summary review, and generation of as-mfr-yyyy-xxxx tracking code. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-008-01`: Map Step 1 (Account Setup): Role selection (Manufacturer vs Brand Owner vs Distributor)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map step 1 (account setup): role selection (manufacturer vs brand owner vs distributor) within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-008-02`: Map Step 2 (Business Information): Legal business name, business type, PAN, GSTIN, registered address
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map step 2 (business information): legal business name, business type, pan, gstin, registered address within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-008-03`: Map Step 3 (Facility & Licences): Facility address, license type (ASU drug, loan, FSSAI, cosmetic), validity
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map step 3 (facility & licences): facility address, license type (asu drug, loan, fssai, cosmetic), validity within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-008-04`: Map Step 4 (Document Upload): Drag-and-drop vault for PAN, GSTIN, manufacturing license, GMP certificate
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map step 4 (document upload): drag-and-drop vault for pan, gstin, manufacturing license, gmp certificate within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-008-05`: Map Step 5 (Review & Submission): Agreement consent, summary review, and generation of AS-MFR-YYYY-XXXX tracking code
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify map step 5 (review & submission): agreement consent, summary review, and generation of as-mfr-yyyy-xxxx tracking code within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/journeys-onboarding.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Step-by-step onboarding sequence mapped to prototype wizard architecture
- [x] Distinction between licensed manufacturers and unlicensed loan license seekers defined
- [x] `AYU-ROLE-008-01`: Map Step 1 (Account Setup): Role selection (Manufacturer vs Brand Owner vs Distributor) fully implemented and verified
- [x] `AYU-ROLE-008-02`: Map Step 2 (Business Information): Legal business name, business type, PAN, GSTIN, registered address fully implemented and verified
- [x] `AYU-ROLE-008-03`: Map Step 3 (Facility & Licences): Facility address, license type (ASU drug, loan, FSSAI, cosmetic), validity fully implemented and verified
- [x] `AYU-ROLE-008-04`: Map Step 4 (Document Upload): Drag-and-drop vault for PAN, GSTIN, manufacturing license, GMP certificate fully implemented and verified
- [x] `AYU-ROLE-008-05`: Map Step 5 (Review & Submission): Agreement consent, summary review, and generation of AS-MFR-YYYY-XXXX tracking code fully implemented and verified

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
