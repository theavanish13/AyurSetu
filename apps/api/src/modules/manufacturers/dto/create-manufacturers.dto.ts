import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEmail,
  IsEnum,
  IsBoolean,
  IsArray,
  IsInt,
  IsDateString,
  Min,
  Max,
  MinLength,
  MaxLength,
  Matches,
  ArrayMaxSize,
  ArrayMinSize,
  ValidateNested,
  Equals,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  BusinessConstitution,
  ManufacturerLicenceType,
  OnboardingDocumentType,
  SellerPlan,
  SellerRegistrationRole,
} from '@prisma/client';
import { Sanitize, Trim } from '../../../common/decorators/sanitize.decorator';
import { IsPan, IsGstin, IsPincode } from '../../../common/validators';

const toUpper = () =>
  Transform(({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() : value));

const MOBILE_REGEX = /^\+?[0-9][0-9\s-]{8,17}$/;

export const PERMITTED_ONBOARDING_MIME_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

export class OnboardingDocumentDto {
  @ApiProperty({ enum: OnboardingDocumentType, example: OnboardingDocumentType.PAN_CARD })
  @IsEnum(OnboardingDocumentType)
  documentType: OnboardingDocumentType;

  @ApiProperty({ example: 'pan-card.pdf' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @Sanitize()
  @Trim()
  fileName: string;

  @ApiProperty({ enum: PERMITTED_ONBOARDING_MIME_TYPES, example: 'application/pdf' })
  @IsString()
  @Matches(/^(application\/pdf|image\/jpeg|image\/png)$/, {
    message: 'mimeType must be PDF, JPG or PNG',
  })
  mimeType: string;

  @ApiProperty({ description: 'File size in bytes (max 10 MB)', example: 482113 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(10 * 1024 * 1024, { message: 'Each document must be 10 MB or smaller' })
  fileSizeBytes: number;

  @ApiPropertyOptional({ description: 'Client-computed SHA-256 checksum (64-char hex)' })
  @IsOptional()
  @Matches(/^[a-fA-F0-9]{64}$/, { message: 'sha256Checksum must be a 64-character hex string' })
  sha256Checksum?: string;

  @ApiPropertyOptional({ description: 'Storage key if the file was uploaded via a presigned URL' })
  @IsOptional()
  @IsString()
  @MaxLength(512)
  s3Key?: string;
}

export class CreateManufacturerApplicationDto {
  // ---- Step 1: Account ----
  @ApiProperty({ example: 'Ramesh Menon', description: 'Full name as on PAN' })
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  @Sanitize()
  @Trim()
  fullName: string;

  @ApiProperty({ example: 'ramesh@keralaayurveda.in' })
  @IsEmail()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  email: string;

  @ApiProperty({ example: '+91 98765 43210' })
  @IsString()
  @Matches(MOBILE_REGEX, { message: 'mobile must be a valid phone number' })
  @Trim()
  mobile: string;

  @ApiProperty({ description: 'Account password (min 8 chars, one uppercase letter, one number)' })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  @Matches(/[A-Z]/, { message: 'password must contain at least one uppercase letter' })
  @Matches(/[0-9]/, { message: 'password must contain at least one number' })
  password: string;

  @ApiProperty({ enum: SellerRegistrationRole, example: SellerRegistrationRole.MANUFACTURER })
  @IsEnum(SellerRegistrationRole)
  registrationRole: SellerRegistrationRole;

  @ApiPropertyOptional({ enum: SellerPlan, default: SellerPlan.STARTER })
  @IsOptional()
  @IsEnum(SellerPlan)
  sellerPlan?: SellerPlan;

  // ---- Step 2: Business ----
  @ApiProperty({ example: 'Kerala Ayurveda Works Private Limited' })
  @IsString()
  @MinLength(3)
  @MaxLength(255)
  @Sanitize()
  @Trim()
  legalName: string;

  @ApiPropertyOptional({ example: 'Kerala Ayurveda Works' })
  @IsOptional()
  @IsString()
  @MaxLength(255)
  @Sanitize()
  @Trim()
  tradeName?: string;

  @ApiProperty({ enum: BusinessConstitution, example: BusinessConstitution.PVT_LTD })
  @IsEnum(BusinessConstitution)
  constitution: BusinessConstitution;

  @ApiProperty({ example: 'ABCPE1234F' })
  @toUpper()
  @IsPan()
  panNumber: string;

  @ApiPropertyOptional({ example: '27ABCPE1234F1Z5' })
  @IsOptional()
  @toUpper()
  @IsGstin()
  gstin?: string;

  @ApiProperty({ example: 'Plot 14, MIDC Industrial Area, Pune' })
  @IsString()
  @MinLength(8)
  @MaxLength(500)
  @Sanitize()
  @Trim()
  registeredAddress: string;

  @ApiPropertyOptional({ example: 'Pune' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  @Sanitize()
  @Trim()
  city?: string;

  @ApiProperty({ example: 'Maharashtra' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @Sanitize()
  @Trim()
  state: string;

  @ApiPropertyOptional({ example: '411019' })
  @IsOptional()
  @IsPincode()
  postalCode?: string;

  @ApiProperty({ example: 'Anita Rao' })
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  @Sanitize()
  @Trim()
  contactPerson: string;

  @ApiProperty({ example: 'Ramesh Menon (Director)' })
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  @Sanitize()
  @Trim()
  authorisedRepresentative: string;

  // ---- Step 3: Facility & licences ----
  @ApiProperty({ example: 'Unit 3, Ayurveda Park, Thrissur, Kerala' })
  @IsString()
  @MinLength(8)
  @MaxLength(500)
  @Sanitize()
  @Trim()
  facilityAddress: string;

  @ApiProperty({ enum: ManufacturerLicenceType, example: ManufacturerLicenceType.ASU_DRUG_MANUFACTURING })
  @IsEnum(ManufacturerLicenceType)
  licenceType: ManufacturerLicenceType;

  @ApiPropertyOptional({ example: 'KL/AYU/25D/2021/049' })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  @Sanitize()
  @Trim()
  licenceNumber?: string;

  @ApiPropertyOptional({ example: 'Kerala State Licensing Authority (AYUSH)' })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  @Sanitize()
  @Trim()
  issuingAuthority?: string;

  @ApiPropertyOptional({ example: '2028-03-31' })
  @IsOptional()
  @IsDateString()
  licenceValidUntil?: string;

  @ApiPropertyOptional({ example: ['GMP', 'ISO_9001'], type: [String] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(10)
  @IsString({ each: true })
  @MaxLength(40, { each: true })
  certifications?: string[];

  @ApiPropertyOptional({ example: ['ayurvedic-medicines', 'ayurvedic-oils'], type: [String] })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @IsString({ each: true })
  @MaxLength(100, { each: true })
  productCategories?: string[];

  @ApiPropertyOptional({ description: 'Applicant wants licensing assistance from AyurSetu consultants' })
  @IsOptional()
  @IsBoolean()
  needsLicensingSupport?: boolean;

  // ---- Step 4: Documents ----
  @ApiProperty({ type: [OnboardingDocumentDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(20)
  @ValidateNested({ each: true })
  @Type(() => OnboardingDocumentDto)
  documents: OnboardingDocumentDto[];

  // ---- Step 5: Consent ----
  @ApiProperty({ description: 'Applicant accepts the Seller Agreement and Privacy Policy', example: true })
  @IsBoolean()
  @Equals(true, { message: 'You must accept the Seller Agreement and Privacy Policy' })
  consentAccepted: boolean;
}

export class TrackManufacturerApplicationDto {
  @ApiProperty({ example: 'AS-MFR-2026-0148' })
  @toUpper()
  @IsString()
  @Matches(/^AS-MFR-\d{4}-\d{4,6}$/, { message: 'reference must look like AS-MFR-2026-0148' })
  reference: string;

  @ApiProperty({ description: 'Registered email or mobile number used on the application' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @Trim()
  contact: string;
}

export class RespondToCorrectionsDto extends TrackManufacturerApplicationDto {
  @ApiProperty({ description: 'Response to the reviewer correction request' })
  @IsString()
  @MinLength(5)
  @MaxLength(2000)
  @Sanitize()
  @Trim()
  message: string;

  @ApiPropertyOptional({ type: [OnboardingDocumentDto], description: 'Replacement or additional documents' })
  @IsOptional()
  @IsArray()
  @ArrayMaxSize(20)
  @ValidateNested({ each: true })
  @Type(() => OnboardingDocumentDto)
  documents?: OnboardingDocumentDto[];
}

export class WithdrawManufacturerApplicationDto extends TrackManufacturerApplicationDto {
  @ApiPropertyOptional({ description: 'Optional reason for withdrawing' })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  @Sanitize()
  @Trim()
  reason?: string;
}

export class CreateManufacturersDto extends CreateManufacturerApplicationDto {}
