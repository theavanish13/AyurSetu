# PHASE 07 – Authentication & Organization Management

**Phase Number:** 07  
**Status:** BACKLOG  
**Focus Areas:** AUTH, ORGANIZATIONS, SECURITY  

---

## 1. Phase Overview & Objectives

This phase delivers key functional capabilities for AyurSetu, establishing parallel execution paths across backend services, frontend applications, API contracts, and quality verification.

---

## 2. Parallel Development Strategy

* **API Contract Alignment:** Backend DTOs and frontend client interfaces are aligned via `@ayursetu/types` and `@ayursetu/validations`.
* **Parallel Workstreams:**
  * **Backend Team:** Delivers controllers, services, Prisma queries, and unit tests.
  * **Frontend Team:** Delivers screens, forms, tables, and mock integration states.
* **Continuous Integration:** Automated Jest tests and Playwright/Supertest integration tests ensure zero regressions upon merge.

---

## 3. Tasks & Subtasks Breakdown

### AYU-AUTH-001 – User Registration & Account Creation

**Description:** Implement secure user registration for buyers, organization owners, and staff with input validation, duplicate checks, and password hashing.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-DB-009
* AYU-ARCH-007
* AYU-FE-005

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-001-01 | Define RegisterUserDto with email, phone, and password validation | BACKEND |
| AYU-AUTH-001-02 | Implement AuthService.register with duplicate email/phone check | BACKEND |
| AYU-AUTH-001-03 | Implement AuthController.register endpoint (POST /api/v1/auth/register) | BACKEND |
| AYU-AUTH-001-04 | Build RegistrationPage and Form with Zod validation in apps/web | FRONTEND |
| AYU-AUTH-001-05 | Connect registration UI to backend API and handle success/error states | INTEGRATION |
| AYU-AUTH-001-06 | Write unit tests for registration service and controller | TESTING |


**Acceptance Criteria:**
* Duplicate email registrations rejected with 409 Conflict
* Password complexity validated (min 8 chars, uppercase, lowercase, number, symbol)
* Password hashed securely using Argon2id/bcrypt
* Frontend displays field-level validation errors cleanly

**Deliverables:**
* Registration API endpoint
* Registration web form
* Unit and integration tests

---
### AYU-AUTH-002 – Local User Authentication & Login Pipeline

**Description:** Implement local credential authentication with email/password, credential verification, and secure session establishment.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-002-01 | Define LoginDto and credential validation | BACKEND |
| AYU-AUTH-002-02 | Implement LocalStrategy and Passport authentication flow | BACKEND |
| AYU-AUTH-002-03 | Implement AuthController.login endpoint (POST /api/v1/auth/login) | BACKEND |
| AYU-AUTH-002-04 | Build LoginPage and LoginForm with redirect handling in apps/web & apps/admin | FRONTEND |
| AYU-AUTH-002-05 | Connect login form to API, store tokens, and redirect to dashboard | INTEGRATION |
| AYU-AUTH-002-06 | Write login unit and integration tests | TESTING |


**Acceptance Criteria:**
* Valid credentials return access token and set HTTP-only refresh cookie
* Invalid credentials return 401 Unauthorized with generic error message
* Account lockout triggered after 5 consecutive failed attempts

**Deliverables:**
* Login API endpoint
* Web & Admin login screens
* Auth unit tests

---
### AYU-AUTH-003 – User Logout & Session Revocation

**Description:** Implement secure logout endpoint clearing HTTP-only refresh token cookies and invalidating active session records.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-003-01 | Implement AuthService.logout invalidating refreshToken in database | BACKEND |
| AYU-AUTH-003-02 | Implement AuthController.logout endpoint (POST /api/v1/auth/logout) | BACKEND |
| AYU-AUTH-003-03 | Build Logout button and clear client-side token storage in web & admin | FRONTEND |
| AYU-AUTH-003-04 | Integrate logout flow with redirection to login page | INTEGRATION |
| AYU-AUTH-003-05 | Write logout tests verifying cookie deletion and session invalidation | TESTING |


**Acceptance Criteria:**
* Refresh cookie cleared with max-age=0
* Subsequent refresh requests with old token fail

**Deliverables:**
* Logout endpoint
* Client-side session clearing logic
* Integration tests

---
### AYU-AUTH-004 – JWT Access & Refresh Token Management

**Description:** Implement dual token system: short-lived JWT access token (15m) and long-lived refresh token (7d) with automatic rotation.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-004-01 | Configure JwtModule with asymmetric keys / secret and token expiry options | BACKEND |
| AYU-AUTH-004-02 | Implement AuthService.refreshTokens rotating refresh token family | BACKEND |
| AYU-AUTH-004-03 | Implement AuthController.refresh endpoint (POST /api/v1/auth/refresh) | BACKEND |
| AYU-AUTH-004-04 | Configure Axios interceptor in apps/web & apps/admin to handle 401 with refresh | FRONTEND |
| AYU-AUTH-004-05 | Test token rotation and replay detection | TESTING |


**Acceptance Criteria:**
* Expired access token automatically refreshed in background without logging out user
* Reused refresh tokens invalidate entire token family immediately

**Deliverables:**
* Token rotation backend service
* Frontend auto-refresh interceptor
* Security tests

---
### AYU-AUTH-005 – Google OAuth 2.0 & Account Linking

