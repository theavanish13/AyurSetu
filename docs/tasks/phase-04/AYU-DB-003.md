# AYU-DB-003 – Identity, Authentication & Tenancy Prisma Models

**Phase:** Phase 04 – Database Architecture & Prisma Schema  
**Task ID:** `AYU-DB-003`  
**Status:** `COMPLETED`  
**Priority:** `CRITICAL`  
**Lead Workstream:** Data Architecture & Database Team  
**Primary Deliverables:** Prisma schema definitions in apps/api/prisma/schema.prisma  

---

## 1. Executive Summary & Objective

Implement the Prisma schema models for users, sessions, password reset tokens, OTP verifications, and multi-tenant organization memberships.

This task is part of **Phase 04 (Database Architecture & Prisma Schema)** of the AyurSetu platform. It adheres to all statutory AYUSH regulatory standards, modular monolith architecture, and the user experience patterns established in the AyurSetu prototype (`AyurSetu-Website (2).html`).

---

## 2. Dependencies & Prerequisites

### Upstream Dependencies (Must be completed first):
* `AYU-DB-002`

### Downstream Dependents:
* Subsequent tasks in Phase 04 and dependent integration modules.

---

## 3. Detailed Subtasks & Engineering Specifications

| Subtask ID | Subtask Title | Area | Technical Action Description |
|---|---|---|---|
| `AYU-DB-003-01` | Implement User model (UUID, email, phone, passwordHash, platformRole, status, emailVerified, phoneVerified) | `DATABASE` | Implementation, interface wiring, and validation of implement user model (uuid, email, phone, passwordhash, platformrole, status, emailverified, phoneverified). |
| `AYU-DB-003-02` | Implement Organization model (UUID, legalName, tradeName, constitution, panNumber, gstin, verifiedLevel, verifiedBadge) | `DATABASE` | Implementation, interface wiring, and validation of implement organization model (uuid, legalname, tradename, constitution, pannumber, gstin, verifiedlevel, verifiedbadge). |
| `AYU-DB-003-03` | Implement OrganizationMember model with compound unique key (userId, organizationId) and role enum | `DATABASE` | Implementation, interface wiring, and validation of implement organizationmember model with compound unique key (userid, organizationid) and role enum. |
| `AYU-DB-003-04` | Implement UserSession and RefreshToken models with family tracking and revoked status | `DATABASE` | Implementation, interface wiring, and validation of implement usersession and refreshtoken models with family tracking and revoked status. |
| `AYU-DB-003-05` | Implement OtpVerification model with expiration timestamp, attempts counter, and rate limit tracking | `DATABASE` | Implementation, interface wiring, and validation of implement otpverification model with expiration timestamp, attempts counter, and rate limit tracking. |
| `AYU-DB-003-06` | Define Prisma enums for PlatformRole, OrgRole, BusinessConstitution, and UserStatus | `DATABASE` | Implementation, interface wiring, and validation of define prisma enums for platformrole, orgrole, businessconstitution, and userstatus. |

### Subtask Implementation Deep Dive:
#### `AYU-DB-003-01`: Implement User model (UUID, email, phone, passwordHash, platformRole, status, emailVerified, phoneVerified)
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement user model (uuid, email, phone, passwordhash, platformrole, status, emailverified, phoneverified) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-003-02`: Implement Organization model (UUID, legalName, tradeName, constitution, panNumber, gstin, verifiedLevel, verifiedBadge)
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement organization model (uuid, legalname, tradename, constitution, pannumber, gstin, verifiedlevel, verifiedbadge) within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-003-03`: Implement OrganizationMember model with compound unique key (userId, organizationId) and role enum
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement organizationmember model with compound unique key (userid, organizationid) and role enum within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-003-04`: Implement UserSession and RefreshToken models with family tracking and revoked status
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement usersession and refreshtoken models with family tracking and revoked status within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-003-05`: Implement OtpVerification model with expiration timestamp, attempts counter, and rate limit tracking
- **Area:** `DATABASE`
- **Objective:** Implement and verify implement otpverification model with expiration timestamp, attempts counter, and rate limit tracking within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.

#### `AYU-DB-003-06`: Define Prisma enums for PlatformRole, OrgRole, BusinessConstitution, and UserStatus
- **Area:** `DATABASE`
- **Objective:** Implement and verify define prisma enums for platformrole, orgrole, businessconstitution, and userstatus within the Database Architecture & Prisma Schema domain.
- **Specification:** Codify all required types, validation DTOs, service methods, and UI components ensuring zero runtime errors and compliance with modular isolation boundaries.
- **Verification:** Unit test or automated assertion validating successful execution.


---

## 4. Technical File Touchpoints

The following repository files and directories are directly touched or created by this task:
* `apps/api/prisma/schema.prisma`

---

## 5. Architectural & Regulatory Guardrails

* **Multi-Tenancy Isolation:** Ensure tenant scoping via `X-Organization-Id` and strict data segregation across all queries and operations.
* **Statutory Compliance:** Enforce AYUSH statutory norms (Drugs & Cosmetics Act, Schedule T GMP, Schedule E1 poison check, Rule 161 labeling) where applicable.
* **Security & Privacy:** Enforce OWASP security standards, input sanitization, and Indian Digital Personal Data Protection Act (DPDPA) privacy guardrails.

---

## 6. Acceptance Criteria Checklist

- [x] Prisma models compile without schema errors
- [x] Migration generated and verified on local PostgreSQL instance
- [x] `AYU-DB-003-01`: Implement User model (UUID, email, phone, passwordHash, platformRole, status, emailVerified, phoneVerified) fully implemented and verified
- [x] `AYU-DB-003-02`: Implement Organization model (UUID, legalName, tradeName, constitution, panNumber, gstin, verifiedLevel, verifiedBadge) fully implemented and verified
- [x] `AYU-DB-003-03`: Implement OrganizationMember model with compound unique key (userId, organizationId) and role enum fully implemented and verified
- [x] `AYU-DB-003-04`: Implement UserSession and RefreshToken models with family tracking and revoked status fully implemented and verified
- [x] `AYU-DB-003-05`: Implement OtpVerification model with expiration timestamp, attempts counter, and rate limit tracking fully implemented and verified
- [x] `AYU-DB-003-06`: Define Prisma enums for PlatformRole, OrgRole, BusinessConstitution, and UserStatus fully implemented and verified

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
