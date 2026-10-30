# AYU-REG-003 – 4-Question Interactive Classification Checker

**Phase:** Phase 09 – Regulatory Consultancy Platform  
**Task ID:** `AYU-REG-003`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Classification tool in apps/web/src/features/regulatory/components/ClassificationChecker.tsx  

---

## 1. Executive Summary & Objective

Implement the interactive diagnostic tool guiding users to correct regulatory classification (ASU Drug vs Food/Nutraceutical vs Cosmetic).

This task is part of **Phase 09 (Regulatory Consultancy Platform)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REG-001`

### Downstream Dependents:
* Subsequent tasks in Phase 09 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REG-003-01` | Codify the 4 diagnostic questions from the prototype (Ingestion mode, Therapeutic claims, Classical citation, Extract ratio) | `BACKEND` | Implementation, interface wiring, and validation of codify the 4 diagnostic questions from the prototype (ingestion mode, therapeutic claims, classical citation, extract ratio). |
| `AYU-REG-003-02` | Implement ClassificationRulesEngine evaluating answers and outputting recommended regulatory route | `BACKEND` | Implementation, interface wiring, and validation of implement classificationrulesengine evaluating answers and outputting recommended regulatory route. |
| `AYU-REG-003-03` | Build interactive ClassificationWizard component in apps/web with step-by-step card choices | `FRONTEND` | Implementation, interface wiring, and validation of build interactive classificationwizard component in apps/web with step-by-step card choices. |
| `AYU-REG-003-04` | Display diagnostic outcome card (e.g. "Prescribed Route: ASU Classical Drug under Rule 158B") with statutory notes | `FRONTEND` | Implementation, interface wiring, and validation of display diagnostic outcome card (e.g. "prescribed route: asu classical drug under rule 158b") with statutory notes. |
| `AYU-REG-003-05` | Write tests validating classification outcomes for classical ghritas, patent capsules, and herbal teas | `TESTING` | Implementation, interface wiring, and validation of write tests validating classification outcomes for classical ghritas, patent capsules, and herbal teas. |

### Subtask Implementation Deep Dive:
#### `AYU-REG-003-01`: Codify the 4 diagnostic questions from the prototype (Ingestion mode, Therapeutic claims, Classical citation, Extract ratio)
- **Area:** `BACKEND`
- **Objective:** Implement and verify codify the 4 diagnostic questions from the prototype (ingestion mode, therapeutic claims, classical citation, extract ratio) within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-003-02`: Implement ClassificationRulesEngine evaluating answers and outputting recommended regulatory route
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement classificationrulesengine evaluating answers and outputting recommended regulatory route within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-003-03`: Build interactive ClassificationWizard component in apps/web with step-by-step card choices
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build interactive classificationwizard component in apps/web with step-by-step card choices within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-003-04`: Display diagnostic outcome card (e.g. "Prescribed Route: ASU Classical Drug under Rule 158B") with statutory notes
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display diagnostic outcome card (e.g. "prescribed route: asu classical drug under rule 158b") with statutory notes within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-003-05`: Write tests validating classification outcomes for classical ghritas, patent capsules, and herbal teas
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests validating classification outcomes for classical ghritas, patent capsules, and herbal teas within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/regulatory/components/ClassificationChecker.tsx`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] 4-question wizard accurately classifies Ayurvedic products according to AYUSH and FSSAI statutory definitions
- [ ] Outcome card provides direct application CTA with pre-filled classification data
- [ ] `AYU-REG-003-01`: Codify the 4 diagnostic questions from the prototype (Ingestion mode, Therapeutic claims, Classical citation, Extract ratio) fully implemented and verified
- [ ] `AYU-REG-003-02`: Implement ClassificationRulesEngine evaluating answers and outputting recommended regulatory route fully implemented and verified
- [ ] `AYU-REG-003-03`: Build interactive ClassificationWizard component in apps/web with step-by-step card choices fully implemented and verified
- [ ] `AYU-REG-003-04`: Display diagnostic outcome card (e.g. "Prescribed Route: ASU Classical Drug under Rule 158B") with statutory notes fully implemented and verified
- [ ] `AYU-REG-003-05`: Write tests validating classification outcomes for classical ghritas, patent capsules, and herbal teas fully implemented and verified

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
