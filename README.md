# AyurSetu – AYUSH Regulatory Consultancy & Marketplace Platform

> **AyurSetu** is an enterprise-grade, integrated digital platform bridging traditional Ayurvedic healthcare with modern statutory compliance and B2B/B2C marketplace capabilities.

---

## 1. Project Overview

AyurSetu unifies three key business domains under a **Modular Monolith Architecture inside an npm Workspaces monorepo**:

1. **Regulatory Consultancy Platform**: Manufacturing licences (Form 25D), loan licences (Form 25E), classical vs. proprietary product classification, Schedule T GMP compliance, D&C Act label/claims review, and export COPP documentation.
2. **B2B/B2C Marketplace**: Verified AYUSH manufacturers and brand owners, distributor onboarding, tiered wholesale pricing, Minimum Order Quantity (MOQ) rules, Request for Quotation (RFQ), catalog browsing, and secure payments.
3. **Operations & Governance Administration**: Multi-tenant organization moderation, consultant assignment, tamper-evident audit logs, CMS, analytics, and regulatory case tracking.

---

## 2. Technology Stack

- **Monorepo Engine**: npm Workspaces + Turborepo
- **Frontend Applications**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Lucide Icons, TanStack React Query, React Hook Form, Zod, Zustand, Axios
- **Central Backend API**: NestJS 10, Node.js LTS, TypeScript, REST (`/api/v1`), Swagger/OpenAPI, Helmet, Class Validator, Pino Structured Logging
- **Database & ORM**: PostgreSQL 16, Prisma ORM
- **Queue & Cache**: Redis 7, BullMQ
- **Search Engine**: Meilisearch v1.11
- **Infrastructure**: Docker Compose, Nginx

---

## 3. Monorepo Repository Structure

```
ayursetu/
│
├── apps/
│   ├── web/                     # Public Marketplace & Client Portal (Port 3000)
│   ├── admin/                   # Operations & Compliance Backoffice (Port 3001)
│   └── api/                     # Central NestJS REST API Engine (Port 4000)
│
├── packages/
│   ├── types/                   # @ayursetu/types: Shared TypeScript interfaces & enums
│   ├── validations/             # @ayursetu/validations: Shared Zod validation schemas
│   ├── ui/                      # @ayursetu/ui: Shared React component library
│   ├── api-client/              # @ayursetu/api-client: Centralized Axios API client
│   ├── utils/                   # @ayursetu/utils: Common utilities & formatting
│   ├── typescript-config/       # @ayursetu/typescript-config: Base TS configurations
│   └── eslint-config/           # @ayursetu/eslint-config: Shared linting standards
│
├── prisma/
│   ├── schema.prisma            # Single centralized database schema
│   ├── migrations/              # Database schema migrations
│   └── seed.ts                  # Baseline data seeder
│
├── infrastructure/
│   ├── docker/                  # Docker Compose, PostgreSQL, Redis, Meilisearch
│   ├── nginx/                   # Reverse proxy routing
│   ├── scripts/                 # Management automation scripts
│   └── backups/                 # Database snapshots
│
├── docs/                        # Architecture, Regulatory, API & Deployment guides
└── turbo.json                   # Build caching and task orchestration pipeline
```

---

## 4. Development Ports

| Service / App         | URL / Port                            | Purpose                                         |
| :-------------------- | :------------------------------------ | :---------------------------------------------- |
| **Public Web Portal** | `http://localhost:3000`               | Marketplace, consumer portal, client onboarding |
| **Admin Backoffice**  | `http://localhost:3001`               | Compliance officers, moderators, super-admin    |
| **Central API**       | `http://localhost:4000/api/v1`        | Core REST API endpoints                         |
| **API Documentation** | `http://localhost:4000/docs`          | Interactive Swagger / OpenAPI documentation     |
| **API Health Check**  | `http://localhost:4000/api/v1/health` | Real-time system & database heartbeat           |
| **PostgreSQL**        | `localhost:5432`                      | Relational database (`ayursetu_db`)             |
| **Redis**             | `localhost:6379`                      | Cache & BullMQ queue broker                     |
| **Meilisearch**       | `http://localhost:7700`               | Full-text catalog search engine                 |

---

## 5. Development Commands

Execute all commands from the repository root:

### Installation

```bash
npm install
```

### Start All Applications (Parallel via Turborepo)

```bash
npm run dev
```

### Build All Workspaces

```bash
npm run build
```

### Code Quality & Validation

```bash
npm run typecheck
npm run lint
npm run test
npm run format
```

### Database & Prisma Operations

```bash
npm run db:generate    # Regenerate Prisma Client
npm run db:migrate     # Execute database migrations
npm run db:studio      # Launch Prisma Studio GUI
```

### Infrastructure Management (Docker)

```bash
npm run docker:up      # Launch PostgreSQL, Redis, Meilisearch
npm run docker:down    # Stop containers
npm run docker:logs    # Stream container logs
```

---

## 6. Architecture Highlights & Engineering Standards

1. **Modular Monolith**: Clean module isolation in `apps/api/src/modules/*` keeping domain boundaries strict and maintainable.
2. **Single Database & Prisma Schema**: Managed centrally in `prisma/schema.prisma` with zero duplicated schemas.
3. **Centralized Error Handling**: Unified HTTP error responses with status codes, error classifications, and timestamps via `AllExceptionsFilter`.
4. **Environment-Driven Configuration**: No hardcoded credentials or database secrets. Validated during bootstrap.
