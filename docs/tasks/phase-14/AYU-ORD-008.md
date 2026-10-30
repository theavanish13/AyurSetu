# AYU-ORD-008 – Shipping & Logistics Courier Integration (Shiprocket / Delhivery)

**Phase:** Phase 14 – Orders, Payments & Commerce  
**Task ID:** `AYU-ORD-008`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Logistics module in apps/api/src/modules/logistics/  

---

## 1. Executive Summary & Objective

Integrate third-party logistics APIs for automated AWB generation, pickup scheduling, label printing, and tracking webhooks.

This task is part of **Phase 14 (Orders, Payments & Commerce)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ORD-001`

### Downstream Dependents:
* Subsequent tasks in Phase 14 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ORD-008-01` | Implement LogisticsService interface with Shiprocket and Delhivery adapters | `BACKEND` | Implementation, interface wiring, and validation of implement logisticsservice interface with shiprocket and delhivery adapters. |
| `AYU-ORD-008-02` | Automatically generate AWB shipping label when seller marks order as PACKED | `BACKEND` | Implementation, interface wiring, and validation of automatically generate awb shipping label when seller marks order as packed. |
| `AYU-ORD-008-03` | Implement printable shipping label (4x6 thermal format) with barcode and consignee address | `FRONTEND` | Implementation, interface wiring, and validation of implement printable shipping label (4x6 thermal format) with barcode and consignee address. |
| `AYU-ORD-008-04` | Implement logistics webhook endpoint (/webhooks/courier) capturing pickup, transit, and delivery events | `BACKEND` | Implementation, interface wiring, and validation of implement logistics webhook endpoint (/webhooks/courier) capturing pickup, transit, and delivery events. |
| `AYU-ORD-008-05` | Write integration tests validating courier order creation and tracking event mapping | `TESTING` | Implementation, interface wiring, and validation of write integration tests validating courier order creation and tracking event mapping. |

### Subtask Implementation Deep Dive:
#### `AYU-ORD-008-01`: Implement LogisticsService interface with Shiprocket and Delhivery adapters
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement logisticsservice interface with shiprocket and delhivery adapters within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-008-02`: Automatically generate AWB shipping label when seller marks order as PACKED
- **Area:** `BACKEND`
- **Objective:** Implement and verify automatically generate awb shipping label when seller marks order as packed within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-008-03`: Implement printable shipping label (4x6 thermal format) with barcode and consignee address
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement printable shipping label (4x6 thermal format) with barcode and consignee address within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-008-04`: Implement logistics webhook endpoint (/webhooks/courier) capturing pickup, transit, and delivery events
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement logistics webhook endpoint (/webhooks/courier) capturing pickup, transit, and delivery events within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ORD-008-05`: Write integration tests validating courier order creation and tracking event mapping
- **Area:** `TESTING`
- **Objective:** Implement and verify write integration tests validating courier order creation and tracking event mapping within the Orders, Payments & Commerce domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/logistics/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Shipping labels and AWBs generated automatically upon packing
- [ ] Logistics webhooks advance order fulfillment stages in real-time
- [ ] `AYU-ORD-008-01`: Implement LogisticsService interface with Shiprocket and Delhivery adapters fully implemented and verified
- [ ] `AYU-ORD-008-02`: Automatically generate AWB shipping label when seller marks order as PACKED fully implemented and verified
- [ ] `AYU-ORD-008-03`: Implement printable shipping label (4x6 thermal format) with barcode and consignee address fully implemented and verified
- [ ] `AYU-ORD-008-04`: Implement logistics webhook endpoint (/webhooks/courier) capturing pickup, transit, and delivery events fully implemented and verified
- [ ] `AYU-ORD-008-05`: Write integration tests validating courier order creation and tracking event mapping fully implemented and verified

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
