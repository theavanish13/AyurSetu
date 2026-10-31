# AYU-FE-002 – Next.js 16 Admin Dashboard Setup & Navigation

**Phase:** Phase 06 – Frontend Architecture & Design System  
**Task ID:** `AYU-FE-002`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Admin app shell in apps/admin/src/app/  

---

## 1. Executive Summary & Objective

Configure the administrative operational console in apps/admin with collapsible sidebar, header with role switcher, and breadcrumb navigation.

This task is part of **Phase 06 (Frontend Architecture & Design System)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-005`

### Downstream Dependents:
* Subsequent tasks in Phase 06 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-FE-002-01` | Initialize Next.js 16 App Router structure in apps/admin/src/app/ with dashboard layout | `FRONTEND` | Implementation, interface wiring, and validation of initialize next.js 16 app router structure in apps/admin/src/app/ with dashboard layout. |
| `AYU-FE-002-02` | Implement collapsible Admin Sidebar with role-filtered links (Dashboard, Verifications, Moderation, Cases, Orders, Audit) | `FRONTEND` | Implementation, interface wiring, and validation of implement collapsible admin sidebar with role-filtered links (dashboard, verifications, moderation, cases, orders, audit). |
| `AYU-FE-002-03` | Implement Admin Header with active user profile, tenant context switcher, notification bell, and theme toggle | `FRONTEND` | Implementation, interface wiring, and validation of implement admin header with active user profile, tenant context switcher, notification bell, and theme toggle. |
| `AYU-FE-002-04` | Implement dynamic Breadcrumbs navigation tracking current administrative operational route | `FRONTEND` | Implementation, interface wiring, and validation of implement dynamic breadcrumbs navigation tracking current administrative operational route. |
| `AYU-FE-002-05` | Implement role-gated admin route middleware redirecting unauthorized users | `FRONTEND` | Implementation, interface wiring, and validation of implement role-gated admin route middleware redirecting unauthorized users. |

### Subtask Implementation Deep Dive:
#### `AYU-FE-002-01`: Initialize Next.js 16 App Router structure in apps/admin/src/app/ with dashboard layout
- **Area:** `FRONTEND`
- **Objective:** Implement and verify initialize next.js 16 app router structure in apps/admin/src/app/ with dashboard layout within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-002-02`: Implement collapsible Admin Sidebar with role-filtered links (Dashboard, Verifications, Moderation, Cases, Orders, Audit)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement collapsible admin sidebar with role-filtered links (dashboard, verifications, moderation, cases, orders, audit) within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-002-03`: Implement Admin Header with active user profile, tenant context switcher, notification bell, and theme toggle
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement admin header with active user profile, tenant context switcher, notification bell, and theme toggle within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-002-04`: Implement dynamic Breadcrumbs navigation tracking current administrative operational route
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement dynamic breadcrumbs navigation tracking current administrative operational route within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-002-05`: Implement role-gated admin route middleware redirecting unauthorized users
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement role-gated admin route middleware redirecting unauthorized users within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/app/(dashboard)/layout.tsx`
* `apps/admin/src/app/(dashboard)/page.tsx`
* `apps/admin/src/app/(dashboard)/verifications/page.tsx`
* `apps/admin/src/app/(dashboard)/moderation/page.tsx`
* `apps/admin/src/app/(dashboard)/cases/page.tsx`
* `apps/admin/src/app/(dashboard)/orders/page.tsx`
* `apps/admin/src/app/(dashboard)/audit/page.tsx`
* `apps/admin/src/app/(dashboard)/organizations/page.tsx`
* `apps/admin/src/app/(dashboard)/settings/page.tsx`
* `apps/admin/src/app/login/page.tsx`
* `apps/admin/src/components/layout/sidebar.tsx`
* `apps/admin/src/components/layout/header.tsx`
* `apps/admin/src/components/layout/breadcrumbs.tsx`
* `apps/admin/src/stores/admin-store.ts`
* `apps/admin/src/middleware.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Admin dashboard loads with responsive collapsible sidebar and breadcrumbs
- [x] Route protection ensures unauthorized users cannot access restricted administrative pages
- [x] `AYU-FE-002-01`: Initialize Next.js 16 App Router structure in apps/admin/src/app/ with dashboard layout fully implemented and verified
- [x] `AYU-FE-002-02`: Implement collapsible Admin Sidebar with role-filtered links (Dashboard, Verifications, Moderation, Cases, Orders, Audit) fully implemented and verified
- [x] `AYU-FE-002-03`: Implement Admin Header with active user profile, tenant context switcher, notification bell, and theme toggle fully implemented and verified
- [x] `AYU-FE-002-04`: Implement dynamic Breadcrumbs navigation tracking current administrative operational route fully implemented and verified
- [x] `AYU-FE-002-05`: Implement role-gated admin route middleware redirecting unauthorized users fully implemented and verified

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
