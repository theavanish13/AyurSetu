# AYU-AUTH-004 – Google OAuth 2.0 Social Login & Account Linking

**Phase:** Phase 07 – Authentication & Organization Management  
**Task ID:** `AYU-AUTH-004`  
**Status:** `BACKLOG`  
**Priority:** `HIGH`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Google OAuth strategy in apps/api/src/modules/auth/strategies/  

---

## 1. Executive Summary & Objective

Implement Google OAuth 2.0 PKCE flow with automated profile extraction, account creation, and identity linking.

This task is part of **Phase 07 (Authentication & Organization Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-AUTH-002`

### Downstream Dependents:
* Subsequent tasks in Phase 07 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-AUTH-004-01` | Configure Passport GoogleStrategy with client ID, secret, and /auth/google/callback redirect | `BACKEND` | Implementation, interface wiring, and validation of configure passport googlestrategy with client id, secret, and /auth/google/callback redirect. |
| `AYU-AUTH-004-02` | Implement user lookup by googleId with automatic linking to existing verified email accounts | `BACKEND` | Implementation, interface wiring, and validation of implement user lookup by googleid with automatic linking to existing verified email accounts. |
| `AYU-AUTH-004-03` | Auto-provision new users with CUSTOMER platform role and ACTIVE status upon first Google login | `BACKEND` | Implementation, interface wiring, and validation of auto-provision new users with customer platform role and active status upon first google login. |
| `AYU-AUTH-004-04` | Redirect authenticated users to frontend with exchange code and HttpOnly refresh cookie | `BACKEND` | Implementation, interface wiring, and validation of redirect authenticated users to frontend with exchange code and httponly refresh cookie. |
| `AYU-AUTH-004-05` | Write E2E test simulating OAuth authorization code exchange | `TESTING` | Implementation, interface wiring, and validation of write e2e test simulating oauth authorization code exchange. |

### Subtask Implementation Deep Dive:
#### `AYU-AUTH-004-01`: Configure Passport GoogleStrategy with client ID, secret, and /auth/google/callback redirect
- **Area:** `BACKEND`
- **Objective:** Implement and verify configure passport googlestrategy with client id, secret, and /auth/google/callback redirect within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-004-02`: Implement user lookup by googleId with automatic linking to existing verified email accounts
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement user lookup by googleid with automatic linking to existing verified email accounts within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-004-03`: Auto-provision new users with CUSTOMER platform role and ACTIVE status upon first Google login
- **Area:** `BACKEND`
- **Objective:** Implement and verify auto-provision new users with customer platform role and active status upon first google login within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-004-04`: Redirect authenticated users to frontend with exchange code and HttpOnly refresh cookie
- **Area:** `BACKEND`
- **Objective:** Implement and verify redirect authenticated users to frontend with exchange code and httponly refresh cookie within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-004-05`: Write E2E test simulating OAuth authorization code exchange
- **Area:** `TESTING`
- **Objective:** Implement and verify write e2e test simulating oauth authorization code exchange within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/src/modules/auth/strategies/`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] One-click Google login authenticates users and links accounts seamlessly
- [ ] New users receive default CUSTOMER profile with verified email status
- [ ] `AYU-AUTH-004-01`: Configure Passport GoogleStrategy with client ID, secret, and /auth/google/callback redirect fully implemented and verified
- [ ] `AYU-AUTH-004-02`: Implement user lookup by googleId with automatic linking to existing verified email accounts fully implemented and verified
- [ ] `AYU-AUTH-004-03`: Auto-provision new users with CUSTOMER platform role and ACTIVE status upon first Google login fully implemented and verified
- [ ] `AYU-AUTH-004-04`: Redirect authenticated users to frontend with exchange code and HttpOnly refresh cookie fully implemented and verified
- [ ] `AYU-AUTH-004-05`: Write E2E test simulating OAuth authorization code exchange fully implemented and verified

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
