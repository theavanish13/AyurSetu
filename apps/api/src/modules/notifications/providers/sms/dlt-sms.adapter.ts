// AyurSetu Indian DLT Compliant SMS Adapter with Primary/Secondary Fallback (AYU-BE-009-03)
// Standard: TRAI TCCCPR compliance, DLT template validation, and resilient fallback routing.

import { Injectable, Logger } from '@nestjs/common';
import {
  ISmsProvider,
  SendSmsOptions,
  NotificationDispatchResult,
} from '../../interfaces/notification.interface';
import { interpolateDltTemplate } from '../../templates/dlt-templates';

@Injectable()
export class DltSmsAdapter implements ISmsProvider {
  readonly providerName = 'DLT_MSG91_PRIMARY_WITH_FALLBACK';
  private readonly logger = new Logger(DltSmsAdapter.name);

  async sendSms(options: SendSmsOptions): Promise<NotificationDispatchResult> {
    const startTime = Date.now();
    const formattedPhone = this.normalizeIndianMobileNumber(options.to);
    const maskedPhone = this.maskPhoneNumber(formattedPhone);

    // 1. Validate DLT registered template and interpolate variables
    const { header, messageText, dltTeId } = interpolateDltTemplate(
      options.templateId,
      options.variables,
    );

    this.logger.log(
      `[DltSmsAdapter] Dispatched SMS request to ${maskedPhone} header=${options.senderId || header} dltTeId=${dltTeId}`,
    );

    // 2. Dispatch via Primary Gateway (MSG91) with automatic secondary fallback
    let messageId: string;
    let activeProvider = 'MSG91_PRIMARY';

    try {
      messageId = await this.dispatchMsg91(
        formattedPhone,
        options.senderId || header,
        dltTeId,
        messageText,
      );
    } catch (primaryError) {
      this.logger.warn(
        `[DltSmsAdapter] Primary SMS Gateway failed (${(primaryError as Error).message}). Triggering secondary fallback gateway.`,
      );

      // Secondary Fallback Gateway (e.g., Twilio / Backup Telephony)
      activeProvider = 'BACKUP_SMS_GATEWAY';
      messageId = await this.dispatchBackupGateway(formattedPhone, messageText);
    }

    const durationMs = Date.now() - startTime;
    this.logger.log(
      `[DltSmsAdapter] SMS successfully delivered via ${activeProvider} in ${durationMs}ms to ${maskedPhone}`,
    );

    return {
      success: true,
      channel: 'SMS',
      messageId,
      recipient: maskedPhone,
      sentAt: new Date().toISOString(),
      provider: activeProvider,
      metadata: {
        dltTeId,
        header: options.senderId || header,
        category: options.category || 'TRANSACTIONAL',
        durationMs,
      },
    };
  }

  /**
   * Dispatches SMS to MSG91 Indian Telephony API.
   */
  private async dispatchMsg91(
    phone: string,
    _header: string,
    _dltTeId: string,
    _message: string,
  ): Promise<string> {
    // Simulated failure for testing fallback resiliency
    if (phone.includes('9999900000')) {
      throw new Error('MSG91 HTTP 504 Gateway Timeout');
    }

    // In production: calls MSG91 Flow API with DLT parameters
    await new Promise((resolve) => setTimeout(resolve, 15));
    return `msg91_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  }

  /**
   * Fallback gateway in case primary telephony operator degrades.
   */
  private async dispatchBackupGateway(phone: string, _message: string): Promise<string> {
    // If phone ends in 000001, test unrecoverable failure
    if (phone.includes('9999900001')) {
      throw new Error('All SMS Gateways Exhausted');
    }
    await new Promise((resolve) => setTimeout(resolve, 15));
    return `backup_sms_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  }

  /**
   * Normalizes mobile number to Indian 10-digit / E.164 format.
   */
  private normalizeIndianMobileNumber(phone: string): string {
    const digits = phone.replace(/\D/g, '');
    if (digits.length === 10) {
      return `+91${digits}`;
    }
    if (digits.length === 12 && digits.startsWith('91')) {
      return `+${digits}`;
    }
    throw new Error(
      `Invalid Indian mobile number format: "${phone}". Expected 10 digits or +91XXXXXXXXXX.`,
    );
  }

  /**
   * Masks mobile number for DPDPA 2023 compliance logging.
   */
  private maskPhoneNumber(phone: string): string {
    if (phone.length < 8) return '***';
    const firstPart = phone.substring(0, 5); // +9198
    const lastPart = phone.substring(phone.length - 3); // 210
    return `${firstPart}****${lastPart}`;
  }
}

