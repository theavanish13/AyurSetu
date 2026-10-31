// AyurSetu AuditService Hash-Chain Spec (AYU-BE-010-03)

import { Test, TestingModule } from '@nestjs/testing';
import { AuditService, GENESIS_AUDIT_HASH } from '../audit.service';
import { PrismaService } from '../../../database/prisma.service';

describe('AuditService & Hash Chaining (AYU-BE-010-03)', () => {
  let service: AuditService;
  let prisma: Partial<Record<keyof PrismaService, any>>;

  beforeEach(async () => {
    prisma = {
      auditLog: {
        findFirst: jest.fn(),
        create: jest.fn(),
        findMany: jest.fn(),
        count: jest.fn(),
        findUnique: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuditService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();

    service = module.get<AuditService>(AuditService);
  });

  describe('recordLog() - Cryptographic Hash Chain Linking', () => {
    it('links first record to GENESIS_AUDIT_HASH when database is empty', async () => {
      prisma.auditLog.findFirst.mockResolvedValue(null);
      prisma.auditLog.create.mockImplementation(({ data }) =>
        Promise.resolve({ id: 'log-1', ...data }),
      );

      const entry = {
        actorId: 'usr-1',
        organizationId: 'org-1',
        action: 'LICENSE_VERIFIED',
        resourceType: 'DOCUMENT',
        resourceId: 'doc-123',
        beforeState: { status: 'PENDING' },
        afterState: { status: 'VERIFIED' },
      };

      const result = await service.recordLog(entry);

      expect(result.previousHash).toBe(GENESIS_AUDIT_HASH);
      expect(result.currentHash).toHaveLength(64);
      expect(prisma.auditLog.create).toHaveBeenCalledWith({
        data: expect.objectContaining({
          previousHash: GENESIS_AUDIT_HASH,
          currentHash: expect.any(String),
          action: 'LICENSE_VERIFIED',
        }),
      });
    });

    it('links subsequent record to previous record currentHash', async () => {
      const existingHash = 'a1b2c3d4e5f678901234567890abcdef1234567890abcdef1234567890abcdef';
      prisma.auditLog.findFirst.mockResolvedValue({ currentHash: existingHash });
      prisma.auditLog.create.mockImplementation(({ data }) =>
        Promise.resolve({ id: 'log-2', ...data }),
      );

      const result = await service.recordLog({
        actorId: 'usr-2',
        action: 'ORDER_REFUNDED',
        resourceType: 'ORDER',
        resourceId: 'ord-456',
      });

      expect(result.previousHash).toBe(existingHash);
      expect(result.currentHash).not.toBe(existingHash);
    });
  });

  describe('verifyChainIntegrity()', () => {
    it('passes verification when chain of hashes is strictly intact', async () => {
      const now = new Date();
      const t1 = new Date(now.getTime() - 2000).toISOString();
      const t2 = new Date(now.getTime() - 1000).toISOString();

      const hash1 = service.computeAuditHash(
        GENESIS_AUDIT_HASH,
        'usr-1',
        'org-1',
        'ACTION_1',
        'DOC',
        'id-1',
        '{}',
        '{}',
        t1,
      );

      const hash2 = service.computeAuditHash(
        hash1,
        'usr-2',
        'org-1',
        'ACTION_2',
        'DOC',
        'id-2',
        '{}',
        '{}',
        t2,
      );

      prisma.auditLog.findMany.mockResolvedValue([
        {
          id: 'log-1',
          actorId: 'usr-1',
          organizationId: 'org-1',
          action: 'ACTION_1',
          resourceType: 'DOC',
          resourceId: 'id-1',
          beforeState: null,
          afterState: null,
          previousHash: GENESIS_AUDIT_HASH,
          currentHash: hash1,
          createdAt: new Date(t1),
        },
        {
          id: 'log-2',
          actorId: 'usr-2',
          organizationId: 'org-1',
          action: 'ACTION_2',
          resourceType: 'DOC',
          resourceId: 'id-2',
          beforeState: null,
          afterState: null,
          previousHash: hash1,
          currentHash: hash2,
          createdAt: new Date(t2),
        },
      ]);

      const report = await service.verifyChainIntegrity();

      expect(report.valid).toBe(true);
      expect(report.totalVerified).toBe(2);
      expect(report.brokenAtId).toBeUndefined();
    });

    it('detects tampering when a record currentHash has been illegally altered', async () => {
      const now = new Date();
      const t1 = new Date(now.getTime() - 2000).toISOString();

      prisma.auditLog.findMany.mockResolvedValue([
        {
          id: 'tampered-log-1',
          actorId: 'usr-1',
          organizationId: 'org-1',
          action: 'ACTION_1',
          resourceType: 'DOC',
          resourceId: 'id-1',
          beforeState: null,
          afterState: null,
          previousHash: GENESIS_AUDIT_HASH,
          currentHash: 'tampered_illegally_modified_hash_1234567890abcdef1234567890abcdef',
          createdAt: new Date(t1),
        },
      ]);

      const report = await service.verifyChainIntegrity();

      expect(report.valid).toBe(false);
      expect(report.brokenAtId).toBe('tampered-log-1');
    });
  });
});