**Description:** Implement Google OAuth 2.0 social login, profile extraction, and automatic linking with existing email accounts.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-002

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-005-01 | Implement GoogleStrategy using Passport and verify profile claims | BACKEND |
| AYU-AUTH-005-02 | Implement AuthController.googleAuth and callback endpoints | BACKEND |
| AYU-AUTH-005-03 | Build Google Login button in web & admin login pages | FRONTEND |
| AYU-AUTH-005-04 | Handle OAuth popup / redirect callback and store session tokens | INTEGRATION |
| AYU-AUTH-005-05 | Write tests for OAuth account linking and existing email collision | TESTING |


**Acceptance Criteria:**
* Users can sign in with Google
* Existing local accounts link cleanly via verified email

**Deliverables:**
* Google OAuth backend endpoints
* Social login UI buttons
* OAuth callback handlers

---
### AYU-AUTH-006 – Email Verification & Password Recovery

**Description:** Implement secure email verification tokens and forgotten password reset workflows with expiring tokens.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-001

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-006-01 | Implement verification token generator and email sending interface | BACKEND |
| AYU-AUTH-006-02 | Implement password reset request and confirm endpoints | BACKEND |
| AYU-AUTH-006-03 | Build ForgotPassword and ResetPassword pages with validation | FRONTEND |
| AYU-AUTH-006-04 | Connect password reset forms to API and show success confirmation | INTEGRATION |
| AYU-AUTH-006-05 | Write tests for token expiration and one-time use | TESTING |


**Acceptance Criteria:**
* Reset tokens expire after 30 minutes
* Tokens are strictly single-use

**Deliverables:**
* Password reset API
* Frontend recovery screens
* Token security tests

---
### AYU-AUTH-007 – Organization Creation & Profile Setup

**Description:** Implement organization onboarding for Manufacturers, Brand Owners, and Distributors with business profile attributes.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-001
* AYU-DB-009

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-007-01 | Define CreateOrganizationDto (name, type, gstin, address, phone) | BACKEND |
| AYU-AUTH-007-02 | Implement OrganizationsService.create and assign creator as SELLER_OWNER | BACKEND |
| AYU-AUTH-007-03 | Implement OrganizationsController CRUD endpoints | BACKEND |
| AYU-AUTH-007-04 | Build OrganizationOnboardingPage and multi-step profile wizard in apps/web | FRONTEND |
| AYU-AUTH-007-05 | Integrate organization creation wizard with backend API | INTEGRATION |
| AYU-AUTH-007-06 | Write unit and integration tests for organization creation | TESTING |


**Acceptance Criteria:**
* Organization created with unique slug and verified GSTIN format
* Creator automatically assigned SELLER_OWNER role in organization
* Organization status initialized as DRAFT

**Deliverables:**
* Organization API module
* Onboarding wizard UI
* Integration test suite

---
### AYU-AUTH-008 – Organization Memberships & Role Assignment

**Description:** Implement organization membership management, member listing, role assignment (Staff, Manager), and removal.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-007

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-008-01 | Define OrganizationMember endpoints (list, updateRole, removeMember) | BACKEND |
| AYU-AUTH-008-02 | Implement membership authorization checks (only SELLER_OWNER can modify roles) | BACKEND |
| AYU-AUTH-008-03 | Build OrganizationTeamSettings page with member table and role select in apps/web | FRONTEND |
| AYU-AUTH-008-04 | Connect team settings UI to membership APIs | INTEGRATION |
| AYU-AUTH-008-05 | Write tests verifying membership permissions and owner protection | TESTING |


**Acceptance Criteria:**
* Owner cannot be removed from organization
* Role updates reflected immediately in permission context

**Deliverables:**
* Membership API endpoints
* Team management UI
* Membership test suite

---
### AYU-AUTH-009 – Organization Member Invitations & Acceptance Flow

**Description:** Implement email invitations for inviting staff members to join an organization with expiring signed tokens.

**Priority:** HIGH

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-009-01 | Define InviteMemberDto and invitation token generation | BACKEND |
| AYU-AUTH-009-02 | Implement OrganizationsService.inviteMember and acceptInvitation | BACKEND |
| AYU-AUTH-009-03 | Build InviteMemberModal and AcceptInvitationPage in apps/web | FRONTEND |
| AYU-AUTH-009-04 | Connect invitation workflow to API and handle user onboarding | INTEGRATION |
| AYU-AUTH-009-05 | Write tests for invitation expiry and duplicate email prevention | TESTING |


**Acceptance Criteria:**
* Invitation tokens expire after 7 days
* Accepting invitation creates membership record with assigned role

**Deliverables:**
* Invitation API endpoints
* Invitation modal and acceptance page
* Test suites

---
### AYU-AUTH-010 – Multi-Tenant Organization Context Switching

**Description:** Implement organization context switcher allowing users belonging to multiple organizations to switch their active tenant session.

**Priority:** CRITICAL

**Status:** BACKLOG

**Dependencies:**
* AYU-AUTH-008
* AYU-FE-008

**Subtasks:**

| ID | Subtask | Area |
|---|---|---|
| AYU-AUTH-010-01 | Implement OrganizationsController.switchContext validating membership | BACKEND |
| AYU-AUTH-010-02 | Build OrganizationSwitcher dropdown in top navigation bar of apps/web & apps/admin | FRONTEND |
| AYU-AUTH-010-03 | Update ApiClient to inject active X-Organization-Id header on all tenant calls | FRONTEND |
| AYU-AUTH-010-04 | Test context switching and verify state isolation across organizations | TESTING |


**Acceptance Criteria:**
* Context switcher lists all organizations where user is an active member
* Active organization header is transmitted with API requests

**Deliverables:**
* Tenant switcher API
* Organization switcher UI component
* Isolation tests

---
