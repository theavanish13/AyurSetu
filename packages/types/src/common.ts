export type ID = string;

export interface BaseEntity {
  id: ID;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface ApiErrorEnvelope {
  code: string;
  message: string;
  details?: unknown;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  meta?: PaginationMeta | Record<string, unknown>;
  error?: ApiErrorEnvelope;
  timestamp: string;
  correlationId?: string;
  path?: string;
}
