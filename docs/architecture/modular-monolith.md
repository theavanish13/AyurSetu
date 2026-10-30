# AyurSetu Architecture – Modular Monolith & Boundary Guidelines

**Document ID:** `AYU-ARCH-MOD-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-ARCH-003`  
**Standard:** Enterprise Modular Monolith (NestJS 11+ / TypeScript 5+ / ESLint Boundaries)  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html`  

---

## 1. Architectural Philosophy: Why Modular Monolith?

AyurSetu utilizes a **Modular Monolith Architecture** within an npm Workspaces monorepo. This architectural pattern was deliberately selected to balance strict domain decoupling with high operational velocity:

| Architectural Metric | Microservices Architecture | Traditional Spaghetti Monolith | AyurSetu Modular Monolith |
| :--- | :--- | :--- | :--- |
| **Domain Boundaries** | Physical (Network / IPC) | None (Tightly coupled) | **Logical (Compile-time verified in TypeScript)** |
| **Network Latency** | High (HTTP/gRPC serialization) | None (In-memory) | **Zero (In-process memory invocation)** |
| **ACID Transactions** | Distributed 2PC / Sagas (Complex) | Supported | **Full ACID Transactions via PostgreSQL** |
| **Operational Overhead** | High (K8s, service mesh, tracing) | Low | **Minimal (Single container per application tier)** |
| **Deployment Complexity** | Multi-service orchestration | Single deployment | **Unified CI/CD pipeline with independent frontends** |
| **Type Safety** | Schema registries / IDLs | Partial | **100% Shared End-to-End TypeScript Contracts** |

---

## 2. Module Export Rules & Encapsulation Policies

To prevent monolithic degradation, the backend (`apps/api`) enforces strict modular encapsulation across its 20 domain modules.

### 2.1 The "Module Index" Public Contract Pattern
Every module directory under `apps/api/src/modules/<domain>/` MUST contain an `index.ts` file that acts as the single public gateway:

```
apps/api/src/modules/products/
├── index.ts                     <-- Public Export Gateway (Facade)
├── products.module.ts           <-- NestJS Module Definition
├── products.controller.ts       <-- Private Route Controller
├── products.service.ts          <-- Public Facade Service
├── products.repository.ts       <-- Private Data Access Layer
├── dto/
│   ├── create-product.dto.ts    <-- Public Request DTO
│   └── product-response.dto.ts  <-- Public Response DTO
└── internal/
    ├── schedule-e1-scanner.ts   <-- Private Compliance Logic
    └── formula-calculator.ts    <-- Private Calculation Helper
```

### 2.2 Public Export Rules:
1. **Permitted Public Exports:**
   * **Domain Module:** (e.g. `ProductsModule`).
   * **Public Facade Service:** (e.g. `ProductsService`).
   * **Public DTOs & Interfaces:** (e.g. `CreateProductDto`, `ProductFilterDto`, `ProductResponseDto`).
   * **Domain Event Definitions:** (e.g. `ProductCreatedEvent`, `ProductModeratedEvent`).
2. **Strictly Prohibited Exports:**
   * **Controllers:** `ProductsController` must never be exported or imported by other modules.
   * **Repositories & Prisma Helpers:** Direct data access classes (e.g. `ProductsRepository`) must remain private. External modules must invoke the public service instead of querying another module's database tables.
   * **Internal Utilities:** Domain-specific calculations (e.g. Schedule E1 scanner internals) must be hidden behind service facade methods.

---

## 3. Shared Cross-Cutting Concerns Architecture

Cross-cutting infrastructure concerns are decoupled from business domain modules and placed in `apps/api/src/common/`:

```mermaid
flowchart TD
    Common["Cross-Cutting Framework<br/>(apps/api/src/common/)"] --> Guards["Guards<br/>- JwtAuthGuard<br/>- OrganizationTenantGuard<br/>- PermissionsGuard<br/>- PlatformRolesGuard"]
    Common --> Interceptors["Interceptors<br/>- TransformInterceptor<br/>- AuditLogInterceptor<br/>- LoggingInterceptor"]
    Common --> Filters["Filters<br/>- GlobalExceptionFilter"]
    Common --> Pipes["Pipes<br/>- ZodValidationPipe<br/>- PanGstinValidationPipe"]
    Common --> Decorators["Decorators<br/>- @Public()<br/>- @RequirePermissions()<br/>- @RequirePlatformRoles()<br/>- @AuditLog()"]
```

### 3.1 Standard Usage in Controllers:
Domain controllers declare security, tenancy, and validation requirements declaratively using standard decorators:

```typescript
@ApiTags('B2B Wholesale')
@Controller('b2b/rfq')
@UseGuards(JwtAuthGuard, OrganizationTenantGuard, PermissionsGuard)
export class RFQController {
  constructor(private readonly rfqService: RFQService) {}

