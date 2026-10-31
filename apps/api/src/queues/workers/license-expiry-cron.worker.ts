// AyurSetu Statutory License Expiry Cron & Worker (AYU-BE-008-04)
// Standard: Rule 158B compliance scanning for Form 25D & Schedule T GMP expiry at T-30, T-15, and T-0.

import { Injectable, Logger } from '@nestjs/common';
import { Processor, WorkerHost, OnWorkerEvent } from '@nestjs/bullmq';
import { Cron } from '@nestjs/schedule';
import { Job } from 'bullmq';
import {
  DocumentType,
  DocumentVerificationStatus,
  OrganizationStatus,
  ProductStatus,
  OrgRole,
} from '@prisma/client';
import { QUEUES, JobPriority } from '../queue.constants';
import {
  LicenseExpiryJobPayload,
  JobExecutionResult,
} from '../interfaces/queue-jobs.interface';
import { PrismaService } from '../../database/prisma.service';
import { QueuesService } from '../queues.service';

@Processor(QUEUES.LICENSE_EXPIRY)
@Injectable()
export class LicenseExpiryCronWorker extends WorkerHost {
  private readonly logger = new Logger(LicenseExpiryCronWorker.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly queuesService: QueuesService,
  ) {
    super();
  }

  /**
   * Automated Daily Cron Schedule at 06:00 AM IST.
   * Dispatches the license expiry audit job into the BullMQ cluster.
   */
  @Cron('0 6 * * *', { name: 'daily-license-expiry-audit', timeZone: 'Asia/Kolkata' })
  async handleDailyCronTrigger(): Promise<void> {
    this.logger.log('[LicenseExpiryCronWorker] Scheduled 06:00 AM IST statutory license check triggered');
    const today = new Date().toISOString().split('T')[0];
    await this.queuesService.enqueueLicenseExpiryScan({
      scanDate: today,
      triggeredBy: 'CRON',
      daysThresholds: [30, 15, 0],
    });
  }

