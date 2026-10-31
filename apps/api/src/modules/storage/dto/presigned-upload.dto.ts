// AyurSetu Presigned Upload Request DTO
// Standard: MIME-type gating, maximum size bounds (25MB), and statutory document type classification.

import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsInt,
  Min,
  Max,
  IsOptional,
  IsUUID,
  IsIn,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DocumentType } from '@prisma/client';
import { Sanitize, Trim } from '../../../common/decorators/sanitize.decorator';

// Permitted regulatory and commerce document MIME types
export const PERMITTED_MIME_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel',
  'text/csv',
] as const;

export type PermittedMimeType = (typeof PERMITTED_MIME_TYPES)[number];

export class PresignedUploadDto {
  @ApiProperty({
    description: 'Original file name including extension',
    example: 'schedule-t-gmp-certificate.pdf',
  })
  @IsString()
  @IsNotEmpty()
  @Sanitize()
  @Trim()
  fileName!: string;

  @ApiProperty({
    description: 'MIME type of the file to be uploaded',
    enum: PERMITTED_MIME_TYPES,
    example: 'application/pdf',
  })
  @IsString()
  @IsNotEmpty()
  @IsIn(PERMITTED_MIME_TYPES, {
    message: `Invalid MIME type. Permitted types are: ${PERMITTED_MIME_TYPES.join(', ')}`,
  })
  mimeType!: PermittedMimeType;

  @ApiProperty({
    description: 'File size in bytes (maximum 25MB = 26,214,400 bytes)',
    example: 2048576,
  })
  @IsInt()
  @Min(1, { message: 'File size must be greater than 0 bytes' })
  @Max(26214400, {
    message: 'File size exceeds maximum permitted limit of 25MB',
  })
  fileSizeBytes!: number;

  @ApiProperty({
    description: 'AYUSH statutory document classification',
    enum: DocumentType,
    example: DocumentType.SCHEDULE_T_GMP,
  })
  @IsEnum(DocumentType, {
    message: 'Invalid document type classification',
  })
  documentType!: DocumentType;

  @ApiPropertyOptional({
    description: 'Tenant organization UUID',
    example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  })
  @IsOptional()
  @IsUUID('4', { message: 'organizationId must be a valid UUIDv4' })
  organizationId?: string;
}

