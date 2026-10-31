// AyurSetu Database Types & Query Pagination Interfaces
// Standard: Type definitions for pagination, multi-tenancy scoping, and query telemetry.

import { Prisma } from '@prisma/client';

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResult<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPrevPage: boolean;
  };
}

export interface QueryMetrics {
  totalQueries: number;
  slowQueries: number;
  averageDurationMs: number;
  totalDurationMs: number;
}

export interface SlowQueryEvent {
  query: string;
  params: string;
  durationMs: number;
  timestamp: Date;
}

export interface TransactionOptions {
  maxWait?: number;
  timeout?: number;
  isolationLevel?: Prisma.TransactionIsolationLevel;
  retries?: number;
}

export interface MultiTenantFilter {
  organizationId?: string;
  [key: string]: unknown;
}

