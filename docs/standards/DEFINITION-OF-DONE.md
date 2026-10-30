# AyurSetu Definition of Done (DoD)

**Version:** 1.0.0  
**Effective Date:** October 2026  
**Governance:** Engineering Lead, Tech PM, QA Lead  

---

## 1. Overview

No feature, user story, task, or subtask in AyurSetu shall be moved to **COMPLETED** status unless all applicable criteria defined in this document are strictly satisfied and verified.

---

## 2. Engineering Definition of Done Checklist

### A. Requirements & Design
- [ ] Task requirements and acceptance criteria are fully met.
- [ ] No regression introduced to existing business flows.
- [ ] UX/UI matches designated design tokens and responsive breakpoints (mobile, tablet, desktop).

### B. Code Quality & Standards
- [ ] Code adheres strictly to `docs/standards/CODING-STANDARDS.md`.
- [ ] Zero TypeScript errors (`npm run typecheck` passes across all packages).
- [ ] Zero ESLint errors and warnings (`npm run lint` passes).
- [ ] Code formatted cleanly with Prettier (`npm run format`).
- [ ] No temporary debugging code, console logs, or commented-out blocks left behind.

### C. Backend & API
- [ ] Controller methods follow RESTful conventions (`docs/standards/API-STANDARDS.md`).
- [ ] All request payloads validated using DTOs with `class-validator`.
- [ ] Standard response envelopes used for both success and error payloads.
- [ ] OpenAPI / Swagger annotations added and verified at `/docs`.
- [ ] Authentication and role/permission guards applied to all non-public endpoints.
- [ ] Multi-tenant isolation verified (operations properly scoped to `organizationId`).

### D. Database & Data Integrity
- [ ] Database schema changes made via Prisma migration scripts (`prisma/schema.prisma`).
- [ ] Lifecycle fields (`createdAt`, `updatedAt`, `deletedAt`) included.
- [ ] Multi-record operations wrapped in Prisma transactions.
- [ ] Database indexes created for foreign keys and frequent query filters.

### E. Frontend & UI
- [ ] Reusable components extracted and utilized from `@ayursetu/ui`.
- [ ] All forms validated using Zod schemas from `@ayursetu/validations`.
- [ ] Loading skeletons, empty states, and error alerts implemented.
- [ ] Accessibility standards (WCAG 2.1 AA) respected (color contrast, aria labels, keyboard navigation).

### F. Testing & QA
- [ ] Unit tests written for all new service methods and utility functions.
- [ ] Integration tests written for new API endpoints.
- [ ] `npm run test` executes and passes 100% of test suites.
- [ ] Happy path and edge-case failure paths verified.

### G. Security & Audit
- [ ] Sensitive fields (passwords, tokens, secret keys) excluded from API responses and logs.
- [ ] Administrative actions and status transitions recorded in `AuditLog`.
- [ ] Resource ownership verified before allowing read/update/delete operations.

### H. Documentation & Sign-off
- [ ] Related documentation in `docs/` updated.
- [ ] Task status updated in `docs/tasks/TASK-TRACKER.md`.
