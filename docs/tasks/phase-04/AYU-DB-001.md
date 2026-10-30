# AYU-DB-001 – Domain Entity Identification & Data Dictionary

**Phase:** Phase 04 – Database Architecture & Prisma Schema  
**Task ID:** `AYU-DB-001`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Data Architecture & Database Team  
**Primary Deliverables:** Data Dictionary in docs/database/data-dictionary.md  

---

## 1. Executive Summary & Objective

Identify all database entities across Identity, Organizations, Regulatory, Documents, Marketplace, B2B, Orders, and Administration, documenting every column, constraint, and default value.

This task is part of **Phase 04 (Database Architecture & Prisma Schema)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REQ-004`
* `AYU-ARCH-001`

### Downstream Dependents:
* Subsequent tasks in Phase 04 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DB-001-01` | Define Identity & Organization entities (User, Session, Organization, OrganizationMember, Role, Permission) | `DATABASE` | Implementation, interface wiring, and validation of define identity & organization entities (user, session, organization, organizationmember, role, permission). |
| `AYU-DB-001-02` | Define Regulatory entities (RegulatoryService, RegulatoryApplication, RegulatoryCase, CaseActivity, CaseQuotation) | `DATABASE` | Implementation, interface wiring, and validation of define regulatory entities (regulatoryservice, regulatoryapplication, regulatorycase, caseactivity, casequotation). |
| `AYU-DB-001-03` | Define Document Vault entities (Document, DocumentVersion, DocumentAudit, VerificationSubmission) | `DATABASE` | Implementation, interface wiring, and validation of define document vault entities (document, documentversion, documentaudit, verificationsubmission). |
| `AYU-DB-001-04` | Define Product & Marketplace entities (Category, Brand, Product, ProductVariant, BatchCOA, Review, ComparisonTray) | `DATABASE` | Implementation, interface wiring, and validation of define product & marketplace entities (category, brand, product, productvariant, batchcoa, review, comparisontray). |
| `AYU-DB-001-05` | Define B2B & Wholesale entities (WholesalePriceTier, RFQ, RFQItem, SupplierQuote, PurchaseOrder, ProductionMilestone) | `DATABASE` | Implementation, interface wiring, and validation of define b2b & wholesale entities (wholesalepricetier, rfq, rfqitem, supplierquote, purchaseorder, productionmilestone). |
| `AYU-DB-001-06` | Define Commerce & Finance entities (Cart, CartItem, Order, OrderItem, Payment, PayoutSettlement, AuditLog) | `DATABASE` | Implementation, interface wiring, and validation of define commerce & finance entities (cart, cartitem, order, orderitem, payment, payoutsettlement, auditlog). |

### Subtask Implementation Deep Dive:
#### `AYU-DB-001-01`: Define Identity & Organization entities (User, Session, Organization, OrganizationMember, Role, Permission)
- **Area:** `DATABASE`
- **Objective:** Implement and verify define identity & organization entities (user, session, organization, organizationmember, role, permission) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-001-02`: Define Regulatory entities (RegulatoryService, RegulatoryApplication, RegulatoryCase, CaseActivity, CaseQuotation)
- **Area:** `DATABASE`
- **Objective:** Implement and verify define regulatory entities (regulatoryservice, regulatoryapplication, regulatorycase, caseactivity, casequotation) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-001-03`: Define Document Vault entities (Document, DocumentVersion, DocumentAudit, VerificationSubmission)
- **Area:** `DATABASE`
- **Objective:** Implement and verify define document vault entities (document, documentversion, documentaudit, verificationsubmission) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-001-04`: Define Product & Marketplace entities (Category, Brand, Product, ProductVariant, BatchCOA, Review, ComparisonTray)
- **Area:** `DATABASE`
- **Objective:** Implement and verify define product & marketplace entities (category, brand, product, productvariant, batchcoa, review, comparisontray) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-001-05`: Define B2B & Wholesale entities (WholesalePriceTier, RFQ, RFQItem, SupplierQuote, PurchaseOrder, ProductionMilestone)
- **Area:** `DATABASE`
- **Objective:** Implement and verify define b2b & wholesale entities (wholesalepricetier, rfq, rfqitem, supplierquote, purchaseorder, productionmilestone) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-001-06`: Define Commerce & Finance entities (Cart, CartItem, Order, OrderItem, Payment, PayoutSettlement, AuditLog)
- **Area:** `DATABASE`
- **Objective:** Implement and verify define commerce & finance entities (cart, cartitem, order, orderitem, payment, payoutsettlement, auditlog) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/database/data-dictionary.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Complete data dictionary documented with PostgreSQL column types, nullability, unique constraints, and foreign key relations
- [x] All entities aligned with prototype business logic and statutory requirements
- [x] `AYU-DB-001-01`: Define Identity & Organization entities (User, Session, Organization, OrganizationMember, Role, Permission) fully implemented and verified
- [x] `AYU-DB-001-02`: Define Regulatory entities (RegulatoryService, RegulatoryApplication, RegulatoryCase, CaseActivity, CaseQuotation) fully implemented and verified
- [x] `AYU-DB-001-03`: Define Document Vault entities (Document, DocumentVersion, DocumentAudit, VerificationSubmission) fully implemented and verified
- [x] `AYU-DB-001-04`: Define Product & Marketplace entities (Category, Brand, Product, ProductVariant, BatchCOA, Review, ComparisonTray) fully implemented and verified
- [x] `AYU-DB-001-05`: Define B2B & Wholesale entities (WholesalePriceTier, RFQ, RFQItem, SupplierQuote, PurchaseOrder, ProductionMilestone) fully implemented and verified
- [x] `AYU-DB-001-06`: Define Commerce & Finance entities (Cart, CartItem, Order, OrderItem, Payment, PayoutSettlement, AuditLog) fully implemented and verified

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
