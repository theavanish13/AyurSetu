# AYU-B2B-006 – Side-by-Side Supplier Quotation Comparison Matrix

**Phase:** Phase 13 – B2B Wholesale & RFQ  
**Task ID:** `AYU-B2B-006`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Quote comparison in apps/web/src/features/b2b/pages/QuoteComparisonPage.tsx  

---

## 1. Executive Summary & Objective

Build the comparative evaluation interface in apps/web allowing buyers to compare bids across price, lead time, GMP, and terms.

This task is part of **Phase 13 (B2B Wholesale & RFQ)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-B2B-005`

### Downstream Dependents:
* Subsequent tasks in Phase 13 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-B2B-006-01` | Implement QuoteComparisonPage displaying side-by-side comparison table of all received bids | `FRONTEND` | Implementation, interface wiring, and validation of implement quotecomparisonpage displaying side-by-side comparison table of all received bids. |
| `AYU-B2B-006-02` | Compare metrics: Offered Unit Rate (highlight lowest), Total Batch Cost, Lead Time Days (highlight fastest) | `FRONTEND` | Implementation, interface wiring, and validation of compare metrics: offered unit rate (highlight lowest), total batch cost, lead time days (highlight fastest). |
| `AYU-B2B-006-03` | Compare facility credibility: Verification Level, Schedule T GMP status, NABL COA guarantee | `FRONTEND` | Implementation, interface wiring, and validation of compare facility credibility: verification level, schedule t gmp status, nabl coa guarantee. |
| `AYU-B2B-006-04` | Implement one-click "Accept This Quotation & Issue Purchase Order" CTA button | `FRONTEND` | Implementation, interface wiring, and validation of implement one-click "accept this quotation & issue purchase order" cta button. |
| `AYU-B2B-006-05` | Automatically reject other competing bids with polite status notification upon winner selection | `BACKEND` | Implementation, interface wiring, and validation of automatically reject other competing bids with polite status notification upon winner selection. |
| `AYU-B2B-006-06` | Write Playwright test verifying bid comparison rendering and quote acceptance | `TESTING` | Implementation, interface wiring, and validation of write playwright test verifying bid comparison rendering and quote acceptance. |

### Subtask Implementation Deep Dive:
#### `AYU-B2B-006-01`: Implement QuoteComparisonPage displaying side-by-side comparison table of all received bids
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement quotecomparisonpage displaying side-by-side comparison table of all received bids within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-006-02`: Compare metrics: Offered Unit Rate (highlight lowest), Total Batch Cost, Lead Time Days (highlight fastest)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify compare metrics: offered unit rate (highlight lowest), total batch cost, lead time days (highlight fastest) within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-006-03`: Compare facility credibility: Verification Level, Schedule T GMP status, NABL COA guarantee
- **Area:** `FRONTEND`
- **Objective:** Implement and verify compare facility credibility: verification level, schedule t gmp status, nabl coa guarantee within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-006-04`: Implement one-click "Accept This Quotation & Issue Purchase Order" CTA button
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement one-click "accept this quotation & issue purchase order" cta button within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-006-05`: Automatically reject other competing bids with polite status notification upon winner selection
- **Area:** `BACKEND`
- **Objective:** Implement and verify automatically reject other competing bids with polite status notification upon winner selection within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-006-06`: Write Playwright test verifying bid comparison rendering and quote acceptance
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright test verifying bid comparison rendering and quote acceptance within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/b2b/pages/QuoteComparisonPage.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Buyers can compare multiple supplier bids side-by-side across all critical procurement parameters
- [ ] Accepting a quotation initiates formal Purchase Order issuance
- [ ] `AYU-B2B-006-01`: Implement QuoteComparisonPage displaying side-by-side comparison table of all received bids fully implemented and verified
- [ ] `AYU-B2B-006-02`: Compare metrics: Offered Unit Rate (highlight lowest), Total Batch Cost, Lead Time Days (highlight fastest) fully implemented and verified
- [ ] `AYU-B2B-006-03`: Compare facility credibility: Verification Level, Schedule T GMP status, NABL COA guarantee fully implemented and verified
- [ ] `AYU-B2B-006-04`: Implement one-click "Accept This Quotation & Issue Purchase Order" CTA button fully implemented and verified
- [ ] `AYU-B2B-006-05`: Automatically reject other competing bids with polite status notification upon winner selection fully implemented and verified
- [ ] `AYU-B2B-006-06`: Write Playwright test verifying bid comparison rendering and quote acceptance fully implemented and verified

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
