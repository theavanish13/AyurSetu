# AYU-B2B-007 – Purchase Order (PO) Generation & Digital Acceptance

**Phase:** Phase 13 – B2B Wholesale & RFQ  
**Task ID:** `AYU-B2B-007`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** PO service in apps/api/src/modules/b2b/po.service.ts  

---

## 1. Executive Summary & Objective

Implement formal PO generation with statutory GST calculations, legal delivery terms, and digital acceptance signatures.

This task is part of **Phase 13 (B2B Wholesale & RFQ)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-B2B-006`

### Downstream Dependents:
* Subsequent tasks in Phase 13 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-B2B-007-01` | Implement PurchaseOrderService generating binding PO document with unique identifier (AS-PO-YYYY-XXXX) | `BACKEND` | Implementation, interface wiring, and validation of implement purchaseorderservice generating binding po document with unique identifier (as-po-yyyy-xxxx). |
| `AYU-B2B-007-02` | Include itemized SKU quantities, accepted rates, HSN codes, GST 12%/18% tax breakdown, and delivery schedule | `BACKEND` | Implementation, interface wiring, and validation of include itemized sku quantities, accepted rates, hsn codes, gst 12%/18% tax breakdown, and delivery schedule. |
| `AYU-B2B-007-03` | Implement digital acceptance workflow capturing signatory name, IP address, and timestamp hash | `BACKEND` | Implementation, interface wiring, and validation of implement digital acceptance workflow capturing signatory name, ip address, and timestamp hash. |
| `AYU-B2B-007-04` | Generate downloadable statutory Purchase Order PDF document with QR code verification | `BACKEND` | Implementation, interface wiring, and validation of generate downloadable statutory purchase order pdf document with qr code verification. |
| `AYU-B2B-007-05` | Write tests validating PO data integrity and digital signature recording | `TESTING` | Implementation, interface wiring, and validation of write tests validating po data integrity and digital signature recording. |

### Subtask Implementation Deep Dive:
#### `AYU-B2B-007-01`: Implement PurchaseOrderService generating binding PO document with unique identifier (AS-PO-YYYY-XXXX)
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement purchaseorderservice generating binding po document with unique identifier (as-po-yyyy-xxxx) within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-007-02`: Include itemized SKU quantities, accepted rates, HSN codes, GST 12%/18% tax breakdown, and delivery schedule
- **Area:** `BACKEND`
- **Objective:** Implement and verify include itemized sku quantities, accepted rates, hsn codes, gst 12%/18% tax breakdown, and delivery schedule within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-007-03`: Implement digital acceptance workflow capturing signatory name, IP address, and timestamp hash
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement digital acceptance workflow capturing signatory name, ip address, and timestamp hash within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-007-04`: Generate downloadable statutory Purchase Order PDF document with QR code verification
- **Area:** `BACKEND`
- **Objective:** Implement and verify generate downloadable statutory purchase order pdf document with qr code verification within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-B2B-007-05`: Write tests validating PO data integrity and digital signature recording
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests validating po data integrity and digital signature recording within the B2B Wholesale & RFQ domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/b2b/po.service.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Legally compliant Purchase Order generated upon quote acceptance
- [ ] PDF PO downloadable with complete GST and delivery terms
- [ ] `AYU-B2B-007-01`: Implement PurchaseOrderService generating binding PO document with unique identifier (AS-PO-YYYY-XXXX) fully implemented and verified
- [ ] `AYU-B2B-007-02`: Include itemized SKU quantities, accepted rates, HSN codes, GST 12%/18% tax breakdown, and delivery schedule fully implemented and verified
- [ ] `AYU-B2B-007-03`: Implement digital acceptance workflow capturing signatory name, IP address, and timestamp hash fully implemented and verified
- [ ] `AYU-B2B-007-04`: Generate downloadable statutory Purchase Order PDF document with QR code verification fully implemented and verified
- [ ] `AYU-B2B-007-05`: Write tests validating PO data integrity and digital signature recording fully implemented and verified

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
