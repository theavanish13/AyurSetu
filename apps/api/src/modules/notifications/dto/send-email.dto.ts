// AyurSetu Send Email DTO (AYU-BE-009)

import { IsEmail, IsString, IsNotEmpty, IsOptional, IsEnum } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Sanitize, Trim } from '../../../common/decorators/sanitize.decorator';
import { NotificationCategory } from '../interfaces/notification.interface';

export class SendEmailDto {
  @ApiProperty({ example: 'vaidya@ayursetu.in' })
  @IsEmail({}, { message: 'Recipient must be a valid email address' })
  @Trim()
  to!: string;

  @ApiProperty({ example: 'AYUSH Manufacturing License Expiry Warning' })
  @IsString()
  @IsNotEmpty()
  @Sanitize()
  subject!: string;

  @ApiProperty({ example: '<p>Statutory notice content...</p>' })
  @IsString()
  @IsNotEmpty()
  html!: string;

  @ApiPropertyOptional({ example: 'Plain text fallback...' })
  @IsString()
  @IsOptional()
  text?: string;

  @ApiPropertyOptional({ enum: ['TRANSACTIONAL', 'STATUTORY', 'MARKETING'], default: 'TRANSACTIONAL' })
  @IsEnum(['TRANSACTIONAL', 'STATUTORY', 'MARKETING'])
  @IsOptional()
  category?: NotificationCategory;

  @ApiPropertyOptional({ example: 'Dr. Sharma' })
  @IsString()
  @IsOptional()
  @Sanitize()
  recipientName?: string;

  @ApiPropertyOptional({ example: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11' })
  @IsString()
  @IsOptional()
  organizationId?: string;

  @ApiPropertyOptional({ example: 'usr-123' })
  @IsString()
  @IsOptional()
  userId?: string;
}

