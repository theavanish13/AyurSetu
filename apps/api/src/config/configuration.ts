export interface AppConfig {
  nodeEnv: string;
  port: number;
  apiPrefix: string;
  databaseUrl: string;
}

export default (): AppConfig => ({
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '4000', 10),
  apiPrefix: 'api/v1',
  databaseUrl:
    process.env.DATABASE_URL ||
    'postgresql://ayursetu:ayursetu_secure_pass@localhost:5432/ayursetu_db?schema=public',
});
