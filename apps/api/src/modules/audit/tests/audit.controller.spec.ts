// AyurSetu AuditController Spec (AYU-BE-010)

import { Test, TestingModule } from '@nestjs/testing';
import { AuditController } from '../audit.controller';
import { AuditService } from '../audit.service';
import { QueryAuditLogsDto } from '../dto/query-audit-logs.dto';

describe('AuditController (AYU-BE-010)', () => {
  let controller: AuditController;
  let service: Partial<Record<keyof AuditService, jest.Mock>>;

  beforeEach(async () => {
    service = {
      findAll: jest.fn().mockReturnValue('This action returns all hash-chained forensic audit logs'),
      findLogs: jest.fn().mockResolvedValue({
        data: [{ id: 'audit-1', action: 'ORGANIZATION_STATUS_UPDATE' }],
        meta: { page: 1, limit: 10, total: 1, totalPages: 1 },
      }),
      verifyChainIntegrity: jest.fn().mockResolvedValue({
        valid: true,
        totalVerified: 100,
        verifiedAt: '2026-10-31T06:00:00.000Z',
      }),
      findOne: jest.fn().mockResolvedValue({
        id: 'audit-1',
        action: 'LICENSE_VERIFIED',
      }),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuditController],
      providers: [{ provide: AuditService, useValue: service }],
    }).compile();

    controller = module.get<AuditController>(AuditController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAll() returns backward compatible string', () => {
    const result = controller.findAll();

    expect(result).toContain('hash-chained forensic audit logs');
  });

  it('findLogs() queries paginated audit logs when parameters are present', async () => {
    const query = new QueryAuditLogsDto();
    query.page = 1;
    query.limit = 10;
    query.resourceType = 'ORGANIZATION';

    const result = await controller.findLogs(query, 'org-1');

    expect(service.findLogs).toHaveBeenCalledWith(query, 'org-1');
    expect(result).toEqual(
      expect.objectContaining({
        data: expect.any(Array),
      }),
    );
  });

  it('verifyChain() verifies cryptographic integrity of audit ledger', async () => {
    const report = await controller.verifyChain(500);

    expect(service.verifyChainIntegrity).toHaveBeenCalledWith(500);
    expect(report.valid).toBe(true);
    expect(report.totalVerified).toBe(100);
  });

  it('findOne() fetches single audit entry', async () => {
    const log = await controller.findOne('audit-1', 'org-1');

    expect(service.findOne).toHaveBeenCalledWith('audit-1', 'org-1');
    expect(log.id).toBe('audit-1');
  });
});
