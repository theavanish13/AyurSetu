import { IsString, IsNotEmpty, IsOptional, IsEmail } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRegulatoryApplicationDto {
  @ApiProperty({ description: 'Full legal name of the applicant / representative', example: 'Ramesh Menon' })
  @IsString()
  @IsNotEmpty()
  fullName: string;

  @ApiProperty({ description: 'Official email address for regulatory correspondence', example: 'ramesh.menon@ayursetu.in' })
  @IsEmail()
  email: string;

  @ApiProperty({ description: 'Contact mobile number for SLA OTP and callback verification', example: '+919999000002' })
  @IsString()
  @IsNotEmpty()
  mobile: string;

  @ApiPropertyOptional({ description: 'Company or Ayurvedic manufacturing trade name', example: 'Kerala Ayurveda Works' })
  @IsOptional()
  @IsString()
  companyName?: string;

  @ApiProperty({ description: 'Service ID or slug (e.g. AYU-SRV-MFG or manufacturing-licence)', example: 'manufacturing-licence' })
  @IsString()
  @IsNotEmpty()
  serviceId: string;

  @ApiPropertyOptional({ description: 'Target State Licensing Authority (e.g. Maharashtra SLA, Kerala SLA)', example: 'Maharashtra SLA' })
  @IsOptional()
  @IsString()
  stateAyushAuthority?: string;

  @ApiPropertyOptional({ description: 'Preferred callback date (YYYY-MM-DD)', example: '2026-11-05' })
  @IsOptional()
  @IsString()
  preferredCallbackDate?: string;

  @ApiPropertyOptional({ description: 'Product brief, formulation details, or licensing query' })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiPropertyOptional({ description: 'Optional intake questionnaire metadata payload' })
  @IsOptional()
  intakePayload?: Record<string, any>;
}

export class ClassifyProductDto {
  @ApiProperty({
    description: 'Primary product intended purpose',
    enum: ['treat', 'well', 'care', 'unsure'],
    example: 'treat',
  })
  @IsString()
  @IsNotEmpty()
  purpose: string;

  @ApiProperty({
    description: 'Formulation description basis',
    enum: ['classical', 'proprietary', 'food', 'cosmetic'],
    example: 'classical',
  })
  @IsString()
  @IsNotEmpty()
  basis: string;

  @ApiProperty({
    description: 'Mode of administration and use',
    enum: ['oral', 'topical', 'mouth', 'other'],
    example: 'oral',
  })
  @IsString()
  @IsNotEmpty()
  use: string;

  @ApiProperty({
    description: 'Whether label or packaging will mention medical claims',
    enum: ['yes', 'no', 'unsure'],
    example: 'yes',
  })
  @IsString()
  @IsNotEmpty()
  claims: string;
}

export class CreateRegulatoryDto extends CreateRegulatoryApplicationDto {}
