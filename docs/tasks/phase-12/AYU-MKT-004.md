# AYU-MKT-004 – Shopping Cart Service & 15-Minute Redis Inventory Reservation Lock

**Phase:** Phase 12 – Public Marketplace  
**Task ID:** `AYU-MKT-004`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Cart module in apps/api/src/modules/cart/ and apps/web/src/features/cart/  

---

## 1. Executive Summary & Objective

Implement shopping cart operations with atomic stock reservations holding inventory for 15 minutes during checkout.

This task is part of **Phase 12 (Public Marketplace)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-007`
* `AYU-ARCH-009`

### Downstream Dependents:
* Subsequent tasks in Phase 12 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-MKT-004-01` | Implement CartService managing guest and authenticated user carts in Redis and PostgreSQL | `BACKEND` | Implementation, interface wiring, and validation of implement cartservice managing guest and authenticated user carts in redis and postgresql. |
| `AYU-MKT-004-02` | Implement POST /cart/reserve setting distributed lock (Redis Redlock) on SKU quantities with 15-minute TTL | `BACKEND` | Implementation, interface wiring, and validation of implement post /cart/reserve setting distributed lock (redis redlock) on sku quantities with 15-minute ttl. |
| `AYU-MKT-004-03` | Automatically release stock hold if checkout is abandoned or reservation timer expires | `BACKEND` | Implementation, interface wiring, and validation of automatically release stock hold if checkout is abandoned or reservation timer expires. |
| `AYU-MKT-004-04` | Build CartDrawer flyout component with line items, quantity steppers, and active 15:00 countdown timer | `FRONTEND` | Implementation, interface wiring, and validation of build cartdrawer flyout component with line items, quantity steppers, and active 15:00 countdown timer. |
| `AYU-MKT-004-05` | Write tests simulating concurrent cart reservations on limited stock asserting zero overselling | `TESTING` | Implementation, interface wiring, and validation of write tests simulating concurrent cart reservations on limited stock asserting zero overselling. |

### Subtask Implementation Deep Dive:
#### `AYU-MKT-004-01`: Implement CartService managing guest and authenticated user carts in Redis and PostgreSQL
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement cartservice managing guest and authenticated user carts in redis and postgresql within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-004-02`: Implement POST /cart/reserve setting distributed lock (Redis Redlock) on SKU quantities with 15-minute TTL
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement post /cart/reserve setting distributed lock (redis redlock) on sku quantities with 15-minute ttl within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-004-03`: Automatically release stock hold if checkout is abandoned or reservation timer expires
- **Area:** `BACKEND`
- **Objective:** Implement and verify automatically release stock hold if checkout is abandoned or reservation timer expires within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-004-04`: Build CartDrawer flyout component with line items, quantity steppers, and active 15:00 countdown timer
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build cartdrawer flyout component with line items, quantity steppers, and active 15:00 countdown timer within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-MKT-004-05`: Write tests simulating concurrent cart reservations on limited stock asserting zero overselling
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests simulating concurrent cart reservations on limited stock asserting zero overselling within the Public Marketplace domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/cart/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Stock held in Redis for 15 minutes during checkout and released if abandoned
- [ ] Overselling prevented under concurrent add-to-cart spikes
- [ ] `AYU-MKT-004-01`: Implement CartService managing guest and authenticated user carts in Redis and PostgreSQL fully implemented and verified
- [ ] `AYU-MKT-004-02`: Implement POST /cart/reserve setting distributed lock (Redis Redlock) on SKU quantities with 15-minute TTL fully implemented and verified
- [ ] `AYU-MKT-004-03`: Automatically release stock hold if checkout is abandoned or reservation timer expires fully implemented and verified
- [ ] `AYU-MKT-004-04`: Build CartDrawer flyout component with line items, quantity steppers, and active 15:00 countdown timer fully implemented and verified
- [ ] `AYU-MKT-004-05`: Write tests simulating concurrent cart reservations on limited stock asserting zero overselling fully implemented and verified

---

## 7. Quality Assurance & Verification Steps

### Automated Testing:
```bash
# Run unit and integration tests covering this task
npm run test --workspace=apps/api
npm run typecheck
```

### Manual Verification Checklist:
1. Verify that all subtasks are executed and code compiles with zero TypeScript errors (`npm run typecheck`).
2. Verify that unit and integration tests pass cleanly with high test coverage.
3. Verify that all file touchpoints exist and conform to repository standards.
