# AYU-B2B-005 – Manufacturer Bidding & Quotation Submission Desk UI

**Phase:** Phase 13 – B2B Wholesale & RFQ  
**Task ID:** `AYU-B2B-005`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Bidding desk in apps/admin/src/features/b2b/ManufacturerBidding.tsx  

---

## 1. Executive Summary & Objective

Build the bidding workspace in seller console for manufacturers to review tenders, input unit rates, lead times, and terms.

This task is part of **Phase 13 (B2B Wholesale & RFQ)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-B2B-004`
* `AYU-FE-002`

### Downstream Dependents:
* Subsequent tasks in Phase 13 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-B2B-005-01` | Implement RFQInboxTable showing open tenders matching manufacturer license categories | `FRONTEND` | Implementation, interface wiring, and validation of implement rfqinboxtable showing open tenders matching manufacturer license categories. |
| `AYU-B2B-005-02` | Build RFQBidModal allowing manufacturer to input proposed unit rate, batch lead time (days), and validity | `FRONTEND` | Implementation, interface wiring, and validation of build rfqbidmodal allowing manufacturer to input proposed unit rate, batch lead time (days), and validity. |
| `AYU-B2B-005-03` | Support payment terms selection (e.g. 30% Advance, 70% against BL/Dispatch; 100% LC) | `FRONTEND` | Implementation, interface wiring, and validation of support payment terms selection (e.g. 30% advance, 70% against bl/dispatch; 100% lc). |
| `AYU-B2B-005-04` | Implement POST /b2b/rfq/:id/quote persisting formal quotation and transitioning quote status to SUBMITTED | `BACKEND` | Implementation, interface wiring, and validation of implement post /b2b/rfq/:id/quote persisting formal quotation and transitioning quote status to submitted. |
| `AYU-B2B-005-05` | Alert buyer via portal notification and email when new supplier quotation arrives | `BACKEND` | Implementation, interface wiring, and validation of alert buyer via portal notification and email when new supplier quotation arrives. |
| `AYU-B2B-005-06` | Write Playwright tests verifying bidding flow and quote submission | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying bidding flow and quote submission. |

### Subtask Implementation Deep Dive:
#### `AYU-B2B-005-01`: Implement RFQInboxTable showing open tenders matching manufacturer license categories
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement rfqinboxtable showing open tenders matching manufacturer license categories within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-005-02`: Build RFQBidModal allowing manufacturer to input proposed unit rate, batch lead time (days), and validity
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build rfqbidmodal allowing manufacturer to input proposed unit rate, batch lead time (days), and validity within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-005-03`: Support payment terms selection (e.g. 30% Advance, 70% against BL/Dispatch; 100% LC)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify support payment terms selection (e.g. 30% advance, 70% against bl/dispatch; 100% lc) within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-005-04`: Implement POST /b2b/rfq/:id/quote persisting formal quotation and transitioning quote status to SUBMITTED
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement post /b2b/rfq/:id/quote persisting formal quotation and transitioning quote status to submitted within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-005-05`: Alert buyer via portal notification and email when new supplier quotation arrives
- **Area:** `BACKEND`
- **Objective:** Implement and verify alert buyer via portal notification and email when new supplier quotation arrives within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-005-06`: Write Playwright tests verifying bidding flow and quote submission
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying bidding flow and quote submission within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/b2b/ManufacturerBidding.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Manufacturers have dedicated bidding workspace to review volume requests and submit formal quotations
- [ ] Buyers alerted immediately when quotes arrive
- [ ] `AYU-B2B-005-01`: Implement RFQInboxTable showing open tenders matching manufacturer license categories fully implemented and verified
- [ ] `AYU-B2B-005-02`: Build RFQBidModal allowing manufacturer to input proposed unit rate, batch lead time (days), and validity fully implemented and verified
- [ ] `AYU-B2B-005-03`: Support payment terms selection (e.g. 30% Advance, 70% against BL/Dispatch; 100% LC) fully implemented and verified
- [ ] `AYU-B2B-005-04`: Implement POST /b2b/rfq/:id/quote persisting formal quotation and transitioning quote status to SUBMITTED fully implemented and verified
- [ ] `AYU-B2B-005-05`: Alert buyer via portal notification and email when new supplier quotation arrives fully implemented and verified
- [ ] `AYU-B2B-005-06`: Write Playwright tests verifying bidding flow and quote submission fully implemented and verified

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
