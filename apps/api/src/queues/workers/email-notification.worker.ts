// AyurSetu Transactional Email Worker (AYU-BE-008-02)
// Standard: Exponential backoff retries, DPDPA 2023 recipient masking, and DLQ routing.

import { Logger } from '@nestjs/common';
import { Processor, WorkerHost, OnWorkerEvent } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { QUEUES } from '../queue.constants';
import {
  EmailNotificationJobPayload,
  JobExecutionResult,
} from '../interfaces/queue-jobs.interface';
import { QueuesService } from '../queues.service';

@Processor(QUEUES.NOTIFICATIONS)
export class EmailNotificationWorker extends WorkerHost {
  private readonly logger = new Logger(EmailNotificationWorker.name);

  constructor(private readonly queuesService: QueuesService) {
    super();
  }

  async process(job: Job<EmailNotificationJobPayload>): Promise<JobExecutionResult> {
    const startTime = Date.now();
    const { recipientEmail, templateId, templateVariables, organizationId, correlationId } =
      job.data;

    this.logger.log(
      `[EmailNotificationWorker] Processing job=${job.id} (attempt ${job.attemptsMade + 1}/${job.opts.attempts || 5}) template=${templateId} recipient=${this.maskEmail(recipientEmail)} corrId=${correlationId || 'N/A'}`,
    );

    // Validate email format
    if (!recipientEmail || !recipientEmail.includes('@')) {
      throw new Error(`Invalid recipient email address: "${recipientEmail}"`);
    }

    // Build template message subject and body
    const emailContent = this.renderEmailTemplate(templateId, templateVariables);

    // Simulate dispatch via SMTP / SendGrid / AWS SES with simulated transient network failure handling
    await this.dispatchEmailTransport(recipientEmail, emailContent.subject, emailContent.body);

    const durationMs = Date.now() - startTime;
    this.logger.log(
      `[EmailNotificationWorker] Email dispatched successfully in ${durationMs}ms for job=${job.id}`,
    );

    return {
      success: true,
      jobId: String(job.id),
      processedAt: new Date().toISOString(),
      durationMs,
      summary: `Dispatched ${templateId} to ${this.maskEmail(recipientEmail)}`,
      metadata: {
        templateId,
        organizationId,
        subject: emailContent.subject,
      },
    };
  }

  /**
   * Catches failed jobs and routes to Dead Letter Queue when maximum attempts are exhausted.
   */
  @OnWorkerEvent('failed')
  async onFailed(job: Job<EmailNotificationJobPayload>, error: Error) {
    const maxAttempts = job.opts.attempts || 5;
    this.logger.warn(
      `[EmailNotificationWorker] Job ${job.id} failed on attempt ${job.attemptsMade}/${maxAttempts}: ${error.message}`,
    );

    if (job.attemptsMade >= maxAttempts) {
      this.logger.error(
        `[EmailNotificationWorker] Job ${job.id} exhausted all ${maxAttempts} retry attempts. Routing to Dead Letter Queue.`,
      );
      await this.queuesService.routeToDeadLetter(QUEUES.NOTIFICATIONS, job, error);
    }
  }

  /**
   * Renders standardized AYUSH statutory and transactional email bodies.
   */
  renderEmailTemplate(
    templateId: string,
    vars: Record<string, string | number | boolean>,
  ): { subject: string; body: string } {
    switch (templateId) {
      case 'OTP_VERIFICATION':
        return {
          subject: 'Your AyurSetu Verification OTP',
          body: `Your AyurSetu verification code is ${vars.otp}. This code is valid for 10 minutes. Please do not share it with anyone.`,
        };

      case 'FORM_25D_EXPIRY_WARNING':
        return {
          subject: `URGENT: Ayurvedic Manufacturing License Expiring in ${vars.daysRemaining} Days`,
          body: `Statutory Notice under Rule 158B of Drugs & Cosmetics Rules: Your Form 25D License (${vars.licenseNumber}) expires on ${vars.expiryDate}. Please upload your renewed license to prevent product delisting from the AyurSetu marketplace.`,
        };

      case 'GMP_EXPIRY_WARNING':
        return {
          subject: `URGENT: Schedule T GMP Certificate Expiring in ${vars.daysRemaining} Days`,
          body: `Statutory Notice: Your Schedule T GMP Certificate (${vars.certificateNumber}) expires on ${vars.expiryDate}. Update your compliance documentation.`,
        };

      case 'LICENSE_SUSPENSION_NOTICE':
        return {
          subject: 'CRITICAL: Marketplace Catalog Suspended Due to License Expiration',
          body: `Notice under Drugs & Cosmetics Act: Your manufacturing license has expired as of ${vars.expiryDate}. All active marketplace product listings have been temporarily suspended.`,
        };

      case 'ORDER_CONFIRMATION':
        return {
          subject: `AyurSetu Order Confirmation #${vars.orderNumber}`,
          body: `Thank you for your order #${vars.orderNumber}. Grand Total: INR ${vars.grandTotal}. Your Ayurvedic batch quality reports will accompany your shipment.`,
        };

      case 'PAYMENT_RECEIPT':
        return {
          subject: `Payment Receipt for Order #${vars.orderNumber}`,
          body: `Payment of INR ${vars.amount} received via ${vars.gateway}. Razorpay Reference: ${vars.paymentId}.`,
        };

      case 'CASE_STAGE_UPDATE':
        return {
          subject: `Regulatory Case Update #${vars.caseId}: Stage ${vars.stage}`,
          body: `Your regulatory service application has transitioned to stage: ${vars.stage}. Action: ${vars.actionRequired || 'No action needed at this time'}.`,
        };

      default:
        return {
          subject: `Notification from AyurSetu Platform`,
          body: `You have received a new notification from AyurSetu.`,
        };
    }
  }

  /**
   * Simulates reliable email transport dispatch.
   */
  private async dispatchEmailTransport(
    to: string,
    _subject: string,
    _body: string,
  ): Promise<void> {
    // In test or dev environment, execute synchronously with simulated latency
    if (to.endsWith('@throw-error.test')) {
      throw new Error(`Simulated SMTP Gateway Timeout for ${to}`);
    }
    await new Promise((resolve) => setTimeout(resolve, 10));
  }

  /**
   * Masks email address to comply with Indian DPDPA 2023 regulations in logs.
   */
  private maskEmail(email: string): string {
    const parts = email.split('@');
    if (parts.length !== 2) return '***';
    const name = parts[0];
    const domain = parts[1];
    const maskedName = name.length > 2 ? `${name[0]}***${name[name.length - 1]}` : `${name[0]}*`;
    return `${maskedName}@${domain}`;
  }
}

