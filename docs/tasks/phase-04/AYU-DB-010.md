# AYU-DB-010 – Comprehensive Database Seeding Engine

**Phase:** Phase 04 – Database Architecture & Prisma Schema  
**Task ID:** `AYU-DB-010`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Data Architecture & Database Team  
**Primary Deliverables:** Seed scripts in apps/api/prisma/seed.ts  

---

## 1. Executive Summary & Objective

Build realistic development and testing seed scripts populated with authentic Ayurvedic data, prototype records, and test personas.

This task is part of **Phase 04 (Database Architecture & Prisma Schema)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-009`

### Downstream Dependents:
* Subsequent tasks in Phase 04 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DB-010-01` | Seed the 8 Ayurvedic categories with descriptions, iconography, and classical citations | `DATABASE` | Implementation, interface wiring, and validation of seed the 8 ayurvedic categories with descriptions, iconography, and classical citations. |
| `AYU-DB-010-02` | Seed the 6 Core Regulatory Services with baseline fees, government fees, and turnaround times | `DATABASE` | Implementation, interface wiring, and validation of seed the 6 core regulatory services with baseline fees, government fees, and turnaround times. |
| `AYU-DB-010-03` | Seed test user personas: Dr. Vikram Patel, Ananya Sharma, Rajesh Gupta, Priya Nair, Ramesh Menon, Admin | `DATABASE` | Implementation, interface wiring, and validation of seed test user personas: dr. vikram patel, ananya sharma, rajesh gupta, priya nair, ramesh menon, admin. |
| `AYU-DB-010-04` | Seed verified manufacturer organizations with Level 3 status and sample Form 25D license documents | `DATABASE` | Implementation, interface wiring, and validation of seed verified manufacturer organizations with level 3 status and sample form 25d license documents. |
| `AYU-DB-010-05` | Seed 20+ realistic Ayurvedic products across all 8 categories with MOQ tiers, Latin names, and batch COAs | `DATABASE` | Implementation, interface wiring, and validation of seed 20+ realistic ayurvedic products across all 8 categories with moq tiers, latin names, and batch coas. |
| `AYU-DB-010-06` | Implement idempotent seed execution (npm run db:seed) with clean database wipe option | `DATABASE` | Implementation, interface wiring, and validation of implement idempotent seed execution (npm run db:seed) with clean database wipe option. |

### Subtask Implementation Deep Dive:
#### `AYU-DB-010-01`: Seed the 8 Ayurvedic categories with descriptions, iconography, and classical citations
- **Area:** `DATABASE`
- **Objective:** Implement and verify seed the 8 ayurvedic categories with descriptions, iconography, and classical citations within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-010-02`: Seed the 6 Core Regulatory Services with baseline fees, government fees, and turnaround times
- **Area:** `DATABASE`
- **Objective:** Implement and verify seed the 6 core regulatory services with baseline fees, government fees, and turnaround times within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-010-03`: Seed test user personas: Dr. Vikram Patel, Ananya Sharma, Rajesh Gupta, Priya Nair, Ramesh Menon, Admin
- **Area:** `DATABASE`
- **Objective:** Implement and verify seed test user personas: dr. vikram patel, ananya sharma, rajesh gupta, priya nair, ramesh menon, admin within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-010-04`: Seed verified manufacturer organizations with Level 3 status and sample Form 25D license documents
- **Area:** `DATABASE`
- **Objective:** Implement and verify seed verified manufacturer organizations with level 3 status and sample form 25d license documents within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-010-05`: Seed 20+ realistic Ayurvedic products across all 8 categories with MOQ tiers, Latin names, and batch COAs
- **Area:** `DATABASE`
- **Objective:** Implement and verify seed 20+ realistic ayurvedic products across all 8 categories with moq tiers, latin names, and batch coas within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-010-06`: Implement idempotent seed execution (npm run db:seed) with clean database wipe option
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement idempotent seed execution (npm run db:seed) with clean database wipe option within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/prisma/seed.ts`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Idempotent seed script populates full prototype dataset in under 5 seconds
- [x] Test accounts and sample products fully browsable immediately after seeding
- [x] `AYU-DB-010-01`: Seed the 8 Ayurvedic categories with descriptions, iconography, and classical citations fully implemented and verified
- [x] `AYU-DB-010-02`: Seed the 6 Core Regulatory Services with baseline fees, government fees, and turnaround times fully implemented and verified
- [x] `AYU-DB-010-03`: Seed test user personas: Dr. Vikram Patel, Ananya Sharma, Rajesh Gupta, Priya Nair, Ramesh Menon, Admin fully implemented and verified
- [x] `AYU-DB-010-04`: Seed verified manufacturer organizations with Level 3 status and sample Form 25D license documents fully implemented and verified
- [x] `AYU-DB-010-05`: Seed 20+ realistic Ayurvedic products across all 8 categories with MOQ tiers, Latin names, and batch COAs fully implemented and verified
- [x] `AYU-DB-010-06`: Implement idempotent seed execution (npm run db:seed) with clean database wipe option fully implemented and verified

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
