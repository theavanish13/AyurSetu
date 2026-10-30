# AYU-MKT-008 – Verified Customer Reviews & Magic Remedies Statutory Filter

**Phase:** Phase 12 – Public Marketplace  
**Task ID:** `AYU-MKT-008`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Review system in apps/api/src/modules/reviews/ and apps/web/src/features/reviews/  

---

## 1. Executive Summary & Objective

Implement verified buyer product reviews with star ratings and automated pre-moderation blocking illegal therapeutic claims.

This task is part of **Phase 12 (Public Marketplace)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-MKT-002`
* `AYU-ORD-001`

### Downstream Dependents:
* Subsequent tasks in Phase 12 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-MKT-008-01` | Restrict review submission to users who completed stage 5 (DELIVERED) for that specific SKU | `BACKEND` | Implementation, interface wiring, and validation of restrict review submission to users who completed stage 5 (delivered) for that specific sku. |
| `AYU-MKT-008-02` | Implement review submission form with 1-5 star rating, headline, comments, and image uploads | `FRONTEND` | Implementation, interface wiring, and validation of implement review submission form with 1-5 star rating, headline, comments, and image uploads. |
| `AYU-MKT-008-03` | Automated pre-scan of review text scanning for prohibited disease cure claims under Magic Remedies Act | `BACKEND` | Implementation, interface wiring, and validation of automated pre-scan of review text scanning for prohibited disease cure claims under magic remedies act. |
| `AYU-MKT-008-04` | Route flagged reviews to admin moderation queue before public display | `BACKEND` | Implementation, interface wiring, and validation of route flagged reviews to admin moderation queue before public display. |
| `AYU-MKT-008-05` | Display verified buyer badge on approved reviews on PDP | `FRONTEND` | Implementation, interface wiring, and validation of display verified buyer badge on approved reviews on pdp. |

### Subtask Implementation Deep Dive:
#### `AYU-MKT-008-01`: Restrict review submission to users who completed stage 5 (DELIVERED) for that specific SKU
- **Area:** `BACKEND`
- **Objective:** Implement and verify restrict review submission to users who completed stage 5 (delivered) for that specific sku within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-008-02`: Implement review submission form with 1-5 star rating, headline, comments, and image uploads
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement review submission form with 1-5 star rating, headline, comments, and image uploads within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-008-03`: Automated pre-scan of review text scanning for prohibited disease cure claims under Magic Remedies Act
- **Area:** `BACKEND`
- **Objective:** Implement and verify automated pre-scan of review text scanning for prohibited disease cure claims under magic remedies act within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-008-04`: Route flagged reviews to admin moderation queue before public display
- **Area:** `BACKEND`
- **Objective:** Implement and verify route flagged reviews to admin moderation queue before public display within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-008-05`: Display verified buyer badge on approved reviews on PDP
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display verified buyer badge on approved reviews on pdp within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/reviews/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Only verified purchasers can leave reviews
- [ ] Reviews violating statutory advertising restrictions quarantined for moderation
- [ ] `AYU-MKT-008-01`: Restrict review submission to users who completed stage 5 (DELIVERED) for that specific SKU fully implemented and verified
- [ ] `AYU-MKT-008-02`: Implement review submission form with 1-5 star rating, headline, comments, and image uploads fully implemented and verified
- [ ] `AYU-MKT-008-03`: Automated pre-scan of review text scanning for prohibited disease cure claims under Magic Remedies Act fully implemented and verified
- [ ] `AYU-MKT-008-04`: Route flagged reviews to admin moderation queue before public display fully implemented and verified
- [ ] `AYU-MKT-008-05`: Display verified buyer badge on approved reviews on PDP fully implemented and verified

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
