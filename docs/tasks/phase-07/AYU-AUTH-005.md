# AYU-AUTH-005 – Silent Token Refresh & Family-Based Revocation

**Phase:** Phase 07 – Authentication & Organization Management  
**Task ID:** `AYU-AUTH-005`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Token rotation service in apps/api/src/modules/auth/  

---

## 1. Executive Summary & Objective

Implement the silent token refresh endpoint with refresh token family tracking to detect and invalidate stolen token chains.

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
| `AYU-AUTH-005-01` | Implement POST /api/v1/auth/refresh reading refresh token from HttpOnly cookie | `BACKEND` | Implementation, interface wiring, and validation of implement post /api/v1/auth/refresh reading refresh token from httponly cookie. |
| `AYU-AUTH-005-02` | Verify token signature and check token_families table in PostgreSQL | `BACKEND` | Implementation, interface wiring, and validation of verify token signature and check token_families table in postgresql. |
| `AYU-AUTH-005-03` | Detect token replay attacks: if an already-used refresh token is presented, revoke all tokens in family | `BACKEND` | Implementation, interface wiring, and validation of detect token replay attacks: if an already-used refresh token is presented, revoke all tokens in family. |
| `AYU-AUTH-005-04` | Issue new access token and rotated refresh token cookie upon successful verification | `BACKEND` | Implementation, interface wiring, and validation of issue new access token and rotated refresh token cookie upon successful verification. |
| `AYU-AUTH-005-05` | Write automated tests verifying replay attack detection and family invalidation | `TESTING` | Implementation, interface wiring, and validation of write automated tests verifying replay attack detection and family invalidation. |

### Subtask Implementation Deep Dive:
#### `AYU-AUTH-005-01`: Implement POST /api/v1/auth/refresh reading refresh token from HttpOnly cookie
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement post /api/v1/auth/refresh reading refresh token from httponly cookie within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-005-02`: Verify token signature and check token_families table in PostgreSQL
- **Area:** `BACKEND`
- **Objective:** Implement and verify verify token signature and check token_families table in postgresql within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-005-03`: Detect token replay attacks: if an already-used refresh token is presented, revoke all tokens in family
- **Area:** `BACKEND`
- **Objective:** Implement and verify detect token replay attacks: if an already-used refresh token is presented, revoke all tokens in family within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-005-04`: Issue new access token and rotated refresh token cookie upon successful verification
- **Area:** `BACKEND`
- **Objective:** Implement and verify issue new access token and rotated refresh token cookie upon successful verification within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-005-05`: Write automated tests verifying replay attack detection and family invalidation
- **Area:** `TESTING`
- **Objective:** Implement and verify write automated tests verifying replay attack detection and family invalidation within the Authentication & Organization Management domain.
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

- [ ] Expired access tokens refresh seamlessly using valid refresh cookie
- [ ] Replay of used refresh token instantly revokes all active sessions for that user
- [ ] `AYU-AUTH-005-01`: Implement POST /api/v1/auth/refresh reading refresh token from HttpOnly cookie fully implemented and verified
- [ ] `AYU-AUTH-005-02`: Verify token signature and check token_families table in PostgreSQL fully implemented and verified
- [ ] `AYU-AUTH-005-03`: Detect token replay attacks: if an already-used refresh token is presented, revoke all tokens in family fully implemented and verified
- [ ] `AYU-AUTH-005-04`: Issue new access token and rotated refresh token cookie upon successful verification fully implemented and verified
- [ ] `AYU-AUTH-005-05`: Write automated tests verifying replay attack detection and family invalidation fully implemented and verified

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
