// AyurSetu OpenAPI 3.0 (Swagger) Specification & UI Configuration (AYU-BE-011)
// Standard: Full statutory AYUSH regulatory documentation, JWT Bearer security schemes,
// multi-tenant X-Organization-Id headers, and authentic Ayurvedic themed Swagger UI.

import { INestApplication } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder, OpenAPIObject, SwaggerCustomOptions } from '@nestjs/swagger';

/**
 * AyurSetu Brand Theme CSS for Swagger UI
 * Incorporates authentic Ayurvedic Deep Forest Green (#1b4332), Warm Herbal Gold (#c99a45),
 * and clean contrast borders for high readability and professional dark/light UI.
 */
export const AYURSETU_SWAGGER_CSS = `
  /* AyurSetu Swagger Custom Theme */
  body {
    background-color: #faf8f5;
    color: #1f2937;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  }
  .swagger-ui .topbar {
    background-color: #1b4332 !important;
    border-bottom: 3px solid #c99a45;
    padding: 12px 0;
  }
  .swagger-ui .topbar .topbar-wrapper {
    max-width: 1400px;
  }
  .swagger-ui .topbar .topbar-wrapper .link {
    display: flex;
    align-items: center;
    color: #fefae0 !important;
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-decoration: none;
  }
  .swagger-ui .topbar .topbar-wrapper .link::before {
    content: "🌿 ";
    font-size: 1.5rem;
    margin-right: 8px;
  }
  .swagger-ui .info {
    margin: 30px 0;
  }
  .swagger-ui .info .title {
    color: #1b4332;
    font-weight: 800;
    font-size: 2.2rem;
  }
  .swagger-ui .info .description {
    font-size: 1rem;
    line-height: 1.6;
    color: #374151;
  }
  .swagger-ui .info .description h2 {
    color: #2d6a4f;
    margin-top: 20px;
    font-size: 1.3rem;
  }
  .swagger-ui .scheme-container {
    background-color: #ffffff;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.08);
    border-radius: 8px;
    padding: 15px 20px;
    margin-bottom: 24px;
    border: 1px solid #e5e7eb;
  }
  .swagger-ui .opblock {
    border-radius: 8px;
    box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    margin-bottom: 12px;
  }
  .swagger-ui .opblock .opblock-summary-method {
    font-weight: 700;
    border-radius: 6px;
    min-width: 80px;
    text-align: center;
  }
  .swagger-ui .btn.authorize {
    background-color: #1b4332;
    border-color: #1b4332;
    color: #ffffff;
    font-weight: 600;
    border-radius: 6px;
    transition: all 0.2s ease-in-out;
  }
  .swagger-ui .btn.authorize:hover {
    background-color: #2d6a4f;
    border-color: #2d6a4f;
  }
  .swagger-ui .btn.authorize svg {
    fill: #ffffff;
  }
  .swagger-ui .opblock.opblock-post { border-color: #2d6a4f; background: rgba(45, 106, 79, 0.04); }
  .swagger-ui .opblock.opblock-post .opblock-summary-method { background: #2d6a4f; }
  .swagger-ui .opblock.opblock-get { border-color: #1d4ed8; background: rgba(29, 78, 216, 0.04); }
  .swagger-ui .opblock.opblock-get .opblock-summary-method { background: #1d4ed8; }
  .swagger-ui .opblock.opblock-put { border-color: #b45309; background: rgba(180, 83, 9, 0.04); }
  .swagger-ui .opblock.opblock-put .opblock-summary-method { background: #b45309; }
  .swagger-ui .opblock.opblock-delete { border-color: #b91c1c; background: rgba(185, 28, 28, 0.04); }
  .swagger-ui .opblock.opblock-delete .opblock-summary-method { background: #b91c1c; }
  .swagger-ui .opblock.opblock-patch { border-color: #0d9488; background: rgba(13, 148, 136, 0.04); }
  .swagger-ui .opblock.opblock-patch .opblock-summary-method { background: #0d9488; }
  .swagger-ui section.models {
    border-radius: 8px;
    border: 1px solid #e5e7eb;
    background: #ffffff;
  }
`;

/**
 * Builds the complete OpenAPI 3.0 specification document for AyurSetu.
 */
