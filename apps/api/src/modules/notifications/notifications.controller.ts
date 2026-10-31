// AyurSetu Multi-Channel Notification Controller (AYU-BE-009)
// Standard: Endpoints for Email, DLT SMS, WhatsApp dispatches, and user preference management.

import { Controller, Get, Post, Put, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { NotificationsService } from './notifications.service';
import { SendEmailDto } from './dto/send-email.dto';
import { SendSmsDto } from './dto/send-sms.dto';
import { SendWhatsAppDto } from './dto/send-whatsapp.dto';
import { UpdateNotificationPreferencesDto } from './dto/update-preferences.dto';

@ApiTags('Notifications')
@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all notifications records / health status' })
  findAll(): string {
    return this.notificationsService.findAll();
  }

  @Post('email')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Dispatch or enqueue transactional/statutory email' })
  @ApiResponse({ status: 200, description: 'Email successfully processed' })
  async sendEmail(@Body() dto: SendEmailDto) {
    return this.notificationsService.sendEmail(dto);
  }

  @Post('sms')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Dispatch Indian DLT-compliant SMS' })
  @ApiResponse({ status: 200, description: 'SMS dispatched with DLT registration verification' })
  async sendSms(@Body() dto: SendSmsDto) {
    return this.notificationsService.sendSms(dto);
  }

  @Post('whatsapp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Dispatch WhatsApp Cloud API interactive template message' })
  @ApiResponse({ status: 200, description: 'WhatsApp message queued/delivered' })
  async sendWhatsApp(@Body() dto: SendWhatsAppDto) {
    return this.notificationsService.sendWhatsApp(dto);
  }

  @Get('preferences/:userId')
  @ApiOperation({ summary: 'Fetch user notification and marketing opt-out preferences' })
  @ApiParam({ name: 'userId', description: 'Target user UUID' })
  async getPreferences(@Param('userId') userId: string) {
    return this.notificationsService.getPreferences(userId);
  }

  @Put('preferences/:userId')
  @ApiOperation({ summary: 'Update user notification preferences (transactional remains mandatory)' })
  @ApiParam({ name: 'userId', description: 'Target user UUID' })
  async updatePreferences(
    @Param('userId') userId: string,
    @Body() dto: UpdateNotificationPreferencesDto,
  ) {
    return this.notificationsService.updatePreferences(userId, dto);
  }
}
