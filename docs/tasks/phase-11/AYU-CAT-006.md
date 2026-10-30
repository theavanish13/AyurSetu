# AYU-CAT-006 – Admin Product Moderation Queue & Claims Review UI

**Phase:** Phase 11 – Product Catalogue & Verification  
**Task ID:** `AYU-CAT-006`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Moderation desk in apps/admin/src/features/moderation/  

---

## 1. Executive Summary & Objective

Build the product moderation interface in apps/admin for compliance officers to review formulations, claims, and label artworks.

This task is part of **Phase 11 (Product Catalogue & Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-002`
* `AYU-CAT-003`

### Downstream Dependents:
* Subsequent tasks in Phase 11 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-CAT-006-01` | Implement product moderation queue table with filters (ALL, PENDING, APPROVED, REJECTED, E1_FLAGGED) | `FRONTEND` | Implementation, interface wiring, and validation of implement product moderation queue table with filters (all, pending, approved, rejected, e1_flagged). |
| `AYU-CAT-006-02` | Build product review split-screen: left pane formulation & ingredients; right pane label artwork & claims | `FRONTEND` | Implementation, interface wiring, and validation of build product review split-screen: left pane formulation & ingredients; right pane label artwork & claims. |
| `AYU-CAT-006-03` | Highlight prohibited disease claims (Magic Remedies Act scan: diabetes cure, cancer cure, paralysis, etc.) | `FRONTEND` | Implementation, interface wiring, and validation of highlight prohibited disease claims (magic remedies act scan: diabetes cure, cancer cure, paralysis, etc.). |
| `AYU-CAT-006-04` | Implement approval action: sets status: ACTIVE, grants Level 4 verification, indexes product in search | `BACKEND` | Implementation, interface wiring, and validation of implement approval action: sets status: active, grants level 4 verification, indexes product in search. |
| `AYU-CAT-006-05` | Implement rejection action: sets status: REJECTED, records specific statutory violation memo to seller | `BACKEND` | Implementation, interface wiring, and validation of implement rejection action: sets status: rejected, records specific statutory violation memo to seller. |
| `AYU-CAT-006-06` | Write Playwright tests verifying approval, rejection, and claim highlighting | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying approval, rejection, and claim highlighting. |

### Subtask Implementation Deep Dive:
#### `AYU-CAT-006-01`: Implement product moderation queue table with filters (ALL, PENDING, APPROVED, REJECTED, E1_FLAGGED)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement product moderation queue table with filters (all, pending, approved, rejected, e1_flagged) within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-006-02`: Build product review split-screen: left pane formulation & ingredients; right pane label artwork & claims
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build product review split-screen: left pane formulation & ingredients; right pane label artwork & claims within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-006-03`: Highlight prohibited disease claims (Magic Remedies Act scan: diabetes cure, cancer cure, paralysis, etc.)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify highlight prohibited disease claims (magic remedies act scan: diabetes cure, cancer cure, paralysis, etc.) within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-006-04`: Implement approval action: sets status: ACTIVE, grants Level 4 verification, indexes product in search
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement approval action: sets status: active, grants level 4 verification, indexes product in search within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-006-05`: Implement rejection action: sets status: REJECTED, records specific statutory violation memo to seller
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement rejection action: sets status: rejected, records specific statutory violation memo to seller within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-006-06`: Write Playwright tests verifying approval, rejection, and claim highlighting
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying approval, rejection, and claim highlighting within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/moderation/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Compliance officers can review and moderate product formulations before public listing
- [ ] Prohibited therapeutic claims automatically flagged for officer scrutiny
- [ ] `AYU-CAT-006-01`: Implement product moderation queue table with filters (ALL, PENDING, APPROVED, REJECTED, E1_FLAGGED) fully implemented and verified
- [ ] `AYU-CAT-006-02`: Build product review split-screen: left pane formulation & ingredients; right pane label artwork & claims fully implemented and verified
- [ ] `AYU-CAT-006-03`: Highlight prohibited disease claims (Magic Remedies Act scan: diabetes cure, cancer cure, paralysis, etc.) fully implemented and verified
- [ ] `AYU-CAT-006-04`: Implement approval action: sets status: ACTIVE, grants Level 4 verification, indexes product in search fully implemented and verified
- [ ] `AYU-CAT-006-05`: Implement rejection action: sets status: REJECTED, records specific statutory violation memo to seller fully implemented and verified
- [ ] `AYU-CAT-006-06`: Write Playwright tests verifying approval, rejection, and claim highlighting fully implemented and verified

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
