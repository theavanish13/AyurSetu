// AyurSetu Forensic Audit Log Controller (AYU-BE-010)
// Standard: Tamper-evident ledger inspection, cryptographic verification, and tenant scoping.

import { Controller, Get, Param, Query, Headers } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiHeader, ApiParam } from '@nestjs/swagger';
import { AuditService } from './audit.service';
import { QueryAuditLogsDto } from './dto/query-audit-logs.dto';

@ApiTags('Audit & Compliance')
@Controller('audit')
export class AuditController {
  constructor(private readonly auditService: AuditService) {}

  findAll(): string {
    return this.auditService.findAll();
  }

  @Get()
  @ApiOperation({ summary: 'Query paginated forensic audit logs with multi-tenant scoping' })
  @ApiHeader({ name: 'x-organization-id', required: false, description: 'Tenant scope' })
  @ApiResponse({ status: 200, description: 'Returns paginated audit records' })
  async findLogs(
    @Query() query: QueryAuditLogsDto,
    @Headers('x-organization-id') orgId?: string,
  ) {
    return this.auditService.findLogs(query, orgId);
  }

  @Get('verify-chain')
  @ApiOperation({ summary: 'Cryptographically verify append-only SHA-256 hash chain integrity' })
  @ApiResponse({ status: 200, description: 'Verification report of audit ledger integrity' })
  async verifyChain(@Query('limit') limit?: number) {
    return this.auditService.verifyChainIntegrity(limit ? Number(limit) : 1000);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Fetch a single audit log entry by UUID' })
  @ApiParam({ name: 'id', description: 'Audit log UUID' })
  @ApiHeader({ name: 'x-organization-id', required: false, description: 'Tenant scope' })
  async findOne(
    @Param('id') id: string,
    @Headers('x-organization-id') orgId?: string,
  ) {
    return this.auditService.findOne(id, orgId);
  }
}
