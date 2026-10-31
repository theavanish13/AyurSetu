import {
  ArrayMaxSize,
  IsArray,
  IsDateString,
  IsEmail,
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { EnquiryStatus, EnquiryTopic } from '@prisma/client';
import { Sanitize, Trim } from '../../../common/decorators/sanitize.decorator';

export class EnquiryAttachmentDto {
  @ApiProperty({ example: 'draft-label.pdf' })
  @IsString()
  @MaxLength(255)
  @Sanitize()
  @Trim()
  fileName: string;

  @ApiProperty({ example: 'application/pdf' })
  @Matches(/^(application\/pdf|image\/jpeg|image\/png)$/, { message: 'Attachments must be PDF, JPG or PNG' })
  mimeType: string;

  @ApiProperty({ example: 120334 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(10 * 1024 * 1024, { message: 'Each attachment must be 10 MB or smaller' })
  fileSizeBytes: number;
}

export class CreateEnquiryDto {
  @ApiProperty({ enum: EnquiryTopic, example: EnquiryTopic.REGULATORY })
  @IsEnum(EnquiryTopic)
  topic: EnquiryTopic;

  @ApiProperty({ example: 'Ramesh Menon' })
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  @Sanitize()
  @Trim()
  fullName: string;

  @ApiProperty({ example: '+91 98765 43210' })
  @IsString()
  @Matches(/^\+?[0-9][0-9\s-]{8,17}$/, { message: 'mobile must be a valid phone number' })
  mobile: string;

  @ApiProperty({ example: 'ramesh@example.com' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  @IsEmail()
  email: string;

  @ApiPropertyOptional({ example: 'Kerala Ayurveda Works' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  @Sanitize()
  @Trim()
  companyName?: string;

  @ApiPropertyOptional({ description: 'Regulatory service slug, if the enquiry is about one', example: 'manufacturing-licence' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  @Matches(/^[a-z0-9-]+$/, { message: 'serviceSlug must be a slug' })
  serviceSlug?: string;

  @ApiPropertyOptional({ example: '2026-11-05' })
  @IsOptional()
  @IsDateString()
  preferredCallbackDate?: string;

  @ApiProperty({ example: 'We make a classical churna and want to know which licence applies.' })
  @IsString()
  @MinLength(10)
  @MaxLength(4000)
  @Sanitize()
  @Trim()
  message: string;

  @ApiPropertyOptional({ type: [EnquiryAttachmentDto] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(5)
  @ValidateNested({ each: true })
  @Type(() => EnquiryAttachmentDto)
  attachments?: EnquiryAttachmentDto[];
}

export class EnquiryQueryDto {
  @ApiPropertyOptional({ enum: EnquiryStatus })
  @IsOptional()
  @IsEnum(EnquiryStatus)
  status?: EnquiryStatus;

  @ApiPropertyOptional({ enum: EnquiryTopic })
  @IsOptional()
  @IsEnum(EnquiryTopic)
  topic?: EnquiryTopic;

  @ApiPropertyOptional()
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

  @ApiPropertyOptional({ default: 20 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}

export class UpdateEnquiryDto {
  @ApiPropertyOptional({ enum: EnquiryStatus })
  @IsOptional()
  @IsEnum(EnquiryStatus)
  status?: EnquiryStatus;

  @ApiPropertyOptional({ description: 'Internal team notes' })
  @IsOptional()
  @IsString()
  @MaxLength(4000)
  @Sanitize()
  @Trim()
  internalNotes?: string;

  @ApiPropertyOptional({ description: 'Assign the enquiry to the current reviewer' })
  @IsOptional()
  @Transform(({ value }) => value === true || value === 'true')
  assignToMe?: boolean;
}

export class CreateSupportDto extends CreateEnquiryDto {}
