# AyurSetu Architecture – Authentication & Identity Lifecycle Specification

**Document ID:** `AYU-ARCH-AUTH-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-ARCH-007`  
**Standard:** NIST SP 800-63B / OWASP ASVS v4.0 / Indian DPDPA 2023  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html` (Auth Modals & Verification Flow)  

---

## 1. Executive Summary & Identity Scope

The AyurSetu Authentication & Identity Architecture governs secure identification, credential verification, and token lifecycle management for all ecosystem participants: retail consumers, registered Ayurvedic Vaidyas, enterprise manufacturing sellers, third-party laboratory auditors, and regulatory officers.

The design adheres to **NIST SP 800-63B** Level 2 identity assurance, enforcing cryptographic password hashing with **Argon2id**, a **dual-token (JWT + Refresh Token)** rotation system with automated reuse detection (family tracking), **SameSite=Lax HttpOnly cookies** for Next.js SSR and web clients, **Google OAuth 2.0 with PKCE**, and **Redis-backed OTP verification** with rate limiting and anti-replay protection.

---

## 2. Dual-Token Architecture & Refresh Token Family Tracking

AyurSetu implements short-lived JWT access tokens paired with cryptographically secure, rotating refresh tokens stored in PostgreSQL and validated against Redis:

```mermaid
sequenceDiagram
    autonumber
    actor Client as Next.js Web / Admin
    participant Gateway as NestJS AuthController
    participant AuthService as AuthService
    participant DB as PostgreSQL (Session Table)
    participant Redis as Redis Token Cache

    Client->>Gateway: POST /auth/login { email, password }
    Gateway->>AuthService: Validate credentials (Argon2id)
    AuthService->>DB: Create RefreshSession (familyId, tokenHash, expiresAt)
    AuthService->>Client: Return AccessToken (15m in JSON/Header) + RefreshToken (7d in HttpOnly Cookie)
    
    Note over Client,Gateway: 15 minutes elapse (Access Token expires)
    
    Client->>Gateway: POST /auth/refresh (Cookie: refreshToken_v1)
    Gateway->>AuthService: Rotate token
    AuthService->>DB: Check refreshToken_v1
    alt Token is Valid & Unused
        AuthService->>DB: Mark refreshToken_v1 as USED, issue refreshToken_v2 (same familyId)
        AuthService->>Client: Return New AccessToken + refreshToken_v2
    else Token Reuse Detected (Compromised Token Presented)
        AuthService->>DB: REVOKE ENTIRE FAMILY (familyId)!
        AuthService->>Redis: Blacklist all associated active tokens
        AuthService-->>Client: 401 Unauthorized (Security Breach Detected)
    end
```

### 2.1 Token Specifications & Payloads:

#### Access Token (JWT):
* **Lifespan:** 15 minutes (`900s`).
* **Algorithm:** HMAC-SHA256 (`HS256`) or RSA-256 (`RS256`) signed with `JWT_ACCESS_SECRET`.
* **Payload:**
```json
{
  "sub": "usr_9b1deb4d3b7d4e89",
  "email": "dr.sharma@keralaayur.in",
  "roles": ["MANUFACTURER_ADMIN"],
  "activeOrgId": "org_5c9a721b",
  "orgRoles": ["ORG_OWNER"],
  "permissions": ["PRODUCT_CREATE", "BATCH_RELEASE", "RFQ_SUBMIT"],
  "jti": "jwt_d824a1b0",
  "iat": 1729860000,
  "exp": 1729860900
}
```

#### Refresh Token:
* **Lifespan:** 7 days (`604800s`).
* **Storage:** Cryptographically hashed with SHA-256 before persistence in the `sessions` table.
* **Family Tracking Model:** Each session chain shares an immutable `familyId` (UUIDv4). If an adversary replays an already-used refresh token, the backend detects family divergence and immediately revokes all sessions belonging to that `familyId`.

---

## 3. Storage Strategy: HttpOnly Cookies vs. Authorization Headers

To support both Next.js 16 Server-Side Rendering (SSR), Static Optimization, and client-side SPA mutations, AyurSetu implements a hybrid storage model:

```mermaid
graph TD
    subgraph ClientEnvironments["Client Storage & Transmission Matrix"]
        NextSSR["Next.js 16 Server Components (SSR)"]
        NextClient["Next.js 16 Client Components (RCC)"]
        MobileApp["External Mobile App / Third-Party API Client"]
    end

    subgraph CookieTransport["Secure Cookie Transport"]
        AccessCookie["__Host-ayursetu-at<br/>- SameSite=Lax<br/>- HttpOnly; Secure<br/>- Path=/; Max-Age=900"]
        RefreshCookie["__Host-ayursetu-rt<br/>- SameSite=Lax<br/>- HttpOnly; Secure<br/>- Path=/api/v1/auth; Max-Age=604800"]
    end

    subgraph HeaderTransport["Authorization Header Transport"]
        AuthHeader["Authorization: Bearer <JWT><br/>- Read from Client Memory State"]
    end

    NextSSR --> CookieTransport
    NextClient --> CookieTransport
    MobileApp --> HeaderTransport

    CookieTransport --> NestJSGuard["NestJS JwtAuthGuard"]
    HeaderTransport --> NestJSGuard
