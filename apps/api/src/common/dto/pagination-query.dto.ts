// AyurSetu Standard Pagination Query DTO
// Standard: Type-coerced, validated pagination parameters for list and search endpoints.

import { IsOptional, IsInt, Min, Max, IsString, IsIn } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationParams } from '../../database/types';
import { Sanitize, Trim } from '../decorators/sanitize.decorator';

export class PaginationQueryDto {
  @ApiPropertyOptional({
    description: 'Page index (1-based)',
    default: 1,
    minimum: 1,
    type: Number,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page: number = 1;

  @ApiPropertyOptional({
    description: 'Number of items per page (maximum 100)',
    default: 10,
    minimum: 1,
    maximum: 100,
    type: Number,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit: number = 10;

  @ApiPropertyOptional({
    description: 'Field name to sort results by',
    default: 'createdAt',
    type: String,
  })
  @IsOptional()
  @IsString()
  @Sanitize()
  @Trim()
  sortBy?: string = 'createdAt';

  @ApiPropertyOptional({
    description: 'Sort ordering direction',
    enum: ['asc', 'desc'],
    default: 'desc',
  })
  @IsOptional()
  @IsIn(['asc', 'desc'], {
    message: 'sortOrder must be either "asc" or "desc"',
  })
  sortOrder?: 'asc' | 'desc' = 'desc';

  @ApiPropertyOptional({
    description: 'Free-text search query string',
    type: String,
  })
  @IsOptional()
  @IsString()
  @Sanitize()
  @Trim()
  search?: string;

  /**
   * Calculates SQL/Prisma offset skip parameter.
   */
  get skip(): number {
    return ((this.page || 1) - 1) * (this.limit || 10);
  }

  /**
   * Returns SQL/Prisma take limit parameter.
   */
  get take(): number {
    return this.limit || 10;
  }

  /**
   * Converts to BaseRepository PaginationParams structure.
   */
  toPaginationParams(): PaginationParams {
    return {
      page: this.page || 1,
      limit: this.limit || 10,
      sortBy: this.sortBy || 'createdAt',
      sortOrder: this.sortOrder || 'desc',
    };
  }
}

