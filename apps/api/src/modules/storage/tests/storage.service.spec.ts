// AyurSetu Storage Gateway Integration & Unit Spec (AYU-BE-007)
// Standard: Verifies presigned URL generation, 15-minute expiration, multi-tenant scoping, and upload confirmation.

import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException, ForbiddenException } from '@nestjs/common';
import { DocumentType } from '@prisma/client';
import { StorageService } from '../storage.service';
import { StorageController } from '../storage.controller';
import { PrismaService } from '../../../database/prisma.service';
import { AppConfigService } from '../../../config/app-config.service';
import { LocalStorageAdapter } from '../adapters/local.adapter';

describe('Storage Gateway (AYU-BE-007)', () => {
  let service: StorageService;
  let controller: StorageController;
  let prisma: PrismaService;
  let moduleRef: TestingModule;

  const mockOrgId = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';
  const otherOrgId = 'b1ffcd88-8b0a-3ef7-aa5c-5aa8ac270b22';
  const mockUserId = 'u0eebc99-9c0b-4ef8-bb6d-6bb9bd380a99';
  const mockDocId = 'doc-123456-789';

  const mockDocument = {
    id: mockDocId,
    organizationId: mockOrgId,
    uploadedById: mockUserId,
    documentType: DocumentType.SCHEDULE_T_GMP,
    fileName: 'schedule-t-gmp.pdf',
    s3Key: `documents/${mockOrgId}/1793425000-schedule-t-gmp.pdf`,
    mimeType: 'application/pdf',
    fileSizeBytes: 1048576,
    sha256Checksum:
      'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    verificationStatus: 'QUARANTINE',
    verifiedById: null,
    verifiedAt: null,
    rejectionReason: null,
    expiryDate: null,
    createdAt: new Date(),
  };

  beforeAll(async () => {
    // Provide test config with local storage fallback
    const mockConfigService = {
      s3: {
        region: 'ap-south-1',
        bucketDocuments: 'ayursetu-documents-test',
        bucketPublic: 'ayursetu-public-test',
        accessKeyId: undefined, // Triggers LocalStorageAdapter for offline testing
        secretAccessKey: undefined,
        endpoint: undefined,
        forcePathStyle: false,
      },
    };

    const mockPrismaService = {
      document: {
        findUnique: jest.fn(),
        create: jest.fn(),
      },
    };

    moduleRef = await Test.createTestingModule({
      controllers: [StorageController],
      providers: [
        StorageService,
        {
          provide: AppConfigService,
          useValue: mockConfigService,
        },
        {
          provide: PrismaService,
          useValue: mockPrismaService,
        },
      ],
    }).compile();

    service = moduleRef.get<StorageService>(StorageService);
    controller = moduleRef.get<StorageController>(StorageController);
    prisma = moduleRef.get<PrismaService>(PrismaService);
  });

  afterAll(async () => {
    await moduleRef.close();
  });

  describe('1. Storage Driver & Local Adapter Initialization (AYU-BE-007-01, AYU-BE-007-02)', () => {
    it('should be defined and initialize LocalStorageAdapter for offline development', () => {
      expect(service).toBeDefined();
      expect(controller).toBeDefined();
      expect(service.getAdapter()).toBeInstanceOf(LocalStorageAdapter);
    });

    it('should support local buffer upload and existence checks', async () => {
      const adapter = service.getAdapter();
      const testKey = 'test/ayur-sample.txt';
      const buffer = Buffer.from('AyurSetu Classical Formula Test');

      const uploadedKey = await adapter.uploadBuffer(testKey, buffer, 'text/plain');
      expect(uploadedKey).toBe(testKey);

      const exists = await adapter.fileExists(testKey);
      expect(exists).toBe(true);

      const metadata = await adapter.getFileMetadata(testKey);
      expect(metadata).toBeDefined();
      expect(metadata?.sizeBytes).toBe(buffer.length);

      // Cleanup
      await adapter.deleteFile(testKey);
    });
  });

  describe('2. Presigned Upload URL Generation (AYU-BE-007-03)', () => {
    it('should generate presigned upload URL with organization-scoped key and 15-minute expiration', async () => {
      const dto = {
        fileName: 'ayush-mfg-license.pdf',
        mimeType: 'application/pdf' as const,
        fileSizeBytes: 2048576,
        documentType: DocumentType.FORM_25D_LICENSE,
        organizationId: mockOrgId,
      };

      const result = await service.getPresignedUploadUrl(dto, mockOrgId, mockUserId);

      expect(result).toBeDefined();
      expect(result.uploadUrl).toBeDefined();
      expect(result.key).toContain(`documents/${mockOrgId}/`);
      expect(result.key).toContain('ayush-mfg-license.pdf');
      expect(result.expiresInSeconds).toBe(900); // 15 minutes
      expect(result.headers['Content-Type']).toBe('application/pdf');
    });

    it('should route presigned upload request via StorageController endpoint', async () => {
      const dto = {
        fileName: 'nabl-coa-batch-001.pdf',
        mimeType: 'application/pdf' as const,
        fileSizeBytes: 1048576,
        documentType: DocumentType.NABL_COA_REPORT,
      };

      const result = await controller.getPresignedUpload(dto, mockOrgId, mockUserId);
      expect(result.uploadUrl).toBeDefined();
      expect(result.key).toContain(mockOrgId);
    });
  });

  describe('3. Dynamic Presigned Download URL with 15-Min Expiration (AYU-BE-007-04)', () => {
    it('should generate download URL for authorized tenant organization', async () => {
      (prisma.document.findUnique as jest.Mock).mockResolvedValue(mockDocument);

      const result = await service.getPresignedDownloadUrl(mockDocId, mockOrgId, 900);

      expect(result.downloadUrl).toBeDefined();
      expect(result.fileName).toBe('schedule-t-gmp.pdf');
      expect(result.verificationStatus).toBe('QUARANTINE');
      expect(result.expiresInSeconds).toBe(900);
    });

    it('should throw NotFoundException when document does not exist', async () => {
      (prisma.document.findUnique as jest.Mock).mockResolvedValue(null);

      await expect(
        service.getPresignedDownloadUrl('non-existent-doc', mockOrgId),
      ).rejects.toThrow(NotFoundException);
    });

    it('should enforce multi-tenant isolation and throw ForbiddenException on cross-tenant access', async () => {
      (prisma.document.findUnique as jest.Mock).mockResolvedValue(mockDocument);

      await expect(
        service.getPresignedDownloadUrl(mockDocId, otherOrgId),
      ).rejects.toThrow(ForbiddenException);
    });
  });

  describe('4. Upload Confirmation & Document Ledger Registration (AYU-BE-007-05)', () => {
    it('should create Document entity in database with QUARANTINE status upon client confirmation', async () => {
      const confirmDto = {
        s3Key: mockDocument.s3Key,
        fileName: mockDocument.fileName,
        mimeType: mockDocument.mimeType,
        fileSizeBytes: mockDocument.fileSizeBytes,
        sha256Checksum: mockDocument.sha256Checksum,
        documentType: mockDocument.documentType,
        organizationId: mockOrgId,
      };

      (prisma.document.create as jest.Mock).mockResolvedValue(mockDocument);

      const result = await controller.confirmUpload(confirmDto, mockUserId);

      expect(prisma.document.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          organizationId: mockOrgId,
          uploadedById: mockUserId,
          documentType: DocumentType.SCHEDULE_T_GMP,
          verificationStatus: 'QUARANTINE',
          sha256Checksum: mockDocument.sha256Checksum,
        }),
      });
      expect(result.id).toBe(mockDocId);
      expect(result.verificationStatus).toBe('QUARANTINE');
    });
  });
});

