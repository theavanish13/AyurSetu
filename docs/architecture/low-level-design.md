# AyurSetu Architecture – Low-Level Design (LLD) & Service Interactions

**Document ID:** `AYU-ARCH-LLD-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-ARCH-002`  
**Standard:** Enterprise Modular Monolith (NestJS 11+ / TypeScript / Prisma / PostgreSQL / EventEmitter2)  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html`  

---

## 1. Executive Summary & Design Scope

The Low-Level Design (LLD) specifies the internal architectural mechanics, module dependency injection graphs, execution pipelines, data transformations, event emission patterns, and transaction demarcation rules for the centralized backend (`apps/api`).

By strictly codifying module boundaries, preventing circular dependencies, and mandating standardized data transformations, this design ensures that the 20 business domain modules remain modular, testable, and maintainable.

---

## 2. NestJS Module Dependency Graph & Boundaries

The modular monolith organizes business logic into 20 encapsulated domain modules registered in `AppModule`. Inter-module communication is strictly governed by dependency injection rules:

```mermaid
graph TD
    App[AppModule<br/>apps/api/src/app.module.ts] --> Core[Core Cross-Cutting Modules]
    App --> Domain[Business Domain Modules]

    subgraph Core["Core & Infrastructure Modules"]
        Config[ConfigModule<br/>Joi/Zod Environment]
        Prisma[PrismaModule<br/>Connection Pool & Tx]
        Redis[RedisModule<br/>ioredis & Redlock]
        Queue[QueueModule<br/>BullMQ & Workers]
        Storage[StorageModule<br/>S3/R2 Presigned URLs]
        Audit[AuditModule<br/>Forensic Event Logger]
        Notify[NotificationsModule<br/>Email / SMS / WhatsApp]
    end

    subgraph Domain["Business Domain Modules"]
        Auth[AuthModule] --> Users[UsersModule]
        Users --> Orgs[OrganizationsModule]
        Orgs --> Verif[VerificationModule]
        
        Verif --> Reg[RegulatoryModule]
        Reg --> Docs[DocumentsModule]
        
        Verif --> Products[ProductsModule]
        Products --> Categories[CategoriesModule]
        Products --> Inventory[InventoryModule]
        
        Inventory --> Cart[CartModule]
        Cart --> Orders[OrdersModule]
        Orders --> Payments[PaymentsModule]
        Payments --> Settlement[SettlementModule]
        
        Products --> B2B[B2BModule]
        B2B --> Quotes[QuotationsModule]
        Quotes --> Orders
        
        Products --> Search[SearchModule]
        Orders --> Logistics[LogisticsModule]
        App --> Admin[AdminModule]
    end

    %% Cross-cutting injection
    Auth -.-> Prisma
    Users -.-> Prisma
    Orgs -.-> Prisma
    Products -.-> Prisma
    Orders -.-> Prisma
    Orders -.-> Redis
    Payments -.-> Queue
    Docs -.-> Storage
    Admin -.-> Audit
