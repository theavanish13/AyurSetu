# AYU-B2B-001 – Wholesale Catalog Gating & Verification Check

**Phase:** Phase 13 – B2B Wholesale & RFQ  
**Task ID:** `AYU-B2B-001`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Gating guard in apps/api/src/common/guards/wholesale-gating.guard.ts  

---

## 1. Executive Summary & Objective

Implement access gating restricting wholesale pricing, bulk volume tiers, and RFQ tenders to verified businesses.

This task is part of **Phase 13 (B2B Wholesale & RFQ)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-VRF-004`
* `AYU-BE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 13 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-B2B-001-01` | Implement WholesaleGatingGuard asserting caller belongs to organization with verifiedLevel >= 2 and valid GSTIN | `BACKEND` | Implementation, interface wiring, and validation of implement wholesalegatingguard asserting caller belongs to organization with verifiedlevel >= 2 and valid gstin. |
| `AYU-B2B-001-02` | Display retail MSRP to unauthenticated or retail buyers with "Unlock Wholesale Pricing" modal CTA | `FRONTEND` | Implementation, interface wiring, and validation of display retail msrp to unauthenticated or retail buyers with "unlock wholesale pricing" modal cta. |
| `AYU-B2B-001-03` | Build WholesaleOnboardingModal guiding prospective distributors to upload GSTIN and Wholesale Drug Licence | `FRONTEND` | Implementation, interface wiring, and validation of build wholesaleonboardingmodal guiding prospective distributors to upload gstin and wholesale drug licence. |
| `AYU-B2B-001-04` | Provide verified distributor toggle in catalog view displaying wholesale unit rates and standard MOQs | `FRONTEND` | Implementation, interface wiring, and validation of provide verified distributor toggle in catalog view displaying wholesale unit rates and standard moqs. |
| `AYU-B2B-001-05` | Write tests ensuring unverified accounts cannot view wholesale margins or initiate RFQs | `TESTING` | Implementation, interface wiring, and validation of write tests ensuring unverified accounts cannot view wholesale margins or initiate rfqs. |

### Subtask Implementation Deep Dive:
#### `AYU-B2B-001-01`: Implement WholesaleGatingGuard asserting caller belongs to organization with verifiedLevel >= 2 and valid GSTIN
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement wholesalegatingguard asserting caller belongs to organization with verifiedlevel >= 2 and valid gstin within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-001-02`: Display retail MSRP to unauthenticated or retail buyers with "Unlock Wholesale Pricing" modal CTA
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display retail msrp to unauthenticated or retail buyers with "unlock wholesale pricing" modal cta within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-001-03`: Build WholesaleOnboardingModal guiding prospective distributors to upload GSTIN and Wholesale Drug Licence
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build wholesaleonboardingmodal guiding prospective distributors to upload gstin and wholesale drug licence within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-001-04`: Provide verified distributor toggle in catalog view displaying wholesale unit rates and standard MOQs
- **Area:** `FRONTEND`
- **Objective:** Implement and verify provide verified distributor toggle in catalog view displaying wholesale unit rates and standard moqs within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-001-05`: Write tests ensuring unverified accounts cannot view wholesale margins or initiate RFQs
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests ensuring unverified accounts cannot view wholesale margins or initiate rfqs within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/common/guards/wholesale-gating.guard.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Wholesale catalog margins protected behind verified business credentials
- [ ] Unverified users guided smoothly to business onboarding
- [ ] `AYU-B2B-001-01`: Implement WholesaleGatingGuard asserting caller belongs to organization with verifiedLevel >= 2 and valid GSTIN fully implemented and verified
- [ ] `AYU-B2B-001-02`: Display retail MSRP to unauthenticated or retail buyers with "Unlock Wholesale Pricing" modal CTA fully implemented and verified
- [ ] `AYU-B2B-001-03`: Build WholesaleOnboardingModal guiding prospective distributors to upload GSTIN and Wholesale Drug Licence fully implemented and verified
- [ ] `AYU-B2B-001-04`: Provide verified distributor toggle in catalog view displaying wholesale unit rates and standard MOQs fully implemented and verified
- [ ] `AYU-B2B-001-05`: Write tests ensuring unverified accounts cannot view wholesale margins or initiate RFQs fully implemented and verified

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
