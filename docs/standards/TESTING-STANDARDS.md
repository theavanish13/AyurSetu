# AyurSetu Testing Standards & Quality Assurance Guidelines

**Version:** 1.0.0  
**Effective Date:** October 2026  
**Scope:** Backend (Jest/Supertest), Frontend (React Testing Library), Shared Packages  

---

## 1. Testing Pyramid

AyurSetu follows a strict testing pyramid:

1. **Unit Tests (60%):** Test isolated services, utility functions, validation schemas, and domain state reducers. Fast execution (< 50ms per test).
2. **Integration Tests (30%):** Test NestJS controller endpoints with mocked services, and database service queries against a real PostgreSQL test database.
3. **End-to-End (E2E) Tests (10%):** Test critical user journeys (Registration, Regulatory Application Submission, RFQ to Order, Admin Verification Approval).

---

## 2. Backend Testing Rules

* **Test Location:** Co-located in `tests/` or `__tests__/` alongside the module files:
  * Controller test: `apps/api/src/modules/products/tests/products.controller.spec.ts`
  * Service test: `apps/api/src/modules/products/tests/products.service.spec.ts`
* **Mocking:**
  * Unit tests must mock `PrismaService` using `jest-mock-extended` or custom mock providers.
  * Integration tests must test the entire NestJS dependency injection container and pipe transformations.
* **Coverage Target:** Minimum **80% statement coverage** on all business services in `apps/api/src/modules/**`.

---

## 3. Frontend Testing Rules

* **Framework:** React Testing Library + Jest / Vitest.
* **User-Centric Testing:** Test component behavior from the user's perspective (screen labels, button clicks, form submissions) rather than internal state details.
* **Mocking API Calls:** Use Mock Service Worker (MSW) or mocked API client adapters. Never make live network calls in frontend unit tests.

---

## 4. Shared Packages Testing

* `packages/validations`: 100% test coverage for Zod schemas verifying valid inputs and edge-case invalid inputs.
* `packages/utils`: 100% test coverage for currency, date, formulation calculations, and string sanitization utilities.

---

## 5. CI Pipeline Enforcement

Every GitHub Actions CI run verifies:
```bash
npm run typecheck # 0 TypeScript errors
npm run lint      # 0 ESLint errors/warnings
npm run test      # 100% passing tests
npm run build     # Clean production builds of all apps and packages
```
