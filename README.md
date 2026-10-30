# AyurSetu – AYUSH Regulatory Consultancy & Marketplace

> **AyurSetu** is an enterprise-grade platform uniting AYUSH statutory compliance and B2B/B2C marketplace operations in a clean **Modular Monolith Architecture** using an **npm Workspaces Monorepo**.

---

## 1. Technology Stack

- **Frontend**: Next.js 16+ (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Lucide React
- **Backend**: NestJS, Node.js LTS, TypeScript, REST API (`/api/v1`), Swagger / OpenAPI, Class Validator, Helmet
- **Database & ORM**: PostgreSQL 16+, Prisma ORM
- **Monorepo Engine**: npm Workspaces + Turborepo

---

## 2. Monorepo Structure

```
ayursetu/
│
├── apps/
│   ├── web/                     # Public Website (Next.js 16+, Port 3000)
│   ├── admin/                   # Admin Dashboard (Next.js 16+, Port 3001)
│   └── api/                     # Centralized Backend API (NestJS, Port 4000)
│
├── packages/
│   ├── types/                   # @ayursetu/types: Shared TypeScript types & enums
│   ├── validations/             # @ayursetu/validations: Shared Zod validation schemas
│   ├── ui/                      # @ayursetu/ui: Reusable UI components
│   └── utils/                   # @ayursetu/utils: Common utilities & formatters
│
├── prisma/
│   ├── schema.prisma            # PostgreSQL schema definition
│   ├── migrations/              # Database migration records
│   └── seed.ts                  # Baseline connectivity & health seeder
│
├── docs/
│   ├── architecture/            # Architecture decision records & diagrams
│   ├── requirements/            # AYUSH statutory compliance documentation
│   ├── database/                # Relational data model design principles
│   └── api/                     # REST API conventions & specifications
│
├── .github/
│   └── workflows/               # CI automation
│
├── .gitignore
├── package.json
├── package-lock.json
├── turbo.json
├── tsconfig.json
└── README.md
```

---

## 3. Ports & Service Endpoints

| Application / Service     | Default URL                           | Description                                      |
| :------------------------ | :------------------------------------ | :----------------------------------------------- |
| **Public Website**        | `http://localhost:3000`               | Marketplace, consumer portal & client onboarding |
| **Admin Dashboard**       | `http://localhost:3001`               | Compliance officers, moderation & operations     |
| **Backend REST API**      | `http://localhost:4000/api/v1`        | Central NestJS REST API endpoints                |
| **API Health Check**      | `http://localhost:4000/api/v1/health` | Real-time system & database health check         |
| **Swagger Documentation** | `http://localhost:4000/docs`          | Interactive OpenAPI / Swagger UI                 |
| **PostgreSQL Database**   | `localhost:5432`                      | Relational datastore (`ayursetu_db`)             |

---

## 4. Development Commands

Run from the root directory:

```bash
# Install dependencies across all workspaces
npm install

# Start all applications in development mode
npm run dev

# Run TypeScript type checking
npm run typecheck

# Run linter across all workspaces
npm run lint

# Run unit tests across all workspaces
npm run test

# Build all applications and packages for production
npm run build

# Format codebase with Prettier
npm run format

# Prisma commands
npm run db:generate    # Generate Prisma Client
npm run db:migrate     # Execute database migrations
npm run db:studio      # Open Prisma Studio GUI
```

---

## 5. Backend Module Structure

Every NestJS domain module follows a consistent, scalable layout:

```
<module>/
├── <module>.module.ts
├── <module>.controller.ts
├── <module>.service.ts
├── dto/
├── entities/
└── tests/
```
