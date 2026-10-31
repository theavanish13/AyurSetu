// AyurSetu Central Multi-Channel Notification Service (AYU-BE-009)
// Standard: Coordinates Email, DLT SMS, and WhatsApp dispatches with preference checks and queue fallbacks.

import { Injectable, Logger } from '@nestjs/common';
import {
  NotificationDispatchResult,
  NotificationChannel,
  NotificationCategory,
  UserNotificationPreferences,
} from './interfaces/notification.interface';
import { EmailProvider } from './providers/email/email.provider';
import { DltSmsAdapter } from './providers/sms/dlt-sms.adapter';
import { WhatsAppProvider } from './providers/whatsapp/whatsapp.provider';
import { NotificationPreferencesService } from './preferences/notification-preferences.service';
import { QueuesService } from '../../queues/queues.service';
import { SendEmailDto } from './dto/send-email.dto';
import { SendSmsDto } from './dto/send-sms.dto';
import { SendWhatsAppDto } from './dto/send-whatsapp.dto';
import { UpdateNotificationPreferencesDto } from './dto/update-preferences.dto';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    private readonly emailProvider: EmailProvider,
    private readonly smsAdapter: DltSmsAdapter,
    private readonly whatsAppProvider: WhatsAppProvider,
    private readonly preferencesService: NotificationPreferencesService,
    private readonly queuesService: QueuesService,
  ) {}

  findAll(): string {
    return 'Notifications service initialized';
  }

  /**
   * Dispatches an email, checking user preferences if category is MARKETING.
   */
  async sendEmail(dto: SendEmailDto): Promise<NotificationDispatchResult> {
    const category: NotificationCategory = dto.category || 'TRANSACTIONAL';

    if (dto.userId) {
      const { allowed, reason } = await this.preferencesService.canSend(
        dto.userId,
        'EMAIL',
        category,
      );
      if (!allowed) {
        this.logger.warn(
          `[NotificationsService] Suppressed email to ${dto.to} (category=${category}): ${reason}`,
        );
        return {
          success: false,
          channel: 'EMAIL',
          messageId: 'suppressed_opt_out',
          recipient: dto.to,
          sentAt: new Date().toISOString(),
          provider: 'PREFERENCE_CHECK',
          metadata: { suppressionReason: reason },
        };
      }
    }

    return this.emailProvider.sendEmail({
      to: dto.to,
      subject: dto.subject,
      html: dto.html,
      text: dto.text,
      category,
      recipientName: dto.recipientName,
      organizationId: dto.organizationId,
    });
  }

  /**
   * Dispatches an Indian DLT-compliant SMS.
   */
  async sendSms(dto: SendSmsDto): Promise<NotificationDispatchResult> {
    const category: NotificationCategory = dto.category || 'TRANSACTIONAL';

    if (dto.userId) {
      const { allowed, reason } = await this.preferencesService.canSend(
        dto.userId,
        'SMS',
        category,
      );
      if (!allowed) {
        this.logger.warn(
          `[NotificationsService] Suppressed SMS to ${dto.to} (category=${category}): ${reason}`,
        );
        return {
          success: false,
          channel: 'SMS',
          messageId: 'suppressed_opt_out',
          recipient: dto.to,
          sentAt: new Date().toISOString(),
          provider: 'PREFERENCE_CHECK',
          metadata: { suppressionReason: reason },
        };
      }
    }

    return this.smsAdapter.sendSms({
      to: dto.to,
      templateId: dto.templateId,
      variables: dto.variables,
      senderId: dto.senderId,
      category,
    });
  }

  /**
   * Dispatches a WhatsApp interactive template message.
   */
  async sendWhatsApp(dto: SendWhatsAppDto): Promise<NotificationDispatchResult> {
    const category: NotificationCategory = dto.category || 'TRANSACTIONAL';

    if (dto.userId) {
      const { allowed, reason } = await this.preferencesService.canSend(
        dto.userId,
        'WHATSAPP',
        category,
      );
      if (!allowed) {
        this.logger.warn(
          `[NotificationsService] Suppressed WhatsApp to ${dto.to} (category=${category}): ${reason}`,
        );
        return {
          success: false,
          channel: 'WHATSAPP',
          messageId: 'suppressed_opt_out',
          recipient: dto.to,
          sentAt: new Date().toISOString(),
          provider: 'PREFERENCE_CHECK',
          metadata: { suppressionReason: reason },
        };
      }
    }

    return this.whatsAppProvider.sendWhatsApp({
      to: dto.to,
      templateName: dto.templateName,
      languageCode: dto.languageCode,
      bodyParameters: dto.bodyParameters,
      buttonUrlParameter: dto.buttonUrlParameter,
      category,
    });
  }

  /**
   * Dispatches notifications across multiple preferred channels.
   */
  async dispatchMultiChannel(options: {
    userId?: string;
    channels: NotificationChannel[];
    emailOptions?: Omit<SendEmailDto, 'category'>;
    smsOptions?: Omit<SendSmsDto, 'category'>;
    whatsAppOptions?: Omit<SendWhatsAppDto, 'category'>;
    category?: NotificationCategory;
  }): Promise<NotificationDispatchResult[]> {
    const results: NotificationDispatchResult[] = [];
    const category = options.category || 'TRANSACTIONAL';

    for (const channel of options.channels) {
      try {
        if (channel === 'EMAIL' && options.emailOptions) {
          const res = await this.sendEmail({
            ...options.emailOptions,
            category,
            userId: options.userId,
          });
          results.push(res);
        } else if (channel === 'SMS' && options.smsOptions) {
          const res = await this.sendSms({
            ...options.smsOptions,
            category,
            userId: options.userId,
          });
          results.push(res);
        } else if (channel === 'WHATSAPP' && options.whatsAppOptions) {
          const res = await this.sendWhatsApp({
            ...options.whatsAppOptions,
            category,
            userId: options.userId,
          });
          results.push(res);
        }
      } catch (error) {
        this.logger.error(
          `[NotificationsService] Channel dispatch failure on ${channel}: ${(error as Error).message}`,
          (error as Error).stack,
        );
      }
    }

    return results;
  }

  async getPreferences(userId: string): Promise<UserNotificationPreferences> {
    return this.preferencesService.getPreferences(userId);
  }

  async updatePreferences(
    userId: string,
    dto: UpdateNotificationPreferencesDto,
  ): Promise<UserNotificationPreferences> {
    return this.preferencesService.updatePreferences(userId, dto);
  }
}
