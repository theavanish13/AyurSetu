# AYU-FE-001 – Next.js 16 Web Application Setup & Layout Structure

**Phase:** Phase 06 – Frontend Architecture & Design System  
**Task ID:** `AYU-FE-001`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Web app shell in apps/web/src/app/  

---

## 1. Executive Summary & Objective

Configure the public marketplace and client portal frontend using Next.js 16 App Router with root layout, header, footer, and navigation.

This task is part of **Phase 06 (Frontend Architecture & Design System)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-004`

### Downstream Dependents:
* Subsequent tasks in Phase 06 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-FE-001-01` | Initialize Next.js 16 App Router structure in apps/web/src/app/ with layout.tsx and page.tsx | `FRONTEND` | Implementation, interface wiring, and validation of initialize next.js 16 app router structure in apps/web/src/app/ with layout.tsx and page.tsx. |
| `AYU-FE-001-02` | Implement public site Header with category mega-menu, search bar, 3-way compare button, cart icon, and auth menu | `FRONTEND` | Implementation, interface wiring, and validation of implement public site header with category mega-menu, search bar, 3-way compare button, cart icon, and auth menu. |
| `AYU-FE-001-03` | Implement public site Footer with AYUSH statutory disclaimers, category links, and regulatory trust badges | `FRONTEND` | Implementation, interface wiring, and validation of implement public site footer with ayush statutory disclaimers, category links, and regulatory trust badges. |
| `AYU-FE-001-04` | Configure font optimization (Geist Sans / Geist Mono / Poppins) and viewport meta tags | `FRONTEND` | Implementation, interface wiring, and validation of configure font optimization (geist sans / geist mono / poppins) and viewport meta tags. |
| `AYU-FE-001-05` | Implement mobile drawer navigation with touch-friendly accordion category exploration | `FRONTEND` | Implementation, interface wiring, and validation of implement mobile drawer navigation with touch-friendly accordion category exploration. |

### Subtask Implementation Deep Dive:
#### `AYU-FE-001-01`: Initialize Next.js 16 App Router structure in apps/web/src/app/ with layout.tsx and page.tsx
- **Area:** `FRONTEND`
- **Objective:** Implement and verify initialize next.js 16 app router structure in apps/web/src/app/ with layout.tsx and page.tsx within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-001-02`: Implement public site Header with category mega-menu, search bar, 3-way compare button, cart icon, and auth menu
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement public site header with category mega-menu, search bar, 3-way compare button, cart icon, and auth menu within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-001-03`: Implement public site Footer with AYUSH statutory disclaimers, category links, and regulatory trust badges
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement public site footer with ayush statutory disclaimers, category links, and regulatory trust badges within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-001-04`: Configure font optimization (Geist Sans / Geist Mono / Poppins) and viewport meta tags
- **Area:** `FRONTEND`
- **Objective:** Implement and verify configure font optimization (geist sans / geist mono / poppins) and viewport meta tags within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-001-05`: Implement mobile drawer navigation with touch-friendly accordion category exploration
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement mobile drawer navigation with touch-friendly accordion category exploration within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/app/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Next.js 16 web app compiles cleanly with zero SSR hydration mismatch errors
- [x] Responsive layout operates seamlessly across mobile (375px), tablet (768px), and desktop (1440px)
- [x] `AYU-FE-001-01`: Initialize Next.js 16 App Router structure in apps/web/src/app/ with layout.tsx and page.tsx fully implemented and verified
- [x] `AYU-FE-001-02`: Implement public site Header with category mega-menu, search bar, 3-way compare button, cart icon, and auth menu fully implemented and verified
- [x] `AYU-FE-001-03`: Implement public site Footer with AYUSH statutory disclaimers, category links, and regulatory trust badges fully implemented and verified
- [x] `AYU-FE-001-04`: Configure font optimization (Figtree body, Lora display serif) and viewport meta tags fully implemented and verified
- [x] `AYU-FE-001-05`: Implement mobile drawer navigation with touch-friendly accordion category exploration fully implemented and verified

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
