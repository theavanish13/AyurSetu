# AYU-AUTH-009 – Frontend Authentication State & Route Guards

**Phase:** Phase 07 – Authentication & Organization Management  
**Task ID:** `AYU-AUTH-009`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Frontend UI Engineering Team  
**Primary Deliverables:** Auth frontend in apps/web/src/features/auth/  

---

## 1. Executive Summary & Objective

Implement client-side authentication screens, Zustand auth store, persistent tokens, and Next.js route protection.

This task is part of **Phase 07 (Authentication & Organization Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-FE-008`
* `AYU-AUTH-002`

### Downstream Dependents:
* Subsequent tasks in Phase 07 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-AUTH-009-01` | Implement RegisterForm and LoginForm components in apps/web with Zod validation | `FRONTEND` | Implementation, interface wiring, and validation of implement registerform and loginform components in apps/web with zod validation. |
| `AYU-AUTH-009-02` | Implement OtpVerificationModal with auto-focus inputs and countdown resend timer | `FRONTEND` | Implementation, interface wiring, and validation of implement otpverificationmodal with auto-focus inputs and countdown resend timer. |
| `AYU-AUTH-009-03` | Implement Next.js middleware.ts intercepting protected routes (/account/*, /seller/*, /admin/*) | `FRONTEND` | Implementation, interface wiring, and validation of implement next.js middleware.ts intercepting protected routes (/account/*, /seller/*, /admin/*). |
| `AYU-AUTH-009-04` | Implement persistent useAuthStore with user profile, active tenant ID, and logout action | `FRONTEND` | Implementation, interface wiring, and validation of implement persistent useauthstore with user profile, active tenant id, and logout action. |
| `AYU-AUTH-009-05` | Implement UserProfileDropdown in header with organization switcher and sign-out button | `FRONTEND` | Implementation, interface wiring, and validation of implement userprofiledropdown in header with organization switcher and sign-out button. |
| `AYU-AUTH-009-06` | Write Playwright tests verifying registration, login, and protected route redirection | `TESTING` | Implementation, interface wiring, and validation of write playwright tests verifying registration, login, and protected route redirection. |

### Subtask Implementation Deep Dive:
#### `AYU-AUTH-009-01`: Implement RegisterForm and LoginForm components in apps/web with Zod validation
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement registerform and loginform components in apps/web with zod validation within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-009-02`: Implement OtpVerificationModal with auto-focus inputs and countdown resend timer
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement otpverificationmodal with auto-focus inputs and countdown resend timer within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-009-03`: Implement Next.js middleware.ts intercepting protected routes (/account/*, /seller/*, /admin/*)
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement next.js middleware.ts intercepting protected routes (/account/*, /seller/*, /admin/*) within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-009-04`: Implement persistent useAuthStore with user profile, active tenant ID, and logout action
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement persistent useauthstore with user profile, active tenant id, and logout action within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-009-05`: Implement UserProfileDropdown in header with organization switcher and sign-out button
- **Area:** `FRONTEND`
- **Objective:** Implement and verify implement userprofiledropdown in header with organization switcher and sign-out button within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-009-06`: Write Playwright tests verifying registration, login, and protected route redirection
- **Area:** `TESTING`
- **Objective:** Implement and verify write playwright tests verifying registration, login, and protected route redirection within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/web/src/features/auth/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Authentication screens render with authentic design tokens and responsive layouts
- [ ] Route middleware reliably blocks unauthorized navigation to private workspaces
- [ ] `AYU-AUTH-009-01`: Implement RegisterForm and LoginForm components in apps/web with Zod validation fully implemented and verified
- [ ] `AYU-AUTH-009-02`: Implement OtpVerificationModal with auto-focus inputs and countdown resend timer fully implemented and verified
- [ ] `AYU-AUTH-009-03`: Implement Next.js middleware.ts intercepting protected routes (/account/*, /seller/*, /admin/*) fully implemented and verified
- [ ] `AYU-AUTH-009-04`: Implement persistent useAuthStore with user profile, active tenant ID, and logout action fully implemented and verified
- [ ] `AYU-AUTH-009-05`: Implement UserProfileDropdown in header with organization switcher and sign-out button fully implemented and verified
- [ ] `AYU-AUTH-009-06`: Write Playwright tests verifying registration, login, and protected route redirection fully implemented and verified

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
