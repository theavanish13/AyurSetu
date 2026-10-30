# AYU-ARCH-004 – Public Web Frontend (Next.js 16) Architecture

**Phase:** Phase 03 – System Architecture Design  
**Task ID:** `AYU-ARCH-004`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Web Architecture Blueprint in docs/architecture/frontend-web-architecture.md  

---

## 1. Executive Summary & Objective

Design the architecture of the public marketplace and client portal frontend using Next.js 16 App Router, React 19, and Tailwind CSS 4.

This task is part of **Phase 03 (System Architecture Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-001`

### Downstream Dependents:
* Subsequent tasks in Phase 03 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ARCH-004-01` | Design Server Component (RSC) vs Client Component boundaries for optimal SSR and TTFB | `ARCHITECTURE` | Implementation, interface wiring, and validation of design server component (rsc) vs client component boundaries for optimal ssr and ttfb. |
| `AYU-ARCH-004-02` | Design URL routing structure for marketplace, regulatory portal, 5-step seller onboarding, and client accounts | `ARCHITECTURE` | Implementation, interface wiring, and validation of design url routing structure for marketplace, regulatory portal, 5-step seller onboarding, and client accounts. |
| `AYU-ARCH-004-03` | Design SEO, dynamic metadata generation, schema.org JSON-LD, and OpenGraph tags for Ayurvedic products | `ARCHITECTURE` | Implementation, interface wiring, and validation of design seo, dynamic metadata generation, schema.org json-ld, and opengraph tags for ayurvedic products. |
| `AYU-ARCH-004-04` | Design TanStack Query cache hydration, stale-while-revalidate, and optimistic cart updates | `ARCHITECTURE` | Implementation, interface wiring, and validation of design tanstack query cache hydration, stale-while-revalidate, and optimistic cart updates. |
| `AYU-ARCH-004-05` | Design client-side Zustand store architecture (auth, cart tray, 3-way compare tray, RFQ quote builder) | `ARCHITECTURE` | Implementation, interface wiring, and validation of design client-side zustand store architecture (auth, cart tray, 3-way compare tray, rfq quote builder). |

### Subtask Implementation Deep Dive:
#### `AYU-ARCH-004-01`: Design Server Component (RSC) vs Client Component boundaries for optimal SSR and TTFB
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design server component (rsc) vs client component boundaries for optimal ssr and ttfb within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-004-02`: Design URL routing structure for marketplace, regulatory portal, 5-step seller onboarding, and client accounts
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design url routing structure for marketplace, regulatory portal, 5-step seller onboarding, and client accounts within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-004-03`: Design SEO, dynamic metadata generation, schema.org JSON-LD, and OpenGraph tags for Ayurvedic products
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design seo, dynamic metadata generation, schema.org json-ld, and opengraph tags for ayurvedic products within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-004-04`: Design TanStack Query cache hydration, stale-while-revalidate, and optimistic cart updates
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design tanstack query cache hydration, stale-while-revalidate, and optimistic cart updates within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-004-05`: Design client-side Zustand store architecture (auth, cart tray, 3-way compare tray, RFQ quote builder)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design client-side zustand store architecture (auth, cart tray, 3-way compare tray, rfq quote builder) within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/frontend-web-architecture.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Next.js 16 architectural blueprint completed with RSC/RCC demarcations
- [x] Hydration, SEO, and client-state caching strategies defined
- [x] UI layouts support 8-category catalogue, 3-way compare, and 10-stage tracking
- [x] `AYU-ARCH-004-01`: Design Server Component (RSC) vs Client Component boundaries for optimal SSR and TTFB fully implemented and verified
- [x] `AYU-ARCH-004-02`: Design URL routing structure for marketplace, regulatory portal, 5-step seller onboarding, and client accounts fully implemented and verified
- [x] `AYU-ARCH-004-03`: Design SEO, dynamic metadata generation, schema.org JSON-LD, and OpenGraph tags for Ayurvedic products fully implemented and verified
- [x] `AYU-ARCH-004-04`: Design TanStack Query cache hydration, stale-while-revalidate, and optimistic cart updates fully implemented and verified
- [x] `AYU-ARCH-004-05`: Design client-side Zustand store architecture (auth, cart tray, 3-way compare tray, RFQ quote builder) fully implemented and verified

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