```

### 3.1 Security Cookie Attributes:
* **Prefix:** `__Host-` prefix enforces that cookies must be served over HTTPS only and are bound strictly to the current domain (no sub-domain leakage).
* **`HttpOnly`:** Enforced on both access and refresh cookies, preventing extraction by cross-site scripting (XSS) vectors.
* **`SameSite=Lax`:** Protects against Cross-Site Request Forgery (CSRF) for state-changing POST/PUT requests while allowing top-level navigation links.
* **`Secure`:** Transmitted exclusively over TLS encrypted channels (disabled only in local test environments).

---

## 4. Google OAuth 2.0 with PKCE & Account Linking Handshake

AyurSetu supports federated social authentication via Google Identity Services using **Proof Key for Code Exchange (PKCE)** to protect against authorization code interception:

```mermaid
sequenceDiagram
    autonumber
    actor User as Vaidya / Consumer
    participant Web as Next.js Web App
    participant API as NestJS AuthModule
    participant Google as Google Identity Server
    participant DB as PostgreSQL Database

    User->>Web: Clicks "Continue with Google"
    Web->>Web: Generate codeVerifier & codeChallenge (SHA-256)
    Web->>Google: Redirect to /oauth/authorize (client_id, challenge, state)
    Google->>User: Prompts consent & credential selection
    Google-->>Web: Redirects to /auth/callback (code, state)
    Web->>API: POST /auth/oauth/google { code, codeVerifier, state }
    API->>Google: POST /oauth/token (code, codeVerifier)
    Google-->>API: Returns { id_token, access_token }
    API->>API: Verify Google ID token signature & extract email
    API->>DB: Find user by email or googleId
    alt User Exists
        API->>DB: Link googleId if not linked
    else New User
        API->>DB: Create User (Role: CONSUMER / VAIDYA_PROVISIONAL)
    end
    API-->>Web: Set Secure Session Cookies & Return JWT
```

---

## 5. SMS / Email OTP Verification Architecture & Replay Defense

For user self-registration, phone number verification, and high-privilege regulatory actions (e.g. submitting Form 25D license filings), an OTP verification engine is deployed:

```mermaid
flowchart TD
    Req["User Requests OTP (Phone: +91-9876543210)"] --> RateLimit{"Check Redis Rate Limit<br/>Key: otp:rl:phone:+919876543210"}
    RateLimit -- > 3 requests in 10 mins --> BlockRate["429 Too Many Requests (Cooldown: 10m)"]
    RateLimit -- Allowed --> GenOTP["Generate Cryptographic 6-Digit OTP (crypto.randomInt)"]
    
    GenOTP --> HashOTP["Hash OTP with HMAC-SHA256(Secret)"]
    HashOTP --> SaveRedis["Store in Redis: otp:verify:+919876543210<br/>Value: { hash, attemptsRemaining: 5 }<br/>TTL: 300 seconds (5 mins)"]
    SaveRedis --> Dispatch["Dispatch via SMS Gateway (CDAC / SMS Country)"]

    UserSubmit["User Submits OTP in UI"] --> VerifyLookup{"Find Key in Redis?"}
    VerifyLookup -- Expired / Missing --> ErrExpired["400 OTP Expired. Please Request New."]
    VerifyLookup -- Found --> CheckAttempts{"attemptsRemaining > 0?"}
    CheckAttempts -- No --> BurnKey["Burn OTP Key & Block Phone for 30m"]
    CheckAttempts -- Yes --> CompareHash{"Compare HMAC-SHA256"}
    
    CompareHash -- Mismatch --> DecAttempt["Decrement attemptsRemaining in Redis & Return 400"]
    CompareHash -- Match --> Consume["DEL Key Immediately (Anti-Replay) & Mark Phone Verified"]
```

### 5.1 OTP Security Rules:
1. **Short TTL:** 300 seconds (5 minutes).
2. **Strict Attempt Capping:** Maximum 5 incorrect verification attempts before key deletion and a 30-minute lock.
3. **Instant Key Invalidation:** The key is purged atomically (`DEL`) upon the first successful validation to prevent replay attacks.
4. **No Plaintext Persistence:** OTP values are never written to logs or database tables in plaintext.

---

## 6. Session Revocation, Multi-Device Logout & Token Blacklisting

When an administrative user or consumer triggers `"Log out of all devices"` or changes their password, all active sessions must be invalidated immediately:

```mermaid
graph TD
    UserAction["User Initiates: Multi-Device Logout / Password Reset"] --> API["NestJS AuthModule"]
    API --> DB["PostgreSQL: UPDATE sessions SET is_revoked = true WHERE user_id = $1"]
    API --> RedisBlacklist["Redis: SET token:bl:<jti> 1 EX 900 (Blacklist until JWT exp)"]
    API --> ClearCookies["Clear Client Cookies (__Host-ayursetu-at, __Host-ayursetu-rt)"]
    
    NextRequest["Inbound Request with Old JWT"] --> AuthGuard["JwtAuthGuard"]
    AuthGuard --> RedisCheck{"Check Redis: EXISTS token:bl:<jti>"}
    RedisCheck -- Yes (Blacklisted) --> Deny401["401 Unauthorized: Session Revoked"]
    RedisCheck -- No --> Allow200["Allow Request"]
```

### 6.1 Blacklist Cleanup Strategy:
Because access tokens have a maximum lifespan of 15 minutes (`900s`), blacklisted JTIs stored in Redis have an automatic TTL set to `exp - now()`. This ensures Redis memory never accumulates stale blacklist records.

---

## 7. Statutory & Compliance Alignment

* **DPDPA 2023 Compliance:** User phone numbers and email addresses are treated as sensitive digital personal identifiers. Consent records are stored at registration with timestamps and privacy policy versions.
* **Audit Trail Integration:** Every successful login, failed attempt, 2FA prompt, password reset, and session revocation generates an immutable log entry in `AuditModule` capturing IP, User-Agent, and event type.

