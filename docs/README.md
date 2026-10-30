# AyurSetu Engineering Documentation Portal

Welcome to the central technical documentation and development roadmap portal for **AyurSetu – AYUSH Regulatory Consultancy & Marketplace**.

---

## 1. Documentation Structure & Sitemap

```
docs/
├── README.md                              # Central portal entry point (this file)
│
├── roadmap/                               # Master roadmaps and milestones
│   ├── DEVELOPMENT-ROADMAP.md             # Complete 17-Phase Engineering Roadmap
│   ├── PHASE-INDEX.md                     # Comprehensive Phase Directory & Stats
│   ├── MILESTONES.md                      # Release Milestones (M1 through M6)
│   └── DEPENDENCY-MAP.md                  # Inter-phase dependency graph and tracks
│
├── phases/                                # Detailed phase documents (Tasks & Subtasks)
│   ├── PHASE-01-REQUIREMENTS.md
│   ├── PHASE-02-ROLES-AND-USER-JOURNEYS.md
│   ├── PHASE-03-SYSTEM-ARCHITECTURE.md
│   ├── PHASE-04-DATABASE-DESIGN.md
│   ├── PHASE-05-BACKEND-AND-API-ARCHITECTURE.md
│   ├── PHASE-06-FRONTEND-ARCHITECTURE.md
│   ├── PHASE-07-AUTH-AND-ORGANIZATIONS.md
│   ├── PHASE-08-RBAC-AND-VERIFICATION.md
│   ├── PHASE-09-REGULATORY-CONSULTANCY.md
│   ├── PHASE-10-DOCUMENT-MANAGEMENT.md
│   ├── PHASE-11-PRODUCT-CATALOGUE.md
│   ├── PHASE-12-PUBLIC-MARKETPLACE.md
│   ├── PHASE-13-B2B-AND-RFQ.md
│   ├── PHASE-14-ORDERS-AND-PAYMENTS.md
│   ├── PHASE-15-ADMIN-OPERATIONS.md
│   ├── PHASE-16-TESTING-AND-HARDENING.md
│   └── PHASE-17-DEPLOYMENT-PREPARATION.md
│
├── tasks/                                 # Global tracking and backlog registers
│   ├── TASK-TRACKER.md                    # Complete tabular register of all 179 tasks
│   ├── BACKLOG.md                         # Task backlog grouped by business domain
│   └── BLOCKED-TASKS.md                   # Blocker escalation and resolution register
│
├── standards/                             # Technical standards and engineering DoD
│   ├── CODING-STANDARDS.md                # TypeScript, Next.js, Tailwind 4, NestJS rules
│   ├── API-STANDARDS.md                   # RESTful conventions, envelopes, status codes
│   ├── DATABASE-STANDARDS.md              # PostgreSQL, Prisma, naming, multi-tenancy
│   ├── TESTING-STANDARDS.md               # Testing pyramid, coverage targets, mocking
│   └── DEFINITION-OF-DONE.md              # Quality and verification completion gate
│
├── requirements/                          # Business requirements and AYUSH compliance
├── architecture/                          # Architecture diagrams, HLD, and LLD
├── database/                              # Data dictionary, ERD, and migration runbooks
└── api/                                   # OpenAPI specifications and endpoint docs
```

---

## 2. Key Roadmap Metrics

| Metric | Count | Details |
|---|---|---|
| **Development Phases** | **17** | Requirements through Deployment Readiness |
| **Engineering Tasks** | **179** | Granular, self-contained actionable units |
| **Granular Subtasks** | **750** | Technical activities with defined areas |
| **Backend Subtasks** | **151** | Models, controllers, services, queries |
| **Frontend Subtasks** | **149** | App router layouts, screens, forms, tables |
| **Integration Subtasks** | **79** | API client connections, contract checks |
| **Testing Subtasks** | **118** | Unit, integration, security, and stress tests |
| **Architecture & Database** | **109** | HLD, LLD, ERD, indexing, multi-tenancy |
| **DevOps & Standards** | **144** | Pipelines, Nginx, SSL, runbooks, specifications |

---

## 3. Technology Stack Reference

* **Frontend:** Next.js `16.4.3` (Turbopack, App Router, React 19) in `apps/web`
* **Admin Frontend:** Next.js `16.4.3` (Turbopack, App Router, React 19) in `apps/admin`
* **Backend:** NestJS `10.4.15` (Modular Monolith REST API) in `apps/api`
* **Database:** PostgreSQL 16+ via Prisma ORM `6.19.3` in `prisma/`
* **Design System:** Tailwind CSS 4 & Radix UI primitives in `packages/ui`
* **Monorepo Engine:** npm Workspaces & Turborepo `2.11.10`
