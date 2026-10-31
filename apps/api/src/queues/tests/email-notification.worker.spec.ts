// AyurSetu EmailNotificationWorker Unit & Integration Spec (AYU-BE-008-02)
// Standard: Verifies transactional templates, DPDPA masking, retry policies, and DLQ routing.

import { Test, TestingModule } from '@nestjs/testing';
import { Job } from 'bullmq';
import { EmailNotificationWorker } from '../workers/email-notification.worker';
import { QueuesService } from '../queues.service';
import { EmailNotificationJobPayload } from '../interfaces/queue-jobs.interface';
import { QUEUES } from '../queue.constants';

describe('EmailNotificationWorker (AYU-BE-008-02)', () => {
  let worker: EmailNotificationWorker;
  let queuesService: Partial<Record<keyof QueuesService, jest.Mock>>;

  beforeEach(async () => {
    queuesService = {
      routeToDeadLetter: jest.fn().mockResolvedValue({ id: 'dlq-job-1' } as Job),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EmailNotificationWorker,
        {
          provide: QueuesService,
          useValue: queuesService,
        },
      ],
    }).compile();

    worker = module.get<EmailNotificationWorker>(EmailNotificationWorker);
  });

  describe('process()', () => {
    it('successfully processes OTP verification email', async () => {
      const mockJob = {
        id: 'job-101',
        attemptsMade: 0,
        opts: { attempts: 5 },
        data: {
          recipientEmail: 'patron@example.com',
          templateId: 'OTP_VERIFICATION',
          templateVariables: { otp: 123456 },
          organizationId: 'org-1',
          correlationId: 'corr-101',
        } as EmailNotificationJobPayload,
      } as unknown as Job<EmailNotificationJobPayload>;

      const result = await worker.process(mockJob);

      expect(result.success).toBe(true);
      expect(result.jobId).toBe('job-101');
      expect(result.summary).toContain('Dispatched OTP_VERIFICATION to p***n@example.com');
      expect(result.metadata?.subject).toBe('Your AyurSetu Verification OTP');
    });

    it('successfully renders and dispatches Form 25D statutory expiry warning', async () => {
      const mockJob = {
        id: 'job-102',
        attemptsMade: 1,
        opts: { attempts: 5 },
        data: {
          recipientEmail: 'manufacturer.director@ayushbrand.in',
          templateId: 'FORM_25D_EXPIRY_WARNING',
          templateVariables: {
            licenseNumber: 'AYU/MH-2045-M',
            daysRemaining: 30,
            expiryDate: '2026-11-30',
          },
        } as EmailNotificationJobPayload,
      } as unknown as Job<EmailNotificationJobPayload>;

      const result = await worker.process(mockJob);

      expect(result.success).toBe(true);
      expect(result.metadata?.subject).toContain('Expiring in 30 Days');
    });

    it('throws validation error when recipient email is malformed', async () => {
      const mockJob = {
        id: 'job-invalid-email',
        attemptsMade: 0,
        opts: { attempts: 5 },
        data: {
          recipientEmail: 'invalid-email-no-at-sign',
          templateId: 'ORDER_CONFIRMATION',
          templateVariables: { orderNumber: 'ORD-999' },
        } as EmailNotificationJobPayload,
      } as unknown as Job<EmailNotificationJobPayload>;

      await expect(worker.process(mockJob)).rejects.toThrow(
        'Invalid recipient email address: "invalid-email-no-at-sign"',
      );
    });

    it('throws error when transport encounters simulated SMTP network timeout', async () => {
      const mockJob = {
        id: 'job-timeout',
        attemptsMade: 2,
        opts: { attempts: 5 },
        data: {
          recipientEmail: 'test@throw-error.test',
          templateId: 'PAYMENT_RECEIPT',
          templateVariables: { orderNumber: 'ORD-123', amount: '450.00' },
        } as EmailNotificationJobPayload,
      } as unknown as Job<EmailNotificationJobPayload>;

      await expect(worker.process(mockJob)).rejects.toThrow(
        'Simulated SMTP Gateway Timeout for test@throw-error.test',
      );
    });
  });

  describe('onFailed() & Dead Letter Routing', () => {
    it('does NOT route to DLQ if retry attempts are not yet exhausted', async () => {
      const mockJob = {
        id: 'job-retry-2',
        attemptsMade: 2,
        opts: { attempts: 5 },
        data: { recipientEmail: 'admin@ayursetu.in' },
      } as unknown as Job<EmailNotificationJobPayload>;

      const error = new Error('Transient network glitch');
      await worker.onFailed(mockJob, error);

      expect(queuesService.routeToDeadLetter).not.toHaveBeenCalled();
    });

    it('routes to DLQ when job reaches maximum retry attempts', async () => {
      const mockJob = {
        id: 'job-exhausted-5',
        attemptsMade: 5,
        opts: { attempts: 5 },
        data: { recipientEmail: 'admin@ayursetu.in' },
      } as unknown as Job<EmailNotificationJobPayload>;

      const error = new Error('Persistent SMTP 550 Mailbox Unavailable');
      await worker.onFailed(mockJob, error);

      expect(queuesService.routeToDeadLetter).toHaveBeenCalledWith(
        QUEUES.NOTIFICATIONS,
        mockJob,
        error,
      );
    });
  });
});

