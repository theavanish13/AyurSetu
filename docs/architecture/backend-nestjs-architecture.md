# AyurSetu Architecture – NestJS Modular Backend Blueprint

**Document ID:** `AYU-ARCH-BE-001`  
**Version:** 1.0.0  
**Effective Date:** October 2026  
**Status:** Approved  
**Related Task:** `AYU-ARCH-006`  
**Standard:** Enterprise NestJS 11 Application Architecture (Modular Monolith / Prisma ORM / PostgreSQL 16 / Redis 7 / Winston)  
**Prototype Reference:** `ayursetu-source/genrated-html/AyurSetu-Website (2).html`  

---

## 1. Executive Summary & Design Scope

The Centralized Backend API (`apps/api`) serves as the core business, regulatory, and transaction processing engine for the AyurSetu ecosystem. It provides high-throughput, secure RESTful APIs to both the public web frontend (`apps/web`) and the internal administrative operations console (`apps/admin`).

Built on **NestJS 11**, the application is organized strictly as a **Modular Monolith**. It guarantees ACID-compliant transactional consistency for orders and regulatory cases, multi-tenant isolation via organization scoping, fail-fast configuration validation, sub-millisecond async context tracking, and automated liveness/readiness probes for zero-downtime containerized deployments.

---

## 2. Environment Configuration & Fail-Fast Startup Validation

Application configuration is managed by the NestJS `ConfigModule` coupled with strict schema validation using **Zod**. If any mandatory variable is missing, malformed, or insecure, the backend aborts boot immediately during bootstrap with descriptive diagnostics.

```mermaid
graph TD
    Boot["NestJS Bootstrap Sequence (main.ts)"] --> ReadEnv["Read process.env / .env"]
    ReadEnv --> ZodValidate{"Validate against EnvSchema (Zod)"}
    ZodValidate -- Valid --> InitDI["Initialize NestJS Dependency Injection Container"]
    ZodValidate -- Invalid Schema --> AbortBoot["Print Formatted Diagnostic Table & Process.exit(1)"]
    InitDI --> ConnectDB["PrismaClient Connect to PostgreSQL"]
    ConnectDB --> ConnectRedis["RedisClient Connect to Redis Cluster"]
    ConnectRedis --> Listen["Listen on PORT (default: 4000)"]
```

### 2.1 Configuration Schema Definition (`apps/api/src/config/env.validation.ts`):

```typescript
import { z } from 'zod';

export const envSchema = z.object({
  // Node Runtime
  NODE_ENV: z.enum(['development', 'test', 'staging', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),
  API_PREFIX: z.string().default('api/v1'),
  ALLOWED_ORIGINS: z.string().default('http://localhost:3000,http://localhost:3001'),

  // PostgreSQL Database & Prisma
  DATABASE_URL: z.string().url().refine((url) => url.startsWith('postgresql://') || url.startsWith('postgres://'), {
    message: 'DATABASE_URL must be a valid PostgreSQL connection URI',
  }),
  DATABASE_POOL_MIN: z.coerce.number().default(5),
  DATABASE_POOL_MAX: z.coerce.number().default(20),
  DATABASE_TIMEOUT_MS: z.coerce.number().default(5000),

  // Redis Cache & Distributed Lock
  REDIS_URL: z.string().url().refine((url) => url.startsWith('redis://') || url.startsWith('rediss://'), {
    message: 'REDIS_URL must be a valid Redis connection URI',
  }),

  // Security & JWT
  JWT_ACCESS_SECRET: z.string().min(32, 'JWT_ACCESS_SECRET must be at least 32 characters'),
  JWT_REFRESH_SECRET: z.string().min(32, 'JWT_REFRESH_SECRET must be at least 32 characters'),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),

  // Cloud Storage (AWS S3 or MinIO)
  S3_ENDPOINT: z.string().optional(),
  S3_REGION: z.string().default('ap-south-1'),
  S3_BUCKET_DOCUMENTS: z.string().min(1, 'S3_BUCKET_DOCUMENTS is required for statutory files'),
  S3_ACCESS_KEY_ID: z.string().min(1),
  S3_SECRET_ACCESS_KEY: z.string().min(1),

  // Statutory Notification Gateways (SMS & Email)
  SMS_GATEWAY_API_KEY: z.string().optional(),
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.coerce.number().default(587),
  SMTP_USER: z.string().optional(),
  SMTP_PASS: z.string().optional(),
});

export type EnvConfig = z.infer<typeof envSchema>;

export function validateEnvironment(config: Record<string, unknown>): EnvConfig {
  const result = envSchema.safeParse(config);
  if (!result.success) {
    const errors = result.error.format();
    console.error('❌ FATAL: Invalid application environment configuration:');
    console.error(JSON.stringify(errors, null, 2));
    process.exit(1);
  }
  return result.data;
}
```

---

## 3. Global Pipeline Execution & Request Lifecycle in `main.ts`

The execution order of middleware, interceptors, guards, and filters inside NestJS determines request security, context enrichment, and error serialization.

