// AyurSetu QueuesService Unit & Integration Spec (AYU-BE-008-01)
// Standard: Verifies deterministic deduplication, prioritized job enqueuing, and DLQ routing.

import { Test, TestingModule } from '@nestjs/testing';
import { getQueueToken } from '@nestjs/bullmq';
import { Queue, Job } from 'bullmq';
import { DocumentType } from '@prisma/client';
import { QueuesService } from '../queues.service';
import { QUEUES, JOBS, JobPriority } from '../queue.constants';
import {
  EmailNotificationJobPayload,
  DocumentProcessingJobPayload,
  LicenseExpiryJobPayload,
  PaymentReconciliationJobPayload,
} from '../interfaces/queue-jobs.interface';

describe('QueuesService (AYU-BE-008-01)', () => {
  let service: QueuesService;
  let notificationsQueue: Partial<Record<keyof Queue, jest.Mock>>;
  let docProcessingQueue: Partial<Record<keyof Queue, jest.Mock>>;
  let licenseExpiryQueue: Partial<Record<keyof Queue, jest.Mock>>;
  let paymentReconQueue: Partial<Record<keyof Queue, jest.Mock>>;
  let deadLetterQueue: Partial<Record<keyof Queue, jest.Mock>>;

  beforeEach(async () => {
    notificationsQueue = {
      add: jest.fn().mockResolvedValue({ id: 'job-notif-1' } as Job),
      getWaitingCount: jest.fn().mockResolvedValue(2),
      getActiveCount: jest.fn().mockResolvedValue(1),
      getCompletedCount: jest.fn().mockResolvedValue(100),
      getFailedCount: jest.fn().mockResolvedValue(0),
      getDelayedCount: jest.fn().mockResolvedValue(0),
      isPaused: jest.fn().mockResolvedValue(false),
    };

    docProcessingQueue = {
      add: jest.fn().mockResolvedValue({ id: 'job-doc-1' } as Job),
      getWaitingCount: jest.fn().mockResolvedValue(0),
      getActiveCount: jest.fn().mockResolvedValue(0),
      getCompletedCount: jest.fn().mockResolvedValue(50),
      getFailedCount: jest.fn().mockResolvedValue(0),
      getDelayedCount: jest.fn().mockResolvedValue(0),
      isPaused: jest.fn().mockResolvedValue(false),
    };

    licenseExpiryQueue = {
      add: jest.fn().mockResolvedValue({ id: 'job-lic-1' } as Job),
      getWaitingCount: jest.fn().mockResolvedValue(0),
      getActiveCount: jest.fn().mockResolvedValue(0),
      getCompletedCount: jest.fn().mockResolvedValue(10),
      getFailedCount: jest.fn().mockResolvedValue(0),
      getDelayedCount: jest.fn().mockResolvedValue(0),
      isPaused: jest.fn().mockResolvedValue(false),
    };

    paymentReconQueue = {
      add: jest.fn().mockResolvedValue({ id: 'job-pay-1' } as Job),
      getWaitingCount: jest.fn().mockResolvedValue(1),
      getActiveCount: jest.fn().mockResolvedValue(0),
      getCompletedCount: jest.fn().mockResolvedValue(20),
      getFailedCount: jest.fn().mockResolvedValue(0),
      getDelayedCount: jest.fn().mockResolvedValue(0),
      isPaused: jest.fn().mockResolvedValue(false),
    };

    deadLetterQueue = {
      add: jest.fn().mockResolvedValue({ id: 'job-dlq-1' } as Job),
      getWaitingCount: jest.fn().mockResolvedValue(0),
      getActiveCount: jest.fn().mockResolvedValue(0),
      getCompletedCount: jest.fn().mockResolvedValue(0),
      getFailedCount: jest.fn().mockResolvedValue(0),
      getDelayedCount: jest.fn().mockResolvedValue(0),
      isPaused: jest.fn().mockResolvedValue(false),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        QueuesService,
        {
          provide: getQueueToken(QUEUES.NOTIFICATIONS),
          useValue: notificationsQueue,
        },
        {
          provide: getQueueToken(QUEUES.DOC_PROCESSING),
          useValue: docProcessingQueue,
        },
        {
          provide: getQueueToken(QUEUES.LICENSE_EXPIRY),
          useValue: licenseExpiryQueue,
        },
        {
          provide: getQueueToken(QUEUES.PAYMENT_RECON),
          useValue: paymentReconQueue,
        },
        {
          provide: getQueueToken(QUEUES.DEAD_LETTER),
          useValue: deadLetterQueue,
        },
      ],
    }).compile();

    service = module.get<QueuesService>(QueuesService);
  });

  describe('Deterministic Job Deduplication', () => {
    it('generates identical 32-character hex hashes for identical keys', () => {
      const hash1 = service.createDeterministicJobId('alert', 'org-1', 'FORM_25D', '2026-10-31');
      const hash2 = service.createDeterministicJobId('alert', 'org-1', 'FORM_25D', '2026-10-31');
      const hash3 = service.createDeterministicJobId('alert', 'org-2', 'FORM_25D', '2026-10-31');

      expect(hash1).toHaveLength(32);
      expect(hash1).toEqual(hash2);
      expect(hash1).not.toEqual(hash3);
    });
  });

  describe('enqueueEmail', () => {
    it('enqueues transactional email with correct priority and template', async () => {
      const payload: EmailNotificationJobPayload = {
        recipientEmail: 'vaidya@ayursetu.in',
        templateId: 'FORM_25D_EXPIRY_WARNING',
        templateVariables: {
          licenseNumber: 'AYU/DL-1049-M',
          daysRemaining: 15,
          expiryDate: '2026-11-15',
        },
        priority: JobPriority.HIGH,
      };

      const job = await service.enqueueEmail(payload);

      expect(notificationsQueue.add).toHaveBeenCalledWith(
        JOBS.SEND_TRANSACTIONAL_EMAIL,
        payload,
        expect.objectContaining({
          priority: JobPriority.HIGH,
          jobId: expect.any(String),
        }),
      );
      expect(job.id).toBe('job-notif-1');
    });

    it('does not apply deduplication jobId to OTP_VERIFICATION requests', async () => {
      const payload: EmailNotificationJobPayload = {
        recipientEmail: 'patron@ayursetu.in',
        templateId: 'OTP_VERIFICATION',
        templateVariables: { otp: 654321 },
        priority: JobPriority.CRITICAL,
      };

      await service.enqueueEmail(payload);

      expect(notificationsQueue.add).toHaveBeenCalledWith(
        JOBS.SEND_TRANSACTIONAL_EMAIL,
        payload,
        expect.objectContaining({
          priority: JobPriority.CRITICAL,
          jobId: undefined,
        }),
      );
    });
  });

  describe('enqueueDocumentProcessing', () => {
    it('enqueues document processing with sha256-based deterministic ID', async () => {
      const payload: DocumentProcessingJobPayload = {
        documentId: 'doc-uuid-1',
        organizationId: 'org-uuid-1',
        uploadedById: 'user-uuid-1',
        s3Key: 'tenants/org-1/form25d.pdf',
        sha256Checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        mimeType: 'application/pdf',
        documentType: DocumentType.FORM_25D_LICENSE,
        fileName: 'Form25D_Certificate.pdf',
      };

      await service.enqueueDocumentProcessing(payload);

      expect(docProcessingQueue.add).toHaveBeenCalledWith(
        JOBS.PROCESS_DOCUMENT,
        payload,
        expect.objectContaining({
          priority: JobPriority.HIGH,
          jobId: expect.any(String),
        }),
      );
    });
  });

  describe('enqueueLicenseExpiryScan', () => {
    it('enqueues statutory audit sweep with CRITICAL priority', async () => {
      const payload: LicenseExpiryJobPayload = {
        scanDate: '2026-10-31',
        triggeredBy: 'CRON',
      };

      await service.enqueueLicenseExpiryScan(payload);

      expect(licenseExpiryQueue.add).toHaveBeenCalledWith(
        JOBS.SCAN_LICENSE_EXPIRY,
        payload,
        expect.objectContaining({
          priority: JobPriority.CRITICAL,
          jobId: expect.any(String),
        }),
      );
    });
  });

  describe('enqueuePaymentReconciliation', () => {
    it('enqueues payment reconciliation sweep', async () => {
      const payload: PaymentReconciliationJobPayload = {
        maxAgeMinutes: 20,
        batchSize: 25,
      };

      await service.enqueuePaymentReconciliation(payload);

      expect(paymentReconQueue.add).toHaveBeenCalledWith(
        JOBS.RECONCILE_PAYMENTS,
        payload,
        expect.objectContaining({
          priority: JobPriority.HIGH,
        }),
      );
    });
  });

  describe('Dead Letter Queue Routing', () => {
    it('routes failed job to DEAD_LETTER queue with stack trace and metadata', async () => {
      const mockJob = {
        id: 'failed-job-99',
        name: JOBS.SEND_TRANSACTIONAL_EMAIL,
        data: { recipientEmail: 'unreachable@domain.invalid', organizationId: 'org-1' },
        attemptsMade: 5,
      } as unknown as Job;

      const mockError = new Error('SMTP connection timeout after 5 retries');

      await service.routeToDeadLetter(QUEUES.NOTIFICATIONS, mockJob, mockError);

      expect(deadLetterQueue.add).toHaveBeenCalledWith(
        JOBS.DEAD_LETTER_ENTRY,
        expect.objectContaining({
          originalQueue: QUEUES.NOTIFICATIONS,
          originalJobId: 'failed-job-99',
          originalJobName: JOBS.SEND_TRANSACTIONAL_EMAIL,
          payload: mockJob.data,
          error: expect.objectContaining({
            message: 'SMTP connection timeout after 5 retries',
          }),
          attemptsMade: 5,
          organizationId: 'org-1',
        }),
        expect.objectContaining({
          priority: JobPriority.LOW,
          removeOnComplete: false,
          removeOnFail: false,
        }),
      );
    });
  });

  describe('getQueueHealth', () => {
    it('returns operational counts for the requested queue', async () => {
      const health = await service.getQueueHealth(QUEUES.NOTIFICATIONS);

      expect(health).toEqual({
        queueName: QUEUES.NOTIFICATIONS,
        counts: {
          waiting: 2,
          active: 1,
          completed: 100,
          failed: 0,
          delayed: 0,
        },
        isPaused: false,
      });
    });

    it('throws error for unrecognized queue name', async () => {
      await expect(service.getQueueHealth('non-existent-queue')).rejects.toThrow(
        'Queue non-existent-queue not found',
      );
    });
  });
});

