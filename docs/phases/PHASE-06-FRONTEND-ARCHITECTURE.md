# PHASE 06 – Frontend Architecture & Design System

**Phase Number:** 06  
**Status:** BACKLOG  
**Focus Areas:** FRONTEND, UI, ARCHITECTURE  

---

## 1. Phase Overview & Objectives

This phase establishes the foundational specifications, engineering designs, and operational baselines required for the AyurSetu platform. All tasks and subtasks are planned to enable parallel execution across backend, frontend, database, and integration teams.

---

## 2. Parallel Development Strategy

* **Specifications & Contracts First:** Data models, DTOs, and API contracts are finalized before functional components are coded.
* **Independent Workstreams:**
  * **Backend Engineers** implement models, migrations, controllers, services, and tests.
  * **Frontend Engineers** implement layouts, screens, forms, tables, and mock client integrations.
* **Contract Integration:** Once backend endpoints pass integration tests, live API client integration is performed with zero breaking changes.

---

## 3. Tasks & Subtasks Breakdown

### AYU-FE-001 – Public Web Route Hierarchy & App Router Layouts

**Description:** Establish the Next.js 16 App Router folder and route hierarchy for apps/web covering public marketplace, marketing pages, and client portal.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-001-01 | Structure root layout with header, navigation bar, and footer | FRONTEND |
| AYU-FE-001-02 | Structure (marketing) route group: home, about, regulatory services overview, pricing | FRONTEND |
| AYU-FE-001-03 | Structure (marketplace) route group: catalog, search, product details, cart, checkout | FRONTEND |
| AYU-FE-001-04 | Structure (portal) route group: client dashboard, my cases, my RFQs, documents | FRONTEND |


**Acceptance Criteria:**
* Route hierarchy matches feature domain requirements
* Layouts nest cleanly without redundant re-renders

**Deliverables:**
* Web Route Specification in docs/architecture/web-routing-spec.md

---
### AYU-FE-002 – Admin Dashboard Route Hierarchy & App Router Layouts

**Description:** Establish the App Router layout and navigation hierarchy for apps/admin covering moderation, governance, and management desks.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-002-01 | Structure admin dashboard layout with collapsible sidebar, top bar, and breadcrumbs | FRONTEND |
| AYU-FE-002-02 | Structure desks: /users, /organizations, /verifications, /products, /regulatory, /orders, /cms | FRONTEND |


**Acceptance Criteria:**
* Admin console routes structured cleanly with permission boundary wrappers

**Deliverables:**
* Admin Route Specification in docs/architecture/admin-routing-spec.md

---
### AYU-FE-003 – Feature-Based Component Organization Standards

**Description:** Define directory conventions for src/features/<feature>/components, hooks, services, stores, and types in frontend apps.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-001
* AYU-FE-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-003-01 | Codify feature-sliced architecture standards | FRONTEND |
| AYU-FE-003-02 | Document component isolation rules (features cannot import internal components from other features) | FRONTEND |


**Acceptance Criteria:**
* Feature folder conventions standardized across apps/web and apps/admin

**Deliverables:**
* Feature Architecture Guide in docs/architecture/feature-architecture.md

---
### AYU-FE-004 – Tailwind CSS 4 Design Tokens & Color Palettes

