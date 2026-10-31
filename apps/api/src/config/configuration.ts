// AyurSetu Configuration Factory
// Standard: Modular configuration factory mapping parsed environment variables to typed domain settings.

import {
  AppConfig,
  DatabaseConfig,
  RedisConfig,
  JwtConfig,
  S3Config,
  RazorpayConfig,
  RegulatoryConfig,
  RuntimeConfig,
  NodeEnvironment,
  LogLevel,
  ComplianceMode,
} from './env.interface';

export interface PlatformConfig {
  app: AppConfig;
  database: DatabaseConfig;
  redis: RedisConfig;
  jwt: JwtConfig;
  s3: S3Config;
  razorpay: RazorpayConfig;
  regulatory: RegulatoryConfig;
  runtime: RuntimeConfig;
}

export default (): PlatformConfig => {
  const env = process.env;

  const app: AppConfig = {
    nodeEnv: (env.NODE_ENV as NodeEnvironment) || 'development',
    port: parseInt(env.PORT || '4000', 10),
    apiPrefix: env.API_PREFIX || 'api/v1',
    appName: env.APP_NAME || 'AyurSetu API',
    corsOrigin: (env.CORS_ORIGIN || 'http://localhost:3000,http://localhost:3001')
      .split(',')
      .map((origin) => origin.trim()),
  };

  const database: DatabaseConfig = {
    url:
      env.DATABASE_URL ||
      'postgresql://ayursetu:ayursetu_secure_pass@localhost:5432/ayursetu_db?schema=public',
    shadowUrl: env.SHADOW_DATABASE_URL,
    poolMin: parseInt(env.DATABASE_POOL_MIN || '2', 10),
    poolMax: parseInt(env.DATABASE_POOL_MAX || '10', 10),
    timeoutMs: parseInt(env.DATABASE_TIMEOUT_MS || '10000', 10),
  };

  const redis: RedisConfig = {
    host: env.REDIS_HOST || 'localhost',
    port: parseInt(env.REDIS_PORT || '6379', 10),
    password: env.REDIS_PASSWORD || undefined,
    db: parseInt(env.REDIS_DB || '0', 10),
    tls: env.REDIS_TLS === 'true' || env.REDIS_TLS === '1',
    ttlDefault: parseInt(env.REDIS_TTL_DEFAULT || '3600', 10),
  };

  const jwt: JwtConfig = {
    secret:
      env.JWT_SECRET || 'ayursetu-dev-jwt-super-secret-key-min32chars!',
    expiresIn: env.JWT_EXPIRES_IN || '15m',
    refreshSecret:
      env.JWT_REFRESH_SECRET ||
      'ayursetu-dev-refresh-super-secret-key-min32chars!',
    refreshExpiresIn: env.JWT_REFRESH_EXPIRES_IN || '7d',
    cookieSecret: env.COOKIE_SECRET || 'ayursetu-dev-cookie-secret-key',
  };

  const s3: S3Config = {
    region: env.AWS_REGION || 'ap-south-1',
    accessKeyId: env.AWS_ACCESS_KEY_ID,
    secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
    bucketDocuments: env.AWS_S3_BUCKET_DOCUMENTS || 'ayursetu-documents-dev',
    bucketPublic: env.AWS_S3_BUCKET_PUBLIC || 'ayursetu-public-dev',
    endpoint: env.AWS_S3_ENDPOINT,
    forcePathStyle:
      env.AWS_S3_FORCE_PATH_STYLE === 'true' ||
      env.AWS_S3_FORCE_PATH_STYLE === '1',
  };

  const razorpay: RazorpayConfig = {
    keyId: env.RAZORPAY_KEY_ID,
    keySecret: env.RAZORPAY_KEY_SECRET,
    webhookSecret: env.RAZORPAY_WEBHOOK_SECRET,
  };

  const regulatory: RegulatoryConfig = {
    statutoryComplianceMode:
      (env.STATUTORY_COMPLIANCE_MODE as ComplianceMode) || 'STRICT',
    scheduleE1PoisonCheckEnforced:
      env.SCHEDULE_E1_POISON_CHECK_ENFORCED !== 'false' &&
      env.SCHEDULE_E1_POISON_CHECK_ENFORCED !== '0',
    rule161LabelingStrict:
      env.RULE_161_LABELING_STRICT !== 'false' &&
      env.RULE_161_LABELING_STRICT !== '0',
  };

  const runtime: RuntimeConfig = {
    maintenanceMode:
      env.FEATURE_MAINTENANCE_MODE === 'true' ||
      env.FEATURE_MAINTENANCE_MODE === '1',
    registrationOpen:
      env.FEATURE_REGISTRATION_OPEN !== 'false' &&
      env.FEATURE_REGISTRATION_OPEN !== '0',
    dynamicPricing:
      env.FEATURE_DYNAMIC_PRICING !== 'false' &&
      env.FEATURE_DYNAMIC_PRICING !== '0',
    logLevel: (env.LOG_LEVEL as LogLevel) || 'info',
    rateLimitTtl: parseInt(env.RATE_LIMIT_TTL || '60', 10),
    rateLimitLimit: parseInt(env.RATE_LIMIT_LIMIT || '100', 10),
  };

  return {
    app,
    database,
    redis,
    jwt,
    s3,
    razorpay,
    regulatory,
    runtime,
  };
};
