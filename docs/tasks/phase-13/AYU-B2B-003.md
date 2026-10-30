# AYU-B2B-003 – Multi-Item RFQ Builder (st.quote) Tray & Tender Submission

**Phase:** Phase 13 – B2B Wholesale & RFQ  
**Task ID:** `AYU-B2B-003`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** RFQ builder in apps/web/src/features/b2b/components/QuoteTray.tsx  

---

## 1. Executive Summary & Objective

Build the persistent multi-item quote compilation tray (st.quote) and bulk RFQ tender dispatch workflow.

This task is part of **Phase 13 (B2B Wholesale & RFQ)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-B2B-002`
* `AYU-FE-008`

### Downstream Dependents:
* Subsequent tasks in Phase 13 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-B2B-003-01` | Implement useQuoteStore (st.quote) in apps/web allowing users to compile multi-item quote lists | `FRONTEND` | Implementation, interface wiring, and validation of implement usequotestore (st.quote) in apps/web allowing users to compile multi-item quote lists. |
| `AYU-B2B-003-02` | Build QuoteTray drawer displaying compiled items with custom requested quantity and target unit price fields | `FRONTEND` | Implementation, interface wiring, and validation of build quotetray drawer displaying compiled items with custom requested quantity and target unit price fields. |
| `AYU-B2B-003-03` | Implement RFQ tender submission modal with delivery pincode, target delivery date, and payment terms preferences | `FRONTEND` | Implementation, interface wiring, and validation of implement rfq tender submission modal with delivery pincode, target delivery date, and payment terms preferences. |
| `AYU-B2B-003-04` | Implement POST /api/v1/b2b/rfq persisting RFQ tender with generated reference code (e.g. AS-RFQ-2026-0042) | `BACKEND` | Implementation, interface wiring, and validation of implement post /api/v1/b2b/rfq persisting rfq tender with generated reference code (e.g. as-rfq-2026-0042). |
| `AYU-B2B-003-05` | Clear quote tray and display submission success page with tracking link upon successful dispatch | `FRONTEND` | Implementation, interface wiring, and validation of clear quote tray and display submission success page with tracking link upon successful dispatch. |
| `AYU-B2B-003-06` | Write Playwright tests verifying multi-item quote tray compilation and RFQ submission | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying multi-item quote tray compilation and rfq submission. |

### Subtask Implementation Deep Dive:
#### `AYU-B2B-003-01`: Implement useQuoteStore (st.quote) in apps/web allowing users to compile multi-item quote lists
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement usequotestore (st.quote) in apps/web allowing users to compile multi-item quote lists within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-003-02`: Build QuoteTray drawer displaying compiled items with custom requested quantity and target unit price fields
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build quotetray drawer displaying compiled items with custom requested quantity and target unit price fields within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-003-03`: Implement RFQ tender submission modal with delivery pincode, target delivery date, and payment terms preferences
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement rfq tender submission modal with delivery pincode, target delivery date, and payment terms preferences within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-003-04`: Implement POST /api/v1/b2b/rfq persisting RFQ tender with generated reference code (e.g. AS-RFQ-2026-0042)
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement post /api/v1/b2b/rfq persisting rfq tender with generated reference code (e.g. as-rfq-2026-0042) within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-003-05`: Clear quote tray and display submission success page with tracking link upon successful dispatch
- **Area:** `FRONTEND`
- **Objective:** Implement and verify clear quote tray and display submission success page with tracking link upon successful dispatch within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-003-06`: Write Playwright tests verifying multi-item quote tray compilation and RFQ submission
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying multi-item quote tray compilation and rfq submission within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/b2b/components/QuoteTray.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] B2B buyers can compile bespoke multi-item RFQ tenders with custom volume requests
- [ ] Tenders persist with unique tracking reference codes
- [ ] `AYU-B2B-003-01`: Implement useQuoteStore (st.quote) in apps/web allowing users to compile multi-item quote lists fully implemented and verified
- [ ] `AYU-B2B-003-02`: Build QuoteTray drawer displaying compiled items with custom requested quantity and target unit price fields fully implemented and verified
- [ ] `AYU-B2B-003-03`: Implement RFQ tender submission modal with delivery pincode, target delivery date, and payment terms preferences fully implemented and verified
- [ ] `AYU-B2B-003-04`: Implement POST /api/v1/b2b/rfq persisting RFQ tender with generated reference code (e.g. AS-RFQ-2026-0042) fully implemented and verified
- [ ] `AYU-B2B-003-05`: Clear quote tray and display submission success page with tracking link upon successful dispatch fully implemented and verified
- [ ] `AYU-B2B-003-06`: Write Playwright tests verifying multi-item quote tray compilation and RFQ submission fully implemented and verified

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
