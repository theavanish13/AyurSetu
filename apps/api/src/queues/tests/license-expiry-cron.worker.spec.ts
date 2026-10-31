// AyurSetu LicenseExpiryCronWorker Unit & Integration Spec (AYU-BE-008-04)
// Standard: Verifies Rule 158B statutory compliance, T-30/T-15 alerts, T-0 product delisting, and DLQ routing.

import { Test, TestingModule } from '@nestjs/testing';
import { Job } from 'bullmq';
import {
  DocumentType,
  DocumentVerificationStatus,
  OrganizationStatus,
  ProductStatus,
  OrgRole,
} from '@prisma/client';
import { LicenseExpiryCronWorker } from '../workers/license-expiry-cron.worker';
import { PrismaService } from '../../database/prisma.service';
import { QueuesService } from '../queues.service';
import { LicenseExpiryJobPayload } from '../interfaces/queue-jobs.interface';
import { QUEUES, JobPriority } from '../queue.constants';

describe('LicenseExpiryCronWorker (AYU-BE-008-04)', () => {
  let worker: LicenseExpiryCronWorker;
  let prisma: Partial<Record<keyof PrismaService, any>>;
  let queuesService: Partial<Record<keyof QueuesService, jest.Mock>>;

  const mockOrgId = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';
  const mockDocId = 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a33';

  beforeEach(async () => {
    prisma = {
      document: {
        findMany: jest.fn(),
        update: jest.fn(),
      },
      organization: {
        update: jest.fn(),
      },
      product: {
        updateMany: jest.fn(),
      },
    };

    queuesService = {
      enqueueLicenseExpiryScan: jest.fn().mockResolvedValue({ id: 'cron-job-1' } as Job),
      enqueueEmail: jest.fn().mockResolvedValue({ id: 'email-job-1' } as Job),
      createDeterministicJobId: jest.fn().mockReturnValue('mock-deterministic-id'),
      routeToDeadLetter: jest.fn().mockResolvedValue({ id: 'dlq-1' } as Job),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LicenseExpiryCronWorker,
        { provide: PrismaService, useValue: prisma },
        { provide: QueuesService, useValue: queuesService },
      ],
    }).compile();

    worker = module.get<LicenseExpiryCronWorker>(LicenseExpiryCronWorker);
  });

  describe('handleDailyCronTrigger()', () => {
    it('schedules daily scan job in BullMQ with today ISO date', async () => {
      await worker.handleDailyCronTrigger();

      expect(queuesService.enqueueLicenseExpiryScan).toHaveBeenCalledWith(
        expect.objectContaining({
          triggeredBy: 'CRON',
          daysThresholds: [30, 15, 0],
          scanDate: expect.any(String),
        }),
      );
    });
  });

  describe('process() - Statutory Expiry Thresholds', () => {
    it('dispatches T-30 warning notice for licenses expiring in 25 days', async () => {
      const expiryDate = new Date('2026-11-25'); // 25 days left

      prisma.document.findMany.mockResolvedValue([
        {
          id: mockDocId,
          organizationId: mockOrgId,
          documentType: DocumentType.FORM_25D_LICENSE,
          fileName: 'AYU/DL-1049-M.pdf',
          expiryDate,
          verificationStatus: DocumentVerificationStatus.VERIFIED,
          organization: {
            legalName: 'Vedic Ayurveda Pharma Ltd',
            members: [
              {
                role: OrgRole.ORG_ADMIN,
                user: { email: 'director@vedicayur.in' },
              },
            ],
          },
        },
      ]);

      const mockJob = {
        id: 'job-t30',
        data: { scanDate: '2026-10-31' } as LicenseExpiryJobPayload,
      } as unknown as Job<LicenseExpiryJobPayload>;

      const result = await worker.process(mockJob);

      expect(result.success).toBe(true);
      expect(result.metadata?.t30Count).toBe(1);
      expect(queuesService.enqueueEmail).toHaveBeenCalledWith(
        expect.objectContaining({
          recipientEmail: 'director@vedicayur.in',
          templateId: 'FORM_25D_EXPIRY_WARNING',
          priority: JobPriority.NORMAL,
          templateVariables: expect.objectContaining({
            daysRemaining: 25,
          }),
        }),
        expect.any(Object),
      );
    });

    it('dispatches T-15 urgent notice for licenses expiring in 10 days', async () => {
      const expiryDate = new Date('2026-11-10'); // 10 days left

      prisma.document.findMany.mockResolvedValue([
        {
          id: mockDocId,
          organizationId: mockOrgId,
          documentType: DocumentType.SCHEDULE_T_GMP,
          fileName: 'GMP-CERT-2023.pdf',
          expiryDate,
          verificationStatus: DocumentVerificationStatus.VERIFIED,
          organization: {
            legalName: 'Himalayan Herbal Extracts',
            members: [
              {
                role: OrgRole.ORG_ADMIN,
                user: { email: 'regulatory@himalayan.in' },
              },
            ],
          },
        },
      ]);

      const mockJob = {
        id: 'job-t15',
        data: { scanDate: '2026-10-31' } as LicenseExpiryJobPayload,
      } as unknown as Job<LicenseExpiryJobPayload>;

      const result = await worker.process(mockJob);

      expect(result.success).toBe(true);
      expect(result.metadata?.t15Count).toBe(1);
      expect(queuesService.enqueueEmail).toHaveBeenCalledWith(
        expect.objectContaining({
          recipientEmail: 'regulatory@himalayan.in',
          templateId: 'GMP_EXPIRY_WARNING',
          priority: JobPriority.HIGH,
          templateVariables: expect.objectContaining({
            daysRemaining: 10,
          }),
        }),
        expect.any(Object),
      );
    });

    it('enforces T-0 statutory suspension: updates document to EXPIRED, suspends org, and delists products', async () => {
      const expiryDate = new Date('2026-10-30'); // Expired yesterday (-1 days)

      prisma.document.findMany.mockResolvedValue([
        {
          id: mockDocId,
          organizationId: mockOrgId,
          documentType: DocumentType.FORM_25D_LICENSE,
          fileName: 'EXPIRED-LIC.pdf',
          expiryDate,
          verificationStatus: DocumentVerificationStatus.VERIFIED,
          organization: {
            legalName: 'Suspended Ayurveda Co',
            members: [
              {
                role: OrgRole.ORG_ADMIN,
                user: { email: 'contact@suspended.in' },
              },
            ],
          },
        },
      ]);

      const mockJob = {
        id: 'job-t0',
        data: { scanDate: '2026-10-31' } as LicenseExpiryJobPayload,
      } as unknown as Job<LicenseExpiryJobPayload>;

      const result = await worker.process(mockJob);

      expect(result.success).toBe(true);
      expect(result.metadata?.t0ExpiredCount).toBe(1);

      // 1. Document status updated to EXPIRED
      expect(prisma.document.update).toHaveBeenCalledWith({
        where: { id: mockDocId },
        data: { verificationStatus: DocumentVerificationStatus.EXPIRED },
      });

      // 2. Organization status updated to SUSPENDED
      expect(prisma.organization.update).toHaveBeenCalledWith({
        where: { id: mockOrgId },
        data: { status: OrganizationStatus.SUSPENDED },
      });

      // 3. Listed products delisted under Rule 158B
      expect(prisma.product.updateMany).toHaveBeenCalledWith({
        where: {
          organizationId: mockOrgId,
          status: ProductStatus.PUBLISHED,
        },
        data: { status: ProductStatus.DELISTED },
      });

      // 4. Critical suspension notice emailed
      expect(queuesService.enqueueEmail).toHaveBeenCalledWith(
        expect.objectContaining({
          templateId: 'LICENSE_SUSPENSION_NOTICE',
          priority: JobPriority.CRITICAL,
        }),
        expect.any(Object),
      );
    });
  });

  describe('onFailed()', () => {
    it('routes failed statutory job to Dead Letter Queue', async () => {
      const mockJob = {
        id: 'job-lic-fail',
        data: { scanDate: '2026-10-31' },
      } as unknown as Job<LicenseExpiryJobPayload>;

      const error = new Error('Database query timed out during audit');
      await worker.onFailed(mockJob, error);

      expect(queuesService.routeToDeadLetter).toHaveBeenCalledWith(
        QUEUES.LICENSE_EXPIRY,
        mockJob,
        error,
      );
    });
  });
});
