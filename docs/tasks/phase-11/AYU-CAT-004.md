# AYU-CAT-004 – Batch Certificate of Analysis (COA) Management

**Phase:** Phase 11 – Product Catalogue & Verification  
**Task ID:** `AYU-CAT-004`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Batch COA module in apps/api/src/modules/products/coa.service.ts  

---

## 1. Executive Summary & Objective

Implement batch COA document management linking laboratory test reports (heavy metals, microbes, pesticides) to product batches.

This task is part of **Phase 11 (Product Catalogue & Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-CAT-002`
* `AYU-DOC-002`

### Downstream Dependents:
* Subsequent tasks in Phase 11 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-CAT-004-01` | Implement BatchCOA entity tracking batchNumber, mfgDate, expDate, labName, nablAccreditationNo, and testResults | `BACKEND` | Implementation, interface wiring, and validation of implement batchcoa entity tracking batchnumber, mfgdate, expdate, labname, nablaccreditationno, and testresults. |
| `AYU-CAT-004-02` | Provide presigned S3 upload for NABL laboratory test report PDFs | `BACKEND` | Implementation, interface wiring, and validation of provide presigned s3 upload for nabl laboratory test report pdfs. |
| `AYU-CAT-004-03` | Implement batch search endpoint allowing customers to verify test reports by batch number | `BACKEND` | Implementation, interface wiring, and validation of implement batch search endpoint allowing customers to verify test reports by batch number. |
| `AYU-CAT-004-04` | Build BatchCOAViewer component in PDP displaying heavy metal limits (Lead, Arsenic, Cadmium, Mercury) | `FRONTEND` | Implementation, interface wiring, and validation of build batchcoaviewer component in pdp displaying heavy metal limits (lead, arsenic, cadmium, mercury). |
| `AYU-CAT-004-05` | Write tests validating batch date logic (expDate must be strictly after mfgDate) | `TESTING` | Implementation, interface wiring, and validation of write tests validating batch date logic (expdate must be strictly after mfgdate). |

### Subtask Implementation Deep Dive:
#### `AYU-CAT-004-01`: Implement BatchCOA entity tracking batchNumber, mfgDate, expDate, labName, nablAccreditationNo, and testResults
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement batchcoa entity tracking batchnumber, mfgdate, expdate, labname, nablaccreditationno, and testresults within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-004-02`: Provide presigned S3 upload for NABL laboratory test report PDFs
- **Area:** `BACKEND`
- **Objective:** Implement and verify provide presigned s3 upload for nabl laboratory test report pdfs within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-004-03`: Implement batch search endpoint allowing customers to verify test reports by batch number
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement batch search endpoint allowing customers to verify test reports by batch number within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-004-04`: Build BatchCOAViewer component in PDP displaying heavy metal limits (Lead, Arsenic, Cadmium, Mercury)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build batchcoaviewer component in pdp displaying heavy metal limits (lead, arsenic, cadmium, mercury) within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-004-05`: Write tests validating batch date logic (expDate must be strictly after mfgDate)
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests validating batch date logic (expdate must be strictly after mfgdate) within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/products/coa.service.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Batch COAs link lab certificates to specific manufacturing runs
- [ ] Customers can inspect heavy metal lab test reports directly from PDP
- [ ] `AYU-CAT-004-01`: Implement BatchCOA entity tracking batchNumber, mfgDate, expDate, labName, nablAccreditationNo, and testResults fully implemented and verified
- [ ] `AYU-CAT-004-02`: Provide presigned S3 upload for NABL laboratory test report PDFs fully implemented and verified
- [ ] `AYU-CAT-004-03`: Implement batch search endpoint allowing customers to verify test reports by batch number fully implemented and verified
- [ ] `AYU-CAT-004-04`: Build BatchCOAViewer component in PDP displaying heavy metal limits (Lead, Arsenic, Cadmium, Mercury) fully implemented and verified
- [ ] `AYU-CAT-004-05`: Write tests validating batch date logic (expDate must be strictly after mfgDate) fully implemented and verified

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
