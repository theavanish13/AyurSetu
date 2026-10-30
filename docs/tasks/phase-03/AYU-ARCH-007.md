# AYU-ARCH-007 – Authentication & Identity Architecture

**Phase:** Phase 03 – System Architecture Design  
**Task ID:** `AYU-ARCH-007`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Auth Architecture Specification in docs/architecture/authentication-architecture.md  

---

## 1. Executive Summary & Objective

Architect the complete identity lifecycle: JWT access/refresh token rotation, secure HTTP-only cookies, social OAuth 2.0, and password hashing with Argon2id.

This task is part of **Phase 03 (System Architecture Design)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ARCH-001`
* `AYU-ROLE-007`

### Downstream Dependents:
* Subsequent tasks in Phase 03 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ARCH-007-01` | Design dual token system (15m short-lived access token, 7d long-lived refresh token with family tracking) | `ARCHITECTURE` | Implementation, interface wiring, and validation of design dual token system (15m short-lived access token, 7d long-lived refresh token with family tracking). |
| `AYU-ARCH-007-02` | Design cookie vs header storage strategy for Next.js SSR vs SPA API calls with SameSite=Lax | `ARCHITECTURE` | Implementation, interface wiring, and validation of design cookie vs header storage strategy for next.js ssr vs spa api calls with samesite=lax. |
| `AYU-ARCH-007-03` | Design Google OAuth 2.0 PKCE authentication handshake and account linking flow | `ARCHITECTURE` | Implementation, interface wiring, and validation of design google oauth 2.0 pkce authentication handshake and account linking flow. |
| `AYU-ARCH-007-04` | Design SMS/Email OTP verification architecture with rate limiting and replay prevention | `ARCHITECTURE` | Implementation, interface wiring, and validation of design sms/email otp verification architecture with rate limiting and replay prevention. |
| `AYU-ARCH-007-05` | Design session revocation, multi-device logout, and compromised token blacklisting mechanism | `ARCHITECTURE` | Implementation, interface wiring, and validation of design session revocation, multi-device logout, and compromised token blacklisting mechanism. |

### Subtask Implementation Deep Dive:
#### `AYU-ARCH-007-01`: Design dual token system (15m short-lived access token, 7d long-lived refresh token with family tracking)
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design dual token system (15m short-lived access token, 7d long-lived refresh token with family tracking) within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-007-02`: Design cookie vs header storage strategy for Next.js SSR vs SPA API calls with SameSite=Lax
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design cookie vs header storage strategy for next.js ssr vs spa api calls with samesite=lax within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-007-03`: Design Google OAuth 2.0 PKCE authentication handshake and account linking flow
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design google oauth 2.0 pkce authentication handshake and account linking flow within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-007-04`: Design SMS/Email OTP verification architecture with rate limiting and replay prevention
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design sms/email otp verification architecture with rate limiting and replay prevention within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ARCH-007-05`: Design session revocation, multi-device logout, and compromised token blacklisting mechanism
- **Area:** `ARCHITECTURE`
- **Objective:** Implement and verify design session revocation, multi-device logout, and compromised token blacklisting mechanism within the System Architecture Design domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/authentication-architecture.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Identity architecture vetted against OWASP recommendations and DPDPA requirements
- [x] Token payload schemas and cryptographic signing methods finalized
- [x] `AYU-ARCH-007-01`: Design dual token system (15m short-lived access token, 7d long-lived refresh token with family tracking) fully implemented and verified
- [x] `AYU-ARCH-007-02`: Design cookie vs header storage strategy for Next.js SSR vs SPA API calls with SameSite=Lax fully implemented and verified
- [x] `AYU-ARCH-007-03`: Design Google OAuth 2.0 PKCE authentication handshake and account linking flow fully implemented and verified
- [x] `AYU-ARCH-007-04`: Design SMS/Email OTP verification architecture with rate limiting and replay prevention fully implemented and verified
- [x] `AYU-ARCH-007-05`: Design session revocation, multi-device logout, and compromised token blacklisting mechanism fully implemented and verified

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
