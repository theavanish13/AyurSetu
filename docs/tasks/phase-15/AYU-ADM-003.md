# AYU-ADM-003 – Platform Fee Configuration & Commission Rate Management

**Phase:** Phase 15 – Admin Operations & Platform Management  
**Task ID:** `AYU-ADM-003`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Settings module in apps/admin/src/features/settings/  

---

## 1. Executive Summary & Objective

Implement settings management allowing platform heads to configure B2C retail commissions, B2B wholesale rates, and service fees.

This task is part of **Phase 15 (Admin Operations & Platform Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-005`
* `AYU-FE-002`

### Downstream Dependents:
* Subsequent tasks in Phase 15 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ADM-003-01` | Implement PlatformConfigService storing commission percentages, payment gateway fees, and GST tax slabs | `BACKEND` | Implementation, interface wiring, and validation of implement platformconfigservice storing commission percentages, payment gateway fees, and gst tax slabs. |
| `AYU-ADM-003-02` | Build FeeSettingsPage in apps/admin allowing modification of B2C commission (default 8%) and B2B rate (default 3.5%) | `FRONTEND` | Implementation, interface wiring, and validation of build feesettingspage in apps/admin allowing modification of b2c commission (default 8%) and b2b rate (default 3.5%). |
| `AYU-ADM-003-03` | Support category-specific commission overrides (e.g. 5% for Bulk Raw Botanicals; 10% for Ayurvedic Cosmetics) | `BACKEND` | Implementation, interface wiring, and validation of support category-specific commission overrides (e.g. 5% for bulk raw botanicals; 10% for ayurvedic cosmetics). |
| `AYU-ADM-003-04` | Implement fee change audit log capturing previous vs updated rates and effective timestamp | `BACKEND` | Implementation, interface wiring, and validation of implement fee change audit log capturing previous vs updated rates and effective timestamp. |
| `AYU-ADM-003-05` | Write tests validating that fee updates apply to subsequent transactions without affecting existing orders | `TESTING` | Implementation, interface wiring, and validation of write tests validating that fee updates apply to subsequent transactions without affecting existing orders. |

### Subtask Implementation Deep Dive:
#### `AYU-ADM-003-01`: Implement PlatformConfigService storing commission percentages, payment gateway fees, and GST tax slabs
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement platformconfigservice storing commission percentages, payment gateway fees, and gst tax slabs within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-003-02`: Build FeeSettingsPage in apps/admin allowing modification of B2C commission (default 8%) and B2B rate (default 3.5%)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify build feesettingspage in apps/admin allowing modification of b2c commission (default 8%) and b2b rate (default 3.5%) within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-003-03`: Support category-specific commission overrides (e.g. 5% for Bulk Raw Botanicals; 10% for Ayurvedic Cosmetics)
- **Area:** `BACKEND`
- **Objective:** Implement and verify support category-specific commission overrides (e.g. 5% for bulk raw botanicals; 10% for ayurvedic cosmetics) within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-003-04`: Implement fee change audit log capturing previous vs updated rates and effective timestamp
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement fee change audit log capturing previous vs updated rates and effective timestamp within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ADM-003-05`: Write tests validating that fee updates apply to subsequent transactions without affecting existing orders
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests validating that fee updates apply to subsequent transactions without affecting existing orders within the Admin Operations & Platform Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/admin/src/features/settings/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Platform commissions and category overrides configurable from admin UI
- [ ] Rate changes applied seamlessly to future transactions
- [ ] `AYU-ADM-003-01`: Implement PlatformConfigService storing commission percentages, payment gateway fees, and GST tax slabs fully implemented and verified
- [ ] `AYU-ADM-003-02`: Build FeeSettingsPage in apps/admin allowing modification of B2C commission (default 8%) and B2B rate (default 3.5%) fully implemented and verified
- [ ] `AYU-ADM-003-03`: Support category-specific commission overrides (e.g. 5% for Bulk Raw Botanicals; 10% for Ayurvedic Cosmetics) fully implemented and verified
- [ ] `AYU-ADM-003-04`: Implement fee change audit log capturing previous vs updated rates and effective timestamp fully implemented and verified
- [ ] `AYU-ADM-003-05`: Write tests validating that fee updates apply to subsequent transactions without affecting existing orders fully implemented and verified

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
