# AYU-AUTH-002 – Local Authentication & Dual-Token JWT Issuance

**Phase:** Phase 07 – Authentication & Organization Management  
**Task ID:** `AYU-AUTH-002`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Login service in apps/api/src/modules/auth/  

---

## 1. Executive Summary & Objective

Implement email/phone + password authentication issuing 15-minute access tokens and 7-day refresh tokens.

This task is part of **Phase 07 (Authentication & Organization Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-AUTH-001`

### Downstream Dependents:
* Subsequent tasks in Phase 07 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-AUTH-002-01` | Implement LoginDto with credential (email or phone) and password validation | `BACKEND` | Implementation, interface wiring, and validation of implement logindto with credential (email or phone) and password validation. |
| `AYU-AUTH-002-02` | Implement AuthService.validateUser comparing Argon2id hashes with timing attack protection | `BACKEND` | Implementation, interface wiring, and validation of implement authservice.validateuser comparing argon2id hashes with timing attack protection. |
| `AYU-AUTH-002-03` | Implement JwtTokenService signing 15m access token containing sub, email, platformRole, and permissions | `BACKEND` | Implementation, interface wiring, and validation of implement jwttokenservice signing 15m access token containing sub, email, platformrole, and permissions. |
| `AYU-AUTH-002-04` | Implement RefreshTokenService issuing 7d refresh token stored in HttpOnly, Secure, SameSite=Lax cookie | `BACKEND` | Implementation, interface wiring, and validation of implement refreshtokenservice issuing 7d refresh token stored in httponly, secure, samesite=lax cookie. |
| `AYU-AUTH-002-05` | Implement failed login attempt throttling (5 attempts per 15 minutes before 30-minute lockout) | `BACKEND` | Implementation, interface wiring, and validation of implement failed login attempt throttling (5 attempts per 15 minutes before 30-minute lockout). |
| `AYU-AUTH-002-06` | Write unit tests verifying token expiration claims and cookie security flags | `TESTING` | Implementation, interface wiring, and validation of write unit tests verifying token expiration claims and cookie security flags. |

### Subtask Implementation Deep Dive:
#### `AYU-AUTH-002-01`: Implement LoginDto with credential (email or phone) and password validation
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement logindto with credential (email or phone) and password validation within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-002-02`: Implement AuthService.validateUser comparing Argon2id hashes with timing attack protection
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement authservice.validateuser comparing argon2id hashes with timing attack protection within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-002-03`: Implement JwtTokenService signing 15m access token containing sub, email, platformRole, and permissions
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement jwttokenservice signing 15m access token containing sub, email, platformrole, and permissions within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-002-04`: Implement RefreshTokenService issuing 7d refresh token stored in HttpOnly, Secure, SameSite=Lax cookie
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement refreshtokenservice issuing 7d refresh token stored in httponly, secure, samesite=lax cookie within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-002-05`: Implement failed login attempt throttling (5 attempts per 15 minutes before 30-minute lockout)
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement failed login attempt throttling (5 attempts per 15 minutes before 30-minute lockout) within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-002-06`: Write unit tests verifying token expiration claims and cookie security flags
- **Area:** `TESTING`
- **Objective:** Implement and verify write unit tests verifying token expiration claims and cookie security flags within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `service`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [ ] Valid credentials return access token and set HttpOnly refresh cookie
- [ ] Brute-force throttling locks accounts after 5 failed attempts
- [ ] `AYU-AUTH-002-01`: Implement LoginDto with credential (email or phone) and password validation fully implemented and verified
- [ ] `AYU-AUTH-002-02`: Implement AuthService.validateUser comparing Argon2id hashes with timing attack protection fully implemented and verified
- [ ] `AYU-AUTH-002-03`: Implement JwtTokenService signing 15m access token containing sub, email, platformRole, and permissions fully implemented and verified
- [ ] `AYU-AUTH-002-04`: Implement RefreshTokenService issuing 7d refresh token stored in HttpOnly, Secure, SameSite=Lax cookie fully implemented and verified
- [ ] `AYU-AUTH-002-05`: Implement failed login attempt throttling (5 attempts per 15 minutes before 30-minute lockout) fully implemented and verified
- [ ] `AYU-AUTH-002-06`: Write unit tests verifying token expiration claims and cookie security flags fully implemented and verified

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
