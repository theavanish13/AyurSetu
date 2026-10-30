# PHASE 07 – Authentication & Organization Management

**Phase Number:** 07  
**Status:** BACKLOG  
**Focus Areas:** BACKEND, FRONTEND, INTEGRATION, TESTING  

---

## 1. Phase Overview & Objectives

This phase implements user identity, secure authentication, multi-factor OTP verification, Google OAuth 2.0 integration, and multi-tenant organization management. It establishes the dual-tenancy architecture where users have global identities and enterprise memberships.

---

## 2. Parallel Development Strategy

* **Auth API & Guards First:** The auth module endpoints and JWT issuance are completed before building UI login screens.
* **Frontend Isolation:** Frontend authentication forms and session stores are developed against mock tokens, then plugged into live endpoints.

---

## 3. Tasks & Subtasks Breakdown

### AYU-AUTH-001 – User Registration & Password Hashing Service

**Description:** Implement user self-registration with strong password requirements, Argon2id cryptographic hashing, and duplicate detection.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-003
* AYU-BE-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-001-01 | Implement RegisterDto with email, phone, fullName, password, and terms acceptance validation | BACKEND |
| AYU-AUTH-001-02 | Implement PasswordService with Argon2id hashing (memoryCost: 65536, timeCost: 3, parallelism: 4) | BACKEND |
| AYU-AUTH-001-03 | Implement duplicate email and phone collision detection throwing 409 Conflict with field-specific errors | BACKEND |
| AYU-AUTH-001-04 | Persist unverified User record with status: UNVERIFIED and dispatch verification OTP | BACKEND |
| AYU-AUTH-001-05 | Write automated unit tests verifying password hashing entropy and duplicate rejection | TESTING |

**Acceptance Criteria:**
* User registration creates unverified account with hashed password
* Passwords hashed using Argon2id with zero plaintext exposure

**Deliverables:**
* Registration service in apps/api/src/modules/auth/

---
### AYU-AUTH-002 – Local Authentication & Dual-Token JWT Issuance

**Description:** Implement email/phone + password authentication issuing 15-minute access tokens and 7-day refresh tokens.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-002-01 | Implement LoginDto with credential (email or phone) and password validation | BACKEND |
| AYU-AUTH-002-02 | Implement AuthService.validateUser comparing Argon2id hashes with timing attack protection | BACKEND |
| AYU-AUTH-002-03 | Implement JwtTokenService signing 15m access token containing sub, email, platformRole, and permissions | BACKEND |
| AYU-AUTH-002-04 | Implement RefreshTokenService issuing 7d refresh token stored in HttpOnly, Secure, SameSite=Lax cookie | BACKEND |
| AYU-AUTH-002-05 | Implement failed login attempt throttling (5 attempts per 15 minutes before 30-minute lockout) | BACKEND |
| AYU-AUTH-002-06 | Write unit tests verifying token expiration claims and cookie security flags | TESTING |

**Acceptance Criteria:**
* Valid credentials return access token and set HttpOnly refresh cookie
* Brute-force throttling locks accounts after 5 failed attempts

**Deliverables:**
* Login service in apps/api/src/modules/auth/

---
### AYU-AUTH-003 – SMS/Email OTP Verification Service

**Description:** Implement multi-channel 6-digit OTP generation, delivery, verification, and rate limiting for account confirmation.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-001
* AYU-BE-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-003-01 | Implement OtpService generating cryptographically secure 6-digit numeric OTP with 10-minute TTL | BACKEND |
| AYU-AUTH-003-02 | Dispatch OTP via SMS (MSG91 DLT template) and email (Resend/SES HTML template) | BACKEND |
| AYU-AUTH-003-03 | Implement verify-otp endpoint validating code and transitioning user status to ACTIVE | BACKEND |
| AYU-AUTH-003-04 | Enforce maximum 3 verification attempts per OTP before automatic invalidation | BACKEND |
| AYU-AUTH-003-05 | Implement resend-otp rate limiter enforcing 60-second cooldown between requests | BACKEND |

