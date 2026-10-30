# AYU-MKT-005 – Wishlist & Saved Items Management

**Phase:** Phase 12 – Public Marketplace  
**Task ID:** `AYU-MKT-005`  
**Status:** `BACKLOG`  
**Priority:** `MEDIUM`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Wishlist in apps/web/src/features/wishlist/  

---

## 1. Executive Summary & Objective

Implement customer wishlist management allowing authenticated users to save products for later purchasing.

This task is part of **Phase 12 (Public Marketplace)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-MKT-002`

### Downstream Dependents:
* Subsequent tasks in Phase 12 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-MKT-005-01` | Implement WishlistService with toggle-item endpoint adding/removing products | `BACKEND` | Implementation, interface wiring, and validation of implement wishlistservice with toggle-item endpoint adding/removing products. |
| `AYU-MKT-005-02` | Add heart icon toggle button to product cards and PDP with instantaneous optimistic UI feedback | `FRONTEND` | Implementation, interface wiring, and validation of add heart icon toggle button to product cards and pdp with instantaneous optimistic ui feedback. |
| `AYU-MKT-005-03` | Build SavedItemsPage in client account area displaying saved formulations with one-click "Move to Cart" | `FRONTEND` | Implementation, interface wiring, and validation of build saveditemspage in client account area displaying saved formulations with one-click "move to cart". |
| `AYU-MKT-005-04` | Trigger price drop and back-in-stock notifications for wishlisted items via BullMQ worker | `BACKEND` | Implementation, interface wiring, and validation of trigger price drop and back-in-stock notifications for wishlisted items via bullmq worker. |
| `AYU-MKT-005-05` | Write tests validating wishlist persistence and move-to-cart functionality | `TESTING` | Implementation, interface wiring, and validation of write tests validating wishlist persistence and move-to-cart functionality. |

### Subtask Implementation Deep Dive:
#### `AYU-MKT-005-01`: Implement WishlistService with toggle-item endpoint adding/removing products
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement wishlistservice with toggle-item endpoint adding/removing products within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-005-02`: Add heart icon toggle button to product cards and PDP with instantaneous optimistic UI feedback
- **Area:** `FRONTEND`
- **Objective:** Implement and verify add heart icon toggle button to product cards and pdp with instantaneous optimistic ui feedback within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-005-03`: Build SavedItemsPage in client account area displaying saved formulations with one-click "Move to Cart"
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build saveditemspage in client account area displaying saved formulations with one-click "move to cart" within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-005-04`: Trigger price drop and back-in-stock notifications for wishlisted items via BullMQ worker
- **Area:** `BACKEND`
- **Objective:** Implement and verify trigger price drop and back-in-stock notifications for wishlisted items via bullmq worker within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-005-05`: Write tests validating wishlist persistence and move-to-cart functionality
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests validating wishlist persistence and move-to-cart functionality within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/wishlist/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Wishlist operations update instantaneously with optimistic UI feedback
- [ ] Saved products easily transferred to shopping cart
- [ ] `AYU-MKT-005-01`: Implement WishlistService with toggle-item endpoint adding/removing products fully implemented and verified
- [ ] `AYU-MKT-005-02`: Add heart icon toggle button to product cards and PDP with instantaneous optimistic UI feedback fully implemented and verified
- [ ] `AYU-MKT-005-03`: Build SavedItemsPage in client account area displaying saved formulations with one-click "Move to Cart" fully implemented and verified
- [ ] `AYU-MKT-005-04`: Trigger price drop and back-in-stock notifications for wishlisted items via BullMQ worker fully implemented and verified
- [ ] `AYU-MKT-005-05`: Write tests validating wishlist persistence and move-to-cart functionality fully implemented and verified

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
