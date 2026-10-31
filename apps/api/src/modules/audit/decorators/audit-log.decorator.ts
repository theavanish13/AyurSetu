// AyurSetu @AuditLog Decorator (AYU-BE-010-01)
// Standard: Declarative method decorator tagging privileged mutations for forensic audit logging.

import { SetMetadata } from '@nestjs/common';

export const AUDIT_LOG_METADATA_KEY = 'ayursetu:audit_log';

export interface AuditLogOptions {
  action: string; // e.g., 'ORGANIZATION_STATUS_UPDATE', 'LICENSE_VERIFIED', 'ORDER_REFUND'
  resourceType: string; // e.g., 'ORGANIZATION', 'DOCUMENT', 'PRODUCT', 'ORDER'
  resourceIdParam?: string; // Optional: custom param/body field name to extract resourceId
  captureBeforeState?: boolean; // Whether to attempt capturing beforeState
}

/**
 * Decorator to attach forensic audit logging instructions to route handlers.
 * Intercepted by AuditLogInterceptor to log immutable, hash-chained records.
 */
export const AuditLog = (options: AuditLogOptions) =>
  SetMetadata(AUDIT_LOG_METADATA_KEY, options);

