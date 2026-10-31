// AyurSetu Production Prisma Service
// Standard: Extended PrismaClient with connection pooling, slow-query tracking (>200ms), and telemetry.

import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy,
  Logger,
  Optional,
} from '@nestjs/common';
import { PrismaClient, Prisma } from '@prisma/client';
import { AppConfigService } from '../config/app-config.service';
import { QueryMetrics, SlowQueryEvent } from './types';

@Injectable()
export class PrismaService
  extends PrismaClient<Prisma.PrismaClientOptions, 'query' | 'error' | 'info' | 'warn'>
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger(PrismaService.name);
  private readonly slowQueryThresholdMs = 200;

  // Query performance telemetry
  private totalQueriesCount = 0;
  private slowQueriesCount = 0;
  private cumulativeDurationMs = 0;
  private readonly recentSlowQueries: SlowQueryEvent[] = [];

  constructor(@Optional() private readonly configService?: AppConfigService) {
    const dbUrl =
      configService?.database.url ||
      process.env.DATABASE_URL ||
      'postgresql://ayursetu:ayursetu_secure_pass@localhost:5432/ayursetu_db?schema=public';

    super({
      datasources: {
        db: {
          url: dbUrl,
        },
      },
      log: [
        { emit: 'event', level: 'query' },
        { emit: 'event', level: 'error' },
        { emit: 'event', level: 'info' },
        { emit: 'event', level: 'warn' },
      ],
    });

    this.setupQueryLogging();
  }

  private setupQueryLogging(): void {
    // Query event duration tracking and slow query alerts (>200ms)
    this.$on('query', (e: Prisma.QueryEvent) => {
      this.totalQueriesCount++;
      this.cumulativeDurationMs += e.duration;

      if (e.duration > this.slowQueryThresholdMs) {
        this.slowQueriesCount++;

        const slowEvent: SlowQueryEvent = {
          query: e.query,
          params: e.params,
          durationMs: e.duration,
          timestamp: new Date(),
        };

        if (this.recentSlowQueries.length >= 50) {
          this.recentSlowQueries.shift();
        }
        this.recentSlowQueries.push(slowEvent);

        this.logger.warn(
          `[SLOW QUERY ALERT: ${e.duration}ms] Query exceeded threshold (${this.slowQueryThresholdMs}ms)\n` +
            `Query: ${e.query}\n` +
            `Target: ${e.target}`,
        );
      } else {
        this.logger.debug?.(`[QUERY: ${e.duration}ms] ${e.query}`);
      }
    });

    this.$on('error', (e: Prisma.LogEvent) => {
      this.logger.error(`[PRISMA ERROR] ${e.message}`, e.target);
    });

    this.$on('warn', (e: Prisma.LogEvent) => {
      this.logger.warn(`[PRISMA WARN] ${e.message}`);
    });
  }

  async onModuleInit(): Promise<void> {
    try {
      await this.$connect();
      this.logger.log('Successfully connected to PostgreSQL via Prisma Client');
    } catch (error) {
      this.logger.warn(
        `Could not establish immediate PostgreSQL connection on startup: ${(error as Error).message}. ` +
          `Prisma will attempt on-demand connection upon first query.`,
      );
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
    this.logger.log('Gracefully disconnected from PostgreSQL');
  }

  /**
   * Returns telemetry snapshot for health probes and monitoring.
   */
  getQueryMetrics(): QueryMetrics {
    const avgDuration =
      this.totalQueriesCount > 0
        ? Math.round((this.cumulativeDurationMs / this.totalQueriesCount) * 100) / 100
        : 0;

    return {
      totalQueries: this.totalQueriesCount,
      slowQueries: this.slowQueriesCount,
      averageDurationMs: avgDuration,
      totalDurationMs: this.cumulativeDurationMs,
    };
  }

  /**
   * Retrieves list of recently logged slow queries for administrative inspection.
   */
  getRecentSlowQueries(): ReadonlyArray<SlowQueryEvent> {
    return [...this.recentSlowQueries];
  }

  /**
   * Manually record a query execution for testing telemetry.
   */
  recordQueryDuration(durationMs: number, query = 'SELECT 1'): void {
    this.totalQueriesCount++;
    this.cumulativeDurationMs += durationMs;

    if (durationMs > this.slowQueryThresholdMs) {
      this.slowQueriesCount++;
      this.recentSlowQueries.push({
        query,
        params: '[]',
        durationMs,
        timestamp: new Date(),
      });
      this.logger.warn(
        `[SLOW QUERY ALERT: ${durationMs}ms] Query exceeded threshold (${this.slowQueryThresholdMs}ms): ${query}`,
      );
    }
  }
}
