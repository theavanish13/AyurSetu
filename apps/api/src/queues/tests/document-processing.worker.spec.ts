// AyurSetu DocumentProcessingWorker Unit & Integration Spec (AYU-BE-008-03)
// Standard: Verifies anti-malware verification, SHA-256 integrity, OCR parsing, and DLQ routing.

import { Test, TestingModule } from '@nestjs/testing';
import { Job } from 'bullmq';
import { DocumentType, DocumentVerificationStatus } from '@prisma/client';
import { DocumentProcessingWorker } from '../workers/document-processing.worker';
import { PrismaService } from '../../database/prisma.service';
import { QueuesService } from '../queues.service';
import { DocumentProcessingJobPayload } from '../interfaces/queue-jobs.interface';
import { QUEUES } from '../queue.constants';

describe('DocumentProcessingWorker (AYU-BE-008-03)', () => {
  let worker: DocumentProcessingWorker;
  let prisma: Partial<Record<keyof PrismaService, any>>;
  let queuesService: Partial<Record<keyof QueuesService, jest.Mock>>;

  const mockOrgId = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';
  const mockUserId = 'b0eebc99-9c0b-4ef8-bb6d-6bb9bd380a22';
  const mockDocId = 'c0eebc99-9c0b-4ef8-bb6d-6bb9bd380a33';

  beforeEach(async () => {
    prisma = {
      document: {
        findFirst: jest.fn(),
        update: jest.fn(),
      },
      documentAudit: {
        create: jest.fn().mockResolvedValue({ id: 'audit-1' }),
      },
    };

    queuesService = {
      routeToDeadLetter: jest.fn().mockResolvedValue({ id: 'dlq-1' } as Job),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DocumentProcessingWorker,
        { provide: PrismaService, useValue: prisma },
        { provide: QueuesService, useValue: queuesService },
      ],
    }).compile();

    worker = module.get<DocumentProcessingWorker>(DocumentProcessingWorker);
  });

  describe('process()', () => {
    it('successfully verifies clean Form 25D license, transitions to CLEAN and audits', async () => {
      prisma.document.findFirst.mockResolvedValue({
        id: mockDocId,
        organizationId: mockOrgId,
        uploadedById: mockUserId,
        documentType: DocumentType.FORM_25D_LICENSE,
        fileName: 'Form25D_Manufacturing_License.pdf',
        s3Key: 'tenants/org-1/form25d.pdf',
        sha256Checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        verificationStatus: DocumentVerificationStatus.QUARANTINE,
      });

      prisma.document.update.mockResolvedValue({
        id: mockDocId,
        verificationStatus: DocumentVerificationStatus.CLEAN,
      });

      const mockJob = {
        id: 'job-doc-1',
        attemptsMade: 0,
        opts: { attempts: 5 },
        data: {
          documentId: mockDocId,
          organizationId: mockOrgId,
          uploadedById: mockUserId,
          s3Key: 'tenants/org-1/form25d.pdf',
          sha256Checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
          mimeType: 'application/pdf',
          documentType: DocumentType.FORM_25D_LICENSE,
          fileName: 'Form25D_Manufacturing_License.pdf',
        } as DocumentProcessingJobPayload,
      } as unknown as Job<DocumentProcessingJobPayload>;

      const result = await worker.process(mockJob);

      expect(result.success).toBe(true);
      expect(prisma.document.update).toHaveBeenCalledWith({
        where: { id: mockDocId },
        data: expect.objectContaining({
          verificationStatus: DocumentVerificationStatus.CLEAN,
          expiryDate: expect.any(Date),
        }),
      });

      expect(prisma.documentAudit.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          documentId: mockDocId,
          actorId: mockUserId,
          action: 'SECURITY_SCAN_PASSED',
        }),
      });
    });

    it('rejects document when SHA-256 checksum format is invalid', async () => {
      prisma.document.findFirst.mockResolvedValue({
        id: mockDocId,
        organizationId: mockOrgId,
        s3Key: 'tenants/org-1/invalid.pdf',
      });

      const mockJob = {
        id: 'job-invalid-hash',
        attemptsMade: 0,
        opts: { attempts: 5 },
        data: {
          documentId: mockDocId,
          organizationId: mockOrgId,
          uploadedById: mockUserId,
          s3Key: 'tenants/org-1/invalid.pdf',
          sha256Checksum: 'too-short-hash',
          mimeType: 'application/pdf',
          documentType: DocumentType.GST_CERTIFICATE,
          fileName: 'invalid.pdf',
        } as DocumentProcessingJobPayload,
      } as unknown as Job<DocumentProcessingJobPayload>;

      const result = await worker.process(mockJob);

      expect(result.success).toBe(false);
      expect(prisma.document.update).toHaveBeenCalledWith({
        where: { id: mockDocId },
        data: expect.objectContaining({
          verificationStatus: DocumentVerificationStatus.REJECTED,
          rejectionReason: 'Invalid SHA-256 checksum format',
        }),
      });
    });

    it('rejects document when anti-malware scanner detects threats', async () => {
      prisma.document.findFirst.mockResolvedValue({
        id: mockDocId,
        organizationId: mockOrgId,
        s3Key: 'tenants/org-1/infected-file.pdf',
      });

      const mockJob = {
        id: 'job-infected',
        attemptsMade: 0,
        opts: { attempts: 5 },
        data: {
          documentId: mockDocId,
          organizationId: mockOrgId,
          uploadedById: mockUserId,
          s3Key: 'tenants/org-1/infected-file.pdf',
          sha256Checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
          mimeType: 'application/pdf',
          documentType: DocumentType.FORM_25D_LICENSE,
          fileName: 'infected-license.pdf',
        } as DocumentProcessingJobPayload,
      } as unknown as Job<DocumentProcessingJobPayload>;

      const result = await worker.process(mockJob);

      expect(result.success).toBe(false);
      expect(prisma.document.update).toHaveBeenCalledWith({
        where: { id: mockDocId },
        data: expect.objectContaining({
          verificationStatus: DocumentVerificationStatus.REJECTED,
          rejectionReason: expect.stringContaining('Malware detected'),
        }),
      });
    });

    it('enforces multi-tenant isolation and throws if document does not belong to organization', async () => {
      prisma.document.findFirst.mockResolvedValue(null);

      const mockJob = {
        id: 'job-unauthorized',
        attemptsMade: 0,
        opts: { attempts: 5 },
        data: {
          documentId: mockDocId,
          organizationId: 'other-org-id',
          uploadedById: mockUserId,
          s3Key: 'tenants/org-1/file.pdf',
          sha256Checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
          mimeType: 'application/pdf',
          documentType: DocumentType.FORM_25D_LICENSE,
          fileName: 'license.pdf',
        } as DocumentProcessingJobPayload,
      } as unknown as Job<DocumentProcessingJobPayload>;

      await expect(worker.process(mockJob)).rejects.toThrow(
        `Document ${mockDocId} not found or does not belong to organization other-org-id`,
      );
    });
  });

  describe('onFailed()', () => {
    it('routes to DLQ when retry attempts are exhausted', async () => {
      const mockJob = {
        id: 'job-doc-exhausted',
        attemptsMade: 5,
        opts: { attempts: 5 },
        data: { documentId: mockDocId },
      } as unknown as Job<DocumentProcessingJobPayload>;

      const error = new Error('Database connection failed repeatedly');
      await worker.onFailed(mockJob, error);

      expect(queuesService.routeToDeadLetter).toHaveBeenCalledWith(
        QUEUES.DOC_PROCESSING,
        mockJob,
        error,
      );
    });
  });
});

