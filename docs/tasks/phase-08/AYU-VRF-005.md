# AYU-VRF-005 – 5-Step Seller Registration Wizard UI

**Phase:** Phase 08 – RBAC & Organization Verification  
**Task ID:** `AYU-VRF-005`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Seller wizard in apps/web/src/features/onboarding/  

---

## 1. Executive Summary & Objective

Build the 5-step seller registration wizard in apps/web establishing Account Setup, Business Info, Facility & Licences, Document Vault, and Review.

This task is part of **Phase 08 (RBAC & Organization Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-009`
* `AYU-VRF-004`

### Downstream Dependents:
* Subsequent tasks in Phase 08 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-VRF-005-01` | Implement Step 1: Account Setup (Role selection: Manufacturer, Brand Owner, Distributor; credentials) | `FRONTEND` | Implementation, interface wiring, and validation of implement step 1: account setup (role selection: manufacturer, brand owner, distributor; credentials). |
| `AYU-VRF-005-02` | Implement Step 2: Business Info (Legal entity name, constitution, PAN, GSTIN, registered office) | `FRONTEND` | Implementation, interface wiring, and validation of implement step 2: business info (legal entity name, constitution, pan, gstin, registered office). |
| `AYU-VRF-005-03` | Implement Step 3: Facility & Licences (Premises address, licence type, issuing authority, GMP checklist) | `FRONTEND` | Implementation, interface wiring, and validation of implement step 3: facility & licences (premises address, licence type, issuing authority, gmp checklist). |
| `AYU-VRF-005-04` | Implement Step 4: Document Vault (Drag-and-drop uploads for PAN, Address Proof, Form 25D, GMP) | `FRONTEND` | Implementation, interface wiring, and validation of implement step 4: document vault (drag-and-drop uploads for pan, address proof, form 25d, gmp). |
| `AYU-VRF-005-05` | Implement Step 5: Review & Submission (Data summary, Seller Agreement acceptance, tracking code generation) | `FRONTEND` | Implementation, interface wiring, and validation of implement step 5: review & submission (data summary, seller agreement acceptance, tracking code generation). |
| `AYU-VRF-005-06` | Write Playwright tests verifying wizard step transitions, validation, and submission confirmation | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying wizard step transitions, validation, and submission confirmation. |

### Subtask Implementation Deep Dive:
#### `AYU-VRF-005-01`: Implement Step 1: Account Setup (Role selection: Manufacturer, Brand Owner, Distributor; credentials)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement step 1: account setup (role selection: manufacturer, brand owner, distributor; credentials) within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-005-02`: Implement Step 2: Business Info (Legal entity name, constitution, PAN, GSTIN, registered office)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement step 2: business info (legal entity name, constitution, pan, gstin, registered office) within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-005-03`: Implement Step 3: Facility & Licences (Premises address, licence type, issuing authority, GMP checklist)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement step 3: facility & licences (premises address, licence type, issuing authority, gmp checklist) within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-005-04`: Implement Step 4: Document Vault (Drag-and-drop uploads for PAN, Address Proof, Form 25D, GMP)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement step 4: document vault (drag-and-drop uploads for pan, address proof, form 25d, gmp) within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-005-05`: Implement Step 5: Review & Submission (Data summary, Seller Agreement acceptance, tracking code generation)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement step 5: review & submission (data summary, seller agreement acceptance, tracking code generation) within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-005-06`: Write Playwright tests verifying wizard step transitions, validation, and submission confirmation
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying wizard step transitions, validation, and submission confirmation within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/onboarding/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] 5-step wizard operates with persistent state, progress indicator, and validation at each step
- [ ] Successful submission displays tracking reference (e.g. AS-MFR-2026-0148)
- [ ] `AYU-VRF-005-01`: Implement Step 1: Account Setup (Role selection: Manufacturer, Brand Owner, Distributor; credentials) fully implemented and verified
- [ ] `AYU-VRF-005-02`: Implement Step 2: Business Info (Legal entity name, constitution, PAN, GSTIN, registered office) fully implemented and verified
- [ ] `AYU-VRF-005-03`: Implement Step 3: Facility & Licences (Premises address, licence type, issuing authority, GMP checklist) fully implemented and verified
- [ ] `AYU-VRF-005-04`: Implement Step 4: Document Vault (Drag-and-drop uploads for PAN, Address Proof, Form 25D, GMP) fully implemented and verified
- [ ] `AYU-VRF-005-05`: Implement Step 5: Review & Submission (Data summary, Seller Agreement acceptance, tracking code generation) fully implemented and verified
- [ ] `AYU-VRF-005-06`: Write Playwright tests verifying wizard step transitions, validation, and submission confirmation fully implemented and verified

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
