# AyurSetu Coding Standards & Engineering Conventions

**Version:** 1.0.0  
**Effective Date:** October 2026  
**Target Applications:** `apps/web`, `apps/admin`, `apps/api`, `packages/*`  

---

## 1. Core Principles

1. **Strict TypeScript Everywhere:** No `any` or implicit types. All types must be defined in `@ayursetu/types` or locally if strictly private.
2. **Modular Separation:** Business logic resides exclusively in backend services or shared pure domain utilities. Frontend components are purely presentational or state-orchestrating.
3. **Immutability & Pure Functions:** Prefer immutable data patterns and pure utility functions.
4. **Consistency over Novelty:** Follow the established project conventions for naming, directory layouts, and design patterns.

---

## 2. TypeScript Standards

* **Strictness:** `strict: true` is enforced across all `tsconfig.json` files.
* **No Type Assertions without Validation:** Avoid `as UnknownType`. Use type guards, Zod schemas, or `class-validator` validation pipes.
* **Explicit Function Return Types:** All public methods, service methods, and API controllers must explicitly declare return types:
  ```typescript
  // Preferred
  async findById(id: string): Promise<ProductResponseDto> { ... }
  ```
* **Naming Conventions:**
  * **Interfaces / Types:** PascalCase (`UserSession`, `CreateOrderDto`). Do not prefix interfaces with `I`.
  * **Enums:** PascalCase name, SCREAMING_SNAKE_CASE keys and values:
    ```typescript
    export enum CaseStatus {
      DRAFT = 'DRAFT',
      SUBMITTED = 'SUBMITTED',
      UNDER_REVIEW = 'UNDER_REVIEW',
    }
    ```
  * **Variables & Functions:** camelCase (`calculateTotalPrice`, `isVerified`).
  * **Constants:** SCREAMING_SNAKE_CASE (`DEFAULT_PAGE_SIZE`, `MAX_FILE_SIZE_BYTES`).

---

## 3. NestJS Backend Standards

* **Layered Architecture:** Follow the strict unidirectional flow:
  ```
  HTTP Request -> Controller -> Service -> PrismaService -> PostgreSQL
  ```
* **Controllers:**
  * Must remain thin. No business logic, calculation, or direct DB queries inside controllers.
  * Use explicit decorators: `@Controller('products')`, `@Get(':id')`, `@Post()`.
  * Every endpoint must have complete Swagger decorators (`@ApiOperation`, `@ApiResponse`, `@ApiParam`).
* **Services:**
  * Encapsulate all domain business rules.
  * Must be injectable (`@Injectable()`).
  * Throw standard NestJS HTTP exceptions (`NotFoundException`, `BadRequestException`, `ForbiddenException`).
* **Data Transfer Objects (DTOs):**
  * Use `class-validator` and `class-transformer` annotations for all inputs.
  * Separate DTOs for creation and mutation (`CreateProductDto`, `UpdateProductDto`).
* **Modules:**
  * Every feature domain has its own module (`ProductsModule`, `RegulatoryModule`).
  * Export only what other modules need.

---

## 4. Next.js 16+ & React Frontend Standards

* **App Router Structure:**
  * Place layouts in `layout.tsx`, pages in `page.tsx`, error handling in `error.tsx`, loading skeletons in `loading.tsx`.
* **Server Components by Default:**
  * Keep components as React Server Components (RSC) unless interactive behavior, browser APIs, or React state hooks are required.
  * Use `'use client'` directive only at the leaf level for interactive elements (e.g. forms, dropdowns, modal triggers).
* **Styling with Tailwind CSS 4:**
  * Use semantic utility classes. Avoid inline style attributes (`style={{...}}`).
  * Use `cn()` utility from `@ayursetu/ui` for conditional class concatenation.
  * Respect responsive breakpoints (`sm:`, `md:`, `lg:`, `xl:`).
* **Forms & Validation:**
  * Use `react-hook-form` integrated with `@hookform/resolvers/zod` and schemas from `@ayursetu/validations`.
  * Display inline validation errors clearly underneath fields.

---

## 5. Linting & Formatting

* Run `npm run lint` (ESLint 9 Flat Config) before committing. Zero errors and zero warnings allowed.
* Run `npm run format` (Prettier) to maintain consistent code formatting across the repository.
* Do not disable ESLint rules inline without clear architectural justification and team review.

---

## 6. Git & Commit Guidelines

* **Conventional Commits:**
  * `feat(auth): implement google oauth login`
  * `fix(orders): correct tax calculation on wholesale orders`
  * `docs(roadmap): update phase 4 database schema specifications`
  * `refactor(ui): extract reusable stat card component`
  * `test(api): add controller unit tests for regulatory module`
* **Branch Strategy:**
  * `feature/AYU-XXX-short-title`
  * `bugfix/AYU-XXX-short-title`
