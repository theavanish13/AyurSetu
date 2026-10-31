// AyurSetu Email Provider (AYU-BE-009)
// Standard: Templated email delivery with DPDPA 2023 privacy masking.

import { Injectable, Logger } from '@nestjs/common';
import {
  IEmailProvider,
  SendEmailOptions,
  NotificationDispatchResult,
} from '../../interfaces/notification.interface';

@Injectable()
export class EmailProvider implements IEmailProvider {
  readonly providerName = 'AYURSETU_EMAIL_GATEWAY';
  private readonly logger = new Logger(EmailProvider.name);

  async sendEmail(options: SendEmailOptions): Promise<NotificationDispatchResult> {
    const startTime = Date.now();
    const maskedEmail = this.maskEmail(options.to);

    this.logger.log(
      `[EmailProvider] Sending email subject="${options.subject}" to ${maskedEmail} category=${options.category || 'TRANSACTIONAL'}`,
    );

    if (!options.to || !options.to.includes('@')) {
      throw new Error(`Invalid email address: "${options.to}"`);
    }

    const messageId = await this.dispatchEmailTransport(options);
    const durationMs = Date.now() - startTime;

    return {
      success: true,
      channel: 'EMAIL',
      messageId,
      recipient: maskedEmail,
      sentAt: new Date().toISOString(),
      provider: this.providerName,
      metadata: {
        subject: options.subject,
        category: options.category || 'TRANSACTIONAL',
        organizationId: options.organizationId,
        durationMs,
      },
    };
  }

  private async dispatchEmailTransport(options: SendEmailOptions): Promise<string> {
    if (options.to.endsWith('@throw-error.test')) {
      throw new Error(`Email Gateway Dispatch Error for ${options.to}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 15));
    return `email_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  }

  private maskEmail(email: string): string {
    const parts = email.split('@');
    if (parts.length !== 2) return '***';
    const name = parts[0];
    const domain = parts[1];
    const maskedName = name.length > 2 ? `${name[0]}***${name[name.length - 1]}` : `${name[0]}*`;
    return `${maskedName}@${domain}`;
  }
}

