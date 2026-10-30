# AYU-DB-002 – Conceptual & Logical Entity-Relationship Diagram (ERD)

**Phase:** Phase 04 – Database Architecture & Prisma Schema  
**Task ID:** `AYU-DB-002`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Data Architecture & Database Team  
**Primary Deliverables:** Unified ERD document in docs/database/entity-relationship-diagram.md  

---

## 1. Executive Summary & Objective

Design the comprehensive ERD illustrating all entities, cardinality (1:1, 1:N, N:M), foreign key paths, and domain boundaries.

This task is part of **Phase 04 (Database Architecture & Prisma Schema)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-001`

### Downstream Dependents:
* Subsequent tasks in Phase 04 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DB-002-01` | Model ERD for Identity, RBAC, and Multi-Tenant Organization tenancy | `DATABASE` | Implementation, interface wiring, and validation of model erd for identity, rbac, and multi-tenant organization tenancy. |
| `AYU-DB-002-02` | Model ERD for Regulatory Consultancy, 10-Stage Case State Machine, and Client Document Vault | `DATABASE` | Implementation, interface wiring, and validation of model erd for regulatory consultancy, 10-stage case state machine, and client document vault. |
| `AYU-DB-002-03` | Model ERD for 8-Category Product Catalogue, Classical Citations, Variants, and Batch COAs | `DATABASE` | Implementation, interface wiring, and validation of model erd for 8-category product catalogue, classical citations, variants, and batch coas. |
| `AYU-DB-002-04` | Model ERD for B2B Wholesale Pricing Tiers, Multi-Item RFQ Builder, and Supplier Quotes | `DATABASE` | Implementation, interface wiring, and validation of model erd for b2b wholesale pricing tiers, multi-item rfq builder, and supplier quotes. |
| `AYU-DB-002-05` | Model ERD for 5-Stage Order Fulfillment, Razorpay Payments, Escrow, and Seller Payouts | `DATABASE` | Implementation, interface wiring, and validation of model erd for 5-stage order fulfillment, razorpay payments, escrow, and seller payouts. |
| `AYU-DB-002-06` | Synthesize unified ERD in Mermaid syntax with domain boundary annotations | `DATABASE` | Implementation, interface wiring, and validation of synthesize unified erd in mermaid syntax with domain boundary annotations. |

### Subtask Implementation Deep Dive:
#### `AYU-DB-002-01`: Model ERD for Identity, RBAC, and Multi-Tenant Organization tenancy
- **Area:** `DATABASE`
- **Objective:** Implement and verify model erd for identity, rbac, and multi-tenant organization tenancy within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-002-02`: Model ERD for Regulatory Consultancy, 10-Stage Case State Machine, and Client Document Vault
- **Area:** `DATABASE`
- **Objective:** Implement and verify model erd for regulatory consultancy, 10-stage case state machine, and client document vault within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-002-03`: Model ERD for 8-Category Product Catalogue, Classical Citations, Variants, and Batch COAs
- **Area:** `DATABASE`
- **Objective:** Implement and verify model erd for 8-category product catalogue, classical citations, variants, and batch coas within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-002-04`: Model ERD for B2B Wholesale Pricing Tiers, Multi-Item RFQ Builder, and Supplier Quotes
- **Area:** `DATABASE`
- **Objective:** Implement and verify model erd for b2b wholesale pricing tiers, multi-item rfq builder, and supplier quotes within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-002-05`: Model ERD for 5-Stage Order Fulfillment, Razorpay Payments, Escrow, and Seller Payouts
- **Area:** `DATABASE`
- **Objective:** Implement and verify model erd for 5-stage order fulfillment, razorpay payments, escrow, and seller payouts within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-002-06`: Synthesize unified ERD in Mermaid syntax with domain boundary annotations
- **Area:** `DATABASE`
- **Objective:** Implement and verify synthesize unified erd in mermaid syntax with domain boundary annotations within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/database/entity-relationship-diagram.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Unified ERD rendered in Mermaid with zero ambiguous cardinality relationships
- [x] Foreign key cascades and deletion constraints explicitly specified
- [x] `AYU-DB-002-01`: Model ERD for Identity, RBAC, and Multi-Tenant Organization tenancy fully implemented and verified
- [x] `AYU-DB-002-02`: Model ERD for Regulatory Consultancy, 10-Stage Case State Machine, and Client Document Vault fully implemented and verified
- [x] `AYU-DB-002-03`: Model ERD for 8-Category Product Catalogue, Classical Citations, Variants, and Batch COAs fully implemented and verified
- [x] `AYU-DB-002-04`: Model ERD for B2B Wholesale Pricing Tiers, Multi-Item RFQ Builder, and Supplier Quotes fully implemented and verified
- [x] `AYU-DB-002-05`: Model ERD for 5-Stage Order Fulfillment, Razorpay Payments, Escrow, and Seller Payouts fully implemented and verified
- [x] `AYU-DB-002-06`: Synthesize unified ERD in Mermaid syntax with domain boundary annotations fully implemented and verified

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