```

### 2.1 Module Boundary & Encapsulation Rules:
1. **Public vs Private Services:**
   * A module MUST only export its public interfaces, DTOs, and high-level domain facade services (e.g. `ProductService`, `VerificationService`, `OrderService`).
   * Internal database repositories, private utility helpers, and specialized calculation algorithms MUST NOT be exported.
2. **Zero Circular Dependencies:**
   * Direct circular imports (`Module A` imports `Module B` and `Module B` imports `Module A`) are strictly prohibited.
   * `forwardRef()` is banned. Cross-domain notifications MUST be orchestrated via asynchronous domain events (`EventEmitter2`) or mediator workers (`BullMQ`).
3. **Multi-Tenant Context Scoping:**
   * Domain services accepting operations on tenant resources MUST require the `organizationId` parameter, extracted by the controller from `req.organization.id`.

---

## 3. Request-to-Database Data Flow Pipeline

Every incoming HTTP request traverses a standardized 7-stage execution pipeline from client ingress to database persistence and back:

```mermaid
sequenceDiagram
    autonumber
    actor Client as Web / Admin Client
    participant Main as Express / Fastify Adapter
    participant Guard as Guard Pipeline<br/>(JWT -> Tenant -> Permissions)
    participant Pipe as Global ValidationPipe<br/>(class-validator / Zod)
    participant Ctrl as Domain Controller
    participant Svc as Domain Service
    participant Tx as Prisma Transaction Manager
    participant DB as PostgreSQL Database
    participant Interceptor as TransformInterceptor<br/>(JSON Envelope)

    Client->>Main: HTTP POST /api/v1/orders/create-intent
    Main->>Guard: 1. Evaluate Security & Access Control
    alt Unauthorized / Forbidden
        Guard-->>Client: 401 Unauthorized / 403 Forbidden
    else Context Validated
        Guard->>Pipe: 2. Validate & Transform Request Payload
        alt Validation Fails
            Pipe-->>Client: 400 Bad Request (Validation Issue Details)
        else Validation Passes
            Pipe->>Ctrl: 3. Invoke Controller Action Handler
            Ctrl->>Svc: 4. Execute Business Logic (e.g. createOrderIntent)
            Svc->>Tx: 5. Open Prisma Interactive Transaction
            Tx->>DB: 6. Execute Atomic PostgreSQL Queries & Locks
            DB-->>Tx: Commit Acknowledged
            Tx-->>Svc: Transaction Result Entity
            Svc-->>Ctrl: Domain Entity Model
            Ctrl-->>Interceptor: 7. Format Response Data
            Interceptor-->>Client: 201 Created (ApiResponse<T> Envelope)
        end
    end
```

### 3.1 Pipeline Component Specifications:
* **Stage 1 (Guards):**
  * `JwtAuthGuard`: Validates bearer token signature and expiration claims.
  * `OrganizationTenantGuard`: Reads `X-Organization-Id` header, verifies user membership in `organization_members`, and attaches `req.organization`.
  * `PermissionsGuard`: Reads `@RequirePermissions(...)` and asserts presence in user permission claims.
* **Stage 2 (Validation Pipe):**
  * `whitelist: true`: Automatically strips extraneous payload properties not defined in the DTO.
  * `forbidNonWhitelisted: true`: Throws `400 Bad Request` if unapproved parameters are sent.
  * `transform: true`: Automatically transforms primitive strings to strongly-typed numbers, booleans, and nested DTO instances.
* **Stage 3 (Controller):**
  * Pure routing, parameter extraction, and HTTP status code mapping. Contains **zero business logic**.
* **Stage 4 (Service):**
  * Encapsulates domain logic, state machines, business invariant assertions, and calculation math.
* **Stage 5 (Transaction & ORM):**
  * Interacts with PostgreSQL exclusively through `PrismaService` using strongly-typed client queries.
* **Stage 6 (Response Interceptor):**
  * `TransformInterceptor`: Wraps data in standard `{ success: true, data: ..., meta: ... }` format.
  * Masks sensitive fields (password hashes, raw tokens).

---

## 4. Event-Driven Domain Notifications Architecture

To ensure decoupling across domain boundaries, modules communicate asynchronously using NestJS `EventEmitter2` and BullMQ:

```mermaid
flowchart TD
    Service["Domain Service<br/>(e.g. OrdersService)"] -->|this.eventEmitter.emit()| Bus["EventEmitter2 Bus<br/>(In-Process Event Dispatcher)"]

    Bus -->|Synchronous Handler| AuditHandler["AuditListener<br/>Record Forensic Log Entry"]
    Bus -->|Asynchronous Handler| CacheHandler["CacheInvalidationListener<br/>Evict Affected Redis Keys"]
    Bus -->|Asynchronous Handler| QueueProducer["BullMQ Queue Producer<br/>Enqueue Job to Redis"]

    subgraph Workers["BullMQ Background Workers"]
        EmailWorker["Email Worker<br/>(Resend / SES)"]
        SmsWorker["SMS Worker<br/>(MSG91 DLT)"]
        ReconcileWorker["Reconciliation Worker<br/>(Razorpay Polling)"]
    end

    QueueProducer -->|Job Payload| Workers