**Acceptance Criteria:**
* 6-digit OTP delivered within 5 seconds of request
* Account transitions to ACTIVE upon successful code submission

**Deliverables:**
* OTP service in apps/api/src/modules/auth/

---
### AYU-AUTH-004 – Google OAuth 2.0 Social Login & Account Linking

**Description:** Implement Google OAuth 2.0 PKCE flow with automated profile extraction, account creation, and identity linking.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-004-01 | Configure Passport GoogleStrategy with client ID, secret, and /auth/google/callback redirect | BACKEND |
| AYU-AUTH-004-02 | Implement user lookup by googleId with automatic linking to existing verified email accounts | BACKEND |
| AYU-AUTH-004-03 | Auto-provision new users with CUSTOMER platform role and ACTIVE status upon first Google login | BACKEND |
| AYU-AUTH-004-04 | Redirect authenticated users to frontend with exchange code and HttpOnly refresh cookie | BACKEND |
| AYU-AUTH-004-05 | Write E2E test simulating OAuth authorization code exchange | TESTING |

**Acceptance Criteria:**
* One-click Google login authenticates users and links accounts seamlessly
* New users receive default CUSTOMER profile with verified email status

**Deliverables:**
* Google OAuth strategy in apps/api/src/modules/auth/strategies/

---
### AYU-AUTH-005 – Silent Token Refresh & Family-Based Revocation

**Description:** Implement the silent token refresh endpoint with refresh token family tracking to detect and invalidate stolen token chains.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-005-01 | Implement POST /api/v1/auth/refresh reading refresh token from HttpOnly cookie | BACKEND |
| AYU-AUTH-005-02 | Verify token signature and check token_families table in PostgreSQL | BACKEND |
| AYU-AUTH-005-03 | Detect token replay attacks: if an already-used refresh token is presented, revoke all tokens in family | BACKEND |
| AYU-AUTH-005-04 | Issue new access token and rotated refresh token cookie upon successful verification | BACKEND |
| AYU-AUTH-005-05 | Write automated tests verifying replay attack detection and family invalidation | TESTING |

**Acceptance Criteria:**
* Expired access tokens refresh seamlessly using valid refresh cookie
* Replay of used refresh token instantly revokes all active sessions for that user

**Deliverables:**
* Token rotation service in apps/api/src/modules/auth/

---
### AYU-AUTH-006 – Password Reset & Account Recovery Flow

**Description:** Implement secure password reset with time-limited crypto tokens, email dispatch, and active session invalidation.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-001
* AYU-BE-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-006-01 | Implement forgot-password endpoint generating 32-byte cryptographically secure random token (15m expiry) | BACKEND |
| AYU-AUTH-006-02 | Dispatch password reset email with secure action link containing hash verification | BACKEND |
| AYU-AUTH-006-03 | Implement reset-password endpoint verifying token, updating password hash, and clearing token | BACKEND |
| AYU-AUTH-006-04 | Invalidate all existing active refresh tokens and sessions upon successful password reset | BACKEND |
| AYU-AUTH-006-05 | Write tests asserting that expired or tampered reset tokens are rejected | TESTING |

**Acceptance Criteria:**
* Password reset link expires after 15 minutes or single use
* Resetting password terminates all active sessions across all devices

**Deliverables:**
* Password recovery in apps/api/src/modules/auth/

---
### AYU-AUTH-007 – Multi-Tenant Organization Management Service

