# PHASE 06 – Frontend Architecture & Design System

**Phase Number:** 06  
**Status:** BACKLOG  
**Focus Areas:** FRONTEND, ARCHITECTURE, UI  

---

## 1. Phase Overview & Objectives

This phase establishes the frontend foundation for both the public web marketplace (`apps/web`) and internal administration console (`apps/admin`) using Next.js 16 App Router, React 19, Tailwind CSS 4, and shadcn/ui. It implements the authentic Ayurvedic design tokens from the prototype (Forest `#0d3d29`, Leaf `#297148`, Sage `#dae8c3`, Gold `#8b5a09`), responsive app shells, API clients, and shared state stores.

---

## 2. Parallel Development Strategy

* **Design System First:** The shared component library (`@ayursetu/ui`) and Tailwind theme tokens are established before building feature pages.
* **Dual-App Workstreams:** Web marketplace developers and Admin console developers build screens simultaneously against identical component primitives and mock API contracts.

---

## 3. Tasks & Subtasks Breakdown

### AYU-FE-001 – Next.js 16 Web Application Setup & Layout Structure

**Description:** Configure the public marketplace and client portal frontend using Next.js 16 App Router with root layout, header, footer, and navigation.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-001-01 | Initialize Next.js 16 App Router structure in apps/web/src/app/ with layout.tsx and page.tsx | FRONTEND |
| AYU-FE-001-02 | Implement public site Header with category mega-menu, search bar, 3-way compare button, cart icon, and auth menu | FRONTEND |
| AYU-FE-001-03 | Implement public site Footer with AYUSH statutory disclaimers, category links, and regulatory trust badges | FRONTEND |
| AYU-FE-001-04 | Configure font optimization (Geist Sans / Geist Mono / Poppins) and viewport meta tags | FRONTEND |
| AYU-FE-001-05 | Implement mobile drawer navigation with touch-friendly accordion category exploration | FRONTEND |

**Acceptance Criteria:**
* Next.js 16 web app compiles cleanly with zero SSR hydration mismatch errors
* Responsive layout operates seamlessly across mobile (375px), tablet (768px), and desktop (1440px)

**Deliverables:**
* Web app shell in apps/web/src/app/

---
### AYU-FE-002 – Next.js 16 Admin Dashboard Setup & Navigation

**Description:** Configure the administrative operational console in apps/admin with collapsible sidebar, header with role switcher, and breadcrumb navigation.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-002-01 | Initialize Next.js 16 App Router structure in apps/admin/src/app/ with dashboard layout | FRONTEND |
| AYU-FE-002-02 | Implement collapsible Admin Sidebar with role-filtered links (Dashboard, Verifications, Moderation, Cases, Orders, Audit) | FRONTEND |
| AYU-FE-002-03 | Implement Admin Header with active user profile, tenant context switcher, notification bell, and theme toggle | FRONTEND |
| AYU-FE-002-04 | Implement dynamic Breadcrumbs navigation tracking current administrative operational route | FRONTEND |
| AYU-FE-002-05 | Implement role-gated admin route middleware redirecting unauthorized users | FRONTEND |

**Acceptance Criteria:**
* Admin dashboard loads with responsive collapsible sidebar and breadcrumbs
* Route protection ensures unauthorized users cannot access restricted administrative pages

**Deliverables:**
* Admin app shell in apps/admin/src/app/

---
### AYU-FE-003 – Tailwind CSS 4 Design Tokens & Authentic Ayurvedic Theme

