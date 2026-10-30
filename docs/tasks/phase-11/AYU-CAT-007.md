# AYU-CAT-007 – Inventory Tracking & Multi-Warehouse Stock Management

**Phase:** Phase 11 – Product Catalogue & Verification  
**Task ID:** `AYU-CAT-007`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Inventory module in apps/api/src/modules/inventory/  

---

## 1. Executive Summary & Objective

Implement real-time stock tracking, multi-warehouse allocations, low-stock threshold alerts, and inventory adjustments.

This task is part of **Phase 11 (Product Catalogue & Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-CAT-002`

### Downstream Dependents:
* Subsequent tasks in Phase 11 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-CAT-007-01` | Implement InventoryService managing stock deductions, additions, and transfers across warehouses | `BACKEND` | Implementation, interface wiring, and validation of implement inventoryservice managing stock deductions, additions, and transfers across warehouses. |
| `AYU-CAT-007-02` | Enforce atomic stock updates using PostgreSQL UPDATE ... WHERE stock >= requestedQty | `BACKEND` | Implementation, interface wiring, and validation of enforce atomic stock updates using postgresql update ... where stock >= requestedqty. |
| `AYU-CAT-007-03` | Implement low-stock alert triggers when inventory falls below reorder point (e.g. < 50 units) | `BACKEND` | Implementation, interface wiring, and validation of implement low-stock alert triggers when inventory falls below reorder point (e.g. < 50 units). |
| `AYU-CAT-007-04` | Build seller InventoryDashboard in apps/web showing SKU stock levels, reserved quantities, and reorder alerts | `FRONTEND` | Implementation, interface wiring, and validation of build seller inventorydashboard in apps/web showing sku stock levels, reserved quantities, and reorder alerts. |
| `AYU-CAT-007-05` | Write tests simulating concurrent stock adjustments asserting zero negative inventory occurrences | `TESTING` | Implementation, interface wiring, and validation of write tests simulating concurrent stock adjustments asserting zero negative inventory occurrences. |

### Subtask Implementation Deep Dive:
#### `AYU-CAT-007-01`: Implement InventoryService managing stock deductions, additions, and transfers across warehouses
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement inventoryservice managing stock deductions, additions, and transfers across warehouses within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-007-02`: Enforce atomic stock updates using PostgreSQL UPDATE ... WHERE stock >= requestedQty
- **Area:** `BACKEND`
- **Objective:** Implement and verify enforce atomic stock updates using postgresql update ... where stock >= requestedqty within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-007-03`: Implement low-stock alert triggers when inventory falls below reorder point (e.g. < 50 units)
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement low-stock alert triggers when inventory falls below reorder point (e.g. < 50 units) within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-007-04`: Build seller InventoryDashboard in apps/web showing SKU stock levels, reserved quantities, and reorder alerts
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build seller inventorydashboard in apps/web showing sku stock levels, reserved quantities, and reorder alerts within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-007-05`: Write tests simulating concurrent stock adjustments asserting zero negative inventory occurrences
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests simulating concurrent stock adjustments asserting zero negative inventory occurrences within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/inventory/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Real-time stock tracked accurately with atomic database deductions
- [ ] Low-stock warnings alert sellers before inventory is depleted
- [ ] `AYU-CAT-007-01`: Implement InventoryService managing stock deductions, additions, and transfers across warehouses fully implemented and verified
- [ ] `AYU-CAT-007-02`: Enforce atomic stock updates using PostgreSQL UPDATE ... WHERE stock >= requestedQty fully implemented and verified
- [ ] `AYU-CAT-007-03`: Implement low-stock alert triggers when inventory falls below reorder point (e.g. < 50 units) fully implemented and verified
- [ ] `AYU-CAT-007-04`: Build seller InventoryDashboard in apps/web showing SKU stock levels, reserved quantities, and reorder alerts fully implemented and verified
- [ ] `AYU-CAT-007-05`: Write tests simulating concurrent stock adjustments asserting zero negative inventory occurrences fully implemented and verified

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
