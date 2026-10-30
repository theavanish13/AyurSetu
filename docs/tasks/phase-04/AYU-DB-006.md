# AYU-DB-006 – B2B Wholesale Pricing, RFQ & Procurement Prisma Models

**Phase:** Phase 04 – Database Architecture & Prisma Schema  
**Task ID:** `AYU-DB-006`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Data Architecture & Database Team  
**Primary Deliverables:** B2B schema additions in apps/api/prisma/schema.prisma  

---

## 1. Executive Summary & Objective

Implement Prisma models for wholesale pricing tiers, 5× MOQ bulk discount calculations, multi-item RFQ tenders, and supplier bids.

This task is part of **Phase 04 (Database Architecture & Prisma Schema)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-005`

### Downstream Dependents:
* Subsequent tasks in Phase 04 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DB-006-01` | Implement WholesalePriceTier model (minQuantity, unitPrice, bulkDiscountPercentage: 8%) | `DATABASE` | Implementation, interface wiring, and validation of implement wholesalepricetier model (minquantity, unitprice, bulkdiscountpercentage: 8%). |
| `AYU-DB-006-02` | Implement RFQ model (referenceNo: AS-RFQ-YYYY-XXXX, buyerOrgId, status, targetDeliveryDate, paymentTerms) | `DATABASE` | Implementation, interface wiring, and validation of implement rfq model (referenceno: as-rfq-yyyy-xxxx, buyerorgid, status, targetdeliverydate, paymentterms). |
| `AYU-DB-006-03` | Implement RFQItem model linking productVariantId, requestedQuantity, targetPrice, and custom packaging specs | `DATABASE` | Implementation, interface wiring, and validation of implement rfqitem model linking productvariantid, requestedquantity, targetprice, and custom packaging specs. |
| `AYU-DB-006-04` | Implement SupplierQuote model (supplierOrgId, rfqId, unitPrice, leadTimeDays, validityDate, status) | `DATABASE` | Implementation, interface wiring, and validation of implement supplierquote model (supplierorgid, rfqid, unitprice, leadtimedays, validitydate, status). |
| `AYU-DB-006-05` | Implement PurchaseOrder model linking accepted quote, formal terms, GST breakup, and digital signature hash | `DATABASE` | Implementation, interface wiring, and validation of implement purchaseorder model linking accepted quote, formal terms, gst breakup, and digital signature hash. |
| `AYU-DB-006-06` | Implement ProductionMilestone model tracking stage (Raw Material, Batching, QC Lab, e-Way Bill, Dispatch) | `DATABASE` | Implementation, interface wiring, and validation of implement productionmilestone model tracking stage (raw material, batching, qc lab, e-way bill, dispatch). |

### Subtask Implementation Deep Dive:
#### `AYU-DB-006-01`: Implement WholesalePriceTier model (minQuantity, unitPrice, bulkDiscountPercentage: 8%)
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement wholesalepricetier model (minquantity, unitprice, bulkdiscountpercentage: 8%) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-006-02`: Implement RFQ model (referenceNo: AS-RFQ-YYYY-XXXX, buyerOrgId, status, targetDeliveryDate, paymentTerms)
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement rfq model (referenceno: as-rfq-yyyy-xxxx, buyerorgid, status, targetdeliverydate, paymentterms) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-006-03`: Implement RFQItem model linking productVariantId, requestedQuantity, targetPrice, and custom packaging specs
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement rfqitem model linking productvariantid, requestedquantity, targetprice, and custom packaging specs within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-006-04`: Implement SupplierQuote model (supplierOrgId, rfqId, unitPrice, leadTimeDays, validityDate, status)
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement supplierquote model (supplierorgid, rfqid, unitprice, leadtimedays, validitydate, status) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-006-05`: Implement PurchaseOrder model linking accepted quote, formal terms, GST breakup, and digital signature hash
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement purchaseorder model linking accepted quote, formal terms, gst breakup, and digital signature hash within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-006-06`: Implement ProductionMilestone model tracking stage (Raw Material, Batching, QC Lab, e-Way Bill, Dispatch)
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement productionmilestone model tracking stage (raw material, batching, qc lab, e-way bill, dispatch) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/prisma/schema.prisma`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Schema models support wholesale tiered discounting and multi-item RFQ cart (st.quote)
- [x] RFQ bidding, evaluation, and Purchase Order generation structures codified
- [x] `AYU-DB-006-01`: Implement WholesalePriceTier model (minQuantity, unitPrice, bulkDiscountPercentage: 8%) fully implemented and verified
- [x] `AYU-DB-006-02`: Implement RFQ model (referenceNo: AS-RFQ-YYYY-XXXX, buyerOrgId, status, targetDeliveryDate, paymentTerms) fully implemented and verified
- [x] `AYU-DB-006-03`: Implement RFQItem model linking productVariantId, requestedQuantity, targetPrice, and custom packaging specs fully implemented and verified
- [x] `AYU-DB-006-04`: Implement SupplierQuote model (supplierOrgId, rfqId, unitPrice, leadTimeDays, validityDate, status) fully implemented and verified
- [x] `AYU-DB-006-05`: Implement PurchaseOrder model linking accepted quote, formal terms, GST breakup, and digital signature hash fully implemented and verified
- [x] `AYU-DB-006-06`: Implement ProductionMilestone model tracking stage (Raw Material, Batching, QC Lab, e-Way Bill, Dispatch) fully implemented and verified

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