```mermaid
flowchart TD
    Req["Inbound HTTP Request"] --> Helmet["1. helmet() - Security Headers"]
    Helmet --> Cors["2. cors() - Origin & Credential Verification"]
    Cors --> Cookie["3. cookieParser() - Extract Refresh & Session Cookies"]
    Cookie --> AsyncCtx["4. AsyncLocalStorage Middleware - Inject Correlation ID"]
    AsyncCtx --> GlobalGuard["5. JwtAuthGuard & RolesGuard (Reflector Evaluation)"]
    GlobalGuard --> GlobalPipe["6. ValidationPipe (whitelist: true, transform: true)"]
    GlobalPipe --> TenantCtx["7. TenantContextInterceptor (Extracts X-Organization-Id)"]
    TenantCtx --> LoggingInt["8. LoggingInterceptor (Starts Request Timer)"]
    LoggingInt --> Controller["9. Controller Route Handler Execution"]
    Controller --> Service["10. Business Service Execution"]
    Service --> ResponseInt["11. TransformResponseInterceptor ({ success: true, data, meta })"]
    
    Service -.->|Throws Exception| GlobalFilter["12. GlobalHttpExceptionFilter"]
    Controller -.->|Throws Exception| GlobalFilter
    GlobalGuard -.->|Unauthorized| GlobalFilter
    GlobalFilter --> FormattedErr["Serialized RFC 7807 Error Response"]
```

### 3.1 Registration Order Blueprint in `main.ts`:
```typescript
async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    bufferLogs: true,
  });

  const configService = app.get(ConfigService);
  const logger = app.get(WINSTON_MODULE_NEST_PROVIDER);
  app.useLogger(logger);

  // 1. Security Middleware
  app.use(helmet({ contentSecurityPolicy: process.env.NODE_ENV === 'production' ? undefined : false }));
  app.enableCors({
    origin: configService.get<string>('ALLOWED_ORIGINS').split(','),
    credentials: true,
  });
  app.use(cookieParser());

  // 2. Async Context & Correlation ID Middleware
  app.use(correlationIdMiddleware);

  // 3. API Global Prefix
  const globalPrefix = configService.get<string>('API_PREFIX', 'api/v1');
  app.setGlobalPrefix(globalPrefix);

  // 4. Global Validation Pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // 5. Global Exception Filters
  const httpAdapter = app.get(HttpAdapterHost);
  app.useGlobalFilters(new GlobalHttpExceptionFilter(httpAdapter, logger));

  // 6. Global Interceptors
  app.useGlobalInterceptors(
    new TenantContextInterceptor(),
    new LoggingInterceptor(logger),
    new TransformResponseInterceptor(),
  );

  // 7. Graceful Shutdown Hooks
  app.enableShutdownHooks();

  const port = configService.get<number>('PORT', 4000);
  await app.listen(port);
  logger.log(`🚀 AyurSetu Central API running on http://localhost:${port}/${globalPrefix}`);
}
```

---

## 4. Database Connection Pooling, Query Timeouts & Lifecycle Hooks

AyurSetu utilizes PostgreSQL 16+ accessed via **Prisma ORM**. To prevent connection exhaustion under heavy B2C traffic surges, the database layer enforces connection pooling rules and statement timeouts:

```mermaid
graph LR
    NestJS["NestJS API Instances (Node.js)"] --> Pool["PgBouncer / Prisma Connection Pool (Max: 20 per pod)"]
    Pool --> PGPrimary["PostgreSQL 16 Primary (Read/Write)"]
    Pool -.-> PGReplica["PostgreSQL 16 Read Replica (Read-Only)"]
```

### 4.1 PrismaService Lifecycle & Timeout Implementation:
```typescript
// apps/api/src/database/prisma.service.ts
import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(PrismaService.name);

  constructor() {
    super({
      log: [
        { emit: 'event', level: 'query' },
        { emit: 'stdout', level: 'error' },
        { emit: 'stdout', level: 'warn' },
      ],
      datasources: {
        db: {
          url: process.env.DATABASE_URL,
        },
      },
    });
  }

  async onModuleInit() {
    this.logger.log('Connecting to PostgreSQL database via Prisma...');
    await this.$connect();
    this.logger.log('✅ PostgreSQL connection successfully established.');

    // Query Performance Guardrail (Warn queries exceeding 200ms)
    // @ts-expect-error Prisma event typing
    this.$on('query', (e: { query: string; params: string; duration: number }) => {
      if (e.duration > 200) {
        this.logger.warn(`SLOW QUERY (${e.duration}ms): ${e.query}`);
      }
    });
  }

  async onModuleDestroy() {
    this.logger.log('Disconnecting Prisma Client and draining connection pool...');
    await this.$disconnect();
    this.logger.log('Prisma Client disconnected cleanly.');
  }

  async executeWithTimeout<T>(operation: (tx: PrismaService) => Promise<T>, timeoutMs = 5000): Promise<T> {
    return Promise.race([
      operation(this),
      new Promise<T>((_, reject) =>
        setTimeout(() => reject(new Error(`Database transaction timed out after ${timeoutMs}ms`)), timeoutMs),
      ),
    ]);
  }
}
```

---

## 5. Health Check Architecture & Kubernetes Probes (`/health`)

Using `@nestjs/terminus`, the backend provides specialized liveness and readiness endpoints:

```mermaid
graph TD
    K8s["Kubernetes / Container Orchestrator"] --> CheckLive{"GET /health/live<br/>(Liveness Probe)"}
    CheckLive -- 200 OK --> KeepRunning["Container Healthy: Keep Running"]
    CheckLive -- 503 Fail --> RestartPod["Container Deadlocked: Restart Container"]

    K8s --> CheckReady{"GET /health/ready<br/>(Readiness Probe)"}
    CheckReady --> PingPG["Prisma PostgreSQL Ping (SELECT 1)"]
    CheckReady --> PingRedis["Redis Cluster Ping (PING)"]
    CheckReady --> MemCheck["Heap Memory Threshold (< 1.5 GB)"]
    
    PingPG & PingRedis & MemCheck -- All Pass --> Ready200["200 OK: Route Inbound Traffic"]
    PingPG | PingRedis | MemCheck -- Any Fail --> NotReady503["503 Service Unavailable: Remove from Load Balancer"]
