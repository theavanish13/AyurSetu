// AyurSetu Environment Validation Spec
// Standard: Verifies fail-fast schema validation, production security invariants, and actionable error reporting.

import { validateEnv, envSchema, ConfigurationException } from './env.schema';

describe('Environment Validation (env.schema)', () => {
  it('should expose a valid zod envSchema definition', () => {
    expect(envSchema).toBeDefined();
    expect(typeof envSchema.safeParse).toBe('function');
  });
  const validDevEnv = {
    NODE_ENV: 'development',
    PORT: '4000',
    API_PREFIX: 'api/v1',
    DATABASE_URL:
      'postgresql://ayursetu:ayursetu_secure_pass@localhost:5432/ayursetu_db?schema=public',
    JWT_SECRET: 'ayursetu-dev-jwt-super-secret-key-min32chars!',
    JWT_REFRESH_SECRET: 'ayursetu-dev-refresh-super-secret-key-min32chars!',
  };

  it('should successfully validate and apply default values for valid development environment', () => {
    const parsed = validateEnv(validDevEnv);

    expect(parsed.NODE_ENV).toBe('development');
    expect(parsed.PORT).toBe(4000);
    expect(parsed.API_PREFIX).toBe('api/v1');
    expect(parsed.DATABASE_URL).toBe(validDevEnv.DATABASE_URL);
    expect(parsed.REDIS_HOST).toBe('localhost');
    expect(parsed.REDIS_PORT).toBe(6379);
    expect(parsed.REDIS_TLS).toBe(false);
    expect(parsed.STATUTORY_COMPLIANCE_MODE).toBe('STRICT');
    expect(parsed.SCHEDULE_E1_POISON_CHECK_ENFORCED).toBe(true);
    expect(parsed.FEATURE_MAINTENANCE_MODE).toBe(false);
  });

  it('should coerce string numbers and booleans correctly', () => {
    const customEnv = {
      ...validDevEnv,
      PORT: '5050',
      DATABASE_POOL_MIN: '5',
      DATABASE_POOL_MAX: '25',
      REDIS_TLS: 'true',
      FEATURE_MAINTENANCE_MODE: '1',
      SCHEDULE_E1_POISON_CHECK_ENFORCED: 'false',
    };

    const parsed = validateEnv(customEnv);

    expect(parsed.PORT).toBe(5050);
    expect(parsed.DATABASE_POOL_MIN).toBe(5);
    expect(parsed.DATABASE_POOL_MAX).toBe(25);
    expect(parsed.REDIS_TLS).toBe(true);
    expect(parsed.FEATURE_MAINTENANCE_MODE).toBe(true);
    expect(parsed.SCHEDULE_E1_POISON_CHECK_ENFORCED).toBe(false);
  });

  it('should fail fast and throw ConfigurationException when DATABASE_URL is missing', () => {
    const invalidEnv = {
      NODE_ENV: 'development',
      PORT: '4000',
    };

    expect(() => validateEnv(invalidEnv)).toThrow(ConfigurationException);

    try {
      validateEnv(invalidEnv);
    } catch (error) {
      const configEx = error as ConfigurationException;
      expect(configEx.name).toBe('ConfigurationException');
      expect(configEx.message).toContain('DATABASE_URL');
      expect(configEx.message).toContain('[FATAL]');
    }
  });

  it('should fail validation when PORT is outside allowable range (1 - 65535)', () => {
    expect(() =>
      validateEnv({
        ...validDevEnv,
        PORT: '70000',
      }),
    ).toThrow(ConfigurationException);

    expect(() =>
      validateEnv({
        ...validDevEnv,
        PORT: '0',
      }),
    ).toThrow(ConfigurationException);
  });

  describe('Production Security Invariants', () => {
    const validProdEnv = {
      NODE_ENV: 'production',
      PORT: '4000',
      DATABASE_URL:
        'postgresql://prod_user:pRoD_p@ssw0rd_987654@db.production.aws.com:5432/ayursetu_prod?sslmode=require',
      JWT_SECRET: 'production-secure-32-character-secret-key-ayursetu-prod-access!',
      JWT_REFRESH_SECRET:
        'production-secure-32-character-secret-key-ayursetu-prod-refresh!',
      AWS_REGION: 'ap-south-1',
      AWS_ACCESS_KEY_ID: 'AKIAIOSFODNN7EXAMPLE',
      AWS_SECRET_ACCESS_KEY: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
      RAZORPAY_KEY_ID: 'rzp_live_abc123xyz456',
      RAZORPAY_KEY_SECRET: 'live_secret_key_789012',
    };

    it('should pass validation when all production requirements are satisfied', () => {
      const parsed = validateEnv(validProdEnv);
      expect(parsed.NODE_ENV).toBe('production');
      expect(parsed.JWT_SECRET.length).toBeGreaterThanOrEqual(32);
    });

    it('should fail fast if production DATABASE_URL points to localhost', () => {
      const invalid = {
        ...validProdEnv,
        DATABASE_URL: 'postgresql://postgres:pass@localhost:5432/prod_db',
      };

      expect(() => validateEnv(invalid)).toThrow(ConfigurationException);
      try {
        validateEnv(invalid);
      } catch (error) {
        const configEx = error as ConfigurationException;
        expect(configEx.message).toContain(
          'Production DATABASE_URL must not target localhost',
        );
      }
    });

    it('should fail fast if production JWT_SECRET is too short (< 32 chars)', () => {
      const invalid = {
        ...validProdEnv,
        JWT_SECRET: 'short-secret-123',
      };

      expect(() => validateEnv(invalid)).toThrow(ConfigurationException);
      try {
        validateEnv(invalid);
      } catch (error) {
        const configEx = error as ConfigurationException;
        expect(configEx.message).toContain('Production JWT_SECRET must be at least 32 characters');
      }
    });

    it('should fail fast if production JWT_SECRET uses the dev default secret', () => {
      const invalid = {
        ...validProdEnv,
        JWT_SECRET: 'ayursetu-dev-jwt-super-secret-key-min32chars!',
      };

      expect(() => validateEnv(invalid)).toThrow(ConfigurationException);
      try {
        validateEnv(invalid);
      } catch (error) {
        const configEx = error as ConfigurationException;
        expect(configEx.message).toContain('cannot use default dev secret');
      }
    });

    it('should fail fast if production AWS S3 credentials are missing', () => {
      const invalid = {
        ...validProdEnv,
        AWS_ACCESS_KEY_ID: '',
        AWS_SECRET_ACCESS_KEY: '',
      };

      expect(() => validateEnv(invalid)).toThrow(ConfigurationException);
      try {
        validateEnv(invalid);
      } catch (error) {
        const configEx = error as ConfigurationException;
        expect(configEx.message).toContain('AWS S3 credentials are required in production');
      }
    });

    it('should fail fast if production Razorpay credentials are missing', () => {
      const invalid = {
        ...validProdEnv,
        RAZORPAY_KEY_ID: '',
        RAZORPAY_KEY_SECRET: '',
      };

      expect(() => validateEnv(invalid)).toThrow(ConfigurationException);
      try {
        validateEnv(invalid);
      } catch (error) {
        const configEx = error as ConfigurationException;
        expect(configEx.message).toContain('Razorpay API credentials are required in production');
      }
    });
  });
});

