// AyurSetu Queue Configuration & Redis Connection Factory (AYU-BE-008)
// Standard: Resilient connection pooling, retry strategies, and DLQ retention policies.

import { QueueOptions, WorkerOptions } from 'bullmq';
import { AppConfigService } from '../config/app-config.service';
import { DEFAULT_RETRY_CONFIG } from './queue.constants';

export function createRedisConnectionOptions(config: AppConfigService) {
  const isTest = config.isTest || process.env.NODE_ENV === 'test';

  return {
    host: config.redis.host,
    port: config.redis.port,
    password: config.redis.password || undefined,
    db: config.redis.db,
    tls: config.redis.tls ? {} : undefined,
    maxRetriesPerRequest: null, // Required by BullMQ
    enableReadyCheck: false,
    retryStrategy: (times: number) => {
      // In test mode, fail fast to avoid hanging test suites
      if (isTest) {
        return null;
      }
      // Exponential reconnect with max 3000ms ceiling
      return Math.min(times * 150, 3000);
    },
  };
}

export function getDefaultQueueOptions(config: AppConfigService): QueueOptions {
  return {
    connection: createRedisConnectionOptions(config),
    defaultJobOptions: {
      attempts: DEFAULT_RETRY_CONFIG.attempts,
      backoff: {
        type: DEFAULT_RETRY_CONFIG.backoff.type,
        delay: DEFAULT_RETRY_CONFIG.backoff.delay,
      },
      removeOnComplete: {
        count: DEFAULT_RETRY_CONFIG.removeOnComplete.count,
        age: DEFAULT_RETRY_CONFIG.removeOnComplete.age,
      },
      removeOnFail: DEFAULT_RETRY_CONFIG.removeOnFail,
    },
  };
}

export function getDefaultWorkerOptions(
  config: AppConfigService,
  concurrency: number = 5,
): WorkerOptions {
  return {
    connection: createRedisConnectionOptions(config),
    concurrency,
    limiter: {
      max: 100,
      duration: 1000, // 100 ops/sec rate limit per worker instance
    },
  };
}

