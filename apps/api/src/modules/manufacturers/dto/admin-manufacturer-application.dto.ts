import { IsEnum, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ManufacturerApplicationStatus,
  OnboardingDocumentStatus,
  SellerRegistrationRole,
} from '@prisma/client';
import { Sanitize, Trim } from '../../../common/decorators/sanitize.decorator';

export class ManufacturerApplicationQueryDto {
  @ApiPropertyOptional({ enum: ManufacturerApplicationStatus })
  @IsOptional()
  @IsEnum(ManufacturerApplicationStatus)
  status?: ManufacturerApplicationStatus;

  @ApiPropertyOptional({ enum: SellerRegistrationRole })
  @IsOptional()
  @IsEnum(SellerRegistrationRole)
  role?: SellerRegistrationRole;

  @ApiPropertyOptional({ description: 'Search by reference, business name, PAN, email or licence number' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  @Trim()
  q?: string;

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @ApiPropertyOptional({ default: 20, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}

export class UpdateManufacturerApplicationStatusDto {
  @ApiProperty({
    enum: [
      ManufacturerApplicationStatus.UNDER_REVIEW,
      ManufacturerApplicationStatus.CORRECTIONS_REQUESTED,
      ManufacturerApplicationStatus.APPROVED,
      ManufacturerApplicationStatus.REJECTED,
    ],
  })
  @IsEnum(ManufacturerApplicationStatus)
  status: ManufacturerApplicationStatus;

  @ApiPropertyOptional({ description: 'Message shown to the applicant (required for corrections and rejection)' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  @Sanitize()
  @Trim()
  message?: string;

  @ApiPropertyOptional({ description: 'Internal reviewer notes (never shown to the applicant)' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  @Sanitize()
  @Trim()
  internalNotes?: string;
}

export class UpdateOnboardingDocumentDto {
  @ApiProperty({ enum: OnboardingDocumentStatus })
  @IsEnum(OnboardingDocumentStatus)
  status: OnboardingDocumentStatus;

  @ApiPropertyOptional({ description: 'Reason shown to the applicant when a document is rejected' })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  @Sanitize()
  @Trim()
  rejectionReason?: string;
}
