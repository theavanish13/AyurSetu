// AyurSetu Cryptographic Hash-Chained Forensic Audit Service (AYU-BE-010-03)
// Standard: Append-only immutable ledger with SHA-256 hash chaining and PII redaction.

import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import * as crypto from 'crypto';
import { PrismaService } from '../../database/prisma.service';
import { CreateAuditLogEntry, ChainVerificationResult } from './interfaces/audit-entry.interface';
import { QueryAuditLogsDto } from './dto/query-audit-logs.dto';
import { redactAuditPayload } from './utils/audit-redact.util';

export const GENESIS_AUDIT_HASH = '0000000000000000000000000000000000000000000000000000000000000000';

@Injectable()
export class AuditService {
  private readonly logger = new Logger(AuditService.name);

  constructor(private readonly prisma: PrismaService) {}

  findAll(): string {
    return 'This action returns all hash-chained forensic audit logs';
  }

  /**
   * Computes deterministic SHA-256 hash for an audit record linked to previous hash.
   */
  computeAuditHash(
    previousHash: string,
    actorId: string | null | undefined,
    organizationId: string | null | undefined,
    action: string,
    resourceType: string,
    resourceId: string,
    beforeJson: string,
    afterJson: string,
    timestamp: string,
  ): string {
    const payload = [
      previousHash,
      actorId || 'SYSTEM',
      organizationId || 'GLOBAL',
      action,
      resourceType,
      resourceId,
      beforeJson,
      afterJson,
      timestamp,
    ].join('::');

    return crypto.createHash('sha256').update(payload).digest('hex');
  }

  /**
   * Records an immutable, hash-chained audit log entry with automatic credential redaction.
   */
  async recordLog(entry: CreateAuditLogEntry) {
    const timestamp = new Date().toISOString();

    // 1. Redact credentials, secrets, and sensitive tokens
    const sanitizedBefore = entry.beforeState ? redactAuditPayload(entry.beforeState) : null;
    const sanitizedAfter = entry.afterState ? redactAuditPayload(entry.afterState) : null;

    const beforeJson = sanitizedBefore ? JSON.stringify(sanitizedBefore) : '{}';
    const afterJson = sanitizedAfter ? JSON.stringify(sanitizedAfter) : '{}';

    // 2. Fetch the most recent audit entry to maintain cryptographic hash chain
    const latestLog = await this.prisma.auditLog.findFirst({
      orderBy: { createdAt: 'desc' },
      select: { currentHash: true },
    });

    const previousHash = latestLog?.currentHash || GENESIS_AUDIT_HASH;

    // 3. Compute SHA-256 current hash
    const currentHash = this.computeAuditHash(
      previousHash,
      entry.actorId,
      entry.organizationId,
      entry.action,
      entry.resourceType,
      entry.resourceId,
      beforeJson,
      afterJson,
      timestamp,
    );

    // 4. Persist to PostgreSQL audit_logs table
    const auditRecord = await this.prisma.auditLog.create({
      data: {
        actorId: entry.actorId || null,
        organizationId: entry.organizationId || null,
        action: entry.action,
        resourceType: entry.resourceType,
        resourceId: String(entry.resourceId),
        beforeState: sanitizedBefore as any,
        afterState: sanitizedAfter as any,
        previousHash,
        currentHash,
        ipAddress: entry.ipAddress || null,
        createdAt: new Date(timestamp),
      },
    });

    this.logger.log(
      `[AuditService] Recorded audit record id=${auditRecord.id} action="${entry.action}" resource="${entry.resourceType}:${entry.resourceId}" hash=${currentHash.substring(0, 12)}...`,
    );

    return auditRecord;
  }

  /**
   * Cryptographically verifies the integrity of the audit hash chain to detect any database tampering.
   */
  async verifyChainIntegrity(limit: number = 1000): Promise<ChainVerificationResult> {
    const logs = await this.prisma.auditLog.findMany({
      orderBy: { createdAt: 'asc' },
      take: limit,
    });

    if (logs.length === 0) {
      return {
        valid: true,
        totalVerified: 0,
        verifiedAt: new Date().toISOString(),
      };
    }

    let expectedPreviousHash = GENESIS_AUDIT_HASH;

    for (let i = 0; i < logs.length; i++) {
      const log = logs[i];

      // 1. Verify that log's previousHash matches previous record's currentHash
      if (log.previousHash !== expectedPreviousHash) {
        this.logger.error(
          `[AuditService] HASH CHAIN BROKEN at record id=${log.id}: Expected previousHash="${expectedPreviousHash}", found "${log.previousHash}"`,
        );
        return {
          valid: false,
          totalVerified: i,
          brokenAtId: log.id,
          verifiedAt: new Date().toISOString(),
        };
      }

      // 2. Recompute currentHash and verify against stored value
      const beforeJson = log.beforeState ? JSON.stringify(log.beforeState) : '{}';
      const afterJson = log.afterState ? JSON.stringify(log.afterState) : '{}';

      const recomputedHash = this.computeAuditHash(
        log.previousHash,
        log.actorId,
        log.organizationId,
        log.action,
        log.resourceType,
        log.resourceId,
        beforeJson,
        afterJson,
        log.createdAt.toISOString(),
      );

      if (recomputedHash !== log.currentHash) {
        this.logger.error(
          `[AuditService] HASH DIGEST MISMATCH at record id=${log.id}: Stored="${log.currentHash}", Recomputed="${recomputedHash}"`,
        );
        return {
          valid: false,
          totalVerified: i,
          brokenAtId: log.id,
          verifiedAt: new Date().toISOString(),
        };
      }

      expectedPreviousHash = log.currentHash;
    }

    this.logger.log(
      `[AuditService] Cryptographic verification PASSED: ${logs.length} audit records verified intact.`,
    );

    return {
      valid: true,
      totalVerified: logs.length,
      verifiedAt: new Date().toISOString(),
    };
  }

  /**
   * Queries paginated audit logs with multi-tenant scoping and filtering.
   */
  async findLogs(query: QueryAuditLogsDto, scopedOrgId?: string) {
    const skip = query.skip;
    const take = query.take;
    const page = query.page || 1;
    const limit = query.limit || 10;
    const targetOrgId = scopedOrgId || query.resourceId;

    const where: Record<string, unknown> = {
      ...(targetOrgId ? { organizationId: targetOrgId } : {}),
      ...(query.resourceType ? { resourceType: query.resourceType } : {}),
      ...(query.action ? { action: query.action } : {}),
      ...(query.actorId ? { actorId: query.actorId } : {}),
      ...(query.startDate || query.endDate
        ? {
            createdAt: {
              ...(query.startDate ? { gte: new Date(query.startDate) } : {}),
              ...(query.endDate ? { lte: new Date(query.endDate) } : {}),
            },
          }
        : {}),
    };

    const [total, records] = await Promise.all([
      this.prisma.auditLog.count({ where }),
      this.prisma.auditLog.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: {
          actor: {
            select: {
              id: true,
              firstName: true,
              lastName: true,
              email: true,
              platformRole: true,
            },
          },
        },
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: records,
      meta: {
        page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async findOne(id: string, scopedOrgId?: string) {
    const log = await this.prisma.auditLog.findUnique({
      where: { id },
      include: {
        actor: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
            platformRole: true,
          },
        },
      },
    });

    if (!log) {
      throw new NotFoundException(`Audit log entry ${id} not found`);
    }

    if (scopedOrgId && log.organizationId && log.organizationId !== scopedOrgId) {
      throw new NotFoundException(`Audit log entry ${id} not found in current organization scope`);
    }

    return log;
  }
}
