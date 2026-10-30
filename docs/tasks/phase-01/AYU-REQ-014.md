# AYU-REQ-014 – MVP Scope Definition & Release Gate Criteria

**Phase:** Phase 01 – Project Requirements & Technical Documentation  
**Task ID:** `AYU-REQ-014`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** MVP Scope & Release Gating Document in docs/requirements/mvp-release-plan.md  

---

## 1. Executive Summary & Objective

Isolate the critical path MVP features required for initial alpha release versus subsequent iterative production milestones.

This task is part of **Phase 01 (Project Requirements & Technical Documentation)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-REQ-007`
* `AYU-REQ-008`
* `AYU-REQ-009`
* `AYU-REQ-010`

### Downstream Dependents:
* Subsequent tasks in Phase 01 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REQ-014-01` | Define Alpha Release (MVP-1) Scope: Core Identity, Tenant Onboarding, Document Vault, Service Application | `DOCUMENTATION` | Implementation, interface wiring, and validation of define alpha release (mvp-1) scope: core identity, tenant onboarding, document vault, service application. |
| `AYU-REQ-014-02` | Define Beta Release (MVP-2) Scope: Product Catalogue, Moderation Desk, Faceted Search, B2B RFQ & Bidding | `DOCUMENTATION` | Implementation, interface wiring, and validation of define beta release (mvp-2) scope: product catalogue, moderation desk, faceted search, b2b rfq & bidding. |
| `AYU-REQ-014-03` | Define Commercial Release (MVP-3) Scope: Checkout, GST Invoicing, Payments, Order Lifecycle, Full Admin Console | `DOCUMENTATION` | Implementation, interface wiring, and validation of define commercial release (mvp-3) scope: checkout, gst invoicing, payments, order lifecycle, full admin console. |
| `AYU-REQ-014-04` | Formulate Technical Release Gating Criteria (100% tests passing, 0 high security vulnerabilities, CI green) | `DOCUMENTATION` | Implementation, interface wiring, and validation of formulate technical release gating criteria (100% tests passing, 0 high security vulnerabilities, ci green). |
| `AYU-REQ-014-05` | Establish Release Sign-Off protocol between Tech PM, Engineering Lead, and Quality Lead | `DOCUMENTATION` | Implementation, interface wiring, and validation of establish release sign-off protocol between tech pm, engineering lead, and quality lead. |

### Subtask Implementation Deep Dive:
#### `AYU-REQ-014-01`: Define Alpha Release (MVP-1) Scope: Core Identity, Tenant Onboarding, Document Vault, Service Application
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify define alpha release (mvp-1) scope: core identity, tenant onboarding, document vault, service application within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-014-02`: Define Beta Release (MVP-2) Scope: Product Catalogue, Moderation Desk, Faceted Search, B2B RFQ & Bidding
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify define beta release (mvp-2) scope: product catalogue, moderation desk, faceted search, b2b rfq & bidding within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-014-03`: Define Commercial Release (MVP-3) Scope: Checkout, GST Invoicing, Payments, Order Lifecycle, Full Admin Console
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify define commercial release (mvp-3) scope: checkout, gst invoicing, payments, order lifecycle, full admin console within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-014-04`: Formulate Technical Release Gating Criteria (100% tests passing, 0 high security vulnerabilities, CI green)
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify formulate technical release gating criteria (100% tests passing, 0 high security vulnerabilities, ci green) within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REQ-014-05`: Establish Release Sign-Off protocol between Tech PM, Engineering Lead, and Quality Lead
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify establish release sign-off protocol between tech pm, engineering lead, and quality lead within the Project Requirements & Technical Documentation domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/requirements/mvp-release-plan.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Phased MVP scope documented with clear gating criteria for each release stage
- [x] No ambiguous or open-ended requirements in MVP-1
- [x] `AYU-REQ-014-01`: Define Alpha Release (MVP-1) Scope: Core Identity, Tenant Onboarding, Document Vault, Service Application fully implemented and verified
- [x] `AYU-REQ-014-02`: Define Beta Release (MVP-2) Scope: Product Catalogue, Moderation Desk, Faceted Search, B2B RFQ & Bidding fully implemented and verified
- [x] `AYU-REQ-014-03`: Define Commercial Release (MVP-3) Scope: Checkout, GST Invoicing, Payments, Order Lifecycle, Full Admin Console fully implemented and verified
- [x] `AYU-REQ-014-04`: Formulate Technical Release Gating Criteria (100% tests passing, 0 high security vulnerabilities, CI green) fully implemented and verified
- [x] `AYU-REQ-014-05`: Establish Release Sign-Off protocol between Tech PM, Engineering Lead, and Quality Lead fully implemented and verified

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
