# AYU-AUTH-003 – SMS/Email OTP Verification Service

**Phase:** Phase 07 – Authentication & Organization Management  
**Task ID:** `AYU-AUTH-003`  
**Status:** `BACKLOG`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Backend Engineering Team  
**Primary Deliverables:** OTP service in apps/api/src/modules/auth/  

---

## 1. Executive Summary & Objective

Implement multi-channel 6-digit OTP generation, delivery, verification, and rate limiting for account confirmation.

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
| `AYU-AUTH-003-01` | Implement OtpService generating cryptographically secure 6-digit numeric OTP with 10-minute TTL | `BACKEND` | Implementation, interface wiring, and validation of implement otpservice generating cryptographically secure 6-digit numeric otp with 10-minute ttl. |
| `AYU-AUTH-003-02` | Dispatch OTP via SMS (MSG91 DLT template) and email (Resend/SES HTML template) | `BACKEND` | Implementation, interface wiring, and validation of dispatch otp via sms (msg91 dlt template) and email (resend/ses html template). |
| `AYU-AUTH-003-03` | Implement verify-otp endpoint validating code and transitioning user status to ACTIVE | `BACKEND` | Implementation, interface wiring, and validation of implement verify-otp endpoint validating code and transitioning user status to active. |
| `AYU-AUTH-003-04` | Enforce maximum 3 verification attempts per OTP before automatic invalidation | `BACKEND` | Implementation, interface wiring, and validation of enforce maximum 3 verification attempts per otp before automatic invalidation. |
| `AYU-AUTH-003-05` | Implement resend-otp rate limiter enforcing 60-second cooldown between requests | `BACKEND` | Implementation, interface wiring, and validation of implement resend-otp rate limiter enforcing 60-second cooldown between requests. |

### Subtask Implementation Deep Dive:
#### `AYU-AUTH-003-01`: Implement OtpService generating cryptographically secure 6-digit numeric OTP with 10-minute TTL
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement otpservice generating cryptographically secure 6-digit numeric otp with 10-minute ttl within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-003-02`: Dispatch OTP via SMS (MSG91 DLT template) and email (Resend/SES HTML template)
- **Area:** `BACKEND`
- **Objective:** Implement and verify dispatch otp via sms (msg91 dlt template) and email (resend/ses html template) within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-003-03`: Implement verify-otp endpoint validating code and transitioning user status to ACTIVE
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement verify-otp endpoint validating code and transitioning user status to active within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-003-04`: Enforce maximum 3 verification attempts per OTP before automatic invalidation
- **Area:** `BACKEND`
- **Objective:** Implement and verify enforce maximum 3 verification attempts per otp before automatic invalidation within the Authentication & Organization Management domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-AUTH-003-05`: Implement resend-otp rate limiter enforcing 60-second cooldown between requests
- **Area:** `BACKEND`
- **Objective:** Implement and verify implement resend-otp rate limiter enforcing 60-second cooldown between requests within the Authentication & Organization Management domain.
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

- [ ] 6-digit OTP delivered within 5 seconds of request
- [ ] Account transitions to ACTIVE upon successful code submission
- [ ] `AYU-AUTH-003-01`: Implement OtpService generating cryptographically secure 6-digit numeric OTP with 10-minute TTL fully implemented and verified
- [ ] `AYU-AUTH-003-02`: Dispatch OTP via SMS (MSG91 DLT template) and email (Resend/SES HTML template) fully implemented and verified
- [ ] `AYU-AUTH-003-03`: Implement verify-otp endpoint validating code and transitioning user status to ACTIVE fully implemented and verified
- [ ] `AYU-AUTH-003-04`: Enforce maximum 3 verification attempts per OTP before automatic invalidation fully implemented and verified
- [ ] `AYU-AUTH-003-05`: Implement resend-otp rate limiter enforcing 60-second cooldown between requests fully implemented and verified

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
