# AYU-ADM-006 – Seller Verification Queue & Entity Review Desk UI

**Phase:** Phase 15 – Admin Operations & Platform Management  
**Task ID:** `AYU-ADM-006`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Verification queue in apps/admin/src/features/verifications/  

---

## 1. Executive Summary & Objective

Build the administrative review queue for evaluating manufacturer and distributor onboarding dossiers (Level 1-3).

This task is part of **Phase 15 (Admin Operations & Platform Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-VRF-004`
* `AYU-VRF-006`

### Downstream Dependents:
* Subsequent tasks in Phase 15 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ADM-006-01` | Implement SellerVerificationQueue displaying pending organizations sorted by SLA | `FRONTEND` | Implementation, interface wiring, and validation of implement sellerverificationqueue displaying pending organizations sorted by sla. |
| `AYU-ADM-006-02` | Display NSDL PAN and GSTIN automated validation status badges (Match Confirmed / Discrepancy) | `FRONTEND` | Implementation, interface wiring, and validation of display nsdl pan and gstin automated validation status badges (match confirmed / discrepancy). |
| `AYU-ADM-006-03` | Display side-by-side Form 25D manufacturing licence PDF viewer with premise address verification | `FRONTEND` | Implementation, interface wiring, and validation of display side-by-side form 25d manufacturing licence pdf viewer with premise address verification. |
| `AYU-ADM-006-04` | Implement GrantVerifiedBadge modal updating organization status to VERIFIED and level to 3 | `FRONTEND` | Implementation, interface wiring, and validation of implement grantverifiedbadge modal updating organization status to verified and level to 3. |
| `AYU-ADM-006-05` | Implement DeficiencyNotice modal allowing selection of deficient items (e.g. "Illegible license copy") | `FRONTEND` | Implementation, interface wiring, and validation of implement deficiencynotice modal allowing selection of deficient items (e.g. "illegible license copy"). |
| `AYU-ADM-006-06` | Write Playwright tests verifying seller verification approval and deficiency workflows | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying seller verification approval and deficiency workflows. |

### Subtask Implementation Deep Dive:
#### `AYU-ADM-006-01`: Implement SellerVerificationQueue displaying pending organizations sorted by SLA
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement sellerverificationqueue displaying pending organizations sorted by sla within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-006-02`: Display NSDL PAN and GSTIN automated validation status badges (Match Confirmed / Discrepancy)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display nsdl pan and gstin automated validation status badges (match confirmed / discrepancy) within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-006-03`: Display side-by-side Form 25D manufacturing licence PDF viewer with premise address verification
- **Area:** `FRONTEND`
- **Objective:** Implement and verify display side-by-side form 25d manufacturing licence pdf viewer with premise address verification within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-006-04`: Implement GrantVerifiedBadge modal updating organization status to VERIFIED and level to 3
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement grantverifiedbadge modal updating organization status to verified and level to 3 within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-006-05`: Implement DeficiencyNotice modal allowing selection of deficient items (e.g. "Illegible license copy")
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement deficiencynotice modal allowing selection of deficient items (e.g. "illegible license copy") within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-006-06`: Write Playwright tests verifying seller verification approval and deficiency workflows
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying seller verification approval and deficiency workflows within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/verifications/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Verification desk provides side-by-side entity inspection tools
- [ ] Approvals award the Verified Seller Badge; rejections dispatch deficiency memos
- [ ] `AYU-ADM-006-01`: Implement SellerVerificationQueue displaying pending organizations sorted by SLA fully implemented and verified
- [ ] `AYU-ADM-006-02`: Display NSDL PAN and GSTIN automated validation status badges (Match Confirmed / Discrepancy) fully implemented and verified
- [ ] `AYU-ADM-006-03`: Display side-by-side Form 25D manufacturing licence PDF viewer with premise address verification fully implemented and verified
- [ ] `AYU-ADM-006-04`: Implement GrantVerifiedBadge modal updating organization status to VERIFIED and level to 3 fully implemented and verified
- [ ] `AYU-ADM-006-05`: Implement DeficiencyNotice modal allowing selection of deficient items (e.g. "Illegible license copy") fully implemented and verified
- [ ] `AYU-ADM-006-06`: Write Playwright tests verifying seller verification approval and deficiency workflows fully implemented and verified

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
