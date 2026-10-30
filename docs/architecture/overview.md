# AyurSetu Architecture Overview

## 1. Architectural Philosophy

AyurSetu employs a **Modular Monolith Architecture inside an npm Workspaces Monorepo** managed by **Turborepo**.

This guarantees:

- Single source of truth for TypeScript types, validation rules, and domain models.
- Direct in-process communication and clear domain boundaries without the operational overhead of microservices.
- Atomic versioning, shared tooling, and unified build pipelines.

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
        │ Next.js 15  │                 │ Next.js 15  │                │   NestJS    │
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

## 2. Workspaces & Applications

- **apps/web**: Next.js App Router public portal serving manufacturers, brand owners, distributors, and retail consumers.
- **apps/admin**: Next.js App Router internal backoffice for AYUSH regulatory compliance officers, product moderation teams, and executive management.
- **apps/api**: Centralized NestJS REST backend exposing versioned endpoints (`/api/v1`) with Swagger documentation and Prisma ORM.

## 3. Storage & State Management

- **PostgreSQL (v16)**: Relational datastore for users, organizations, licenses, cases, orders, and audits.
- **Redis (v7)**: Session cache, rate limiting, and BullMQ task queues.
- **Meilisearch**: Lightning-fast typo-tolerant full-text search engine for AYUSH formulations and products.
