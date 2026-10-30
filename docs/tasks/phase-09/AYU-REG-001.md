# AYU-REG-001 – 6 Core Regulatory Services Catalog

**Phase:** Phase 09 – Regulatory Consultancy Platform  
**Task ID:** `AYU-REG-001`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Full-Stack Cross-Functional Team  
**Primary Deliverables:** Regulatory services in apps/api/src/modules/regulatory/  

---

## 1. Executive Summary & Objective

Implement the regulatory service catalog API and UI supporting the 6 core AYUSH services established in the prototype.

This task is part of **Phase 09 (Regulatory Consultancy Platform)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-004`
* `AYU-BE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 09 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-REG-001-01` | Seed and model the 6 core services: mfg, loan, class, label, gmp, export | `DATABASE` | Implementation, interface wiring, and validation of seed and model the 6 core services: mfg, loan, class, label, gmp, export. |
| `AYU-REG-001-02` | Implement GET /api/v1/regulatory/services delivering service codes, descriptions, timelines, and base fees | `BACKEND` | Implementation, interface wiring, and validation of implement get /api/v1/regulatory/services delivering service codes, descriptions, timelines, and base fees. |
| `AYU-REG-001-03` | Implement RegulatoryServiceCards component in apps/web displaying services with iconography and turnaround days | `FRONTEND` | Implementation, interface wiring, and validation of implement regulatoryservicecards component in apps/web displaying services with iconography and turnaround days. |
| `AYU-REG-001-04` | Implement ServiceDetailModal showing statutory documentation prerequisites and step-by-step guidance | `FRONTEND` | Implementation, interface wiring, and validation of implement servicedetailmodal showing statutory documentation prerequisites and step-by-step guidance. |
| `AYU-REG-001-05` | Write tests asserting service catalogue payload completeness | `TESTING` | Implementation, interface wiring, and validation of write tests asserting service catalogue payload completeness. |

### Subtask Implementation Deep Dive:
#### `AYU-REG-001-01`: Seed and model the 6 core services: mfg, loan, class, label, gmp, export
- **Area:** `DATABASE`
- **Objective:** Implement and verify seed and model the 6 core services: mfg, loan, class, label, gmp, export within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-001-02`: Implement GET /api/v1/regulatory/services delivering service codes, descriptions, timelines, and base fees
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement get /api/v1/regulatory/services delivering service codes, descriptions, timelines, and base fees within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-001-03`: Implement RegulatoryServiceCards component in apps/web displaying services with iconography and turnaround days
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement regulatoryservicecards component in apps/web displaying services with iconography and turnaround days within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-001-04`: Implement ServiceDetailModal showing statutory documentation prerequisites and step-by-step guidance
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement servicedetailmodal showing statutory documentation prerequisites and step-by-step guidance within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-REG-001-05`: Write tests asserting service catalogue payload completeness
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests asserting service catalogue payload completeness within the Regulatory Consultancy Platform domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/regulatory/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] All 6 services browsable on public site with accurate statutory guidelines and turnaround estimates
- [ ] API delivers strongly-typed service entities
- [ ] `AYU-REG-001-01`: Seed and model the 6 core services: mfg, loan, class, label, gmp, export fully implemented and verified
- [ ] `AYU-REG-001-02`: Implement GET /api/v1/regulatory/services delivering service codes, descriptions, timelines, and base fees fully implemented and verified
- [ ] `AYU-REG-001-03`: Implement RegulatoryServiceCards component in apps/web displaying services with iconography and turnaround days fully implemented and verified
- [ ] `AYU-REG-001-04`: Implement ServiceDetailModal showing statutory documentation prerequisites and step-by-step guidance fully implemented and verified
- [ ] `AYU-REG-001-05`: Write tests asserting service catalogue payload completeness fully implemented and verified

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
