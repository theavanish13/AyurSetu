# AYU-ORD-006 – Automated GST Invoicing & Tax Breakdown Engine

**Phase:** Phase 14 – Orders, Payments & Commerce  
**Task ID:** `AYU-ORD-006`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Invoice service in apps/api/src/modules/orders/invoice.service.ts  

---

## 1. Executive Summary & Objective

Implement automated tax invoice generation producing compliant GST invoices with HSN codes, SGST/CGST/IGST breakdown, and QR codes.

This task is part of **Phase 14 (Orders, Payments & Commerce)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-001`

### Downstream Dependents:
* Subsequent tasks in Phase 14 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ORD-006-01` | Implement GSTCalculationService determining intra-state (CGST + SGST) vs inter-state (IGST) tax rules | `BACKEND` | Implementation, interface wiring, and validation of implement gstcalculationservice determining intra-state (cgst + sgst) vs inter-state (igst) tax rules. |
| `AYU-ORD-006-02` | Generate consecutive statutory invoice numbers (e.g. AS-INV-2026-00892) per financial year | `BACKEND` | Implementation, interface wiring, and validation of generate consecutive statutory invoice numbers (e.g. as-inv-2026-00892) per financial year. |
| `AYU-ORD-006-03` | Implement PDF invoice generation worker using PDFKit/Puppeteer with seller and buyer GSTIN details | `BACKEND` | Implementation, interface wiring, and validation of implement pdf invoice generation worker using pdfkit/puppeteer with seller and buyer gstin details. |
| `AYU-ORD-006-04` | Store generated invoice PDFs in private S3 bucket and link presigned download URL on order page | `BACKEND` | Implementation, interface wiring, and validation of store generated invoice pdfs in private s3 bucket and link presigned download url on order page. |
| `AYU-ORD-006-05` | Write tests validating GST tax splits across different state destinations | `TESTING` | Implementation, interface wiring, and validation of write tests validating gst tax splits across different state destinations. |

### Subtask Implementation Deep Dive:
#### `AYU-ORD-006-01`: Implement GSTCalculationService determining intra-state (CGST + SGST) vs inter-state (IGST) tax rules
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement gstcalculationservice determining intra-state (cgst + sgst) vs inter-state (igst) tax rules within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-006-02`: Generate consecutive statutory invoice numbers (e.g. AS-INV-2026-00892) per financial year
- **Area:** `BACKEND`
- **Objective:** Implement and verify generate consecutive statutory invoice numbers (e.g. as-inv-2026-00892) per financial year within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-006-03`: Implement PDF invoice generation worker using PDFKit/Puppeteer with seller and buyer GSTIN details
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement pdf invoice generation worker using pdfkit/puppeteer with seller and buyer gstin details within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-006-04`: Store generated invoice PDFs in private S3 bucket and link presigned download URL on order page
- **Area:** `BACKEND`
- **Objective:** Implement and verify store generated invoice pdfs in private s3 bucket and link presigned download url on order page within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-006-05`: Write tests validating GST tax splits across different state destinations
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests validating gst tax splits across different state destinations within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/orders/invoice.service.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Compliant GST tax invoices generated automatically for all completed orders
- [ ] Intra-state vs inter-state tax splits computed accurately
- [ ] `AYU-ORD-006-01`: Implement GSTCalculationService determining intra-state (CGST + SGST) vs inter-state (IGST) tax rules fully implemented and verified
- [ ] `AYU-ORD-006-02`: Generate consecutive statutory invoice numbers (e.g. AS-INV-2026-00892) per financial year fully implemented and verified
- [ ] `AYU-ORD-006-03`: Implement PDF invoice generation worker using PDFKit/Puppeteer with seller and buyer GSTIN details fully implemented and verified
- [ ] `AYU-ORD-006-04`: Store generated invoice PDFs in private S3 bucket and link presigned download URL on order page fully implemented and verified
- [ ] `AYU-ORD-006-05`: Write tests validating GST tax splits across different state destinations fully implemented and verified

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
