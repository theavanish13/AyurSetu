# AYU-TST-003 – Playwright Multi-Persona Browser Journey Suite

**Phase:** Phase 16 – Integration, Testing & Technical Hardening  
**Task ID:** `AYU-TST-003`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Quality Assurance & Automation Team  
**Primary Deliverables:** Playwright test suites in apps/web/e2e/ and apps/admin/e2e/  

---

## 1. Executive Summary & Objective

Build end-to-end browser automation suites validating critical user journeys across all 6 stakeholder personas.

This task is part of **Phase 16 (Integration, Testing & Technical Hardening)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-001`
* `AYU-FE-002`

### Downstream Dependents:
* Subsequent tasks in Phase 16 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-TST-003-01` | Configure Playwright in monorepo with cross-browser matrix (Chromium, Firefox, WebKit) and mobile emulation | `TESTING` | Implementation, interface wiring, and validation of configure playwright in monorepo with cross-browser matrix (chromium, firefox, webkit) and mobile emulation. |
| `AYU-TST-003-02` | Automate Persona 1 (Dr. Vikram Patel): 5-step seller registration wizard and product SKU listing | `TESTING` | Implementation, interface wiring, and validation of automate persona 1 (dr. vikram patel): 5-step seller registration wizard and product sku listing. |
| `AYU-TST-003-03` | Automate Persona 2 (Priya Nair): Regulatory fee estimation, application intake, and milestone tracking | `TESTING` | Implementation, interface wiring, and validation of automate persona 2 (priya nair): regulatory fee estimation, application intake, and milestone tracking. |
| `AYU-TST-003-04` | Automate Persona 3 (Rajesh Gupta): Wholesale catalog browsing, 5× MOQ discount check, and multi-item RFQ tender | `TESTING` | Implementation, interface wiring, and validation of automate persona 3 (rajesh gupta): wholesale catalog browsing, 5× moq discount check, and multi-item rfq tender. |
| `AYU-TST-003-05` | Automate Persona 4 (Ananya Sharma): B2C search, 3-way product comparison, cart reservation, and checkout | `TESTING` | Implementation, interface wiring, and validation of automate persona 4 (ananya sharma): b2c search, 3-way product comparison, cart reservation, and checkout. |
| `AYU-TST-003-06` | Automate Persona 5 & 6 (Admin & Consultant): Verification review desk, dossier drafting, and moderation | `TESTING` | Implementation, interface wiring, and validation of automate persona 5 & 6 (admin & consultant): verification review desk, dossier drafting, and moderation. |

### Subtask Implementation Deep Dive:
#### `AYU-TST-003-01`: Configure Playwright in monorepo with cross-browser matrix (Chromium, Firefox, WebKit) and mobile emulation
- **Area:** `TESTING`
- **Objective:** Implement and verify configure playwright in monorepo with cross-browser matrix (chromium, firefox, webkit) and mobile emulation within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-003-02`: Automate Persona 1 (Dr. Vikram Patel): 5-step seller registration wizard and product SKU listing
- **Area:** `TESTING`
- **Objective:** Implement and verify automate persona 1 (dr. vikram patel): 5-step seller registration wizard and product sku listing within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-003-03`: Automate Persona 2 (Priya Nair): Regulatory fee estimation, application intake, and milestone tracking
- **Area:** `TESTING`
- **Objective:** Implement and verify automate persona 2 (priya nair): regulatory fee estimation, application intake, and milestone tracking within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-003-04`: Automate Persona 3 (Rajesh Gupta): Wholesale catalog browsing, 5× MOQ discount check, and multi-item RFQ tender
- **Area:** `TESTING`
- **Objective:** Implement and verify automate persona 3 (rajesh gupta): wholesale catalog browsing, 5× moq discount check, and multi-item rfq tender within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-003-05`: Automate Persona 4 (Ananya Sharma): B2C search, 3-way product comparison, cart reservation, and checkout
- **Area:** `TESTING`
- **Objective:** Implement and verify automate persona 4 (ananya sharma): b2c search, 3-way product comparison, cart reservation, and checkout within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-TST-003-06`: Automate Persona 5 & 6 (Admin & Consultant): Verification review desk, dossier drafting, and moderation
- **Area:** `TESTING`
- **Objective:** Implement and verify automate persona 5 & 6 (admin & consultant): verification review desk, dossier drafting, and moderation within the Integration, Testing & Technical Hardening domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/e2e/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Complete persona user journeys execute cleanly in headless browser test runs
- [ ] Visual regression and navigation failures captured with screenshots and trace logs
- [ ] `AYU-TST-003-01`: Configure Playwright in monorepo with cross-browser matrix (Chromium, Firefox, WebKit) and mobile emulation fully implemented and verified
- [ ] `AYU-TST-003-02`: Automate Persona 1 (Dr. Vikram Patel): 5-step seller registration wizard and product SKU listing fully implemented and verified
- [ ] `AYU-TST-003-03`: Automate Persona 2 (Priya Nair): Regulatory fee estimation, application intake, and milestone tracking fully implemented and verified
- [ ] `AYU-TST-003-04`: Automate Persona 3 (Rajesh Gupta): Wholesale catalog browsing, 5× MOQ discount check, and multi-item RFQ tender fully implemented and verified
- [ ] `AYU-TST-003-05`: Automate Persona 4 (Ananya Sharma): B2C search, 3-way product comparison, cart reservation, and checkout fully implemented and verified
- [ ] `AYU-TST-003-06`: Automate Persona 5 & 6 (Admin & Consultant): Verification review desk, dossier drafting, and moderation fully implemented and verified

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
