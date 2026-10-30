export interface AppConfig {
  nodeEnv: string;
  port: number;
  apiPrefix: string;
  databaseUrl: string;
  redisUrl: string;
  jwt: {
    accessSecret: string;
    refreshSecret: string;
  };
  meilisearch: {
    host: string;
    apiKey: string;
  };
  s3: {
    endpoint?: string;
    accessKey?: string;
    secretKey?: string;
    bucket?: string;
  };
  razorpay: {
    keyId?: string;
    keySecret?: string;
  };
}

export default (): AppConfig => ({
  nodeEnv: process.env.NODE_ENV || "development",
  port: parseInt(process.env.PORT || "4000", 10),
  apiPrefix: "api/v1",
  databaseUrl:
    process.env.DATABASE_URL ||
    "postgresql://ayursetu:ayursetu_secure_pass@localhost:5432/ayursetu_db?schema=public",
  redisUrl: process.env.REDIS_URL || "redis://localhost:6379",
  jwt: {
    accessSecret:
      process.env.JWT_ACCESS_SECRET ||
      "ayursetu_dev_access_secret_32_characters_minimum_key!",
    refreshSecret:
      process.env.JWT_REFRESH_SECRET ||
      "ayursetu_dev_refresh_secret_32_characters_minimum_key!",
  },
  meilisearch: {
    host: process.env.MEILISEARCH_HOST || "http://localhost:7700",
    apiKey:
      process.env.MEILISEARCH_API_KEY || "ayursetu_master_search_api_key_2026",
  },
  s3: {
    endpoint: process.env.S3_ENDPOINT,
    accessKey: process.env.S3_ACCESS_KEY,
    secretKey: process.env.S3_SECRET_KEY,
    bucket: process.env.S3_BUCKET,
  },
  razorpay: {
    keyId: process.env.RAZORPAY_KEY_ID,
    keySecret: process.env.RAZORPAY_KEY_SECRET,
  },
});
