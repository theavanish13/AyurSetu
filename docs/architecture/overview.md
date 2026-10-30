# AyurSetu Architecture Overview

**Status:** Approved  
**Version:** 1.1.0  
**Effective Date:** October 2026  
**Primary Specification:** [High-Level Design (HLD)](./high-level-design.md)  

---

## 1. Architectural Philosophy

AyurSetu employs an enterprise-grade **Modular Monolith Architecture inside an npm Workspaces Monorepo** managed by **Turborepo**.

This guarantees:

* **Single Source of Truth:** Shared TypeScript types, data contracts, and Zod validation schemas across both frontends and the centralized backend.
* **In-Process Performance:** Compile-time verified domain communication within NestJS without the network latency, serialization overhead, or distributed failure modes of microservices.
* **Decoupled User Interfaces:** Dedicated Next.js 16 App Router applications for public marketplace visitors (`apps/web`) and back-office statutory compliance administrators (`apps/admin`).
* **Multi-Tenant Boundary Isolation:** Strict tenant separation using row-level organization discriminators (`organizationId`), tenant context middleware, and attribute-based access control (ABAC).
* **Progressive Verification & Statutory Guardrails:** Direct enforcement of Drugs & Cosmetics Act regulations (Form 24D/25D licensing, Schedule T GMP audit trails, Schedule E1 poison ingredient detection, Rule 161 labeling, and DPDPA 2023 data privacy).

```
                              ┌──────────────────────────────────┐
                              │            AyurSetu              │
                              │           Monorepo               │
                              └────────────────┬─────────────────┘
                                               │
               ┌───────────────────────────────┼──────────────────────────────┐
               │                               │                              │
        ┌──────▼──────┐                 ┌──────▼──────┐                ┌──────▼──────┐
        │  apps/web   │                 │ apps/admin  │                │  apps/api   │
        │ Next.js 16  │                 │ Next.js 16  │                │  NestJS 11  │
        │  Port 3000  │                 │  Port 3001  │                │  Port 4000  │
        └──────┬──────┘                 └──────┬──────┘                └──────┬──────┘
               │                               │                              │
               └───────────────────────┬───────┴──────────────────────────────┘
                                       │
                    ┌──────────────────┴──────────────────┐
                    │          Shared Packages            │
                    │ @ayursetu/types, @ayursetu/ui,      │
                    │ @ayursetu/validations, utils, etc.  │
                    └─────────────────────────────────────┘
```

---

## 2. Workspaces & Applications

* **`apps/web` (Port 3000):** Public Next.js 16 App Router portal serving manufacturers, brand owners, distributors, and retail consumers. Features 8-category faceted discovery, PDP with Latin binomials, 3-way product comparison, 15-minute cart stock lock, multi-item quote builder (`st.quote`), and 5-stage order fulfillment tracking.
* **`apps/admin` (Port 3001):** Internal Next.js 16 App Router operational back-office for AYUSH regulatory compliance officers, product moderation teams, and executive management. Features split-screen Form 25D/GMP verification desk, Schedule E1 poison checking, 10-stage regulatory case oversight, and T+3 financial settlements.
* **`apps/api` (Port 4000):** Centralized NestJS 11+ REST backend exposing versioned endpoints (`/api/v1`) structured into 20 modular domain services with Swagger documentation, Prisma ORM, and BullMQ background job queues.

---

## 3. Storage, Caching & Job Queues

* **PostgreSQL (v16+):** Relational datastore for users, organizations, licenses, cases, orders, and audits, secured with check constraints, foreign key restrictions, and GIN full-text search indexes.
* **Redis (v7+):** Session cache, rate limiting, and BullMQ task queues. Implements Redis Redlock for 15-minute distributed inventory locks during checkout.
* **AWS S3 / Cloudflare R2:** Secure object storage for sensitive Form 25D manufacturing licenses, GMP certificates, and laboratory test COAs with short-lived presigned URLs.

---

## 4. Key Architecture Documents

| Document | Purpose | File Link |
| :--- | :--- | :--- |
| **High-Level Design (HLD)** | Complete system context, application tiering, protocols, and multi-tenancy | [`high-level-design.md`](./high-level-design.md) |
| **User Personas** | Profiles for all 6 stakeholder archetypes | [`user-personas.md`](./user-personas.md) |
| **Platform Roles** | Global administrative roles and responsibilities | [`platform-roles.md`](./platform-roles.md) |
| **Organization Roles** | Multi-tenant organization roles and boundaries | [`organization-roles.md`](./organization-roles.md) |
| **Permissions Registry** | 40+ atomic permissions across 7 domains | [`permissions-registry.md`](./permissions-registry.md) |
| **Role-Permission Matrix** | Explicit role-to-permission mapping | [`role-permission-matrix.md`](./role-permission-matrix.md) |
| **Resource Ownership** | ABAC tenant isolation and ownership rules | [`resource-ownership.md`](./resource-ownership.md) |
| **Access Control Engine** | JWT token claims, NestJS guard pipeline, `<Gatekeeper>` | [`access-control-engine.md`](./access-control-engine.md) |
| **Verification Runbook** | QA test scenarios and multi-persona matrices | [`journey-verification-runbook.md`](./journey-verification-runbook.md) |