```

### 4.1 Canonical Domain Events & Payloads:

| Event Name | Emitting Module | Listening Modules | Asynchronous Worker Action |
| :--- | :--- | :--- | :--- |
| `auth.registered` | `AuthModule` | `NotificationsModule`, `AuditModule` | Dispatches 6-digit verification OTP via SMS and email. |
| `verification.approved` | `VerificationModule` | `OrganizationsModule`, `ProductsModule` | Activates Level 3 Verified Badge; indexes seller's live catalogue in search. |
| `regulatory.stage_changed` | `RegulatoryModule` | `NotificationsModule`, `AuditModule` | Dispatches milestone SMS/Email; computes next SLA countdown timer. |
| `order.placed` | `OrdersModule` | `InventoryModule`, `NotificationsModule` | Allocates physical batch numbers; sends order confirmation with tracking link. |
| `order.status_updated` | `OrdersModule` | `LogisticsModule`, `SettlementModule` | Triggers AWB generation (at `PACKED`); starts T+3 settlement countdown (at `DELIVERED`). |
| `b2b.rfq_submitted` | `B2BModule` | `QuotationsModule`, `NotificationsModule` | Matches verified manufacturers by category; broadcasts tender notification. |
| `payment.reconciled` | `PaymentsModule` | `OrdersModule`, `AuditModule` | Releases Redis stock lock into permanent inventory deduction upon dropped webhook recovery. |

---

## 5. Transaction Demarcation & Rollback Mechanics

Database mutations involving multiple tables or inventory reservations MUST execute within an interactive Prisma transaction to ensure strict ACID compliance:

```typescript
// apps/api/src/modules/orders/orders.service.ts
async executeCheckout(userId: string, orgId: string, checkoutDto: CheckoutDto): Promise<Order> {
  return await this.prisma.$transaction(async (tx) => {
    // 1. Validate and lock product stock atomically
    for (const item of checkoutDto.items) {
      const product = await tx.product.findUnique({
        where: { id: item.productId },
      });
      
      if (!product || product.stock < item.quantity) {
        throw new ConflictException(
          `Insufficient stock for formulation: ${product?.title || item.productId}`
        );
      }

      // Atomic stock decrement with constraint check
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    // 2. Create primary order record
    const order = await tx.order.create({
      data: {
        userId,
        organizationId: orgId,
        status: OrderStatus.ORDER_PLACED,
        totalAmount: checkoutDto.totalAmount,
        shippingAddress: checkoutDto.shippingAddress,
      },
    });

    // 3. Create line items with allocated batch numbers
    await tx.orderItem.createMany({
      data: checkoutDto.items.map((item) => ({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        taxAmount: item.taxAmount,
      })),
    });

    // 4. Record audit trail within identical transaction
    await tx.auditLog.create({
      data: {
        actorId: userId,
        action: 'ORDER_CREATED',
        targetResource: 'order',
        targetResourceId: order.id,
      },
    });

    return order;
  }, {
    timeout: 10000, // 10 second transaction deadline
    isolationLevel: Prisma.TransactionIsolationLevel.ReadCommitted,
  });
}
```

### 5.1 Rollback Rules:
* If any step fails (e.g. stock constraint violation, invalid pricing, database timeout), Prisma automatically issues a `ROLLBACK`.
* Zero partial records are written to PostgreSQL.
* Any acquired Redis distributed locks are released in the service's `finally` block.

---

## 6. Standardized Exception Hierarchy & Error Bubbling

All application errors inherit from a strongly-typed domain exception hierarchy handled by the `GlobalExceptionFilter`:

```mermaid
graph TD
    HttpException["NestJS HttpException"] --> BaseException["AyurSetuBaseException<br/>(code, message, details)"]
    BaseException --> ValidationExc["ValidationException (400)"]
    BaseException --> AuthExc["AuthenticationException (401)"]
    BaseException --> ForbiddenExc["TenantForbiddenException (403)"]
    BaseException --> NotFoundExc["ResourceNotFoundException (404)"]
    BaseException --> ConflictExc["StockConflictException (409)"]
    BaseException --> StatutoryExc["StatutoryComplianceException (422)<br/>- Schedule E1 Poison Unapproved<br/>- License Expired<br/>- Prohibited Claim Violation"]
    BaseException --> InternalExc["SystemFailureException (500)"]
```

### 6.1 HTTP Status Code Mapping:

| Exception Class | HTTP Status | Error Code Enum | Typical Trigger Scenario |
| :--- | :--- | :--- | :--- |
| `ValidationException` | `400 Bad Request` | `VALIDATION_FAILED` | Malformed PAN/GSTIN format, missing required formulation attributes. |
| `AuthenticationException` | `401 Unauthorized` | `INVALID_CREDENTIALS` | Expired access token, invalid password, expired OTP code. |
| `TenantForbiddenException` | `403 Forbidden` | `TENANT_ACCESS_DENIED` | Attempting to access another organization's orders, RFQs, or vault files. |
| `ResourceNotFoundException` | `404 Not Found` | `RESOURCE_NOT_FOUND` | Product SKU, regulatory case reference, or document ID does not exist. |
| `StockConflictException` | `409 Conflict` | `INSUFFICIENT_STOCK` | Requested quantity exceeds available inventory during cart reservation. |
| `StatutoryComplianceException` | `422 Unprocessable` | `STATUTORY_NON_COMPLIANCE` | Submitting product containing Schedule E1 poison without statutory caution label. |
| `SystemFailureException` | `500 Internal Error` | `INTERNAL_SERVER_ERROR` | Database connection failure, unhandled third-party gateway crash. |

---

## 7. Business Logic & Calculation Engines

### 7.1 Dynamic Fee Estimator Engine (`RegulatoryModule`)
Codified from `AyurSetu-Website (2).html`:

$$\text{Total Fee} = \text{Base Consultancy Fee} + (\text{Formulation Count} \times \text{Per-Formulation Fee}) + \text{Statutory SLA Fee} + \text{GST (18\%)}$$

* **Manufacturing Licence (Form 24D):** Base ₹24,999 + (Formulations $\times$ ₹2,500) + Statutory Fee ₹7,500.
* **Loan Licence (Form 24E):** Base ₹18,999 + (Formulations $\times$ ₹1,800) + Statutory Fee ₹5,000.
* **Product Classification Review:** Flat ₹4,999 + 18% GST.
* **Label & Claims Compliance (Rule 161):** Base ₹7,999 (covers up to 3 SKUs).

### 7.2 Tiered Wholesale Pricing & 5× MOQ Discount Engine (`B2BModule`)
$$\text{Price}_{\text{Standard MOQ}} = \text{MSRP} \times (1 - \text{Base Wholesale Margin})$$

$$\text{Price}_{5\times \text{MOQ Tier}} = \text{Price}_{\text{Standard MOQ}} \times 0.92 \quad (8\% \text{ Bulk Volume Discount})$$

* Verified wholesale distributors receive the standard wholesale rate at minimum order quantity (e.g. 50 units).
* Orders reaching 5× the standard MOQ (e.g. 250 units) automatically unlock the 8% bulk tier discount.

### 7.3 High-Concurrency Inventory Reservation (Redis Redlock)
* **Lock Key:** `lock:inventory:<variantId>`
* **TTL:** 15 Minutes (900 seconds).
* **Algorithm:** Redlock distributed lock acquired across Redis nodes. Stock held in memory while checkout countdown is active. If checkout succeeds, stock is committed to PostgreSQL; if timer elapses or checkout is cancelled, lock is released immediately.

