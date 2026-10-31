// AyurSetu Background Job Payload Interfaces (AYU-BE-008)
// Standard: Strictly typed BullMQ job payloads complying with multi-tenancy and DPDPA 2023.

import { DocumentType } from '@prisma/client';
import { JobPriority } from '../queue.constants';

export type EmailTemplateId =
  | 'OTP_VERIFICATION'
  | 'FORM_25D_EXPIRY_WARNING'
  | 'GMP_EXPIRY_WARNING'
  | 'LICENSE_SUSPENSION_NOTICE'
  | 'ORDER_CONFIRMATION'
  | 'ORDER_STATUS_UPDATE'
  | 'PAYMENT_RECEIPT'
  | 'CASE_STAGE_UPDATE'
  | 'QUOTATION_RECEIVED';

export interface EmailNotificationJobPayload {
  recipientEmail: string;
  recipientName?: string;
  templateId: EmailTemplateId;
  templateVariables: Record<string, string | number | boolean>;
  organizationId?: string;
  correlationId?: string;
  priority?: JobPriority;
}

export interface DocumentProcessingJobPayload {
  documentId: string;
  organizationId: string;
  uploadedById: string;
  s3Key: string;
  sha256Checksum: string;
  mimeType: string;
  documentType: DocumentType;
  fileName: string;
  correlationId?: string;
}

export interface LicenseExpiryJobPayload {
  daysThresholds?: number[]; // Defaults to [30, 15, 0]
  scanDate?: string; // ISO date string YYYY-MM-DD
  triggeredBy?: 'CRON' | 'MANUAL';
  organizationId?: string; // If scoping scan to single tenant
}

export interface PaymentReconciliationJobPayload {
  maxAgeMinutes?: number; // Defaults to 15 minutes
  batchSize?: number; // Max items per scan batch
  dryRun?: boolean;
}

export interface DeadLetterJobPayload {
  originalQueue: string;
  originalJobId?: string | number;
  originalJobName: string;
  payload: unknown;
  error: {
    message: string;
    stack?: string;
    code?: string;
  };
  attemptsMade: number;
  failedAt: string; // ISO timestamp
  organizationId?: string;
}

export interface JobExecutionResult {
  success: boolean;
  jobId: string;
  processedAt: string;
  durationMs: number;
  summary: string;
  metadata?: Record<string, unknown>;
}

