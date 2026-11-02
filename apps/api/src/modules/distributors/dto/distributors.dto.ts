import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsDateString,
  IsEmail,
  IsEnum,
  IsIn,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
  Matches,
  Max,
  MaxLength,
  Min,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { WholesaleBuyerType, WholesaleEnquiryStatus } from '@prisma/client';
import { Sanitize, Trim } from '../../../common/decorators/sanitize.decorator';

export class WholesaleEnquiryItemDto {
  @ApiPropertyOptional({ description: 'Catalogue product id; omit for a free-text product' })
  @IsOptional()
  @IsUUID()
  productId?: string;

  @ApiProperty({ example: 'Ashwagandha Capsules' })
  @IsString()
  @MinLength(2)
  @MaxLength(255)
  @Sanitize()
  @Trim()
  productName: string;

  @ApiProperty({ example: 50 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(1_000_000)
  quantity: number;
}

export class CreateWholesaleEnquiryDto {
  @ApiProperty({ example: 'Sai Ayur Distributors' })
  @IsString()
  @MinLength(2)
  @MaxLength(255)
  @Sanitize()
  @Trim()
  businessName: string;

  @ApiProperty({ example: 'Ramesh Menon' })
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  @Sanitize()
  @Trim()
  contactPerson: string;

  @ApiProperty({ example: '+91 98765 43210' })
  @IsString()
  @Matches(/^\+?[0-9][0-9\s-]{8,17}$/, { message: 'mobile must be a valid phone number' })
  mobile: string;

  @ApiPropertyOptional({ example: 'ramesh@example.com' })
  @IsOptional()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() || undefined : value))
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: 'Pune' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  @Sanitize()
  @Trim()
  deliveryCity?: string;

  @ApiPropertyOptional({ enum: WholesaleBuyerType, default: WholesaleBuyerType.DISTRIBUTOR })
  @IsOptional()
  @IsEnum(WholesaleBuyerType)
  businessType?: WholesaleBuyerType;

  @ApiPropertyOptional({ example: 'Need 60-capsule bottles, delivery within 3 weeks.' })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  @Sanitize()
  @Trim()
  message?: string;

  @ApiProperty({ type: [WholesaleEnquiryItemDto] })
  @IsArray()
  @ArrayMinSize(1, { message: 'Add at least one product to your enquiry' })
  @ArrayMaxSize(30)
  @ValidateNested({ each: true })
  @Type(() => WholesaleEnquiryItemDto)
  items: WholesaleEnquiryItemDto[];
}

export class CatalogueQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  @Trim()
  q?: string;

  @ApiPropertyOptional({ description: 'Category slug or id' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  category?: string;

  @ApiPropertyOptional({ default: 24 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}

export class WholesaleEnquiryQueryDto {
  @ApiPropertyOptional({ enum: WholesaleEnquiryStatus })
  @IsOptional()
  @IsEnum(WholesaleEnquiryStatus)
  status?: WholesaleEnquiryStatus;

  @ApiPropertyOptional({ enum: WholesaleBuyerType })
  @IsOptional()
  @IsEnum(WholesaleBuyerType)
  businessType?: WholesaleBuyerType;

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

export class UpdateWholesaleEnquiryDto {
  @ApiPropertyOptional({ enum: WholesaleEnquiryStatus })
  @IsOptional()
  @IsEnum(WholesaleEnquiryStatus)
  status?: WholesaleEnquiryStatus;

  @ApiPropertyOptional()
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

export class QuoteLineDto {
  @ApiProperty({ description: 'Id of the enquiry line being priced' })
  @IsUUID()
  itemId: string;

  @ApiProperty({ example: 182.5 })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @Max(10_000_000)
  unitPrice: number;
}

export class CreateWholesaleQuoteDto {
  @ApiProperty({ example: 'Kerala Ayurveda Works' })
  @IsString()
  @MinLength(2)
  @MaxLength(255)
  @Sanitize()
  @Trim()
  supplierName: string;

  @ApiPropertyOptional({ description: 'Onboarded supplier organisation, if any' })
  @IsOptional()
  @IsUUID()
  supplierOrgId?: string;

  @ApiProperty({ example: 14 })
  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(365)
  leadTimeDays: number;

  @ApiProperty({ example: '2026-11-30' })
  @IsDateString()
  validUntil: string;

  @ApiPropertyOptional({ example: '50% advance, balance on dispatch' })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  @Sanitize()
  @Trim()
  paymentTerms?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  @Sanitize()
  @Trim()
  notes?: string;

  @ApiProperty({ type: [QuoteLineDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(30)
  @ValidateNested({ each: true })
  @Type(() => QuoteLineDto)
  lines: QuoteLineDto[];
}

export class TrackEnquiryDto {
  @ApiProperty({ example: 'AS-WQ-2026-5762' })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() : value))
  @IsString()
  @Matches(/^AS-WQ-\d{4}-\d{4,6}$/, { message: 'Enter a valid reference such as AS-WQ-2026-1234' })
  referenceNumber: string;

  @ApiProperty({ example: '+91 98765 43210' })
  @IsString()
  @Matches(/^\+?[0-9][0-9\s-]{8,17}$/, { message: 'mobile must be a valid phone number' })
  mobile: string;
}

export class RespondQuoteDto extends TrackEnquiryDto {
  @ApiProperty({ enum: ['ACCEPT', 'DECLINE'] })
  @IsIn(['ACCEPT', 'DECLINE'])
  action: 'ACCEPT' | 'DECLINE';
}

export class CreateDistributorsDto extends CreateWholesaleEnquiryDto {}
