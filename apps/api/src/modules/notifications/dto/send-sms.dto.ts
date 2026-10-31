// AyurSetu Send DLT-SMS DTO (AYU-BE-009)

import { IsString, IsNotEmpty, IsOptional, IsEnum, IsObject } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { NotificationCategory } from '../interfaces/notification.interface';

export class SendSmsDto {
  @ApiProperty({ example: '+919876543210', description: '10-digit Indian mobile number or E.164' })
  @IsString()
  @IsNotEmpty()
  to!: string;

  @ApiProperty({ example: '1407161234567890123', description: 'Registered TRAI DLT Template ID' })
  @IsString()
  @IsNotEmpty()
  templateId!: string;

  @ApiProperty({ example: { otp: '654321' }, description: 'Template placeholder variable dictionary' })
  @IsObject()
  variables!: Record<string, string | number>;

  @ApiPropertyOptional({ example: 'AYURST', default: 'AYURST' })
  @IsString()
  @IsOptional()
  senderId?: string;

  @ApiPropertyOptional({ enum: ['TRANSACTIONAL', 'STATUTORY', 'MARKETING'], default: 'TRANSACTIONAL' })
  @IsEnum(['TRANSACTIONAL', 'STATUTORY', 'MARKETING'])
  @IsOptional()
  category?: NotificationCategory;

  @ApiPropertyOptional({ example: 'usr-123' })
  @IsString()
  @IsOptional()
  userId?: string;
}