**Description:** Configure Tailwind CSS 4 theme variables, AYUSH herbal color palette (herbal greens, warm ambers, earth tones), and typography.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-ARCH-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-004-01 | Define CSS variables for primary AYUSH green (#2E7D32), saffron/amber (#E65100), and earth neutral | FRONTEND |
| AYU-FE-004-02 | Configure dark mode and high-contrast accessibility tokens | FRONTEND |
| AYU-FE-004-03 | Configure typography scale and font families in @ayursetu/ui | FRONTEND |


**Acceptance Criteria:**
* Design tokens documented and rendered across all UI components
* WCAG color contrast ratios verified

**Deliverables:**
* Design System Specification in docs/architecture/design-system-tokens.md

---
### AYU-FE-005 – Form Infrastructure & Zod Validation Engine

**Description:** Standardize form architecture using react-hook-form, @hookform/resolvers/zod, and validation schemas from @ayursetu/validations.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-005-01 | Create reusable Form, FormItem, FormLabel, FormMessage components in @ayursetu/ui | FRONTEND |
| AYU-FE-005-02 | Establish standard hook for form submission with automatic server error mapping | FRONTEND |


**Acceptance Criteria:**
* Forms validate client-side instantly and render field-level server validation errors gracefully

**Deliverables:**
* Form Architecture Guide in docs/architecture/form-infrastructure.md

---
### AYU-FE-006 – Reusable Data Table & Filter System

**Description:** Implement reusable TanStack Table v8 wrapper with sorting, column visibility, pagination, and multi-filter dropdowns in @ayursetu/ui.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-006-01 | Build DataTable component with pagination and sorting controls | FRONTEND |
| AYU-FE-006-02 | Build DataTableToolbar with search input and faceted filter popovers | FRONTEND |
| AYU-FE-006-03 | Build DataTableEmpty and loading skeleton states | FRONTEND |


**Acceptance Criteria:**
* DataTable handles large tabular datasets smoothly with server pagination support

**Deliverables:**
* DataTable component in packages/ui/src/data-table/

---
### AYU-FE-007 – Modal, Dialog & Slide-Over Drawer Infrastructure

**Description:** Build accessible dialog, sheet (slide-over drawer), and alert-dialog primitives in @ayursetu/ui powered by Radix UI.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-007-01 | Implement Dialog and DialogContent components with focus trap and escape handling | FRONTEND |
| AYU-FE-007-02 | Implement Sheet drawer for mobile navigation and detail slide-overs | FRONTEND |
| AYU-FE-007-03 | Implement ConfirmDialog for destructive administrative actions | FRONTEND |


**Acceptance Criteria:**
* Dialogs meet WAI-ARIA modal accessibility criteria
* Animations render smoothly

**Deliverables:**
* Dialog & Sheet primitives in packages/ui/src/

---
### AYU-FE-008 – API Client, React Query & Server State Management

**Description:** Build centralized HTTP client (Axios / native fetch) with token refresh interceptor, and configure TanStack Query provider.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-API-006
* AYU-ARCH-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-008-01 | Implement ApiClient with automatic baseURL and Bearer token attachment | FRONTEND |
| AYU-FE-008-02 | Implement automatic 401 token refresh interceptor queue | FRONTEND |
| AYU-FE-008-03 | Configure QueryClientProvider with smart staleTime and retry policies | FRONTEND |


**Acceptance Criteria:**
* API client handles automatic token refreshing seamlessly without dropping user actions

**Deliverables:**
* ApiClient and QueryProvider in apps/web/src/lib/ and apps/admin/src/lib/

---
### AYU-FE-009 – UI Feedback, Loading Skeletons & Error Boundaries

**Description:** Create uniform visual feedback mechanisms: toast notifications (Sonner), loading skeletons, and Next.js error boundary pages.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-009-01 | Integrate toast notification provider in root layouts | FRONTEND |
| AYU-FE-009-02 | Create reusable Skeleton component for card, table row, and form states | FRONTEND |
| AYU-FE-009-03 | Implement error.tsx and not-found.tsx route handlers in apps/web and apps/admin | FRONTEND |


**Acceptance Criteria:**
* All asynchronous operations trigger visual loading states
* Error boundaries capture crashes gracefully

**Deliverables:**
* Skeleton and Error boundary templates in apps/web/ and apps/admin/

---
### AYU-FE-010 – Shared UI Component Library in @ayursetu/ui

**Description:** Populate packages/ui with complete atomic component library: Button, Input, Select, Checkbox, Badge, Card, DropdownMenu, Avatar.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-004

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-010-01 | Implement Button with variants (default, secondary, destructive, outline, ghost) | FRONTEND |
| AYU-FE-010-02 | Implement Input, Textarea, Select, Checkbox, RadioGroup primitives | FRONTEND |
| AYU-FE-010-03 | Implement Badge, Card, Tooltip, Avatar, Tabs primitives | FRONTEND |
| AYU-FE-010-04 | Export clean package barrel from packages/ui/src/index.ts | FRONTEND |


**Acceptance Criteria:**
* All atomic UI primitives compile and export correctly
* Zero hydration mismatch errors

**Deliverables:**
* Shared component library in packages/ui/

---
### AYU-FE-011 – Responsive Design, Mobile Optimization & Accessibility

**Description:** Establish responsive viewport standards, touch target dimensions (>48px), and keyboard navigation standards.

**Priority:** MEDIUM

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-010

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-FE-011-01 | Audit layout breakpoints (320px mobile up to 1440px desktop) | FRONTEND |
| AYU-FE-011-02 | Audit focus rings, tab indexes, and screen reader announcements | FRONTEND |


**Acceptance Criteria:**
* All views responsive on mobile, tablet, and desktop viewports
* WCAG 2.1 AA compliant

**Deliverables:**
* Responsive & Accessibility Guidelines in docs/architecture/accessibility-standards.md

---
