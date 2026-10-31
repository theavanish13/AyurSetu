// AyurSetu Confirm Upload DTO
// Standard: Verifies client S3 upload completion, stores SHA-256 integrity checksum, and creates Document entity.

import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsInt,
  Min,
  IsUUID,
  Matches,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { DocumentType } from '@prisma/client';
import { Sanitize, Trim } from '../../../common/decorators/sanitize.decorator';

export class ConfirmUploadDto {
  @ApiProperty({
    description: 'S3 object key returned by the presigned upload step',
    example: 'documents/org-123/2026/gmp-certificate.pdf',
  })
  @IsString()
  @IsNotEmpty()
  @Trim()
  s3Key!: string;

  @ApiProperty({
    description: 'Original file name',
    example: 'schedule-t-gmp-certificate.pdf',
  })
  @IsString()
  @IsNotEmpty()
  @Sanitize()
  @Trim()
  fileName!: string;

  @ApiProperty({
    description: 'MIME type of the uploaded file',
    example: 'application/pdf',
  })
  @IsString()
  @IsNotEmpty()
  mimeType!: string;

  @ApiProperty({
    description: 'Exact file size in bytes',
    example: 2048576,
  })
  @IsInt()
  @Min(1)
  fileSizeBytes!: number;

  @ApiProperty({
    description: 'SHA-256 cryptographic checksum for forensic tamper evidence (64-character hex)',
    example: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
  })
  @IsString()
  @Matches(/^[a-fA-F0-9]{64}$/, {
    message: 'sha256Checksum must be a valid 64-character hexadecimal SHA-256 hash',
  })
  sha256Checksum!: string;

  @ApiProperty({
    description: 'Document type classification',
    enum: DocumentType,
    example: DocumentType.SCHEDULE_T_GMP,
  })
  @IsEnum(DocumentType)
  documentType!: DocumentType;

  @ApiProperty({
    description: 'Tenant organization UUID owning the document',
    example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  })
  @IsUUID('4')
  organizationId!: string;
}

