// AyurSetu Send WhatsApp DTO (AYU-BE-009)

import { IsString, IsNotEmpty, IsOptional, IsEnum, IsArray } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { NotificationCategory } from '../interfaces/notification.interface';

export class SendWhatsAppDto {
  @ApiProperty({ example: '+919876543210' })
  @IsString()
  @IsNotEmpty()
  to!: string;

  @ApiProperty({ example: 'ayursetu_order_tracking_v1' })
  @IsString()
  @IsNotEmpty()
  templateName!: string;

  @ApiPropertyOptional({ example: 'en_IN', default: 'en_IN' })
  @IsString()
  @IsOptional()
  languageCode?: string;

  @ApiProperty({ example: ['ORD-9901', 'IN_TRANSIT', 'Delhivery Express'] })
  @IsArray()
  bodyParameters!: string[];

  @ApiPropertyOptional({ example: 'ORD-9901' })
  @IsString()
  @IsOptional()
  buttonUrlParameter?: string;

  @ApiPropertyOptional({ enum: ['TRANSACTIONAL', 'STATUTORY', 'MARKETING'], default: 'TRANSACTIONAL' })
  @IsEnum(['TRANSACTIONAL', 'STATUTORY', 'MARKETING'])
  @IsOptional()
  category?: NotificationCategory;

  @ApiPropertyOptional({ example: 'usr-123' })
  @IsString()
  @IsOptional()
  userId?: string;
}

