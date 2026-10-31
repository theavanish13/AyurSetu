# AYU-FE-009 – Form Handling & Zod Validation Pattern

**Phase:** Phase 06 – Frontend Architecture & Design System  
**Task ID:** `AYU-FE-009`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Form architecture in packages/ui/src/components/form.tsx  

---

## 1. Executive Summary & Objective

Establish the standardized form architecture using React Hook Form and Zod schemas shared from @ayursetu/validations.

This task is part of **Phase 06 (Frontend Architecture & Design System)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-004`

### Downstream Dependents:
* Subsequent tasks in Phase 06 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-FE-009-01` | Create Form, FormItem, FormLabel, FormControl, FormMessage wrapper components around shadcn/ui | `FRONTEND` | Implementation, interface wiring, and validation of create form, formitem, formlabel, formcontrol, formmessage wrapper components around shadcn/ui. |
| `AYU-FE-009-02` | Connect shared Zod validation schemas from @ayursetu/validations with zodResolver | `FRONTEND` | Implementation, interface wiring, and validation of connect shared zod validation schemas from @ayursetu/validations with zodresolver. |
| `AYU-FE-009-03` | Implement accessible inline error messaging and field blur validation | `FRONTEND` | Implementation, interface wiring, and validation of implement accessible inline error messaging and field blur validation. |
| `AYU-FE-009-04` | Implement form dirty state detection and unsaved changes confirmation dialog | `FRONTEND` | Implementation, interface wiring, and validation of implement form dirty state detection and unsaved changes confirmation dialog. |
| `AYU-FE-009-05` | Create reusable multi-step wizard form container with step indicator and state persistence | `FRONTEND` | Implementation, interface wiring, and validation of create reusable multi-step wizard form container with step indicator and state persistence. |

### Subtask Implementation Deep Dive:
#### `AYU-FE-009-01`: Create Form, FormItem, FormLabel, FormControl, FormMessage wrapper components around shadcn/ui
- **Area:** `FRONTEND`
- **Objective:** Implement and verify create form, formitem, formlabel, formcontrol, formmessage wrapper components around shadcn/ui within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-009-02`: Connect shared Zod validation schemas from @ayursetu/validations with zodResolver
- **Area:** `FRONTEND`
- **Objective:** Implement and verify connect shared zod validation schemas from @ayursetu/validations with zodresolver within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-009-03`: Implement accessible inline error messaging and field blur validation
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement accessible inline error messaging and field blur validation within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-009-04`: Implement form dirty state detection and unsaved changes confirmation dialog
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement form dirty state detection and unsaved changes confirmation dialog within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-FE-009-05`: Create reusable multi-step wizard form container with step indicator and state persistence
- **Area:** `FRONTEND`
- **Objective:** Implement and verify create reusable multi-step wizard form container with step indicator and state persistence within the Frontend Architecture & Design System domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `packages/ui/src/components/form.tsx`
* `packages/ui/src/components/form.test.ts`
* `packages/ui/src/index.ts`
* `packages/ui/package.json`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Forms utilize shared Zod schemas ensuring identical validation rules between frontend and backend
- [x] Multi-step wizard container supports 5-step seller registration and regulatory application intake
- [x] `AYU-FE-009-01`: Create Form, FormItem, FormLabel, FormControl, FormMessage wrapper components around shadcn/ui fully implemented and verified
- [x] `AYU-FE-009-02`: Connect shared Zod validation schemas from @ayursetu/validations with zodResolver fully implemented and verified
- [x] `AYU-FE-009-03`: Implement accessible inline error messaging and field blur validation fully implemented and verified
- [x] `AYU-FE-009-04`: Implement form dirty state detection and unsaved changes confirmation dialog fully implemented and verified
- [x] `AYU-FE-009-05`: Create reusable multi-step wizard form container with step indicator and state persistence fully implemented and verified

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
