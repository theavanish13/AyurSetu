// AyurSetu Audit Entry Interface (AYU-BE-010)

export interface CreateAuditLogEntry {
  actorId?: string;
  organizationId?: string;
  action: string;
  resourceType: string;
  resourceId: string;
  beforeState?: Record<string, unknown> | null;
  afterState?: Record<string, unknown> | null;
  ipAddress?: string;
}

export interface ChainVerificationResult {
  valid: boolean;
  totalVerified: number;
  brokenAtId?: string;
  verifiedAt: string;
}

