// AyurSetu Multi-Channel Notifications Module (AYU-BE-009)
// Standard: Modular IoC configuration for Email, DLT SMS, WhatsApp, and Preferences.

import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { EmailProvider } from './providers/email/email.provider';
import { DltSmsAdapter } from './providers/sms/dlt-sms.adapter';
import { WhatsAppProvider } from './providers/whatsapp/whatsapp.provider';
import { NotificationPreferencesService } from './preferences/notification-preferences.service';
import { AppConfigModule } from '../../config/app-config.module';
import { QueuesModule } from '../../queues/queues.module';

@Module({
  imports: [AppConfigModule, QueuesModule],
  controllers: [NotificationsController],
  providers: [
    EmailProvider,
    DltSmsAdapter,
    WhatsAppProvider,
    NotificationPreferencesService,
    NotificationsService,
  ],
  exports: [
    NotificationsService,
    EmailProvider,
    DltSmsAdapter,
    WhatsAppProvider,
    NotificationPreferencesService,
  ],
})
export class NotificationsModule {}
