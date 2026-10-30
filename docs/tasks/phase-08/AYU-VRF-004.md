# AYU-VRF-004 – 4-Level Progressive Verification State Engine

**Phase:** Phase 08 – RBAC & Organization Verification  
**Task ID:** `AYU-VRF-004`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Verification state engine in apps/api/src/modules/verification/  

---

## 1. Executive Summary & Objective

Implement the progressive verification state machine tracking Level 1 (Account), Level 2 (Business Entity), Level 3 (License & GMP), and Level 4 (Product).

This task is part of **Phase 08 (RBAC & Organization Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-AUTH-007`
* `AYU-VRF-001`

### Downstream Dependents:
* Subsequent tasks in Phase 08 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-VRF-004-01` | Define VerificationLevel enum (LEVEL_1_ACCOUNT, LEVEL_2_BUSINESS, LEVEL_3_DOCUMENTS, LEVEL_4_PRODUCT) | `BACKEND` | Implementation, interface wiring, and validation of define verificationlevel enum (level_1_account, level_2_business, level_3_documents, level_4_product). |
| `AYU-VRF-004-02` | Implement VerificationService.evaluateProgression evaluating document audit outcomes | `BACKEND` | Implementation, interface wiring, and validation of implement verificationservice.evaluateprogression evaluating document audit outcomes. |
| `AYU-VRF-004-03` | Transition organization to Level 2 upon valid PAN, GSTIN, and business constitution submission | `BACKEND` | Implementation, interface wiring, and validation of transition organization to level 2 upon valid pan, gstin, and business constitution submission. |
| `AYU-VRF-004-04` | Transition organization to Level 3 upon verified Form 25D/GMP approval, granting Verified Badge | `BACKEND` | Implementation, interface wiring, and validation of transition organization to level 3 upon verified form 25d/gmp approval, granting verified badge. |
| `AYU-VRF-004-05` | Transition organization to Level 4 upon individual product formulation and label clearance | `BACKEND` | Implementation, interface wiring, and validation of transition organization to level 4 upon individual product formulation and label clearance. |
| `AYU-VRF-004-06` | Write unit tests verifying linear level progression and prerequisite validation | `TESTING` | Implementation, interface wiring, and validation of write unit tests verifying linear level progression and prerequisite validation. |

### Subtask Implementation Deep Dive:
#### `AYU-VRF-004-01`: Define VerificationLevel enum (LEVEL_1_ACCOUNT, LEVEL_2_BUSINESS, LEVEL_3_DOCUMENTS, LEVEL_4_PRODUCT)
- **Area:** `BACKEND`
- **Objective:** Implement and verify define verificationlevel enum (level_1_account, level_2_business, level_3_documents, level_4_product) within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-004-02`: Implement VerificationService.evaluateProgression evaluating document audit outcomes
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement verificationservice.evaluateprogression evaluating document audit outcomes within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-004-03`: Transition organization to Level 2 upon valid PAN, GSTIN, and business constitution submission
- **Area:** `BACKEND`
- **Objective:** Implement and verify transition organization to level 2 upon valid pan, gstin, and business constitution submission within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-004-04`: Transition organization to Level 3 upon verified Form 25D/GMP approval, granting Verified Badge
- **Area:** `BACKEND`
- **Objective:** Implement and verify transition organization to level 3 upon verified form 25d/gmp approval, granting verified badge within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-004-05`: Transition organization to Level 4 upon individual product formulation and label clearance
- **Area:** `BACKEND`
- **Objective:** Implement and verify transition organization to level 4 upon individual product formulation and label clearance within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-VRF-004-06`: Write unit tests verifying linear level progression and prerequisite validation
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests verifying linear level progression and prerequisite validation within the RBAC & Organization Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/verification/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Verification levels advance sequentially upon administrative approval
- [ ] Verified badge granted automatically upon Level 3 completion
- [ ] `AYU-VRF-004-01`: Define VerificationLevel enum (LEVEL_1_ACCOUNT, LEVEL_2_BUSINESS, LEVEL_3_DOCUMENTS, LEVEL_4_PRODUCT) fully implemented and verified
- [ ] `AYU-VRF-004-02`: Implement VerificationService.evaluateProgression evaluating document audit outcomes fully implemented and verified
- [ ] `AYU-VRF-004-03`: Transition organization to Level 2 upon valid PAN, GSTIN, and business constitution submission fully implemented and verified
- [ ] `AYU-VRF-004-04`: Transition organization to Level 3 upon verified Form 25D/GMP approval, granting Verified Badge fully implemented and verified
- [ ] `AYU-VRF-004-05`: Transition organization to Level 4 upon individual product formulation and label clearance fully implemented and verified
- [ ] `AYU-VRF-004-06`: Write unit tests verifying linear level progression and prerequisite validation fully implemented and verified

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
