# AYU-ROLE-004 – Atomic Permission Registry Specification

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-004`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Atomic Permission Registry in docs/architecture/permissions-registry.md  

---

## 1. Executive Summary & Objective

Catalog atomic permissions across the entire platform in format <domain>:<resource>:<action> covering Identity, Regulatory, Marketplace, Documents, and Administration.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ROLE-002`
* `AYU-ROLE-003`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-004-01` | Catalog atomic permissions for Auth & Organization domains (users, tenants, memberships) | `ARCHITECTURE` | Implementation, interface wiring, and validation of catalog atomic permissions for auth & organization domains (users, tenants, memberships). |
| `AYU-ROLE-004-02` | Catalog atomic permissions for Regulatory & Document domains (cases, services, uploads, reviews) | `ARCHITECTURE` | Implementation, interface wiring, and validation of catalog atomic permissions for regulatory & document domains (cases, services, uploads, reviews). |
| `AYU-ROLE-004-03` | Catalog atomic permissions for Marketplace, Catalog & Inventory (products, variants, stock, cart) | `ARCHITECTURE` | Implementation, interface wiring, and validation of catalog atomic permissions for marketplace, catalog & inventory (products, variants, stock, cart). |
| `AYU-ROLE-004-04` | Catalog atomic permissions for B2B Wholesale, RFQs, Quotes & Orders (rfq, bids, po, payment) | `ARCHITECTURE` | Implementation, interface wiring, and validation of catalog atomic permissions for b2b wholesale, rfqs, quotes & orders (rfq, bids, po, payment). |
| `AYU-ROLE-004-05` | Catalog atomic permissions for Admin Desks, Audit Trail, and System Settings | `ARCHITECTURE` | Implementation, interface wiring, and validation of catalog atomic permissions for admin desks, audit trail, and system settings. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-004-01`: Catalog atomic permissions for Auth & Organization domains (users, tenants, memberships)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify catalog atomic permissions for auth & organization domains (users, tenants, memberships) within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-004-02`: Catalog atomic permissions for Regulatory & Document domains (cases, services, uploads, reviews)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify catalog atomic permissions for regulatory & document domains (cases, services, uploads, reviews) within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-004-03`: Catalog atomic permissions for Marketplace, Catalog & Inventory (products, variants, stock, cart)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify catalog atomic permissions for marketplace, catalog & inventory (products, variants, stock, cart) within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-004-04`: Catalog atomic permissions for B2B Wholesale, RFQs, Quotes & Orders (rfq, bids, po, payment)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify catalog atomic permissions for b2b wholesale, rfqs, quotes & orders (rfq, bids, po, payment) within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-004-05`: Catalog atomic permissions for Admin Desks, Audit Trail, and System Settings
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify catalog atomic permissions for admin desks, audit trail, and system settings within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/permissions-registry.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] All atomic permissions uniquely defined with scope, resource, and action description
- [x] Zero permission naming collisions across domains
- [x] `AYU-ROLE-004-01`: Catalog atomic permissions for Auth & Organization domains (users, tenants, memberships) fully implemented and verified
- [x] `AYU-ROLE-004-02`: Catalog atomic permissions for Regulatory & Document domains (cases, services, uploads, reviews) fully implemented and verified
- [x] `AYU-ROLE-004-03`: Catalog atomic permissions for Marketplace, Catalog & Inventory (products, variants, stock, cart) fully implemented and verified
- [x] `AYU-ROLE-004-04`: Catalog atomic permissions for B2B Wholesale, RFQs, Quotes & Orders (rfq, bids, po, payment) fully implemented and verified
- [x] `AYU-ROLE-004-05`: Catalog atomic permissions for Admin Desks, Audit Trail, and System Settings fully implemented and verified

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
