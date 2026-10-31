// AyurSetu OpenAPI & Swagger Specification Spec (AYU-BE-011)
// Standard: Verifies DocumentBuilder configuration, OpenAPI 3.0 schema generation,
// security schemes (JWT & X-Organization-Id), and all 24 domain module tags.

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import { AppModule } from '../app.module';
import {
  buildSwaggerConfig,
  createSwaggerDocument,
  setupSwagger,
  AYURSETU_SWAGGER_CSS,
} from '../swagger';

describe('OpenAPI Swagger Documentation & Contract Generator (AYU-BE-011)', () => {
  let app: INestApplication;
  let moduleRef: TestingModule;

  beforeAll(async () => {
    moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
  });

  afterAll(async () => {
    if (app) {
      await app.close();
    }
    if (moduleRef) {
      await moduleRef.close();
    }
  });

  describe('DocumentBuilder Configuration (AYU-BE-011-01)', () => {
    it('configures platform title, version, and AYUSH regulatory description', () => {
      const config = buildSwaggerConfig().build();

      expect(config.info.title).toContain('AyurSetu API');
      expect(config.info.version).toBe('1.0.0');
      expect(config.info.description).toContain('Ministry of Ayush');
      expect(config.info.description).toContain('Form 24D / 25D');
      expect(config.info.contact?.email).toBe('compliance@ayursetu.gov.in');
    });

    it('configures JWT Bearer authentication scheme (JWT-auth)', () => {
      const config = buildSwaggerConfig().build();
      const securitySchemes = config.components?.securitySchemes as Record<string, any>;

      expect(securitySchemes).toBeDefined();
      expect(securitySchemes['JWT-auth']).toBeDefined();
      expect(securitySchemes['JWT-auth'].type).toBe('http');
      expect(securitySchemes['JWT-auth'].scheme).toBe('bearer');
      expect(securitySchemes['JWT-auth'].bearerFormat).toBe('JWT');
    });

    it('configures multi-tenant X-Organization-Id API key header scheme', () => {
      const config = buildSwaggerConfig().build();
      const securitySchemes = config.components?.securitySchemes as Record<string, any>;

      expect(securitySchemes).toBeDefined();
      expect(securitySchemes['X-Organization-Id']).toBeDefined();
      expect(securitySchemes['X-Organization-Id'].type).toBe('apiKey');
      expect(securitySchemes['X-Organization-Id'].name).toBe('X-Organization-Id');
      expect(securitySchemes['X-Organization-Id'].in).toBe('header');
    });

    it('registers all 24 required domain and regulatory tags', () => {
      const config = buildSwaggerConfig().build();
      const tagNames = config.tags?.map((t) => t.name) || [];

      const requiredTags = [
        'Health',
        'Auth',
        'Organizations',
        'Users',
        'Regulatory',
        'ServiceApplications',
        'Documents',
        'Products',
        'Distributors',
        'RFQ',
        'Quotations',
        'Orders',
        'Payments & Escrow',
        'Notifications',
        'Audit & Compliance',
        'Storage & Document Gateway',
        'Admin',
        'Support',
        'Inventory',
        'Manufacturers',
        'Permissions',
        'Roles',
        'Categories',
        'Cases',
      ];

      for (const tag of requiredTags) {
        expect(tagNames).toContain(tag);
      }
    });
  });

  describe('OpenAPI 3.0 Document Generation (AYU-BE-011-02 & AYU-BE-011-03)', () => {
    it('generates a valid OpenAPI 3.0 specification object', () => {
      const document = createSwaggerDocument(app);

      expect(document.openapi).toBe('3.0.0');
      expect(document.info).toBeDefined();
      expect(document.paths).toBeDefined();
      expect(Object.keys(document.paths).length).toBeGreaterThan(10);
    });

    it('includes core domain paths with HTTP operations and responses', () => {
      const document = createSwaggerDocument(app);
      const paths = document.paths;

      // Check key endpoints
      expect(paths['/health']).toBeDefined();
      expect(paths['/health']?.get?.responses['200']).toBeDefined();

      expect(paths['/audit']).toBeDefined();
      expect(paths['/audit']?.get?.responses['200']).toBeDefined();

      expect(paths['/storage/presigned-upload']).toBeDefined();
      expect(paths['/storage/presigned-upload']?.post?.responses['200']).toBeDefined();

      expect(paths['/notifications/email']).toBeDefined();
      expect(paths['/notifications/email']?.post?.responses['200']).toBeDefined();
    });

    it('generates component schemas for DTOs with property annotations', () => {
      const document = createSwaggerDocument(app);
      const schemas = document.components?.schemas as Record<string, any>;

      expect(schemas).toBeDefined();
      expect(schemas['PresignedUploadDto']).toBeDefined();
      expect(schemas['ConfirmUploadDto']).toBeDefined();
      expect(schemas['SendEmailDto']).toBeDefined();
      expect(schemas['SendSmsDto']).toBeDefined();
      expect(schemas['SendWhatsAppDto']).toBeDefined();
      expect(schemas['UpdateNotificationPreferencesDto']).toBeDefined();
    });
  });

  describe('Swagger UI Custom Theme & Hosting (AYU-BE-011-04)', () => {
    it('defines authentic Ayurvedic brand CSS tokens in AYURSETU_SWAGGER_CSS', () => {
      expect(AYURSETU_SWAGGER_CSS).toContain('#1b4332'); // Deep Forest Green
      expect(AYURSETU_SWAGGER_CSS).toContain('#c99a45'); // Warm Gold Accent
      expect(AYURSETU_SWAGGER_CSS).toContain('.swagger-ui .topbar');
      expect(AYURSETU_SWAGGER_CSS).toContain('.btn.authorize');
    });

    it('successfully mounts Swagger UI without error', () => {
      expect(() => {
        setupSwagger(app, {
          docsPath: 'api/docs',
          appName: 'AyurSetu Test',
        });
      }).not.toThrow();
    });
  });
});
