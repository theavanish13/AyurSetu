// AyurSetu AuditLogInterceptor Spec (AYU-BE-010-02 & AYU-BE-010-04)

import { ExecutionContext, CallHandler } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { of } from 'rxjs';
import { AuditLogInterceptor } from '../interceptors/audit-log.interceptor';
import { AuditService } from '../audit.service';

describe('AuditLogInterceptor (AYU-BE-010-02 & AYU-BE-010-04)', () => {
  let interceptor: AuditLogInterceptor;
  let reflector: Reflector;
  let auditService: Partial<Record<keyof AuditService, jest.Mock>>;

  beforeEach(() => {
    reflector = new Reflector();
    auditService = {
      recordLog: jest.fn().mockResolvedValue({ id: 'audit-log-1' }),
    };

    interceptor = new AuditLogInterceptor(reflector, auditService as unknown as AuditService);
  });

  function createMockContext(req: Record<string, unknown> = {}): ExecutionContext {
    return {
      getHandler: jest.fn(),
      getClass: jest.fn(),
      switchToHttp: jest.fn().mockReturnValue({
        getRequest: jest.fn().mockReturnValue({
          headers: {},
          params: {},
          body: {},
          ip: '127.0.0.1',
          ...req,
        }),
      }),
    } as unknown as ExecutionContext;
  }

  it('passes through directly when route is not decorated with @AuditLog', (done) => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(undefined);

    const context = createMockContext();
    const handler: CallHandler = {
      handle: () => of({ success: true, data: 'test' }),
    };

    interceptor.intercept(context, handler).subscribe({
      next: (val) => {
        expect(val).toEqual({ success: true, data: 'test' });
        expect(auditService.recordLog).not.toHaveBeenCalled();
        done();
      },
    });
  });

  it('intercepts response and asynchronously logs audit record with metadata', (done) => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue({
      action: 'ORGANIZATION_STATUS_UPDATE',
      resourceType: 'ORGANIZATION',
    });

    const context = createMockContext({
      user: { id: 'usr-admin-1', organizationId: 'org-1' },
      headers: { 'x-organization-id': 'org-1' },
      params: { id: 'org-target-123' },
      body: { status: 'VERIFIED' },
    });

    const handler: CallHandler = {
      handle: () => of({ success: true, id: 'org-target-123', status: 'VERIFIED' }),
    };

    interceptor.intercept(context, handler).subscribe({
      next: () => {
        // Allow microtask / setImmediate queue to tick
        setTimeout(() => {
          expect(auditService.recordLog).toHaveBeenCalledWith(
            expect.objectContaining({
              actorId: 'usr-admin-1',
              organizationId: 'org-1',
              action: 'ORGANIZATION_STATUS_UPDATE',
              resourceType: 'ORGANIZATION',
              resourceId: 'org-target-123',
              beforeState: { status: 'VERIFIED' },
            }),
          );
          done();
        }, 50);
      },
    });
  });

  it('does not propagate audit recording errors to the client response (AYU-BE-010-04 non-blocking)', (done) => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue({
      action: 'PRODUCT_DELIST',
      resourceType: 'PRODUCT',
    });

    auditService.recordLog!.mockRejectedValue(new Error('Database deadlock'));

    const context = createMockContext({
      params: { id: 'prod-1' },
    });

    const handler: CallHandler = {
      handle: () => of({ success: true, message: 'Delisted' }),
    };

    interceptor.intercept(context, handler).subscribe({
      next: (res) => {
        expect(res).toEqual({ success: true, message: 'Delisted' });
        done();
      },
      error: () => {
        done.fail('Expected response not to error when audit logging fails');
      },
    });
  });
});
