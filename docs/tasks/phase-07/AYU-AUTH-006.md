# AYU-AUTH-006 – Password Reset & Account Recovery Flow

**Phase:** Phase 07 – Authentication & Organization Management  
**Task ID:** `AYU-AUTH-006`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Password recovery in apps/api/src/modules/auth/  

---

## 1. Executive Summary & Objective

Implement secure password reset with time-limited crypto tokens, email dispatch, and active session invalidation.

This task is part of **Phase 07 (Authentication & Organization Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-AUTH-001`
* `AYU-BE-009`

### Downstream Dependents:
* Subsequent tasks in Phase 07 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-AUTH-006-01` | Implement forgot-password endpoint generating 32-byte cryptographically secure random token (15m expiry) | `BACKEND` | Implementation, interface wiring, and validation of implement forgot-password endpoint generating 32-byte cryptographically secure random token (15m expiry). |
| `AYU-AUTH-006-02` | Dispatch password reset email with secure action link containing hash verification | `BACKEND` | Implementation, interface wiring, and validation of dispatch password reset email with secure action link containing hash verification. |
| `AYU-AUTH-006-03` | Implement reset-password endpoint verifying token, updating password hash, and clearing token | `BACKEND` | Implementation, interface wiring, and validation of implement reset-password endpoint verifying token, updating password hash, and clearing token. |
| `AYU-AUTH-006-04` | Invalidate all existing active refresh tokens and sessions upon successful password reset | `BACKEND` | Implementation, interface wiring, and validation of invalidate all existing active refresh tokens and sessions upon successful password reset. |
| `AYU-AUTH-006-05` | Write tests asserting that expired or tampered reset tokens are rejected | `TESTING` | Implementation, interface wiring, and validation of write tests asserting that expired or tampered reset tokens are rejected. |

### Subtask Implementation Deep Dive:
#### `AYU-AUTH-006-01`: Implement forgot-password endpoint generating 32-byte cryptographically secure random token (15m expiry)
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement forgot-password endpoint generating 32-byte cryptographically secure random token (15m expiry) within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-006-02`: Dispatch password reset email with secure action link containing hash verification
- **Area:** `BACKEND`
- **Objective:** Implement and verify dispatch password reset email with secure action link containing hash verification within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-006-03`: Implement reset-password endpoint verifying token, updating password hash, and clearing token
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement reset-password endpoint verifying token, updating password hash, and clearing token within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-006-04`: Invalidate all existing active refresh tokens and sessions upon successful password reset
- **Area:** `BACKEND`
- **Objective:** Implement and verify invalidate all existing active refresh tokens and sessions upon successful password reset within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-006-05`: Write tests asserting that expired or tampered reset tokens are rejected
- **Area:** `TESTING`
- **Objective:** Implement and verify write tests asserting that expired or tampered reset tokens are rejected within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/auth/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Password reset link expires after 15 minutes or single use
- [ ] Resetting password terminates all active sessions across all devices
- [ ] `AYU-AUTH-006-01`: Implement forgot-password endpoint generating 32-byte cryptographically secure random token (15m expiry) fully implemented and verified
- [ ] `AYU-AUTH-006-02`: Dispatch password reset email with secure action link containing hash verification fully implemented and verified
- [ ] `AYU-AUTH-006-03`: Implement reset-password endpoint verifying token, updating password hash, and clearing token fully implemented and verified
- [ ] `AYU-AUTH-006-04`: Invalidate all existing active refresh tokens and sessions upon successful password reset fully implemented and verified
- [ ] `AYU-AUTH-006-05`: Write tests asserting that expired or tampered reset tokens are rejected fully implemented and verified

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
