# AyurSetu SRS – System Boundaries, Context Diagrams & External Interfaces

**Document ID:** `AYU-SRS-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Informed by Prototype:** `AyurSetu-Website (2).html` (Client views, API requests, Session flows)

---

## 1. System Context & C4 Architectural Boundaries

AyurSetu is engineered as a **Modular Monolith** inside an npm Workspaces monorepo. It cleanly decouples user-facing web applications from administrative operations and backend REST API services while sharing a unified PostgreSQL data layer.

### C4 Level 1 Context Diagram

```mermaid
graph TD
    subgraph External Users
        MFR[AYUSH Manufacturer]
        BRD[Brand Owner]
        DST[Wholesale Distributor]
        CST[Retail Customer]
        CON[Regulatory Consultant]
        ADM[Internal Platform Admin]
    end

    subgraph AyurSetu Platform Boundary
        WEB[Public Web Portal - apps/web<br/>Next.js 16+ / Port 3000]
        ADMIN[Admin Console - apps/admin<br/>Next.js 16+ / Port 3001]
        API[Central REST API - apps/api<br/>NestJS 10+ / Port 4000 /api/v1]
        DB[(Primary Database<br/>PostgreSQL 16+ / Port 5432)]
    end

    subgraph External Boundary Adapters
        PAY[Payment Gateway Adapter<br/>Razorpay / UPI / NetBanking]
        STR[Encrypted Storage Adapter<br/>S3 / R2 Pre-Signed URLs]
        NOTIF[Notification Gateway Adapter<br/>SMS / Email / WhatsApp]
        GOV[Official AYUSH Portals<br/>Offline/Official Procedural Submissions]
    end

    MFR -->|HTTPS| WEB
    BRD -->|HTTPS| WEB
    DST -->|HTTPS| WEB
    CST -->|HTTPS| WEB
    CON -->|HTTPS| WEB
    ADM -->|HTTPS| ADMIN

    WEB -->|REST JSON /api/v1| API
    ADMIN -->|REST JSON /api/v1| API
    API -->|Prisma ORM TCP| DB

    API -.->|Decoupled Interface| PAY
    API -.->|Decoupled Interface| STR
    API -.->|Decoupled Interface| NOTIF
    API -.->|Consultant Coordination| GOV
```

---

## 2. Monorepo Application Boundaries

| Application | Technology | Runtime Port | Primary Domain & Responsibility |
|---|---|---|---|
| `apps/web` | Next.js 16.4+ (App Router, React 19) | `3000` | Public marketplace storefront, product detail pages, shopping cart, B2B wholesale catalogue, RFQ submission wizard, client regulatory portal, and customer account management. |
| `apps/admin` | Next.js 16.4+ (App Router, React 19) | `3001` | Internal operations, manufacturer/distributor verification desk, product catalog moderation, regulatory case oversight, dispute resolution, and audit logs. |
| `apps/api` | NestJS 10.4+ (Modular Monolith) | `4000` | Centralized business logic, REST API (/api/v1), authentication, RBAC authorization, transactional workflows, and Prisma database access. |
| `packages/types` | Pure TypeScript | — | Shared interfaces, DTOs, domain models, and status enums. |
| `packages/validations` | Zod | — | Shared runtime validation schemas for forms and API payloads. |
| `packages/ui` | React 19, Tailwind CSS 4, Radix UI | — | Shared atomic UI components, design tokens, data tables, and dialogs. |
| `packages/utils` | Pure TypeScript | — | Shared currency (INR), date, formatting, and calculation utilities. |

---

## 3. Communication Protocols & Standards

1. **Client-to-Backend Protocol:** All communication between frontend applications (`apps/web`, `apps/admin`) and the backend (`apps/api`) occurs over **HTTPS** using standard **RESTful JSON payloads**.
2. **Global Base URI:** All endpoints reside under the uniform prefix `/api/v1`.
3. **Session Transport:**
   * Primary: `Authorization: Bearer <JWT_ACCESS_TOKEN>` header.
   * Session Refresh: Secure, `HttpOnly`, `SameSite=Lax` cookies containing the rotating refresh token.
4. **Tenant Context Header:** All organization-scoped operations require the `X-Organization-Id: <UUID>` header, validated by NestJS authorization guards.

---

## 4. External Boundary Adapters (Decoupled Interfaces)

To ensure zero vendor lock-in and enable smooth local testing without third-party credentials:

### 4.1 Payment Gateway Adapter Interface
```typescript
export interface PaymentGatewayAdapter {
  createPaymentOrder(orderId: string, amountPaise: number, currency: string): Promise<PaymentOrderResult>;
  verifyPaymentSignature(paymentId: string, orderId: string, signature: string): Promise<boolean>;
  initiateRefund(paymentId: string, amountPaise: number, reason: string): Promise<RefundResult>;
}
```
*Local development uses `MockPaymentAdapter` returning simulated success payloads.*

### 4.2 Document Storage Adapter Interface
```typescript
export interface StorageAdapter {
  generateUploadUrl(fileName: string, mimeType: string, organizationId: string): Promise<PreSignedUploadUrl>;
  generateDownloadUrl(fileKey: string, expirationSeconds: number): Promise<string>;
  deleteFile(fileKey: string): Promise<boolean>;
}
```
*Local development stores files in a private workspace volume.*
