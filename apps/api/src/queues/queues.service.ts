// AyurSetu Central Background Queues Service (AYU-BE-008)
// Standard: Type-safe job enqueuing, deterministic SHA-256 deduplication, and DLQ routing.

import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue, Job, JobsOptions } from 'bullmq';
import * as crypto from 'crypto';
import { QUEUES, JOBS, JobPriority } from './queue.constants';
import {
  EmailNotificationJobPayload,
  DocumentProcessingJobPayload,
  LicenseExpiryJobPayload,
  PaymentReconciliationJobPayload,
  DeadLetterJobPayload,
} from './interfaces/queue-jobs.interface';

@Injectable()
export class QueuesService {
  private readonly logger = new Logger(QueuesService.name);

  constructor(
    @InjectQueue(QUEUES.NOTIFICATIONS)
    private readonly notificationsQueue: Queue<EmailNotificationJobPayload>,
    @InjectQueue(QUEUES.DOC_PROCESSING)
    private readonly docProcessingQueue: Queue<DocumentProcessingJobPayload>,
    @InjectQueue(QUEUES.LICENSE_EXPIRY)
    private readonly licenseExpiryQueue: Queue<LicenseExpiryJobPayload>,
    @InjectQueue(QUEUES.PAYMENT_RECON)
    private readonly paymentReconQueue: Queue<PaymentReconciliationJobPayload>,
    @InjectQueue(QUEUES.DEAD_LETTER)
    private readonly deadLetterQueue: Queue<DeadLetterJobPayload>,
  ) {}

  /**
   * Generates a deterministic SHA-256 job ID to ensure idempotency and prevent duplicate job execution.
   */
  createDeterministicJobId(prefix: string, ...identifiers: string[]): string {
    const rawKey = [prefix, ...identifiers].filter(Boolean).join(':');
    return crypto.createHash('sha256').update(rawKey).digest('hex').substring(0, 32);
  }

  /**
   * Enqueues a transactional email job with prioritization and deduplication options.
   */
  async enqueueEmail(
    payload: EmailNotificationJobPayload,
    options?: JobsOptions,
  ): Promise<Job<EmailNotificationJobPayload>> {
    const priority = payload.priority ?? JobPriority.NORMAL;
    const deduplicationId =
      options?.jobId ??
      (payload.templateId === 'OTP_VERIFICATION'
        ? undefined // Never deduplicate separate OTP requests
        : this.createDeterministicJobId(
            'email',
            payload.templateId,
            payload.recipientEmail,
            String(payload.templateVariables.orderNumber || payload.templateVariables.caseId || ''),
          ));

    this.logger.log(
      `[QueuesService] Enqueuing email template=${payload.templateId} to ${this.maskEmail(payload.recipientEmail)} (priority=${priority})`,
    );

    return this.notificationsQueue.add(JOBS.SEND_TRANSACTIONAL_EMAIL, payload, {
      priority,
      jobId: deduplicationId,
      ...options,
    });
  }

  /**
   * Enqueues an asynchronous document processing job for anti-malware and regulatory metadata extraction.
   */
  async enqueueDocumentProcessing(
    payload: DocumentProcessingJobPayload,
    options?: JobsOptions,
  ): Promise<Job<DocumentProcessingJobPayload>> {
    const deterministicId =
      options?.jobId ??
      this.createDeterministicJobId('doc-process', payload.documentId, payload.sha256Checksum);

    this.logger.log(
      `[QueuesService] Enqueuing document processing docId=${payload.documentId} type=${payload.documentType}`,
    );

    return this.docProcessingQueue.add(JOBS.PROCESS_DOCUMENT, payload, {
      priority: JobPriority.HIGH,
      jobId: deterministicId,
      ...options,
    });
  }

  /**
   * Enqueues a statutory license expiry audit sweep (T-30, T-15, T-0 days).
   */
  async enqueueLicenseExpiryScan(
    payload: LicenseExpiryJobPayload = {},
    options?: JobsOptions,
  ): Promise<Job<LicenseExpiryJobPayload>> {
    const scanDate = payload.scanDate ?? new Date().toISOString().split('T')[0];
    const deterministicId =
      options?.jobId ??
      this.createDeterministicJobId('license-scan', scanDate, payload.organizationId || 'all');

    this.logger.log(
      `[QueuesService] Enqueuing license expiry audit scan date=${scanDate} org=${payload.organizationId || 'GLOBAL'}`,
    );

    return this.licenseExpiryQueue.add(JOBS.SCAN_LICENSE_EXPIRY, payload, {
      priority: JobPriority.CRITICAL,
      jobId: deterministicId,
      ...options,
    });
  }

  /**
   * Enqueues a payment reconciliation job for pending or uncaptured transactions.
   */
  async enqueuePaymentReconciliation(
    payload: PaymentReconciliationJobPayload = {},
    options?: JobsOptions,
  ): Promise<Job<PaymentReconciliationJobPayload>> {
    this.logger.log(
      `[QueuesService] Enqueuing payment reconciliation sweep (maxAgeMinutes=${payload.maxAgeMinutes ?? 15})`,
    );

    return this.paymentReconQueue.add(JOBS.RECONCILE_PAYMENTS, payload, {
      priority: JobPriority.HIGH,
      ...options,
    });
  }

  /**
   * Routes exhausted or unrecoverable jobs to the Dead Letter Queue for forensic inspection.
   */
  async routeToDeadLetter(
    originalQueue: string,
    job: Job,
    error: Error,
  ): Promise<Job<DeadLetterJobPayload>> {
    const dlqPayload: DeadLetterJobPayload = {
      originalQueue,
      originalJobId: job.id,
      originalJobName: job.name,
      payload: job.data,
      error: {
        message: error.message,
        stack: error.stack,
      },
      attemptsMade: job.attemptsMade,
      failedAt: new Date().toISOString(),
      organizationId: (job.data as { organizationId?: string })?.organizationId,
    };

    this.logger.error(
      `[QueuesService] Routing job ${job.id} from queue ${originalQueue} to DLQ: ${error.message}`,
      error.stack,
    );

    return this.deadLetterQueue.add(JOBS.DEAD_LETTER_ENTRY, dlqPayload, {
      priority: JobPriority.LOW,
      removeOnComplete: false,
      removeOnFail: false,
    });
  }

  /**
   * Inspects queue job counts for operational telemetry.
   */
  async getQueueHealth(queueName: string) {
    const queue = this.getQueueByName(queueName);
    if (!queue) {
      throw new Error(`Queue ${queueName} not found`);
    }

    const [waiting, active, completed, failed, delayed] = await Promise.all([
      queue.getWaitingCount(),
      queue.getActiveCount(),
      queue.getCompletedCount(),
      queue.getFailedCount(),
      queue.getDelayedCount(),
    ]);

    return {
      queueName,
      counts: { waiting, active, completed, failed, delayed },
      isPaused: await queue.isPaused(),
    };
  }

  private getQueueByName(name: string): Queue | undefined {
    switch (name) {
      case QUEUES.NOTIFICATIONS:
        return this.notificationsQueue;
      case QUEUES.DOC_PROCESSING:
        return this.docProcessingQueue;
      case QUEUES.LICENSE_EXPIRY:
        return this.licenseExpiryQueue;
      case QUEUES.PAYMENT_RECON:
        return this.paymentReconQueue;
      case QUEUES.DEAD_LETTER:
        return this.deadLetterQueue;
      default:
        return undefined;
    }
  }

  /**
   * Mask email for DPDPA 2023 compliance logging.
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

