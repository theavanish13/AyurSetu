import { BaseEntity, ID } from "./common";

export interface AuditLog extends BaseEntity {
  actorId?: ID | null;
  organizationId?: ID | null;
  action: string;
  resourceType: string;
  resourceId: string;
  beforeState?: Record<string, unknown> | null;
  afterState?: Record<string, unknown> | null;
  previousHash?: string | null;
  currentHash?: string | null;
  ipAddress?: string | null;
}

