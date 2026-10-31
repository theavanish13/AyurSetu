// AyurSetu Database Infrastructure Spec: PrismaService, BaseRepository & TransactionManager
// Standard: Verifies connection lifecycle, slow query alerts (>200ms), multi-tenant isolation, and interactive transactions.

import { Test, TestingModule } from '@nestjs/testing';
import { PrismaModule } from '../prisma.module';
import { PrismaService } from '../prisma.service';
import { TransactionManager } from '../transaction.manager';
import { BaseRepository, RepositoryModelDelegate } from '../base.repository';

// Concrete repository test implementation
interface TestEntity {
  id: string;
  name: string;
  organizationId: string;
  deletedAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

class TestUserRepository extends BaseRepository<
  TestEntity,
  { name: string },
  { name?: string }
> {
  constructor(
    prisma: PrismaService,
    mockDelegate: RepositoryModelDelegate<
      TestEntity,
      { name: string },
      { name?: string }
    >,
  ) {
    super(prisma, mockDelegate);
  }
}

describe('Database Infrastructure (AYU-BE-003)', () => {
  let moduleRef: TestingModule;
  let prismaService: PrismaService;
  let transactionManager: TransactionManager;

  beforeAll(async () => {
    moduleRef = await Test.createTestingModule({
      imports: [PrismaModule],
    }).compile();

    prismaService = moduleRef.get<PrismaService>(PrismaService);
    transactionManager = moduleRef.get<TransactionManager>(TransactionManager);
  });

  afterAll(async () => {
    await moduleRef.close();
  });

  describe('1. PrismaService Lifecycle & Query Telemetry', () => {
    it('should be defined and exportable by PrismaModule', () => {
      expect(prismaService).toBeDefined();
      expect(transactionManager).toBeDefined();
    });

    it('should track query durations and record metrics accurately', () => {
      const initialMetrics = prismaService.getQueryMetrics();
      expect(initialMetrics).toBeDefined();

      // Record a normal fast query (30ms)
      prismaService.recordQueryDuration(30, 'SELECT * FROM "Organization"');

      const metricsAfterFast = prismaService.getQueryMetrics();
      expect(metricsAfterFast.totalQueries).toBe(initialMetrics.totalQueries + 1);
      expect(metricsAfterFast.slowQueries).toBe(initialMetrics.slowQueries);
      expect(metricsAfterFast.averageDurationMs).toBeGreaterThan(0);
    });

    it('should trigger slow query alert and record event when duration exceeds 200ms', () => {
      const metricsBefore = prismaService.getQueryMetrics();

      // Simulate a heavy join query taking 285ms
      prismaService.recordQueryDuration(
        285,
        'SELECT * FROM "AuditLog" JOIN "Order" ON "AuditLog"."orderId" = "Order"."id"',
      );

      const metricsAfter = prismaService.getQueryMetrics();
      expect(metricsAfter.totalQueries).toBe(metricsBefore.totalQueries + 1);
      expect(metricsAfter.slowQueries).toBe(metricsBefore.slowQueries + 1);

      const slowQueries = prismaService.getRecentSlowQueries();
      expect(slowQueries.length).toBeGreaterThan(0);
      const latestSlow = slowQueries[slowQueries.length - 1];
      expect(latestSlow.durationMs).toBe(285);
      expect(latestSlow.query).toContain('AuditLog');
    });

    it('should handle onModuleInit and onModuleDestroy gracefully', async () => {
      // Mock $connect and $disconnect
      const connectSpy = jest
        .spyOn(prismaService, '$connect')
        .mockResolvedValueOnce(undefined);
      const disconnectSpy = jest
        .spyOn(prismaService, '$disconnect')
        .mockResolvedValueOnce(undefined);

      await prismaService.onModuleInit();
      expect(connectSpy).toHaveBeenCalledTimes(1);

      await prismaService.onModuleDestroy();
      expect(disconnectSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('2. Generic BaseRepository & Multi-Tenant Scoping', () => {
    let mockDelegate: jest.Mocked<
      RepositoryModelDelegate<TestEntity, { name: string }, { name?: string }>
    >;
    let testRepo: TestUserRepository;

    const sampleEntity: TestEntity = {
      id: 'entity-123',
      name: 'Ashwagandha Extract',
      organizationId: 'org-tenant-ayur',
      deletedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    beforeEach(() => {
      mockDelegate = {
        findUnique: jest.fn(),
        findFirst: jest.fn(),
        findMany: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
        count: jest.fn(),
      };
      testRepo = new TestUserRepository(prismaService, mockDelegate);
    });

    it('should inject organizationId and deletedAt: null into findById query', async () => {
      mockDelegate.findFirst.mockResolvedValue(sampleEntity);

      const result = await testRepo.findById('entity-123', 'org-tenant-ayur');

      expect(mockDelegate.findFirst).toHaveBeenCalledWith({
        where: {
          id: 'entity-123',
          organizationId: 'org-tenant-ayur',
          deletedAt: null,
        },
        include: undefined,
      });
      expect(result).toEqual(sampleEntity);
    });

    it('should inject organizationId into create call to guarantee multi-tenant scoping', async () => {
      mockDelegate.create.mockResolvedValue(sampleEntity);

      const result = await testRepo.create(
        { name: 'Triphala Churna' },
        'org-tenant-ayur',
      );

      expect(mockDelegate.create).toHaveBeenCalledWith({
        data: {
          name: 'Triphala Churna',
          organizationId: 'org-tenant-ayur',
        },
        include: undefined,
      });
      expect(result).toEqual(sampleEntity);
    });

    it('should enforce tenant ownership verification during update and reject cross-tenant tampering', async () => {
      // Find returns null because organizationId does not match
      mockDelegate.findFirst.mockResolvedValue(null);

      await expect(
        testRepo.update(
          'entity-123',
          { name: 'Tampered Name' },
          'unauthorized-org',
        ),
      ).rejects.toThrow(/unauthorized for tenant "unauthorized-org"/);

      expect(mockDelegate.update).not.toHaveBeenCalled();
    });

    it('should perform soft-delete by setting deletedAt timestamp', async () => {
      mockDelegate.findFirst.mockResolvedValue(sampleEntity);
      mockDelegate.update.mockResolvedValue({
        ...sampleEntity,
        deletedAt: new Date(),
      });

      const deleted = await testRepo.softDelete('entity-123', 'org-tenant-ayur');

      expect(mockDelegate.update).toHaveBeenCalledWith({
        where: { id: 'entity-123' },
        data: expect.objectContaining({
          deletedAt: expect.any(Date),
        }),
      });
      expect(deleted.deletedAt).toBeDefined();
    });

    it('should correctly calculate pagination metadata envelope', async () => {
      mockDelegate.count.mockResolvedValue(45);
      mockDelegate.findMany.mockResolvedValue([sampleEntity]);

      const paginated = await testRepo.findPaginated({
        page: 2,
        limit: 10,
        tenantId: 'org-tenant-ayur',
      });

      expect(mockDelegate.count).toHaveBeenCalledWith({
        where: {
          organizationId: 'org-tenant-ayur',
          deletedAt: null,
        },
      });
      expect(mockDelegate.findMany).toHaveBeenCalledWith({
        where: {
          organizationId: 'org-tenant-ayur',
          deletedAt: null,
        },
        skip: 10,
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: undefined,
      });

      expect(paginated.meta).toEqual({
        total: 45,
        page: 2,
        limit: 10,
        totalPages: 5,
        hasNextPage: true,
        hasPrevPage: true,
      });
      expect(paginated.data).toHaveLength(1);
    });
  });

  describe('3. TransactionManager Interactive Transactions & Rollbacks', () => {
    it('should successfully commit an interactive transaction', async () => {
      const mockResult = { id: 'tx-order-999', status: 'SUCCESS' };

      jest.spyOn(prismaService, '$transaction').mockImplementation(async (callback: any) => {
        const mockTx = {
          order: { create: jest.fn().mockResolvedValue(mockResult) },
        };
        return callback(mockTx);
      });

      const result = await transactionManager.run(async (tx: any) => {
        return tx.order.create();
      });

      expect(result).toEqual(mockResult);
    });

    it('should abort and rollback transaction when callback throws an error', async () => {
      jest.spyOn(prismaService, '$transaction').mockImplementation(async (callback: any) => {
        const mockTx = {};
        return callback(mockTx);
      });

      await expect(
        transactionManager.run(async () => {
          throw new Error('Deadlock or inventory shortage encountered');
        }, { retries: 0 }),
      ).rejects.toThrow('Deadlock or inventory shortage encountered');
    });

    it('should execute batch operations in runBatch', async () => {
      const batchSpy = jest
        .spyOn(prismaService, '$transaction')
        .mockResolvedValueOnce([1, 2]);

      const result = await transactionManager.runBatch([
        Promise.resolve(1) as any,
        Promise.resolve(2) as any,
      ]);

      expect(batchSpy).toHaveBeenCalled();
      expect(result).toEqual([1, 2]);
    });
  });
});

