# AYU-FE-008 – Client State Management Architecture (Zustand Stores)

**Phase:** Phase 06 – Frontend Architecture & Design System  
**Task ID:** `AYU-FE-008`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Zustand stores in apps/web/src/stores/  

---

## 1. Executive Summary & Objective

Implement lightweight, persistent client-side state stores using Zustand for authentication, shopping cart, 3-way product comparison, and RFQ quote cart.

This task is part of **Phase 06 (Frontend Architecture & Design System)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 06 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-FE-008-01` | Implement useAuthStore managing user profile, active tenant ID, permissions list, and login/logout methods | `FRONTEND` | Implementation, interface wiring, and validation of implement useauthstore managing user profile, active tenant id, permissions list, and login/logout methods. |
| `AYU-FE-008-02` | Implement useCartStore managing cart items, quantities, 15-minute reservation timer, and drawer open/close | `FRONTEND` | Implementation, interface wiring, and validation of implement usecartstore managing cart items, quantities, 15-minute reservation timer, and drawer open/close. |
| `AYU-FE-008-03` | Implement useCompareStore managing up to 3 selected products for side-by-side comparison modal | `FRONTEND` | Implementation, interface wiring, and validation of implement usecomparestore managing up to 3 selected products for side-by-side comparison modal. |
| `AYU-FE-008-04` | Implement useQuoteStore (st.quote) managing multi-item B2B RFQ tray with custom quantities and target rates | `FRONTEND` | Implementation, interface wiring, and validation of implement usequotestore (st.quote) managing multi-item b2b rfq tray with custom quantities and target rates. |
| `AYU-FE-008-05` | Configure localStorage persistence middleware for cart, compare, and quote stores | `FRONTEND` | Implementation, interface wiring, and validation of configure localstorage persistence middleware for cart, compare, and quote stores. |

### Subtask Implementation Deep Dive:
#### `AYU-FE-008-01`: Implement useAuthStore managing user profile, active tenant ID, permissions list, and login/logout methods
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement useauthstore managing user profile, active tenant id, permissions list, and login/logout methods within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-008-02`: Implement useCartStore managing cart items, quantities, 15-minute reservation timer, and drawer open/close
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement usecartstore managing cart items, quantities, 15-minute reservation timer, and drawer open/close within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-008-03`: Implement useCompareStore managing up to 3 selected products for side-by-side comparison modal
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement usecomparestore managing up to 3 selected products for side-by-side comparison modal within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-008-04`: Implement useQuoteStore (st.quote) managing multi-item B2B RFQ tray with custom quantities and target rates
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement usequotestore (st.quote) managing multi-item b2b rfq tray with custom quantities and target rates within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-008-05`: Configure localStorage persistence middleware for cart, compare, and quote stores
- **Area:** `FRONTEND`
- **Objective:** Implement and verify configure localstorage persistence middleware for cart, compare, and quote stores within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/stores/auth-store.ts`
* `apps/web/src/stores/cart-store.ts`
* `apps/web/src/stores/compare-store.ts`
* `apps/web/src/stores/quote-store.ts`
* `apps/web/src/stores/index.ts`
* `apps/web/src/stores/stores.test.ts`
* `apps/web/src/stores/app-store.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Zustand stores provide reactive state with zero unnecessary component re-renders
- [x] Cart, compare, and quote items persist across page refreshes
- [x] `AYU-FE-008-01`: Implement useAuthStore managing user profile, active tenant ID, permissions list, and login/logout methods fully implemented and verified
- [x] `AYU-FE-008-02`: Implement useCartStore managing cart items, quantities, 15-minute reservation timer, and drawer open/close fully implemented and verified
- [x] `AYU-FE-008-03`: Implement useCompareStore managing up to 3 selected products for side-by-side comparison modal fully implemented and verified
- [x] `AYU-FE-008-04`: Implement useQuoteStore (st.quote) managing multi-item B2B RFQ tray with custom quantities and target rates fully implemented and verified
- [x] `AYU-FE-008-05`: Configure localStorage persistence middleware for cart, compare, and quote stores fully implemented and verified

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
