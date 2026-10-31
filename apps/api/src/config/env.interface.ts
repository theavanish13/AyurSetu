// AyurSetu Centralized Configuration Interfaces
// Standard: Strongly-typed configuration interfaces for all infrastructural and domain services.

export type NodeEnvironment = 'development' | 'production' | 'test' | 'staging';
export type LogLevel = 'error' | 'warn' | 'info' | 'debug' | 'verbose';
export type ComplianceMode = 'STRICT' | 'STANDARD' | 'PERMISSIVE';

export interface AppConfig {
  readonly nodeEnv: NodeEnvironment;
  readonly port: number;
  readonly apiPrefix: string;
  readonly appName: string;
  readonly corsOrigin: string[];
}

export interface DatabaseConfig {
  readonly url: string;
  readonly shadowUrl?: string;
  readonly poolMin: number;
  readonly poolMax: number;
  readonly timeoutMs: number;
}

export interface RedisConfig {
  readonly host: string;
  readonly port: number;
  readonly password?: string;
  readonly db: number;
  readonly tls: boolean;
  readonly ttlDefault: number;
}

export interface JwtConfig {
  readonly secret: string;
  readonly expiresIn: string;
  readonly refreshSecret: string;
  readonly refreshExpiresIn: string;
  readonly cookieSecret: string;
}

export interface S3Config {
  readonly region: string;
  readonly accessKeyId?: string;
  readonly secretAccessKey?: string;
  readonly bucketDocuments: string;
  readonly bucketPublic: string;
  readonly endpoint?: string;
  readonly forcePathStyle: boolean;
}

export interface RazorpayConfig {
  readonly keyId?: string;
  readonly keySecret?: string;
  readonly webhookSecret?: string;
}

export interface RegulatoryConfig {
  readonly statutoryComplianceMode: ComplianceMode;
  readonly scheduleE1PoisonCheckEnforced: boolean;
  readonly rule161LabelingStrict: boolean;
}

export interface RuntimeConfig {
  maintenanceMode: boolean;
  registrationOpen: boolean;
  dynamicPricing: boolean;
  logLevel: LogLevel;
  rateLimitTtl: number;
  rateLimitLimit: number;
}

export type NonSensitiveRuntimeFlagKey = keyof RuntimeConfig;

export interface EnvironmentVariables {
  NODE_ENV: NodeEnvironment;
  PORT: number;
  API_PREFIX: string;
  APP_NAME: string;
  CORS_ORIGIN: string;
  DATABASE_URL: string;
  SHADOW_DATABASE_URL?: string;
  DATABASE_POOL_MIN: number;
  DATABASE_POOL_MAX: number;
  DATABASE_TIMEOUT_MS: number;
  REDIS_HOST: string;
  REDIS_PORT: number;
  REDIS_PASSWORD?: string;
  REDIS_DB: number;
  REDIS_TLS: boolean;
  REDIS_TTL_DEFAULT: number;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  JWT_REFRESH_SECRET: string;
  JWT_REFRESH_EXPIRES_IN: string;
  COOKIE_SECRET: string;
  AWS_REGION: string;
  AWS_ACCESS_KEY_ID?: string;
  AWS_SECRET_ACCESS_KEY?: string;
  AWS_S3_BUCKET_DOCUMENTS: string;
  AWS_S3_BUCKET_PUBLIC: string;
  AWS_S3_ENDPOINT?: string;
  AWS_S3_FORCE_PATH_STYLE: boolean;
  RAZORPAY_KEY_ID?: string;
  RAZORPAY_KEY_SECRET?: string;
  RAZORPAY_WEBHOOK_SECRET?: string;
  STATUTORY_COMPLIANCE_MODE: ComplianceMode;
  SCHEDULE_E1_POISON_CHECK_ENFORCED: boolean;
  RULE_161_LABELING_STRICT: boolean;
  FEATURE_MAINTENANCE_MODE: boolean;
  FEATURE_REGISTRATION_OPEN: boolean;
  FEATURE_DYNAMIC_PRICING: boolean;
  LOG_LEVEL: LogLevel;
  RATE_LIMIT_TTL: number;
  RATE_LIMIT_LIMIT: number;
}