  /**
   * BullMQ worker processor executing the statutory audit scan.
   */
  async process(job: Job<LicenseExpiryJobPayload>): Promise<JobExecutionResult> {
    const startTime = Date.now();
    const scanDateStr = job.data.scanDate || new Date().toISOString().split('T')[0];
    const scanDate = new Date(scanDateStr);
    const orgIdScope = job.data.organizationId;

    this.logger.log(
      `[LicenseExpiryCronWorker] Running statutory license scan for date=${scanDateStr} (scope: ${orgIdScope || 'ALL_TENANTS'})`,
    );

    // 1. Query all active or clean licenses with non-null expiry date
    const documents = await this.prisma.document.findMany({
      where: {
        ...(orgIdScope ? { organizationId: orgIdScope } : {}),
        documentType: {
          in: [DocumentType.FORM_25D_LICENSE, DocumentType.SCHEDULE_T_GMP],
        },
        verificationStatus: {
          in: [DocumentVerificationStatus.CLEAN, DocumentVerificationStatus.VERIFIED],
        },
        expiryDate: {
          not: null,
        },
      },
      include: {
        organization: {
          include: {
            members: {
              include: {
                user: true,
              },
            },
          },
        },
      },
    });

    let t30Count = 0;
    let t15Count = 0;
    let t0ExpiredCount = 0;

    for (const doc of documents) {
      if (!doc.expiryDate) continue;

      const expiryDate = new Date(doc.expiryDate);
      const diffTime = expiryDate.getTime() - scanDate.getTime();
      const daysRemaining = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      const adminMember = doc.organization.members?.find(
        (m) =>
          m.role === OrgRole.ORG_ADMIN ||
          m.role === OrgRole.ORG_OWNER ||
          m.role === OrgRole.REGULATORY_OFFICER,
      );
      const orgEmail = adminMember?.user?.email || 'compliance@ayursetu.gov.in';
      const orgName = doc.organization.legalName;

      // --- T-0 EXPIRED (Rule 158B Statutory Enforcement) ---
      if (daysRemaining <= 0) {
        t0ExpiredCount++;
        this.logger.warn(
          `[LicenseExpiryCronWorker] T-0 EXPIRED: Organization "${orgName}" (${doc.organizationId}) doc ${doc.id} expired ${Math.abs(daysRemaining)} days ago`,
        );

        // Mark document status as EXPIRED
        await this.prisma.document.update({
          where: { id: doc.id },
          data: { verificationStatus: DocumentVerificationStatus.EXPIRED },
        });

        // Suspend organization and delist products if primary manufacturing license expired
        if (doc.documentType === DocumentType.FORM_25D_LICENSE) {
          await this.prisma.organization.update({
            where: { id: doc.organizationId },
            data: { status: OrganizationStatus.SUSPENDED },
          });

          // Delist listed products under Rule 158B
          await this.prisma.product.updateMany({
            where: {
              organizationId: doc.organizationId,
              status: ProductStatus.PUBLISHED,
            },
            data: { status: ProductStatus.DELISTED },
          });
        }

        // Enqueue suspension notification with deterministic daily deduplication
        await this.queuesService.enqueueEmail(
          {
            recipientEmail: orgEmail,
            recipientName: orgName,
            templateId: 'LICENSE_SUSPENSION_NOTICE',
            templateVariables: {
              organizationName: orgName,
              licenseType: doc.documentType,
              expiryDate: expiryDate.toISOString().split('T')[0],
              documentId: doc.id,
            },
            organizationId: doc.organizationId,
            priority: JobPriority.CRITICAL,
          },
          {
            jobId: this.queuesService.createDeterministicJobId(
              'alert-t0',
              doc.id,
              scanDateStr,
            ),
          },
        );
      }
      // --- T-15 URGENT NOTICE (1 to 15 days remaining) ---
      else if (daysRemaining <= 15) {
        t15Count++;
        this.logger.warn(
          `[LicenseExpiryCronWorker] T-15 URGENT: Organization "${orgName}" license ${doc.id} expires in ${daysRemaining} days`,
        );

        await this.queuesService.enqueueEmail(
          {
            recipientEmail: orgEmail,
            recipientName: orgName,
            templateId:
              doc.documentType === DocumentType.FORM_25D_LICENSE
                ? 'FORM_25D_EXPIRY_WARNING'
                : 'GMP_EXPIRY_WARNING',
            templateVariables: {
              licenseNumber: doc.fileName,
              certificateNumber: doc.fileName,
              daysRemaining,
              expiryDate: expiryDate.toISOString().split('T')[0],
              organizationName: orgName,
            },
            organizationId: doc.organizationId,
            priority: JobPriority.HIGH,
          },
          {
            jobId: this.queuesService.createDeterministicJobId(
              'alert-t15',
              doc.id,
              scanDateStr,
            ),
          },
        );
      }
      // --- T-30 WARNING NOTICE (16 to 30 days remaining) ---
      else if (daysRemaining <= 30) {
        t30Count++;
        this.logger.log(
          `[LicenseExpiryCronWorker] T-30 WARNING: Organization "${orgName}" license ${doc.id} expires in ${daysRemaining} days`,
        );

        await this.queuesService.enqueueEmail(
          {
            recipientEmail: orgEmail,
            recipientName: orgName,
            templateId:
              doc.documentType === DocumentType.FORM_25D_LICENSE
                ? 'FORM_25D_EXPIRY_WARNING'
                : 'GMP_EXPIRY_WARNING',
            templateVariables: {
              licenseNumber: doc.fileName,
              certificateNumber: doc.fileName,
              daysRemaining,
              expiryDate: expiryDate.toISOString().split('T')[0],
              organizationName: orgName,
            },
            organizationId: doc.organizationId,
            priority: JobPriority.NORMAL,
          },
          {
            jobId: this.queuesService.createDeterministicJobId(
              'alert-t30',
              doc.id,
              scanDateStr,
            ),
          },
        );
      }
    }

    const durationMs = Date.now() - startTime;
    const summary = `Scanned ${documents.length} licenses: ${t0ExpiredCount} expired (T-0), ${t15Count} urgent (T-15), ${t30Count} warning (T-30)`;
    this.logger.log(`[LicenseExpiryCronWorker] Completed scan in ${durationMs}ms: ${summary}`);

    return {
      success: true,
      jobId: String(job.id),
      processedAt: new Date().toISOString(),
      durationMs,
      summary,
      metadata: {
        totalScanned: documents.length,
        t0ExpiredCount,
        t15Count,
        t30Count,
      },
    };
  }

  @OnWorkerEvent('failed')
  async onFailed(job: Job<LicenseExpiryJobPayload>, error: Error) {
    this.logger.error(
      `[LicenseExpiryCronWorker] Job ${job.id} failed: ${error.message}`,
      error.stack,
    );
    await this.queuesService.routeToDeadLetter(QUEUES.LICENSE_EXPIRY, job, error);
  }
}