**Description:** Configure Tailwind CSS 4 design tokens incorporating the exact authentic Ayurvedic color palette, typography, and spacing from the prototype.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-001
* AYU-FE-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-003-01 | Configure primary brand colors: Forest (#0d3d29), Leaf (#297148), Sage (#dae8c3), Warm Gold (#8b5a09) | FRONTEND |
| AYU-FE-003-02 | Configure semantic status colors: Verified Green (#15803d), Pending Amber (#b45309), Deficient Red (#b91c1c), Info Blue (#1d4ed8) | FRONTEND |
| AYU-FE-003-03 | Configure typography scales, font pairings, and line heights for classical Ayurvedic Sanskrit terms and modern UI | FRONTEND |
| AYU-FE-003-04 | Configure custom elevation shadows, card border radiuses, and badge pill utilities | FRONTEND |
| AYU-FE-003-05 | Verify dark mode and light mode contrast ratios against WCAG 2.1 AA standards | FRONTEND |

**Acceptance Criteria:**
* Tailwind CSS 4 theme matches exact prototype color codes and aesthetic typography
* WCAG 2.1 AA contrast compliance achieved across all text and interactive elements

**Deliverables:**
* Tailwind theme configuration in packages/ui/src/styles/

---
### AYU-FE-004 – shadcn/ui Component Library Setup & Custom Primitives

**Description:** Install and configure the shadcn/ui primitive library and extend it with custom Ayurvedic badges, verified seller chips, and comparison widgets.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-003

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-004-01 | Install base shadcn/ui primitives: Button, Input, Select, Checkbox, Dialog, DropdownMenu, Tabs, Sheet, Tooltip | FRONTEND |
| AYU-FE-004-02 | Create custom VerifiedBadge component with Level 1-4 indicator pills and inspection tooltip | FRONTEND |
| AYU-FE-004-03 | Create custom ScheduleE1Warning pill for prominent statutory poison disclosures | FRONTEND |
| AYU-FE-004-04 | Create custom ClassicalCitationBadge rendering classical Samhita references with expandable citations | FRONTEND |
| AYU-FE-004-05 | Create custom StatusChip component supporting all 10 regulatory case stages and 5 order stages | FRONTEND |
| AYU-FE-004-06 | Write Storybook stories or visual test fixtures documenting all custom components | FRONTEND |

**Acceptance Criteria:**
* All shadcn/ui primitives render with AyurSetu design tokens
* Custom statutory badges and status chips display cleanly across both apps

**Deliverables:**
* Component library in packages/ui/src/components/

---
### AYU-FE-005 – Shared UI Package (@ayursetu/ui) Architecture

**Description:** Structure the @ayursetu/ui shared package to export reusable layout components, data tables, form controls, and feedback elements to both apps.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-005-01 | Configure package.json exports, TypeScript declarations, and build scripts in packages/ui/ | FRONTEND |
| AYU-FE-005-02 | Export DataTable component with sorting, pagination, and multi-filter header integration | FRONTEND |
| AYU-FE-005-03 | Export FileUploadZone component supporting drag-and-drop, presigned S3 uploads, and progress bars | FRONTEND |
| AYU-FE-005-04 | Export StatCard component for dashboard KPIs (GMV, Active Cases, SLA timer, Verified Sellers) | FRONTEND |
| AYU-FE-005-05 | Export <Gatekeeper> authorization component gating rendered children based on user permissions | FRONTEND |

**Acceptance Criteria:**
* @ayursetu/ui consumable by both apps/web and apps/admin with zero bundler friction
* Tree-shaking enabled with minimal bundle size impact

**Deliverables:**
* Shared UI package in packages/ui/

---
### AYU-FE-006 – Centralized API Client & Axios Interceptor Pipeline

**Description:** Build the centralized, strongly-typed HTTP client in packages/utils with request correlation headers, auth token injection, and silent refresh.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-BE-004
* AYU-FE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-006-01 | Implement createApiClient factory configuring base URL, timeout (10s), and default headers | FRONTEND |
| AYU-FE-006-02 | Implement request interceptor injecting Bearer JWT token and X-Organization-Id header from auth store | FRONTEND |
| AYU-FE-006-03 | Implement response interceptor handling 401 Unauthorized with silent token refresh and queued request replay | FRONTEND |
| AYU-FE-006-04 | Implement response error interceptor transforming API error envelopes into user-friendly toast notifications | FRONTEND |
| AYU-FE-006-05 | Write automated unit tests verifying interceptor queuing and silent token refresh mechanics | TESTING |

**Acceptance Criteria:**
* API client automatically attaches credentials and active tenant ID to requests
* Expired sessions refresh silently without disrupting user interaction

**Deliverables:**
* API client in packages/utils/src/api-client.ts

---
### AYU-FE-007 – TanStack Query Data Fetching & Caching Strategy

**Description:** Configure TanStack Query (React Query) v5 across both frontend applications with cache invalidation policies, prefetching, and mutation helpers.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-006

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-007-01 | Configure QueryClientProvider with default staleTime (5 mins), gcTime (15 mins), and retry logic | FRONTEND |
| AYU-FE-007-02 | Establish query key factory pattern (queryKeys.products.list(filters), queryKeys.cases.detail(id)) | FRONTEND |
| AYU-FE-007-03 | Implement optimistic mutation helpers for cart quantity updates, wishlist toggling, and comparison tray items | FRONTEND |
| AYU-FE-007-04 | Implement prefetching for product detail pages and regulatory case detail views on hover | FRONTEND |
| AYU-FE-007-05 | Implement automated cache invalidation on mutations (e.g. invalidating 'cases' upon case status update) | FRONTEND |

**Acceptance Criteria:**
* Data fetching is standardized with query key factories
* Optimistic updates provide instantaneous UI feedback for cart and compare operations

**Deliverables:**
* Query client setup in apps/web/src/lib/react-query.ts and apps/admin/src/lib/react-query.ts

---
### AYU-FE-008 – Client State Management Architecture (Zustand Stores)

**Description:** Implement lightweight, persistent client-side state stores using Zustand for authentication, shopping cart, 3-way product comparison, and RFQ quote cart.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-008-01 | Implement useAuthStore managing user profile, active tenant ID, permissions list, and login/logout methods | FRONTEND |
| AYU-FE-008-02 | Implement useCartStore managing cart items, quantities, 15-minute reservation timer, and drawer open/close | FRONTEND |
| AYU-FE-008-03 | Implement useCompareStore managing up to 3 selected products for side-by-side comparison modal | FRONTEND |
| AYU-FE-008-04 | Implement useQuoteStore (st.quote) managing multi-item B2B RFQ tray with custom quantities and target rates | FRONTEND |
| AYU-FE-008-05 | Configure localStorage persistence middleware for cart, compare, and quote stores | FRONTEND |

**Acceptance Criteria:**
* Zustand stores provide reactive state with zero unnecessary component re-renders
* Cart, compare, and quote items persist across page refreshes

**Deliverables:**
* Zustand stores in apps/web/src/stores/

---
### AYU-FE-009 – Form Handling & Zod Validation Pattern

**Description:** Establish the standardized form architecture using React Hook Form and Zod schemas shared from @ayursetu/validations.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-009-01 | Create Form, FormItem, FormLabel, FormControl, FormMessage wrapper components around shadcn/ui | FRONTEND |
| AYU-FE-009-02 | Connect shared Zod validation schemas from @ayursetu/validations with zodResolver | FRONTEND |
| AYU-FE-009-03 | Implement accessible inline error messaging and field blur validation | FRONTEND |
| AYU-FE-009-04 | Implement form dirty state detection and unsaved changes confirmation dialog | FRONTEND |
| AYU-FE-009-05 | Create reusable multi-step wizard form container with step indicator and state persistence | FRONTEND |

**Acceptance Criteria:**
* Forms utilize shared Zod schemas ensuring identical validation rules between frontend and backend
* Multi-step wizard container supports 5-step seller registration and regulatory application intake

**Deliverables:**
* Form architecture in packages/ui/src/components/form.tsx

---
### AYU-FE-010 – Responsive Design, Breakpoints & Accessibility (a11y)

**Description:** Ensure full responsiveness across mobile, tablet, and desktop viewports, with WCAG 2.1 AA keyboard navigation, ARIA labels, and screen reader testing.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-003
* AYU-FE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-010-01 | Test and optimize all UI components across standard breakpoints: 375px, 640px, 768px, 1024px, 1280px, 1536px | FRONTEND |
| AYU-FE-010-02 | Add ARIA labels, roles, and live regions to interactive elements (modals, trays, drawers, toast alerts) | FRONTEND |
| AYU-FE-010-03 | Implement visible focus indicators and logical tab index order across all forms and data tables | FRONTEND |
| AYU-FE-010-04 | Ensure color contrast ratios meet WCAG 2.1 AA (4.5:1 for normal text, 3:1 for large text) | FRONTEND |
| AYU-FE-010-05 | Run automated axe-core accessibility audit in CI pipeline | TESTING |

**Acceptance Criteria:**
* Zero critical or serious accessibility violations reported by axe-core
* Full keyboard navigation operational across comparison trays, modal dialogs, and form wizards

**Deliverables:**
* Accessibility configuration and test suites in packages/ui/

---
### AYU-FE-011 – Error Boundaries, Loading States & Skeleton Screens

**Description:** Implement resilient error boundaries, fallback UI screens, suspense boundaries, and skeleton loaders matching authentic Ayurvedic layouts.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-001
* AYU-FE-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-011-01 | Implement global and route-level error.tsx boundaries with retry button and error reporting | FRONTEND |
| AYU-FE-011-02 | Implement loading.tsx skeleton screens for product grid, PDP, regulatory dashboard, and admin tables | FRONTEND |
| AYU-FE-011-03 | Implement not-found.tsx 404 page with authentic Ayurvedic botanical illustrations and category navigation | FRONTEND |
| AYU-FE-011-04 | Implement empty state components for empty cart, empty quote tray, and empty search results | FRONTEND |
| AYU-FE-011-05 | Implement offline detection banner alerting users when network connectivity is lost | FRONTEND |

**Acceptance Criteria:**
* Graceful error boundaries prevent unhandled exceptions from crashing the application
* Skeleton loaders match final rendered component dimensions to prevent Cumulative Layout Shift (CLS)

**Deliverables:**
* Error boundaries and loading states in apps/web/src/app/ and apps/admin/src/app/
