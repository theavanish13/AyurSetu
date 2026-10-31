// AyurSetu Forensic Audit Log Interceptor (AYU-BE-010-02 & AYU-BE-010-04)
// Standard: Non-blocking asynchronous audit record capture for privileged mutations.

import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request } from 'express';
import { AUDIT_LOG_METADATA_KEY, AuditLogOptions } from '../decorators/audit-log.decorator';
import { AuditService } from '../audit.service';

interface AuthenticatedUser {
  id?: string;
  sub?: string;
  organizationId?: string;
  email?: string;
}

@Injectable()
export class AuditLogInterceptor implements NestInterceptor {
  private readonly logger = new Logger(AuditLogInterceptor.name);

  constructor(
    private readonly reflector: Reflector,
    private readonly auditService: AuditService,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const auditOptions = this.reflector.getAllAndOverride<AuditLogOptions | undefined>(
      AUDIT_LOG_METADATA_KEY,
      [context.getHandler(), context.getClass()],
    );

    // If route handler is not decorated with @AuditLog, pass through without overhead
    if (!auditOptions) {
      return next.handle();
    }

    const httpContext = context.switchToHttp();
    const req = httpContext.getRequest<Request & { user?: AuthenticatedUser }>();

    const actorId = req.user?.id || req.user?.sub;
    const organizationId =
      (req.headers['x-organization-id'] as string) || req.user?.organizationId;
    const ipAddress =
      req.ip ||
      (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() ||
      req.socket?.remoteAddress ||
      '127.0.0.1';

    // Capture beforeState from request body if mutation
    const beforeState = auditOptions.captureBeforeState !== false && req.body ? req.body : null;

    // Determine initial resourceId from request parameters or custom configured param
    const paramKey = auditOptions.resourceIdParam || 'id';
    let resourceId: string | undefined = req.params?.[paramKey] || req.body?.[paramKey];

    return next.handle().pipe(
      tap({
        next: (responseBody: unknown) => {
          // Resolve resourceId from response body if not present in request URL
          if (!resourceId && responseBody && typeof responseBody === 'object') {
            const bodyRecord = responseBody as Record<string, unknown>;
            const dataObj = (bodyRecord.data as Record<string, unknown>) || bodyRecord;
            resourceId = String(dataObj.id || dataObj.uuid || dataObj.code || 'UNKNOWN');
          }

          // Asynchronous, non-blocking execution via setImmediate (AYU-BE-010-04)
          // User response returns immediately; audit persistence executes in background
          setImmediate(async () => {
            try {
              await this.auditService.recordLog({
                actorId,
                organizationId,
                action: auditOptions.action,
                resourceType: auditOptions.resourceType,
                resourceId: resourceId || 'UNKNOWN',
                beforeState,
                afterState: responseBody as Record<string, unknown>,
                ipAddress,
              });
            } catch (auditError) {
              this.logger.error(
                `[AuditLogInterceptor] Asynchronous audit logging failed for action=${auditOptions.action}: ${(auditError as Error).message}`,
                (auditError as Error).stack,
              );
            }
          });
        },
      }),
    );
  }
}

