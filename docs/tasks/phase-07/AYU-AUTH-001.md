# AYU-AUTH-001 – User Registration & Password Hashing Service

**Phase:** Phase 07 – Authentication & Organization Management  
**Task ID:** `AYU-AUTH-001`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** Registration service in apps/api/src/modules/auth/  

---

## 1. Executive Summary & Objective

Implement user self-registration with strong password requirements, Argon2id cryptographic hashing, and duplicate detection.

This task is part of **Phase 07 (Authentication & Organization Management)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-003`
* `AYU-BE-001`

### Downstream Dependents:
* Subsequent tasks in Phase 07 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-AUTH-001-01` | Implement RegisterDto with email, phone, fullName, password, and terms acceptance validation | `BACKEND` | Implementation, interface wiring, and validation of implement registerdto with email, phone, fullname, password, and terms acceptance validation. |
| `AYU-AUTH-001-02` | Implement PasswordService with Argon2id hashing (memoryCost: 65536, timeCost: 3, parallelism: 4) | `BACKEND` | Implementation, interface wiring, and validation of implement passwordservice with argon2id hashing (memorycost: 65536, timecost: 3, parallelism: 4). |
| `AYU-AUTH-001-03` | Implement duplicate email and phone collision detection throwing 409 Conflict with field-specific errors | `BACKEND` | Implementation, interface wiring, and validation of implement duplicate email and phone collision detection throwing 409 conflict with field-specific errors. |
| `AYU-AUTH-001-04` | Persist unverified User record with status: UNVERIFIED and dispatch verification OTP | `BACKEND` | Implementation, interface wiring, and validation of persist unverified user record with status: unverified and dispatch verification otp. |
| `AYU-AUTH-001-05` | Write automated unit tests verifying password hashing entropy and duplicate rejection | `TESTING` | Implementation, interface wiring, and validation of write automated unit tests verifying password hashing entropy and duplicate rejection. |

### Subtask Implementation Deep Dive:
#### `AYU-AUTH-001-01`: Implement RegisterDto with email, phone, fullName, password, and terms acceptance validation
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement registerdto with email, phone, fullname, password, and terms acceptance validation within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-001-02`: Implement PasswordService with Argon2id hashing (memoryCost: 65536, timeCost: 3, parallelism: 4)
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement passwordservice with argon2id hashing (memorycost: 65536, timecost: 3, parallelism: 4) within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-001-03`: Implement duplicate email and phone collision detection throwing 409 Conflict with field-specific errors
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement duplicate email and phone collision detection throwing 409 conflict with field-specific errors within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-001-04`: Persist unverified User record with status: UNVERIFIED and dispatch verification OTP
- **Area:** `BACKEND`
- **Objective:** Implement and verify persist unverified user record with status: unverified and dispatch verification otp within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-001-05`: Write automated unit tests verifying password hashing entropy and duplicate rejection
- **Area:** `TESTING`
- **Objective:** Implement and verify write automated unit tests verifying password hashing entropy and duplicate rejection within the Authentication & Organization Management domain.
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

- [ ] User registration creates unverified account with hashed password
- [ ] Passwords hashed using Argon2id with zero plaintext exposure
- [ ] `AYU-AUTH-001-01`: Implement RegisterDto with email, phone, fullName, password, and terms acceptance validation fully implemented and verified
- [ ] `AYU-AUTH-001-02`: Implement PasswordService with Argon2id hashing (memoryCost: 65536, timeCost: 3, parallelism: 4) fully implemented and verified
- [ ] `AYU-AUTH-001-03`: Implement duplicate email and phone collision detection throwing 409 Conflict with field-specific errors fully implemented and verified
- [ ] `AYU-AUTH-001-04`: Persist unverified User record with status: UNVERIFIED and dispatch verification OTP fully implemented and verified
- [ ] `AYU-AUTH-001-05`: Write automated unit tests verifying password hashing entropy and duplicate rejection fully implemented and verified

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
