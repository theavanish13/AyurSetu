# AyurSetu Master Engineering Roadmap

**Platform:** AyurSetu – AYUSH Regulatory Consultancy & Marketplace  
**Architecture:** Modular Monolith inside npm Workspaces Monorepo  
**Stack:** Next.js 16+, NestJS, PostgreSQL 16+, Prisma ORM, Tailwind CSS 4, shadcn/ui, TypeScript  
**Total Development Phases:** 17  
**Total Engineering Tasks:** 181  
**Total Granular Subtasks:** 765  

---

## 1. Engineering Philosophy & Execution Principles

1. **Documentation-First:** Every data model, API contract, and user journey is specified before coding begins.
2. **Parallel Frontend & Backend Development:**
   * Backend engineers implement database models, migrations, DTOs, controllers, and services.
   * Frontend engineers implement layouts, responsive screens, data tables, and client state.
   * Shared contracts (`@ayursetu/types` and `@ayursetu/validations`) eliminate blocking waits between teams.
3. **Multi-Tenant Isolation by Default:** Every enterprise entity is scoped to an organization with indexed `organization_id` foreign keys.
4. **Zero-Regression CI Quality Gates:** Every pull request must pass `typecheck` (0 errors), `lint` (0 errors), `test` (100% pass), and `build`.

---

## 2. Phase Execution Matrix

| Phase | Title | Code Prefix | Tasks | Subtasks | Status | Link |
|---|---|---|---|---|---|---|
| Phase 01 | Project Requirements & Technical Documentation | `AYU-REQ` | 16 | 93 | BACKLOG | [View Phase](../phases/PHASE-01-REQUIREMENTS.md) |
| Phase 02 | User Roles, Permissions & User Journeys | `AYU-ROLE` | 16 | 70 | BACKLOG | [View Phase](../phases/PHASE-02-ROLES-AND-USER-JOURNEYS.md) |
| Phase 03 | System Architecture Design | `AYU-ARCH` | 12 | 40 | BACKLOG | [View Phase](../phases/PHASE-03-SYSTEM-ARCHITECTURE.md) |
| Phase 04 | Database Architecture & Prisma Schema | `AYU-DB` | 11 | 40 | BACKLOG | [View Phase](../phases/PHASE-04-DATABASE-DESIGN.md) |
| Phase 05 | Backend Architecture & API Design | `AYU-API` | 11 | 28 | BACKLOG | [View Phase](../phases/PHASE-05-BACKEND-AND-API-ARCHITECTURE.md) |
| Phase 06 | Frontend Architecture & Design System | `AYU-FE` | 11 | 31 | BACKLOG | [View Phase](../phases/PHASE-06-FRONTEND-ARCHITECTURE.md) |
| Phase 07 | Authentication & Organization Management | `AYU-AUTH` | 10 | 52 | BACKLOG | [View Phase](../phases/PHASE-07-AUTH-AND-ORGANIZATIONS.md) |
| Phase 08 | RBAC & Organization Verification | `AYU-RBAC` | 8 | 33 | BACKLOG | [View Phase](../phases/PHASE-08-RBAC-AND-VERIFICATION.md) |
| Phase 09 | Regulatory Consultancy Platform | `AYU-REG` | 12 | 57 | BACKLOG | [View Phase](../phases/PHASE-09-REGULATORY-CONSULTANCY.md) |
| Phase 10 | Centralized Document Management | `AYU-DOC` | 8 | 34 | BACKLOG | [View Phase](../phases/PHASE-10-DOCUMENT-MANAGEMENT.md) |
| Phase 11 | Product Catalogue & Verification | `AYU-PROD` | 9 | 42 | BACKLOG | [View Phase](../phases/PHASE-11-PRODUCT-CATALOGUE.md) |
| Phase 12 | Public Marketplace | `AYU-MKT` | 9 | 45 | BACKLOG | [View Phase](../phases/PHASE-12-PUBLIC-MARKETPLACE.md) |
| Phase 13 | B2B Wholesale & RFQ | `AYU-B2B` | 9 | 44 | BACKLOG | [View Phase](../phases/PHASE-13-B2B-AND-RFQ.md) |
| Phase 14 | Orders, Payments & Commerce | `AYU-ORD` | 9 | 42 | BACKLOG | [View Phase](../phases/PHASE-14-ORDERS-AND-PAYMENTS.md) |
| Phase 15 | Admin Operations & Platform Management | `AYU-ADM` | 12 | 54 | BACKLOG | [View Phase](../phases/PHASE-15-ADMIN-OPERATIONS.md) |
| Phase 16 | Integration, Testing & Technical Hardening | `AYU-TST` | 9 | 31 | BACKLOG | [View Phase](../phases/PHASE-16-TESTING-AND-HARDENING.md) |
| Phase 17 | Technical Completion & Deployment Preparation | `AYU-DEP` | 9 | 29 | BACKLOG | [View Phase](../phases/PHASE-17-DEPLOYMENT-PREPARATION.md) |

---

## 3. Subtask Breakdown by Technical Area

```
Backend Activities:       151 subtasks (19.7%)
Frontend Activities:      149 subtasks (19.5%)
Testing & QA:             118 subtasks (15.4%)
Integration & Contracts:  79 subtasks (10.3%)
Architecture & Design:    79 subtasks (10.3%)
Database & Migrations:    38 subtasks (5.0%)
Documentation & Specs:    132 subtasks (17.3%)
DevOps & Deployment:      19 subtasks (2.5%)
-------------------------------------------------------------
Total Engineering Units:  765 subtasks (100.0%)
```

---

## 4. How to Execute Tasks

Each task in `docs/phases/PHASE-XX.md` is completely self-contained with:
* Unique Task ID (e.g. `AYU-AUTH-001`)
* Explicit Dependencies
* Subtasks broken down by technical area
* Testable Acceptance Criteria
* Concrete Deliverables

An AI coding agent or engineer can pick any task with satisfied dependencies from `docs/tasks/BACKLOG.md`, implement all listed subtasks across backend and frontend in parallel, verify against the Definition of Done in `docs/standards/DEFINITION-OF-DONE.md`, and mark it complete in `docs/tasks/TASK-TRACKER.md`.