**Description:** Implement organization creation, business profile management, PAN/GSTIN validation, and tenant isolation rules.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-003
* AYU-AUTH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-007-01 | Implement CreateOrganizationDto validating business constitution, PAN, GSTIN, and registered address | BACKEND |
| AYU-AUTH-007-02 | Implement OrganizationService.create allocating UUID, setting status: PENDING_REVIEW, and level: 1 | BACKEND |
| AYU-AUTH-007-03 | Automatically assign creator as SELLER_OWNER in organization_members table | BACKEND |
| AYU-AUTH-007-04 | Implement tenant profile update endpoint with validation preventing PAN/GSTIN modification post-verification | BACKEND |
| AYU-AUTH-007-05 | Implement GET /organizations/my listing all organizations the user belongs to with role badges | BACKEND |
| AYU-AUTH-007-06 | Write unit tests verifying multi-tenant creation and creator ownership assignment | TESTING |

**Acceptance Criteria:**
* Organization creation establishes tenant workspace with creator as owner
* Verified PAN/GSTIN fields locked from unauthorized post-approval edits

**Deliverables:**
* Organization module in apps/api/src/modules/organizations/

---
### AYU-AUTH-008 – Organization Member Invitation & Onboarding

**Description:** Implement team member invitation by email, role assignment (SELLER_STAFF, DISTRIBUTOR), and acceptance flow.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-008-01 | Implement InviteMemberDto with email, role, and permission overrides | BACKEND |
| AYU-AUTH-008-02 | Generate signed invitation token with 7-day expiration and dispatch invitation email | BACKEND |
| AYU-AUTH-008-03 | Implement accept-invitation endpoint adding user to organization_members with ACTIVE status | BACKEND |
| AYU-AUTH-008-04 | Implement remove-member and change-role endpoints restricted to SELLER_OWNER | BACKEND |
| AYU-AUTH-008-05 | Write tests ensuring non-owners cannot invite or remove organization members | TESTING |

**Acceptance Criteria:**
* Organization owners can invite staff with specific roles
* Invited users onboard smoothly with automatic tenant association

**Deliverables:**
* Member invitation service in apps/api/src/modules/organizations/

---
### AYU-AUTH-009 – Frontend Authentication State & Route Guards

**Description:** Implement client-side authentication screens, Zustand auth store, persistent tokens, and Next.js route protection.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-FE-008
* AYU-AUTH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-009-01 | Implement RegisterForm and LoginForm components in apps/web with Zod validation | FRONTEND |
| AYU-AUTH-009-02 | Implement OtpVerificationModal with auto-focus inputs and countdown resend timer | FRONTEND |
| AYU-AUTH-009-03 | Implement Next.js middleware.ts intercepting protected routes (/account/*, /seller/*, /admin/*) | FRONTEND |
| AYU-AUTH-009-04 | Implement persistent useAuthStore with user profile, active tenant ID, and logout action | FRONTEND |
| AYU-AUTH-009-05 | Implement UserProfileDropdown in header with organization switcher and sign-out button | FRONTEND |
| AYU-AUTH-009-06 | Write Playwright tests verifying registration, login, and protected route redirection | TESTING |

**Acceptance Criteria:**
* Authentication screens render with authentic design tokens and responsive layouts
* Route middleware reliably blocks unauthorized navigation to private workspaces

**Deliverables:**
* Auth frontend in apps/web/src/features/auth/

---
### AYU-AUTH-010 – Auth & Tenancy Integration Testing Suite

**Description:** Write end-to-end integration test suites verifying authentication security, token rotation, tenant isolation, and failure modes.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-010-01 | Write Supertest suite for complete registration, OTP verification, and login cycle | TESTING |
| AYU-AUTH-010-02 | Write test asserting cross-tenant data isolation: User in Org A cannot access Org B resources | TESTING |
| AYU-AUTH-010-03 | Write test verifying refresh token replay detection and session termination | TESTING |
| AYU-AUTH-010-04 | Write test verifying password reset token single-use invalidation | TESTING |
| AYU-AUTH-010-05 | Achieve >90% code coverage across auth and organizations modules | TESTING |

**Acceptance Criteria:**
* Complete auth test suite passes with zero failures
* Code coverage exceeds 90% across authentication logic

**Deliverables:**
* Auth tests in apps/api/test/auth.e2e-spec.ts
