# AYU-ROLE-001 – Stakeholder Identification & User Archetype Personas

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-001`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** User Personas & Stakeholder Profiles in docs/architecture/user-personas.md  

---

## 1. Executive Summary & Objective

Document comprehensive profiles, technical proficiencies, motivations, operational constraints, and journeys for all 6 stakeholder groups in the AYUSH ecosystem.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REQ-001`
* `AYU-REQ-002`
* `AYU-REQ-003`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-001-01` | Profile AYUSH Manufacturer Owners, Production Managers, and QC Officers | `DOCUMENTATION` | Implementation, interface wiring, and validation of profile ayush manufacturer owners, production managers, and qc officers. |
| `AYU-ROLE-001-02` | Profile Ayurvedic Brand Owners & Third-Party Contract Marketers | `DOCUMENTATION` | Implementation, interface wiring, and validation of profile ayurvedic brand owners & third-party contract marketers. |
| `AYU-ROLE-001-03` | Profile B2B Wholesalers, Distributors, Stockists, and Pharmacy Buyers | `DOCUMENTATION` | Implementation, interface wiring, and validation of profile b2b wholesalers, distributors, stockists, and pharmacy buyers. |
| `AYU-ROLE-001-04` | Profile Retail Consumers, Ayurvedic Vaidyas, and Wellness Practitioners | `DOCUMENTATION` | Implementation, interface wiring, and validation of profile retail consumers, ayurvedic vaidyas, and wellness practitioners. |
| `AYU-ROLE-001-05` | Profile Regulatory Consultants, Legal Advocates, and Pharmacognosy Specialists | `DOCUMENTATION` | Implementation, interface wiring, and validation of profile regulatory consultants, legal advocates, and pharmacognosy specialists. |
| `AYU-ROLE-001-06` | Profile Platform Super Admins, Verification Officers, and Catalog Moderators | `DOCUMENTATION` | Implementation, interface wiring, and validation of profile platform super admins, verification officers, and catalog moderators. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-001-01`: Profile AYUSH Manufacturer Owners, Production Managers, and QC Officers
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify profile ayush manufacturer owners, production managers, and qc officers within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-001-02`: Profile Ayurvedic Brand Owners & Third-Party Contract Marketers
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify profile ayurvedic brand owners & third-party contract marketers within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-001-03`: Profile B2B Wholesalers, Distributors, Stockists, and Pharmacy Buyers
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify profile b2b wholesalers, distributors, stockists, and pharmacy buyers within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-001-04`: Profile Retail Consumers, Ayurvedic Vaidyas, and Wellness Practitioners
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify profile retail consumers, ayurvedic vaidyas, and wellness practitioners within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-001-05`: Profile Regulatory Consultants, Legal Advocates, and Pharmacognosy Specialists
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify profile regulatory consultants, legal advocates, and pharmacognosy specialists within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-001-06`: Profile Platform Super Admins, Verification Officers, and Catalog Moderators
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify profile platform super admins, verification officers, and catalog moderators within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/user-personas.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] All 6 stakeholder archetypes detailed with operational context and workflow maps
- [x] Pain points and functional expectations clearly linked to system requirements
- [x] `AYU-ROLE-001-01`: Profile AYUSH Manufacturer Owners, Production Managers, and QC Officers fully implemented and verified
- [x] `AYU-ROLE-001-02`: Profile Ayurvedic Brand Owners & Third-Party Contract Marketers fully implemented and verified
- [x] `AYU-ROLE-001-03`: Profile B2B Wholesalers, Distributors, Stockists, and Pharmacy Buyers fully implemented and verified
- [x] `AYU-ROLE-001-04`: Profile Retail Consumers, Ayurvedic Vaidyas, and Wellness Practitioners fully implemented and verified
- [x] `AYU-ROLE-001-05`: Profile Regulatory Consultants, Legal Advocates, and Pharmacognosy Specialists fully implemented and verified
- [x] `AYU-ROLE-001-06`: Profile Platform Super Admins, Verification Officers, and Catalog Moderators fully implemented and verified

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
