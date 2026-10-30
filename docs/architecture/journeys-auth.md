# AyurSetu Architecture – Authentication & Account User Journeys

**Document ID:** `AYU-JRN-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  

---

## 1. Journey Overview

AyurSetu supports local credential authentication (Email/Phone + Password with OTP) and Google OAuth 2.0 social login, protected by a dual-token JWT architecture.

---

## 2. Journey Flows & Sequence Diagrams

### 2.1 User Self-Registration & OTP Verification Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as User / Buyer
    participant Web as Web Client (apps/web)
    participant Auth as Auth Module (apps/api)
    participant DB as PostgreSQL Database

    User->>Web: Enters Full Name, Email, Mobile & Password
    Web->>Auth: POST /api/v1/auth/register
    Auth->>DB: Check duplicate email / phone
    alt Duplicate Found
        Auth-->>Web: 409 Conflict ("Email or phone already registered")
        Web-->>User: Displays inline field conflict error
    else Available
        Auth->>Auth: Hash password (Argon2id)
        Auth->>DB: Create User (status: UNVERIFIED)
        Auth->>Auth: Generate 6-digit OTP (10m expiry)
        Auth-->>Web: 201 Created (verificationToken)
        Web-->>User: Renders OTP Verification Modal
        User->>Web: Submits 6-digit OTP
        Web->>Auth: POST /api/v1/auth/verify-otp
        Auth->>DB: Set status: ACTIVE, emailVerified: true
        Auth-->>Web: Sets HttpOnly refreshToken cookie & returns accessToken
        Web-->>User: Redirects to Welcome / Onboarding Dashboard
    end
```

### 2.2 Google OAuth 2.0 & Account Linking Handshake

```mermaid
sequenceDiagram
    autonumber
    actor User as User
    participant Web as Web Client (apps/web)
    participant API as Auth Module (apps/api)
    participant Google as Google Identity Services
    participant DB as PostgreSQL Database

    User->>Web: Clicks "Continue with Google"
    Web->>API: GET /api/v1/auth/google
    API-->>Web: 302 Redirect to Google OAuth Consent Screen
    Web->>Google: Authenticates with Google Credentials
    Google-->>API: 302 Callback with Authorization Code
    API->>Google: Exchange Code for Profile (email, name, picture)
    API->>DB: Query User by googleId OR email
    alt Existing Account with matching Email
        API->>DB: Link googleId to existing user
    else New User
        API->>DB: Create User (role: CUSTOMER, status: ACTIVE)
    end
    API-->>Web: Redirects with HttpOnly refresh cookie & token exchange code
    Web->>API: POST /api/v1/auth/exchange
    API-->>Web: Returns JWT accessToken + active tenant profile
    Web-->>User: Authenticated User Session Live
```

### 2.3 JWT Token Refresh & Replay Protection

* **Access Token Expiry:** 15 Minutes.
* **Refresh Token Expiry:** 7 Days (stored in `HttpOnly`, `SameSite=Lax`, `Secure` cookie).
* **Automatic Silent Rotation:** When an access token expires (401), the frontend Axios interceptor pauses queued requests, calls `POST /api/v1/auth/refresh`, receives a new key pair, invalidates the old refresh token family, and replays queued requests without disrupting user activity.
