# AYU-B2B-004 – RFQ Broadcast & Targeted Supplier Routing Service

**Phase:** Phase 13 – B2B Wholesale & RFQ  
**Task ID:** `AYU-B2B-004`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Routing service in apps/api/src/modules/b2b/rfq-routing.service.ts  

---

## 1. Executive Summary & Objective

Implement backend routing broadcasting RFQ tenders to verified manufacturers in matching categories or specific targeted facilities.

This task is part of **Phase 13 (B2B Wholesale & RFQ)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-B2B-003`
* `AYU-BE-009`

### Downstream Dependents:
* Subsequent tasks in Phase 13 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-B2B-004-01` | Implement RFQRoutingService matching tender category tags to verified Level 3 manufacturers | `BACKEND` | Implementation, interface wiring, and validation of implement rfqroutingservice matching tender category tags to verified level 3 manufacturers. |
| `AYU-B2B-004-02` | Support targeted tender dispatch (direct RFQ to specific manufacturer selected by buyer) | `BACKEND` | Implementation, interface wiring, and validation of support targeted tender dispatch (direct rfq to specific manufacturer selected by buyer). |
| `AYU-B2B-004-03` | Dispatch instant notifications (Email, portal alert, WhatsApp) to matching manufacturer production leads | `BACKEND` | Implementation, interface wiring, and validation of dispatch instant notifications (email, portal alert, whatsapp) to matching manufacturer production leads. |
| `AYU-B2B-004-04` | Implement RFQ expiration timer (default 14 days) automatically closing bidding when deadline expires | `BACKEND` | Implementation, interface wiring, and validation of implement rfq expiration timer (default 14 days) automatically closing bidding when deadline expires. |
| `AYU-B2B-004-05` | Write tests validating supplier routing accuracy and tender visibility restrictions | `TESTING` | Implementation, interface wiring, and validation of write tests validating supplier routing accuracy and tender visibility restrictions. |

### Subtask Implementation Deep Dive:
#### `AYU-B2B-004-01`: Implement RFQRoutingService matching tender category tags to verified Level 3 manufacturers
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement rfqroutingservice matching tender category tags to verified level 3 manufacturers within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-004-02`: Support targeted tender dispatch (direct RFQ to specific manufacturer selected by buyer)
- **Area:** `BACKEND`
- **Objective:** Implement and verify support targeted tender dispatch (direct rfq to specific manufacturer selected by buyer) within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-004-03`: Dispatch instant notifications (Email, portal alert, WhatsApp) to matching manufacturer production leads
- **Area:** `BACKEND`
- **Objective:** Implement and verify dispatch instant notifications (email, portal alert, whatsapp) to matching manufacturer production leads within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-004-04`: Implement RFQ expiration timer (default 14 days) automatically closing bidding when deadline expires
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement rfq expiration timer (default 14 days) automatically closing bidding when deadline expires within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-004-05`: Write tests validating supplier routing accuracy and tender visibility restrictions
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests validating supplier routing accuracy and tender visibility restrictions within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/b2b/rfq-routing.service.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] RFQs routed accurately to qualified licensed manufacturers
- [ ] Target delivery deadlines and expiration dates enforced
- [ ] `AYU-B2B-004-01`: Implement RFQRoutingService matching tender category tags to verified Level 3 manufacturers fully implemented and verified
- [ ] `AYU-B2B-004-02`: Support targeted tender dispatch (direct RFQ to specific manufacturer selected by buyer) fully implemented and verified
- [ ] `AYU-B2B-004-03`: Dispatch instant notifications (Email, portal alert, WhatsApp) to matching manufacturer production leads fully implemented and verified
- [ ] `AYU-B2B-004-04`: Implement RFQ expiration timer (default 14 days) automatically closing bidding when deadline expires fully implemented and verified
- [ ] `AYU-B2B-004-05`: Write tests validating supplier routing accuracy and tender visibility restrictions fully implemented and verified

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
