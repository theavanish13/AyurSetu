# AYU-FE-007 – TanStack Query Data Fetching & Caching Strategy

**Phase:** Phase 06 – Frontend Architecture & Design System  
**Task ID:** `AYU-FE-007`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Query client setup in apps/web/src/lib/react-query.ts and apps/admin/src/lib/react-query.ts  

---

## 1. Executive Summary & Objective

Configure TanStack Query (React Query) v5 across both frontend applications with cache invalidation policies, prefetching, and mutation helpers.

This task is part of **Phase 06 (Frontend Architecture & Design System)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-006`

### Downstream Dependents:
* Subsequent tasks in Phase 06 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-FE-007-01` | Configure QueryClientProvider with default staleTime (5 mins), gcTime (15 mins), and retry logic | `FRONTEND` | Implementation, interface wiring, and validation of configure queryclientprovider with default staletime (5 mins), gctime (15 mins), and retry logic. |
| `AYU-FE-007-02` | Establish query key factory pattern (queryKeys.products.list(filters), queryKeys.cases.detail(id)) | `FRONTEND` | Implementation, interface wiring, and validation of establish query key factory pattern (querykeys.products.list(filters), querykeys.cases.detail(id)). |
| `AYU-FE-007-03` | Implement optimistic mutation helpers for cart quantity updates, wishlist toggling, and comparison tray items | `FRONTEND` | Implementation, interface wiring, and validation of implement optimistic mutation helpers for cart quantity updates, wishlist toggling, and comparison tray items. |
| `AYU-FE-007-04` | Implement prefetching for product detail pages and regulatory case detail views on hover | `FRONTEND` | Implementation, interface wiring, and validation of implement prefetching for product detail pages and regulatory case detail views on hover. |
| `AYU-FE-007-05` | Implement automated cache invalidation on mutations (e.g. invalidating 'cases' upon case status update) | `FRONTEND` | Implementation, interface wiring, and validation of implement automated cache invalidation on mutations (e.g. invalidating 'cases' upon case status update). |

### Subtask Implementation Deep Dive:
#### `AYU-FE-007-01`: Configure QueryClientProvider with default staleTime (5 mins), gcTime (15 mins), and retry logic
- **Area:** `FRONTEND`
- **Objective:** Implement and verify configure queryclientprovider with default staletime (5 mins), gctime (15 mins), and retry logic within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-007-02`: Establish query key factory pattern (queryKeys.products.list(filters), queryKeys.cases.detail(id))
- **Area:** `FRONTEND`
- **Objective:** Implement and verify establish query key factory pattern (querykeys.products.list(filters), querykeys.cases.detail(id)) within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-007-03`: Implement optimistic mutation helpers for cart quantity updates, wishlist toggling, and comparison tray items
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement optimistic mutation helpers for cart quantity updates, wishlist toggling, and comparison tray items within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-007-04`: Implement prefetching for product detail pages and regulatory case detail views on hover
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement prefetching for product detail pages and regulatory case detail views on hover within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-007-05`: Implement automated cache invalidation on mutations (e.g. invalidating 'cases' upon case status update)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement automated cache invalidation on mutations (e.g. invalidating 'cases' upon case status update) within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `packages/utils/src/query-keys.ts`
* `packages/utils/src/index.ts`
* `apps/web/src/lib/react-query.ts`
* `apps/web/src/lib/react-query.test.ts`
* `apps/web/src/app/providers.tsx`
* `apps/admin/src/lib/react-query.ts`
* `apps/admin/src/lib/react-query.test.ts`
* `apps/admin/src/app/providers.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Data fetching is standardized with query key factories
- [x] Optimistic updates provide instantaneous UI feedback for cart and compare operations
- [x] `AYU-FE-007-01`: Configure QueryClientProvider with default staleTime (5 mins), gcTime (15 mins), and retry logic fully implemented and verified
- [x] `AYU-FE-007-02`: Establish query key factory pattern (queryKeys.products.list(filters), queryKeys.cases.detail(id)) fully implemented and verified
- [x] `AYU-FE-007-03`: Implement optimistic mutation helpers for cart quantity updates, wishlist toggling, and comparison tray items fully implemented and verified
- [x] `AYU-FE-007-04`: Implement prefetching for product detail pages and regulatory case detail views on hover fully implemented and verified
- [x] `AYU-FE-007-05`: Implement automated cache invalidation on mutations (e.g. invalidating 'cases' upon case status update) fully implemented and verified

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
