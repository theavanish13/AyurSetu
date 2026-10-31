import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  Min,
  IsBoolean,
  IsEnum,
  IsArray,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { FormulationType, ProductStatus } from '@prisma/client';

export class CreateProductDto {
  @ApiProperty({
    description: 'Category ID or category slug (e.g. ayurvedic-medicines, vati-gutika)',
    example: 'ayurvedic-medicines',
  })
  @IsString()
  @IsNotEmpty()
  categoryId: string;

  @ApiProperty({
    description: 'Commercial product formulation title',
    example: 'Brahmi Vati Gold Standard 500mg',
  })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    description: 'Classical Ayurvedic or botanical formulation title',
    example: 'Brahmi Vati Suvarna Yukta',
  })
  @IsString()
  @IsNotEmpty()
  ayurvedicName: string;

  @ApiPropertyOptional({
    description: 'Brand name (e.g. Kerala Ayurveda, Himalaya Wellness)',
    example: 'Kerala Ayurveda',
  })
  @IsOptional()
  @IsString()
  brandName?: string;

  @ApiPropertyOptional({
    description: 'Brand UUID if pre-existing in catalog',
  })
  @IsOptional()
  @IsString()
  brandId?: string;

  @ApiPropertyOptional({
    description: 'Manufacturing Organization UUID (defaults to primary verified manufacturer if omitted)',
  })
  @IsOptional()
  @IsString()
  organizationId?: string;

  @ApiPropertyOptional({
    description: 'Dosage Form (e.g. TABLET, CAPSULE, OIL, CHURNA, AVALEHA, KWATHA, CREAM, GEL)',
    example: 'TABLET',
  })
  @IsOptional()
  @IsString()
  dosageForm?: string;

  @ApiPropertyOptional({
    enum: FormulationType,
    default: FormulationType.CLASSICAL,
    description: 'Statutory formulation type under Drugs and Cosmetics Rules',
  })
  @IsOptional()
  @IsEnum(FormulationType)
  formulationType?: FormulationType;

  @ApiPropertyOptional({
    description: 'Short therapeutic clinical summary',
    example: 'Cognitive enhancement, memory retention, and nervous system nourishment.',
  })
  @IsOptional()
  @IsString()
  shortDescription?: string;

  @ApiPropertyOptional({
    description: 'Detailed pharmacopoeial and therapeutic monographs',
  })
  @IsOptional()
  @IsString()
  fullDescription?: string;

  @ApiPropertyOptional({
    description: 'Authoritative classical reference text (e.g. Charaka Samhita, Bhaishajya Ratnavali)',
    example: 'Bhaishajya Ratnavali, Vatavyadhi Chikitsa',
  })
  @IsOptional()
  @IsString()
  classicalReference?: string;

  @ApiPropertyOptional({
    description: 'Botanical Latin binomial names',
    type: [String],
    example: ['Bacopa monnieri', 'Convolvulus pluricaulis'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  latinBinomials?: string[];

  @ApiPropertyOptional({
    description: 'Therapeutic clinical indications',
    type: [String],
    example: ['Smriti Daurbalya (Memory impairment)', 'Manas Mandata (Mental fatigue)'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  indications?: string[];

  @ApiPropertyOptional({
    description: 'Statutory contraindications and warnings',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  contraindications?: string[];

  @ApiPropertyOptional({
    description: 'Product packaging image URLs',
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  images?: string[];

  @ApiPropertyOptional({
    description: 'State AYUSH Manufacturing License Number',
    example: 'AYU-KL-MFG-2021-049',
  })
  @IsOptional()
  @IsString()
  ayushLicenseNo?: string;

  @ApiPropertyOptional({
    description: 'Vendor statutory verification level (1-4)',
    default: 3,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  verificationLevel?: number;

  @ApiPropertyOptional({
    description: 'Flag whether formulation contains Schedule E(1) poisonous botanical ingredients',
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  containsScheduleE1?: boolean;

  @ApiPropertyOptional({
    description: 'Schedule E(1) poisonous herb name and Rule 161 cautionary warning text',
    example: 'Vatsanabha (Aconitum chasmanthum) - Rule 161 Red Border Caution required',
  })
  @IsOptional()
  @IsString()
  scheduleE1Notes?: string;

  @ApiPropertyOptional({
    enum: ProductStatus,
    default: ProductStatus.PUBLISHED,
    description: 'Initial publication status (PUBLISHED for immediate listing or UNDER_REVIEW for audit)',
  })
  @IsOptional()
  @IsEnum(ProductStatus)
  status?: ProductStatus;

  // Commercial Variant Fields
  @ApiPropertyOptional({
    description: 'Packaging unit description (e.g. 60 Tablets / 500mg)',
    default: 'Standard Pack',
  })
  @IsOptional()
  @IsString()
  packagingSize?: string;

  @ApiProperty({
    description: 'Maximum Retail Price (MRP) in INR',
    example: 450,
  })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  retailMrp: number;

  @ApiProperty({
    description: 'Marketplace commercial selling price in INR',
    example: 399,
  })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  sellingPrice: number;

  @ApiPropertyOptional({
    description: 'Base Minimum Order Quantity (MOQ)',
    default: 1,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  baseMoq?: number;

  @ApiPropertyOptional({
    description: '5x Bulk Wholesale Discount Percentage',
    default: 8.0,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  bulk5xDiscountPct?: number;

  @ApiPropertyOptional({
    description: 'Available warehouse stock inventory',
    default: 100,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  stockQuantity?: number;

  @ApiPropertyOptional({
    description: 'Stock Keeping Unit (SKU) identifier',
    example: 'AYU-BRAH-60T',
  })
  @IsOptional()
  @IsString()
  sku?: string;

  // NABL Batch COA Fields
  @ApiPropertyOptional({
    description: 'Commercial manufacturing batch number',
    example: 'BAT-2026-088',
  })
  @IsOptional()
  @IsString()
  batchNumber?: string;

  @ApiPropertyOptional({
    description: 'Manufacturing date (YYYY-MM-DD or ISO string)',
  })
  @IsOptional()
  @IsString()
  manufacturingDate?: string;

  @ApiPropertyOptional({
    description: 'Statutory expiration date (YYYY-MM-DD or ISO string)',
  })
  @IsOptional()
  @IsString()
  expiryDate?: string;

  @ApiPropertyOptional({
    description: 'NABL-accredited analytical testing laboratory name',
    example: 'Shriram Institute for Industrial Research (NABL TC-5421)',
  })
  @IsOptional()
  @IsString()
  nablLabName?: string;

  @ApiPropertyOptional({
    description: 'NABL Certificate of Analysis (COA) test report number',
    example: 'NABL-AYU-2026-9041',
  })
  @IsOptional()
  @IsString()
  nablReportNo?: string;

  @ApiPropertyOptional({
    description: 'Heavy metals compliance pass (Pb, Cd, As, Hg)',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  heavyMetalsPass?: boolean;

  @ApiPropertyOptional({
    description: 'Microbiological bioburden clearance pass (TPC, E.coli, Salmonella)',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  microbiologicalPass?: boolean;

  @ApiPropertyOptional({
    description: 'Pesticide residues clearance pass',
    default: true,
  })
  @IsOptional()
  @IsBoolean()
  pesticideResiduesPass?: boolean;
}

export class CreateProductsDto extends CreateProductDto {}