  @Post()
  @RequirePermissions(Permission.RFQ_CREATE)
  @AuditLog({ action: 'RFQ_CREATED', resource: 'rfq' })
  async createRFQ(
    @CurrentOrg() org: Organization,
    @CurrentUser() user: UserSession,
    @Body() dto: CreateRFQDto,
  ) {
    return this.rfqService.createTender(org.id, user.id, dto);
  }
}
```

---

## 4. Automated Boundary Enforcement with ESLint

To prevent developers from inadvertently bypassing public contracts via relative paths (e.g. `import { ProductsRepository } from '../products/products.repository'`), ESLint boundaries are codified in `apps/api/eslint.config.mjs`:

```javascript
// ESLint Boundary Restriction Rule
{
  rules: {
    "no-restricted-imports": [
      "error",
      {
        "patterns": [
          {
            "group": ["**/modules/*/**", "!**/modules/*", "!**/modules/*/dto/**"],
            "message": "Illegal deep module import. Cross-module imports must strictly target the module's public entry point (e.g. import { ProductsService } from '../products')."
          }
        ]
      }
    ]
  }
}
```

* **Build Enforcement:** The CI pipeline runs `turbo run lint` on every pull request. Any illegal deep import fails the build automatically.

---

## 5. Monorepo Shared Package Dependency Graph

The 4 shared workspace packages in `packages/*` adhere to a strict unidirectional dependency hierarchy:

```mermaid
graph TD
    subgraph Applications["Deployable Applications"]
        Web["apps/web<br/>(Public Portal)"]
        Admin["apps/admin<br/>(Operations Console)"]
        API["apps/api<br/>(Modular Backend)"]
    end

    subgraph Packages["Shared Workspace Packages"]
        UI["@ayursetu/ui<br/>(shadcn/ui, Tailwind 4, Theme)"]
        Validations["@ayursetu/validations<br/>(Zod Schemas, Form Rules)"]
        Utils["@ayursetu/utils<br/>(Axios Client, Crypto, Math)"]
        Types["@ayursetu/types<br/>(Contracts, Enums, Models)"]
    end

    %% Application Dependencies
    Web --> Types
    Web --> UI
    Web --> Validations
    Web --> Utils

    Admin --> Types
    Admin --> UI
    Admin --> Validations
    Admin --> Utils

    API --> Types
    API --> Validations
    API --> Utils

    %% Package Hierarchy (Unidirectional)
    UI --> Types
    Validations --> Types
    Utils --> Types
```

### 5.1 Package Decoupling Rules:
1. **`@ayursetu/types`:** The foundational contract layer. It has **zero dependencies** on other workspace packages or browser/Node-specific APIs.
2. **`@ayursetu/validations`:** Contains shared Zod schemas. Depends solely on `@ayursetu/types` and `zod`.
3. **`@ayursetu/ui`:** Contains frontend design tokens and React components. Depends on `@ayursetu/types`, Tailwind CSS 4, and React. It is NEVER imported by `apps/api`.
4. **`@ayursetu/utils`:** Pure helper functions (currency formatters, PAN/GSTIN checksums, Axios client). Depends on `@ayursetu/types`.
5. **No Upward Dependencies:** Packages MUST NEVER import code from `apps/*`.

---

## 6. Future Microservices Extraction Blueprint

If hyper-scale growth requires decomposing a domain module into an independent service, the modular monolith architecture provides a clean, zero-rewrite refactoring pathway:

```mermaid
flowchart LR
    subgraph Monolith["AyurSetu Modular Monolith"]
        CoreAPI["Core Platform API<br/>(Auth, Orgs, Users, Docs)"]
        RegMod["RegulatoryModule<br/>(In-Process)"]
        MktMod["MarketplaceModule<br/>(In-Process)"]
    end

    subgraph Extracted["Extracted Microservice Architecture (Future)"]
        CoreExtracted["Core API Gateway"]
        RegService["Standalone Regulatory Service<br/>(Containerized / Port 4001)"]
        MktService["Standalone Marketplace Service<br/>(Containerized / Port 4002)"]
        Kafka[("Event Streaming Bus<br/>(Apache Kafka / RabbitMQ)")]
    end

    Monolith -.->|Step-by-step extraction| Extracted
    CoreExtracted <-->|gRPC / REST| RegService
    CoreExtracted <-->|gRPC / REST| MktService
    RegService -.-> Kafka
    MktService -.-> Kafka
```

### 6.1 Extraction Steps for a Domain Module:
1. **Step 1: Replace Public Facade with HTTP/gRPC Client:**
   * Replace the in-process `RegulatoryService` methods with an HTTP client making remote calls to the extracted service.
2. **Step 2: Replace EventEmitter2 with Distributed Message Broker:**
   * Migrate in-process event emissions (`eventEmitter.emit('order.placed')`) to a persistent event bus (Apache Kafka or AWS SQS/SNS).
3. **Step 3: Database Schema Separation:**
   * Split the monolithic PostgreSQL database into independent schemas, then migrate the extracted domain's tables to a dedicated database instance.
4. **Step 4: Independent CI/CD Pipeline:**
   * Extract the module directory into `apps/<domain-service>` within the monorepo and attach an independent Docker build workflow.

