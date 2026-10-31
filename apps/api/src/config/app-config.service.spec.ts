// AyurSetu AppConfigService Unit & Integration Spec
// Standard: Verifies typed namespace getters, dynamic runtime flag reloading, event subscription, and security barriers.

import { Test, TestingModule } from '@nestjs/testing';
import { AppConfigModule } from './app-config.module';
import { AppConfigService } from './app-config.service';

describe('AppConfigService', () => {
  let service: AppConfigService;
  let moduleRef: TestingModule;

  beforeAll(async () => {
    // Provide a valid test environment
    process.env.NODE_ENV = 'test';
    process.env.PORT = '4000';
    process.env.DATABASE_URL =
      'postgresql://ayursetu:ayursetu_secure_pass@localhost:5432/ayursetu_test?schema=public';
    process.env.JWT_SECRET =
      'ayursetu-test-jwt-super-secret-key-min32chars!';
    process.env.JWT_REFRESH_SECRET =
      'ayursetu-test-refresh-super-secret-key-min32chars!';

    moduleRef = await Test.createTestingModule({
      imports: [AppConfigModule],
    }).compile();

    service = moduleRef.get<AppConfigService>(AppConfigService);
  });

  afterAll(async () => {
    await moduleRef.close();
  });

  it('should be defined and successfully injected by IoC container', () => {
    expect(service).toBeDefined();
  });

  describe('Typed Namespace Getters', () => {
    it('should provide strongly-typed app config', () => {
      const app = service.app;
      expect(app).toBeDefined();
      expect(app.nodeEnv).toBe('test');
      expect(app.port).toBe(4000);
      expect(app.apiPrefix).toBe('api/v1');
      expect(Array.isArray(app.corsOrigin)).toBe(true);
    });

    it('should provide strongly-typed database config', () => {
      const db = service.database;
      expect(db).toBeDefined();
      expect(db.url).toContain('ayursetu_test');
      expect(db.poolMin).toBeGreaterThanOrEqual(1);
      expect(db.poolMax).toBeGreaterThanOrEqual(db.poolMin);
      expect(db.timeoutMs).toBeGreaterThan(0);
    });

    it('should provide strongly-typed redis config', () => {
      const redis = service.redis;
      expect(redis).toBeDefined();
      expect(redis.host).toBe('localhost');
      expect(redis.port).toBe(6379);
      expect(redis.tls).toBe(false);
    });

    it('should provide strongly-typed jwt config', () => {
      const jwt = service.jwt;
      expect(jwt).toBeDefined();
      expect(jwt.secret).toBeDefined();
      expect(jwt.expiresIn).toBe('15m');
      expect(jwt.refreshExpiresIn).toBe('7d');
    });

    it('should provide strongly-typed S3 config', () => {
      const s3 = service.s3;
      expect(s3).toBeDefined();
      expect(s3.region).toBe('ap-south-1');
      expect(s3.bucketDocuments).toBeDefined();
      expect(s3.bucketPublic).toBeDefined();
    });

    it('should provide strongly-typed regulatory compliance config', () => {
      const reg = service.regulatory;
      expect(reg).toBeDefined();
      expect(reg.statutoryComplianceMode).toBe('STRICT');
      expect(reg.scheduleE1PoisonCheckEnforced).toBe(true);
      expect(reg.rule161LabelingStrict).toBe(true);
    });

    it('should verify environment helper flags', () => {
      expect(service.isTest).toBe(true);
      expect(service.isProduction).toBe(false);
      expect(service.isDevelopment).toBe(false);
    });
  });

  describe('Dynamic Configuration Reloading for Non-Sensitive Flags', () => {
    it('should read initial runtime flags correctly', () => {
      const runtime = service.runtime;
      expect(runtime).toBeDefined();
      expect(runtime.maintenanceMode).toBe(false);
      expect(runtime.registrationOpen).toBe(true);
      expect(runtime.dynamicPricing).toBe(true);
      expect(runtime.logLevel).toBe('info');
    });

    it('should update a non-sensitive runtime flag in memory', () => {
      expect(service.getRuntimeFlag('maintenanceMode')).toBe(false);

      service.updateRuntimeFlag('maintenanceMode', true);
      expect(service.getRuntimeFlag('maintenanceMode')).toBe(true);
      expect(service.runtime.maintenanceMode).toBe(true);

      // Revert back
      service.updateRuntimeFlag('maintenanceMode', false);
      expect(service.getRuntimeFlag('maintenanceMode')).toBe(false);
    });

    it('should notify subscribers when a runtime flag is updated', () => {
      const callback = jest.fn();
      const unsubscribe = service.onRuntimeFlagChange('logLevel', callback);

      service.updateRuntimeFlag('logLevel', 'debug');

      expect(callback).toHaveBeenCalledTimes(1);
      expect(callback).toHaveBeenCalledWith('debug', 'info');

      // Unsubscribe and verify no further calls
      unsubscribe();
      service.updateRuntimeFlag('logLevel', 'warn');
      expect(callback).toHaveBeenCalledTimes(1);
    });

    it('should return frozen runtime flags snapshot preventing external tampering', () => {
      const flags = service.getAllRuntimeFlags();
      expect(Object.isFrozen(flags)).toBe(true);
      expect(() => {
        // @ts-expect-error Mutating frozen object should fail in runtime strict mode
        flags.maintenanceMode = true;
      }).toThrow();
    });

    it('should throw security error when attempting to modify sensitive/unauthorized keys', () => {
      expect(() => {
        // @ts-expect-error Intentionally invalid key to assert security barrier
        service.updateRuntimeFlag('jwtSecret', 'malicious-injected-secret');
      }).toThrow(/\[SECURITY\] Unauthorized dynamic reload/);

      expect(() => {
        // @ts-expect-error Intentionally invalid key to assert security barrier
        service.updateRuntimeFlag('databaseUrl', 'postgres://evil.com');
      }).toThrow(/\[SECURITY\] Unauthorized dynamic reload/);
    });
  });
});

