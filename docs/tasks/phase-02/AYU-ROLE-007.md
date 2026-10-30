# AYU-ROLE-007 – User Registration, Verification & Authentication Journeys

**Phase:** Phase 02 – User Roles, Permissions & User Journeys  
**Task ID:** `AYU-ROLE-007`  
**Status:** `COMPLETED`  
**Priority:** `HIGH`  
**Lead Workstream:** Architecture & Systems Design Team  
**Primary Deliverables:** Authentication User Journeys in docs/architecture/journeys-auth.md  

---

## 1. Executive Summary & Objective

Map end-to-end user journeys for self-registration, OTP verification, local credentials, social Google OAuth, session refresh, and password recovery.

This task is part of **Phase 02 (User Roles, Permissions & User Journeys)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-ROLE-001`
* `AYU-ROLE-006`

### Downstream Dependents:
* Subsequent tasks in Phase 02 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-ROLE-007-01` | Document Retail Customer self-registration and OTP mobile/email verification flow | `DOCUMENTATION` | Implementation, interface wiring, and validation of document retail customer self-registration and otp mobile/email verification flow. |
| `AYU-ROLE-007-02` | Document Business User (Seller/Distributor) registration with legal entity credentials | `DOCUMENTATION` | Implementation, interface wiring, and validation of document business user (seller/distributor) registration with legal entity credentials. |
| `AYU-ROLE-007-03` | Document Google OAuth 2.0 PKCE authentication and account linking handshake | `DOCUMENTATION` | Implementation, interface wiring, and validation of document google oauth 2.0 pkce authentication and account linking handshake. |
| `AYU-ROLE-007-04` | Document JWT dual-token refresh rotation and session revocation flow | `DOCUMENTATION` | Implementation, interface wiring, and validation of document jwt dual-token refresh rotation and session revocation flow. |
| `AYU-ROLE-007-05` | Document Password Reset and account recovery workflow | `DOCUMENTATION` | Implementation, interface wiring, and validation of document password reset and account recovery workflow. |

### Subtask Implementation Deep Dive:
#### `AYU-ROLE-007-01`: Document Retail Customer self-registration and OTP mobile/email verification flow
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document retail customer self-registration and otp mobile/email verification flow within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-007-02`: Document Business User (Seller/Distributor) registration with legal entity credentials
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document business user (seller/distributor) registration with legal entity credentials within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-007-03`: Document Google OAuth 2.0 PKCE authentication and account linking handshake
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document google oauth 2.0 pkce authentication and account linking handshake within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-007-04`: Document JWT dual-token refresh rotation and session revocation flow
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document jwt dual-token refresh rotation and session revocation flow within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-ROLE-007-05`: Document Password Reset and account recovery workflow
- **Area:** `DOCUMENTATION`
- **Objective:** Implement and verify document password reset and account recovery workflow within the User Roles, Permissions & User Journeys domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `docs/architecture/journeys-auth.md`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Complete sequence diagrams and state transitions documented for all auth paths
- [x] Security error scenarios (token replay, invalid signature) addressed
- [x] `AYU-ROLE-007-01`: Document Retail Customer self-registration and OTP mobile/email verification flow fully implemented and verified
- [x] `AYU-ROLE-007-02`: Document Business User (Seller/Distributor) registration with legal entity credentials fully implemented and verified
- [x] `AYU-ROLE-007-03`: Document Google OAuth 2.0 PKCE authentication and account linking handshake fully implemented and verified
- [x] `AYU-ROLE-007-04`: Document JWT dual-token refresh rotation and session revocation flow fully implemented and verified
- [x] `AYU-ROLE-007-05`: Document Password Reset and account recovery workflow fully implemented and verified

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
