# AYU-CAT-003 – Schedule E1 Poison Ingredient Automated Check Engine

**Phase:** Phase 11 – Product Catalogue & Verification  
**Task ID:** `AYU-CAT-003`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Compliance engine in apps/api/src/modules/products/schedule-e1.service.ts  

---

## 1. Executive Summary & Objective

Build the automated statutory compliance engine scanning product ingredients against the Drugs & Cosmetics Act Schedule E1 poison list.

This task is part of **Phase 11 (Product Catalogue & Verification)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-CAT-002`

### Downstream Dependents:
* Subsequent tasks in Phase 11 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-CAT-003-01` | Seed complete statutory Schedule E1 poison list (e.g. Aconitum ferox/Vatsanabha, Strychnos nux-vomica/Kuchla, Cannabis sativa/Bhang, Datura metel) | `DATABASE` | Implementation, interface wiring, and validation of seed complete statutory schedule e1 poison list (e.g. aconitum ferox/vatsanabha, strychnos nux-vomica/kuchla, cannabis sativa/bhang, datura metel). |
| `AYU-CAT-003-02` | Implement ScheduleE1CheckerService scanning ingredient botanical and common names during product creation | `BACKEND` | Implementation, interface wiring, and validation of implement schedulee1checkerservice scanning ingredient botanical and common names during product creation. |
| `AYU-CAT-003-03` | Flag products containing Schedule E1 ingredients with isScheduleE1: true and list matching poisonous botanicals | `BACKEND` | Implementation, interface wiring, and validation of flag products containing schedule e1 ingredients with isschedulee1: true and list matching poisonous botanicals. |
| `AYU-CAT-003-04` | Mandate prominent statutory warning label: "Caution: To be taken under medical supervision only" on PDP | `FRONTEND` | Implementation, interface wiring, and validation of mandate prominent statutory warning label: "caution: to be taken under medical supervision only" on pdp. |
| `AYU-CAT-003-05` | Block unmoderated public search indexing of Schedule E1 products until admin compliance clearance | `BACKEND` | Implementation, interface wiring, and validation of block unmoderated public search indexing of schedule e1 products until admin compliance clearance. |
| `AYU-CAT-003-06` | Write unit tests verifying poison detection against single herbs and complex compound formulations | `TESTING` | Implementation, interface wiring, and validation of write unit tests verifying poison detection against single herbs and complex compound formulations. |

### Subtask Implementation Deep Dive:
#### `AYU-CAT-003-01`: Seed complete statutory Schedule E1 poison list (e.g. Aconitum ferox/Vatsanabha, Strychnos nux-vomica/Kuchla, Cannabis sativa/Bhang, Datura metel)
- **Area:** `DATABASE`
- **Objective:** Implement and verify seed complete statutory schedule e1 poison list (e.g. aconitum ferox/vatsanabha, strychnos nux-vomica/kuchla, cannabis sativa/bhang, datura metel) within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-003-02`: Implement ScheduleE1CheckerService scanning ingredient botanical and common names during product creation
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement schedulee1checkerservice scanning ingredient botanical and common names during product creation within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-003-03`: Flag products containing Schedule E1 ingredients with isScheduleE1: true and list matching poisonous botanicals
- **Area:** `BACKEND`
- **Objective:** Implement and verify flag products containing schedule e1 ingredients with isschedulee1: true and list matching poisonous botanicals within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-003-04`: Mandate prominent statutory warning label: "Caution: To be taken under medical supervision only" on PDP
- **Area:** `FRONTEND`
- **Objective:** Implement and verify mandate prominent statutory warning label: "caution: to be taken under medical supervision only" on pdp within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-003-05`: Block unmoderated public search indexing of Schedule E1 products until admin compliance clearance
- **Area:** `BACKEND`
- **Objective:** Implement and verify block unmoderated public search indexing of schedule e1 products until admin compliance clearance within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-CAT-003-06`: Write unit tests verifying poison detection against single herbs and complex compound formulations
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests verifying poison detection against single herbs and complex compound formulations within the Product Catalogue & Verification domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/products/schedule-e1.service.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Schedule E1 poisonous ingredients automatically detected with 100% accuracy
- [ ] Statutory warning labels attached to flagged products
- [ ] `AYU-CAT-003-01`: Seed complete statutory Schedule E1 poison list (e.g. Aconitum ferox/Vatsanabha, Strychnos nux-vomica/Kuchla, Cannabis sativa/Bhang, Datura metel) fully implemented and verified
- [ ] `AYU-CAT-003-02`: Implement ScheduleE1CheckerService scanning ingredient botanical and common names during product creation fully implemented and verified
- [ ] `AYU-CAT-003-03`: Flag products containing Schedule E1 ingredients with isScheduleE1: true and list matching poisonous botanicals fully implemented and verified
- [ ] `AYU-CAT-003-04`: Mandate prominent statutory warning label: "Caution: To be taken under medical supervision only" on PDP fully implemented and verified
- [ ] `AYU-CAT-003-05`: Block unmoderated public search indexing of Schedule E1 products until admin compliance clearance fully implemented and verified
- [ ] `AYU-CAT-003-06`: Write unit tests verifying poison detection against single herbs and complex compound formulations fully implemented and verified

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