export function buildSwaggerConfig(): DocumentBuilder {
  return new DocumentBuilder()
    .setTitle('AyurSetu API – AYUSH Regulatory & Commerce Platform')
    .setDescription(`
## Welcome to the AyurSetu Developer API

AyurSetu is India's sovereign digital ecosystem connecting Ayurvedic manufacturers, licensed practitioners (Vaidyas), wholesale distributors, and retail consumers under strict compliance with Ministry of Ayush statutory regulations.

### Core Architecture Capabilities
* **Statutory Regulatory Compliance:** Automated workflow for AYUSH Form 24D / 25D manufacturing licenses, Schedule T GMP compliance, Rule 158B evidence verification, and Rule 161 classical labeling.
* **Multi-Tenancy & Isolation:** Rigid organization tenant scoping via \`X-Organization-Id\` header with role-based and attribute-based access control (RBAC / ABAC).
* **B2B Wholesale Procurement:** Multi-item RFQ builder, tiered volume pricing with 8% discount thresholds, manufacturer quotation desk, and purchase orders.
* **Escrow Commerce & Settlements:** Razorpay payment gateway integration with T+3 automated seller escrow release and statutory GST invoicing.
* **Forensic Audit Ledger:** Append-only SHA-256 hash-chained immutable audit log for tamper-evident regulatory scrutiny and statutory reporting.
* **Multi-Channel Alerting:** Indian Telecom TRAI DLT-registered SMS, Meta WhatsApp Cloud API templates, and transactional email dispatches.

### Authentication & Headers
1. **JWT Bearer Authentication:** Click **Authorize** above and supply your Bearer access token: \`Bearer <jwt_token>\`.
2. **Multi-Tenancy Header:** Include the optional or required \`X-Organization-Id\` header with your target organization UUID for tenant-scoped operations.
    `)
    .setVersion('1.0.0')
    .setContact(
      'AyurSetu Platform Engineering Team',
      'https://ayursetu.gov.in',
      'compliance@ayursetu.gov.in',
    )
    .setLicense(
      'Proprietary - Ministry of Ayush Compliant Digital Platform',
      'https://ayursetu.gov.in/license',
    )
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        description: 'Provide your JWT bearer token in the format: Bearer <token>',
        in: 'header',
      },
      'JWT-auth',
    )
    .addApiKey(
      {
        type: 'apiKey',
        in: 'header',
        name: 'X-Organization-Id',
        description: 'Multi-tenant organization context UUID (e.g. a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11)',
      },
      'X-Organization-Id',
    )
    // Domain Tags with comprehensive descriptions
    .addTag('Health', 'System, database, and Redis health probes')
    .addTag('Auth', 'Identity, registration, dual-token JWT authentication, and OTP verification')
    .addTag('Organizations', 'Multi-tenant organization accounts, KYC verification, and Form 25D onboarding')
    .addTag('Users', 'User account management, profiles, and organizational memberships')
    .addTag('Regulatory', 'AYUSH Form 24D/25D licensing, Schedule T GMP certifications, and SLA monitoring')
    .addTag('ServiceApplications', 'Regulatory consultancy applications, advisory schemes, and document checklists')
    .addTag('Documents', 'Statutory document vault, ClamAV antivirus quarantine, and Form 25D uploads')
    .addTag('Products', 'Ayurvedic classical and proprietary formulation catalog with Latin binomials')
    .addTag('Distributors', 'Geo-distributed wholesale distribution network and licensing')
    .addTag('RFQ', 'Wholesale Request for Quotations (tender tray) and supplier RFQ broadcast')
    .addTag('Quotations', 'Supplier quotation desk, tiered pricing matrices, and purchase orders')
    .addTag('Orders', '5-stage order fulfillment state machine and courier logistics')
    .addTag('Payments & Escrow', 'Razorpay payment gateway, webhook reconciliation, and T+3 seller escrow')
    .addTag('Notifications', 'Multi-channel alerts via TRAI DLT SMS, Meta WhatsApp Cloud, and Brevo/Resend Email')
    .addTag('Audit & Compliance', 'Forensic append-only SHA-256 hash-chained immutable audit ledger')
    .addTag('Storage & Document Gateway', 'Direct S3/MinIO presigned upload/download gateway')
    .addTag('Admin', 'Executive admin dashboards, platform commission configuration, and compliance review')
    .addTag('Support', 'Helpdesk ticketing and dispute resolution')
    .addTag('Inventory', 'Multi-warehouse stock management and batch allocations')
    .addTag('Manufacturers', 'AYUSH-licensed Ayurvedic drug manufacturing units')
    .addTag('Permissions', 'Fine-grained system permissions')
    .addTag('Roles', 'System and organizational roles')
    .addTag('Categories', 'Ayurvedic product classifications (Classical, Proprietary, Cosmetics)')
    .addTag('Cases', 'Regulatory advisory and consultation cases');
}

/**
 * Creates and compiles the complete OpenAPI 3.0 specification object.
 */
export function createSwaggerDocument(app: INestApplication): OpenAPIObject {
  const config = buildSwaggerConfig().build();
  return SwaggerModule.createDocument(app, config, {
    deepScanRoutes: true,
  });
}

export interface SwaggerOptions {
  docsPath?: string;
  jsonPath?: string;
  appName?: string;
}

/**
 * Configures and mounts Swagger UI and JSON export endpoints onto the NestJS application.
 */
export function setupSwagger(app: INestApplication, options: SwaggerOptions = {}): OpenAPIObject {
  const docsPath = options.docsPath || 'api/docs';
  const appName = options.appName || 'AyurSetu';

  const document = createSwaggerDocument(app);

  const customOptions: SwaggerCustomOptions = {
    customSiteTitle: `${appName} API – Interactive Documentation`,
    customCss: AYURSETU_SWAGGER_CSS,
    swaggerOptions: {
      persistAuthorization: true,
      displayRequestDuration: true,
      filter: true,
      docExpansion: 'none',
      tagsSorter: 'alpha',
      operationsSorter: 'alpha',
      tryItOutEnabled: true,
      syntaxHighlight: {
        activate: true,
        theme: 'agate',
      },
    },
  };

  // Mount primary Swagger UI at /api/docs
  SwaggerModule.setup(docsPath, app, document, customOptions);

  // Mount convenient secondary alias at /docs
  if (docsPath !== 'docs') {
    SwaggerModule.setup('docs', app, document, customOptions);
  }

  // Expose raw OpenAPI JSON specification endpoint for SDK generation
  const httpAdapter = app.getHttpAdapter();
  if (httpAdapter && typeof httpAdapter.get === 'function') {
    const jsonPath = options.jsonPath || `/${docsPath}-json`;
    httpAdapter.get(jsonPath, (_req: unknown, res: { json: (data: unknown) => void }) => {
      res.json(document);
    });
    // Also bind /api/docs-json if docsPath is different
    if (jsonPath !== '/api/docs-json') {
      httpAdapter.get('/api/docs-json', (_req: unknown, res: { json: (data: unknown) => void }) => {
        res.json(document);
      });
    }
  }

  return document;
}