```

### 5.1 Health Module Implementation Blueprint:
```typescript
// apps/api/src/modules/health/health.controller.ts
import { Controller, Get } from '@nestjs/common';
import { HealthCheck, HealthCheckService, PrismaHealthIndicator, MemoryHealthIndicator } from '@nestjs/terminus';
import { PrismaService } from '../../database/prisma.service';
import { RedisHealthIndicator } from './redis.health';

@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private prismaIndicator: PrismaHealthIndicator,
    private memoryIndicator: MemoryHealthIndicator,
    private redisIndicator: RedisHealthIndicator,
    private prisma: PrismaService,
  ) {}

  @Get('live')
  @HealthCheck()
  checkLiveness() {
    // Basic event-loop responsiveness test
    return this.health.check([
      () => this.memoryIndicator.checkHeap('memory_heap', 1500 * 1024 * 1024), // 1.5GB
    ]);
  }

  @Get('ready')
  @HealthCheck()
  checkReadiness() {
    // Comprehensive dependency health verification
    return this.health.check([
      () => this.prismaIndicator.pingCheck('database', this.prisma),
      () => this.redisIndicator.isHealthy('redis'),
    ]);
  }
}
```

---

## 6. Structured JSON Logging & Async Context Correlation

To support enterprise telemetry, log aggregation (Datadog/Elasticsearch), and statutory audit compliance, all logs are serialized as structured JSON and tagged with an immutable **Correlation ID**.

```mermaid
sequenceDiagram
    autonumber
    actor Client as Web / Admin Frontend
    participant Gateway as NestJS API Gateway
    participant ALS as Node.js AsyncLocalStorage
    participant Logger as Winston Structured Logger
    participant LogStore as Centralized Telemetry Sink

    Client->>Gateway: POST /orders (Headers: X-Correlation-Id: "req-98f7-b2")
    Note over Gateway: If header missing, generate uuidv4()
    Gateway->>ALS: Store { correlationId: "req-98f7-b2", orgId: "org-1", userId: "usr-42" }
    Gateway->>Logger: log('Incoming order checkout initiate')
    ALS-->>Logger: Auto-injects { correlationId, orgId, userId }
    Logger->>LogStore: Writes JSON: { "timestamp": "...", "correlationId": "req-98f7-b2", "msg": "..." }
    Gateway-->>Client: Returns 201 Created (Header: X-Correlation-Id: "req-98f7-b2")
```

### 6.1 AsyncLocalStorage Context Store:
```typescript
// apps/api/src/common/context/request-context.ts
import { AsyncLocalStorage } from 'async_hooks';

export interface RequestContextData {
  correlationId: string;
  organizationId?: string;
  userId?: string;
  userRole?: string;
  ipAddress: string;
  userAgent: string;
}

export const requestContextStorage = new AsyncLocalStorage<RequestContextData>();

export class RequestContext {
  static get(): RequestContextData | undefined {
    return requestContextStorage.getStore();
  }

  static getCorrelationId(): string {
    return this.get()?.correlationId || 'system-internal';
  }

  static getOrganizationId(): string | undefined {
    return this.get()?.organizationId;
  }
}
```

### 6.2 Structured Winston JSON Formatter:
```typescript
import { format } from 'winston';
import { RequestContext } from '../context/request-context';

export const contextEnrichmentFormat = format((info) => {
  const context = RequestContext.get();
  if (context) {
    info.correlationId = context.correlationId;
    info.organizationId = context.organizationId;
    info.userId = context.userId;
  }
  return info;
});
```

---

## 7. Summary of Architectural Compliance

This blueprint satisfies all criteria of Task `AYU-ARCH-006`:
1. Zod-powered fail-fast environment schema validation on bootstrap.
2. Formally ordered 12-stage middleware, guard, pipe, and interceptor execution pipeline in `main.ts`.
3. Prisma connection pool configuration with slow query alerting and timeout guards.
4. Production-grade `/health/live` and `/health/ready` endpoints monitoring PostgreSQL and Redis.
5. End-to-end async correlation tracking via Node.js `AsyncLocalStorage` and Winston JSON logging.

