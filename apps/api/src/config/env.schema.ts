// AyurSetu Environment Validation Schema & Fail-Fast Validator
// Standard: Zod-based runtime schema validation with strict production guardrails.

import { z } from 'zod';
import { EnvironmentVariables } from './env.interface';

// Helper for boolean coercion from string or boolean
const booleanCoerce = z.preprocess((val) => {
  if (typeof val === 'string') {
    if (val.toLowerCase() === 'true' || val === '1') return true;
    if (val.toLowerCase() === 'false' || val === '0') return false;
  }
  return Boolean(val);
}, z.boolean());

// Helper for number coercion from string or number with integer check
const integerCoerce = (defaultValue: number, min?: number, max?: number) => {
  let numSchema = z.coerce.number().int();
  if (min !== undefined) numSchema = numSchema.min(min);
  if (max !== undefined) numSchema = numSchema.max(max);
  return numSchema.default(defaultValue);
};

export const envSchema = z
  .object({
    // Core Application
    NODE_ENV: z
      .enum(['development', 'production', 'test', 'staging'])
      .default('development'),
    PORT: integerCoerce(4000, 1, 65535),
    API_PREFIX: z.string().default('api/v1'),
    APP_NAME: z.string().default('AyurSetu API'),
    CORS_ORIGIN: z
      .string()
      .default('http://localhost:3000,http://localhost:3001'),

    // Database & Persistence
    DATABASE_URL: z
      .string({
        required_error: 'DATABASE_URL is required for database persistence',
      })
      .min(1, 'DATABASE_URL cannot be empty'),
    SHADOW_DATABASE_URL: z.string().optional(),
    DATABASE_POOL_MIN: integerCoerce(2, 1, 50),
    DATABASE_POOL_MAX: integerCoerce(10, 1, 100),
    DATABASE_TIMEOUT_MS: integerCoerce(10000, 1000, 60000),

    // Redis & Caching
    REDIS_HOST: z.string().default('localhost'),
    REDIS_PORT: integerCoerce(6379, 1, 65535),
    REDIS_PASSWORD: z.string().optional(),
    REDIS_DB: integerCoerce(0, 0, 15),
    REDIS_TLS: booleanCoerce.default(false),
    REDIS_TTL_DEFAULT: integerCoerce(3600, 1, 86400 * 30),

    // Authentication & Tokens
    JWT_SECRET: z.string().default('ayursetu-dev-jwt-super-secret-key-min32chars!'),
    JWT_EXPIRES_IN: z.string().default('15m'),
    JWT_REFRESH_SECRET: z
      .string()
      .default('ayursetu-dev-refresh-super-secret-key-min32chars!'),
    JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
    COOKIE_SECRET: z.string().default('ayursetu-dev-cookie-secret-key'),

    // Cloud Storage (AWS S3 / Cloudflare R2 / MinIO)
    AWS_REGION: z.string().default('ap-south-1'),
    AWS_ACCESS_KEY_ID: z.string().optional(),
    AWS_SECRET_ACCESS_KEY: z.string().optional(),
    AWS_S3_BUCKET_DOCUMENTS: z.string().default('ayursetu-documents-dev'),
    AWS_S3_BUCKET_PUBLIC: z.string().default('ayursetu-public-dev'),
    AWS_S3_ENDPOINT: z.string().optional(),
    AWS_S3_FORCE_PATH_STYLE: booleanCoerce.default(false),

    // Payment Processing (Razorpay Escrow & Webhooks)
    RAZORPAY_KEY_ID: z.string().optional(),
    RAZORPAY_KEY_SECRET: z.string().optional(),
    RAZORPAY_WEBHOOK_SECRET: z.string().optional(),

    // Statutory Compliance & Regulatory Standards
    STATUTORY_COMPLIANCE_MODE: z
      .enum(['STRICT', 'STANDARD', 'PERMISSIVE'])
      .default('STRICT'),
    SCHEDULE_E1_POISON_CHECK_ENFORCED: booleanCoerce.default(true),
    RULE_161_LABELING_STRICT: booleanCoerce.default(true),

    // Runtime Feature Flags & Operational Configuration
    FEATURE_MAINTENANCE_MODE: booleanCoerce.default(false),
    FEATURE_REGISTRATION_OPEN: booleanCoerce.default(true),
    FEATURE_DYNAMIC_PRICING: booleanCoerce.default(true),
    LOG_LEVEL: z
      .enum(['error', 'warn', 'info', 'debug', 'verbose'])
      .default('info'),
    RATE_LIMIT_TTL: integerCoerce(60, 1, 3600),
    RATE_LIMIT_LIMIT: integerCoerce(100, 1, 10000),
  })
  .superRefine((data, ctx) => {
    // Production Security Invariants
    if (data.NODE_ENV === 'production') {
      if (!data.DATABASE_URL || data.DATABASE_URL.includes('localhost')) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['DATABASE_URL'],
          message: 'Production DATABASE_URL must not target localhost',
        });
      }

      if (data.JWT_SECRET.length < 32 || data.JWT_SECRET.includes('dev-')) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['JWT_SECRET'],
          message:
            'Production JWT_SECRET must be at least 32 characters and cannot use default dev secret',
        });
      }

      if (
        data.JWT_REFRESH_SECRET.length < 32 ||
        data.JWT_REFRESH_SECRET.includes('dev-')
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['JWT_REFRESH_SECRET'],
          message:
            'Production JWT_REFRESH_SECRET must be at least 32 characters and cannot use default dev secret',
        });
      }

      if (!data.AWS_ACCESS_KEY_ID || !data.AWS_SECRET_ACCESS_KEY) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['AWS_ACCESS_KEY_ID'],
          message: 'AWS S3 credentials are required in production',
        });
      }

      if (!data.RAZORPAY_KEY_ID || !data.RAZORPAY_KEY_SECRET) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['RAZORPAY_KEY_ID'],
          message: 'Razorpay API credentials are required in production',
        });
      }
    }
  });

export class ConfigurationException extends Error {
  public readonly issues: z.ZodIssue[];

  constructor(issues: z.ZodIssue[]) {
    const formattedErrors = issues
      .map(
        (issue, idx) =>
          `  [${idx + 1}] Field "${issue.path.join('.') || 'root'}": ${issue.message} (code: ${issue.code})`,
      )
      .join('\n');

    super(
      `\n=======================================================\n` +
        ` [FATAL] Environment Configuration Validation Failed!\n` +
        ` Application bootstrap aborted to prevent security or data integrity failure.\n` +
        `=======================================================\n` +
        formattedErrors +
        `\n=======================================================\n`,
    );

    this.name = 'ConfigurationException';
    this.issues = issues;
  }
}

/**
 * Validates raw environment configuration records against the Zod schema.
 * Throws a fatal ConfigurationException on failure, terminating process bootstrap.
 */
export function validateEnv(
  config: Record<string, unknown>,
): EnvironmentVariables {
  const result = envSchema.safeParse(config);

  if (!result.success) {
    throw new ConfigurationException(result.error.issues);
  }

  return result.data as EnvironmentVariables;
}

