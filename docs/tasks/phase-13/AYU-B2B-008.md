# AYU-B2B-008 – B2B Production & Dispatch Milestones Tracking

**Phase:** Phase 13 – B2B Wholesale & RFQ  
**Task ID:** `AYU-B2B-008`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Milestones in apps/web/src/features/b2b/ProductionTracker.tsx  

---

## 1. Executive Summary & Objective

Implement milestone state tracking for custom manufacturing runs from raw material staging to dispatch and delivery.

This task is part of **Phase 13 (B2B Wholesale & RFQ)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-B2B-007`

### Downstream Dependents:
* Subsequent tasks in Phase 13 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-B2B-008-01` | Codify production stages: PO_ACCEPTED -> ADVANCE_DEPOSITED -> PRODUCTION_STARTED -> QC_TESTED -> DISPATCH_READY -> DELIVERED | `BACKEND` | Implementation, interface wiring, and validation of codify production stages: po_accepted -> advance_deposited -> production_started -> qc_tested -> dispatch_ready -> delivered. |
| `AYU-B2B-008-02` | Build milestone update controls in seller console allowing production managers to log progress | `FRONTEND` | Implementation, interface wiring, and validation of build milestone update controls in seller console allowing production managers to log progress. |
| `AYU-B2B-008-03` | Mandate laboratory test COA upload before advancing to DISPATCH_READY | `BACKEND` | Implementation, interface wiring, and validation of mandate laboratory test coa upload before advancing to dispatch_ready. |
| `AYU-B2B-008-04` | Implement e-Way bill and packing list attachment uploader | `FRONTEND` | Implementation, interface wiring, and validation of implement e-way bill and packing list attachment uploader. |
| `AYU-B2B-008-05` | Build buyer production timeline dashboard showing live manufacturing status and dispatch dates | `FRONTEND` | Implementation, interface wiring, and validation of build buyer production timeline dashboard showing live manufacturing status and dispatch dates. |

### Subtask Implementation Deep Dive:
#### `AYU-B2B-008-01`: Codify production stages: PO_ACCEPTED -> ADVANCE_DEPOSITED -> PRODUCTION_STARTED -> QC_TESTED -> DISPATCH_READY -> DELIVERED
- **Area:** `BACKEND`
- **Objective:** Implement and verify codify production stages: po_accepted -> advance_deposited -> production_started -> qc_tested -> dispatch_ready -> delivered within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-008-02`: Build milestone update controls in seller console allowing production managers to log progress
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build milestone update controls in seller console allowing production managers to log progress within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-008-03`: Mandate laboratory test COA upload before advancing to DISPATCH_READY
- **Area:** `BACKEND`
- **Objective:** Implement and verify mandate laboratory test coa upload before advancing to dispatch_ready within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-008-04`: Implement e-Way bill and packing list attachment uploader
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement e-way bill and packing list attachment uploader within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-008-05`: Build buyer production timeline dashboard showing live manufacturing status and dispatch dates
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build buyer production timeline dashboard showing live manufacturing status and dispatch dates within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/b2b/ProductionTracker.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Milestone tracking provides complete visibility into custom production batches
- [ ] Quality lab COA and e-Way bill mandatory prior to dispatch
- [ ] `AYU-B2B-008-01`: Codify production stages: PO_ACCEPTED -> ADVANCE_DEPOSITED -> PRODUCTION_STARTED -> QC_TESTED -> DISPATCH_READY -> DELIVERED fully implemented and verified
- [ ] `AYU-B2B-008-02`: Build milestone update controls in seller console allowing production managers to log progress fully implemented and verified
- [ ] `AYU-B2B-008-03`: Mandate laboratory test COA upload before advancing to DISPATCH_READY fully implemented and verified
- [ ] `AYU-B2B-008-04`: Implement e-Way bill and packing list attachment uploader fully implemented and verified
- [ ] `AYU-B2B-008-05`: Build buyer production timeline dashboard showing live manufacturing status and dispatch dates fully implemented and verified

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
