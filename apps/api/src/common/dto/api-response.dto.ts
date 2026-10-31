// AyurSetu Swagger Response DTOs
// Standard: Uniform API response envelope schemas for OpenAPI 3.0 documentation.

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class PaginationMetaDto {
  @ApiProperty({ example: 1, description: 'Current page number (1-based)' })
  page!: number;

  @ApiProperty({ example: 10, description: 'Items per page limit' })
  limit!: number;

  @ApiProperty({ example: 45, description: 'Total number of items matching query' })
  total!: number;

  @ApiProperty({ example: 5, description: 'Total number of pages' })
  totalPages!: number;

  @ApiProperty({ example: true, description: 'Whether a subsequent page exists' })
  hasNextPage!: boolean;

  @ApiProperty({ example: false, description: 'Whether a prior page exists' })
  hasPreviousPage!: boolean;
}

export class StandardSuccessResponseDto<T = unknown> {
  @ApiProperty({ example: true, description: 'Indicates successful request completion' })
  success!: boolean;

  @ApiProperty({ description: 'Payload returned by the endpoint' })
  data!: T;

  @ApiPropertyOptional({
    description: 'Optional metadata including pagination details or statutory warnings',
    type: PaginationMetaDto,
  })
  meta?: PaginationMetaDto | Record<string, unknown>;

  @ApiProperty({ example: '2026-10-31T12:00:00.000Z', description: 'ISO 8601 UTC execution timestamp' })
  timestamp!: string;
}

export class ErrorDetailsDto {
  @ApiProperty({ example: 'VALIDATION_FAILED', description: 'Machine-readable statutory or operational error code' })
  code!: string;

  @ApiProperty({ example: 'Invalid manufacturing license number format.', description: 'Human-readable error explanation' })
  message!: string;

  @ApiPropertyOptional({
    example: [{ field: 'licenseNumber', error: 'Must match AYUSH Form 25D pattern AY-MFG-XXXX-XXXXXX' }],
    description: 'Detailed validation violations or diagnostic contextual metadata',
  })
  details?: unknown;

  @ApiProperty({ example: 'corr_1793427649268_388g6g1', description: 'Unique trace correlation ID for log cross-referencing' })
  correlationId!: string;
}

export class StandardErrorResponseDto {
  @ApiProperty({ example: false, description: 'Always false for error envelopes' })
  success!: boolean;

  @ApiProperty({ type: ErrorDetailsDto, description: 'Structured error diagnostics' })
  error!: ErrorDetailsDto;

  @ApiProperty({ example: '2026-10-31T12:00:00.000Z', description: 'ISO 8601 UTC timestamp of error event' })
  timestamp!: string;

  @ApiProperty({ example: '/api/v1/regulatory/applications', description: 'Canonical request URL path' })
  path!: string;
}

