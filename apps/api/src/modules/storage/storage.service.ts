// AyurSetu Storage Gateway Service
// Standard: Direct S3/R2 presigned URL orchestration, multi-tenancy verification, and Document ledger tracking.

import {
  Injectable,
  Logger,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service';
import { AppConfigService } from '../../config/app-config.service';
import { IStorageAdapter } from './storage.interface';
import { S3StorageAdapter } from './adapters/s3.adapter';
import { LocalStorageAdapter } from './adapters/local.adapter';
import { PresignedUploadDto } from './dto/presigned-upload.dto';
import { ConfirmUploadDto } from './dto/confirm-upload.dto';

@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);
  private readonly adapter: IStorageAdapter;

  constructor(
    private readonly prisma: PrismaService,
    private readonly config: AppConfigService,
  ) {
    const s3Config = this.config.s3;

    // Select storage driver: S3/R2 in production or when AWS credentials exist; otherwise Local Disk
    if (s3Config.accessKeyId && s3Config.secretAccessKey) {
      this.logger.log(`Initialized AWS S3/R2 Storage Adapter (region: ${s3Config.region})`);
      this.adapter = new S3StorageAdapter(s3Config);
    } else {
      this.logger.log('Initialized Local Disk Storage Adapter for offline development');
      this.adapter = new LocalStorageAdapter();
    }
  }

  /**
   * Generates a presigned PUT URL allowing clients to stream directly to S3/R2.
   */
  async getPresignedUploadUrl(
    dto: PresignedUploadDto,
    organizationId: string,
    _userId: string,
  ) {
    // Generate clean, partitioned S3 object key
    const sanitizedFileName = dto.fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
    const timestamp = Date.now();
    const key = `documents/${organizationId}/${timestamp}-${sanitizedFileName}`;

    const presigned = await this.adapter.getPresignedUploadUrl({
      key,
      mimeType: dto.mimeType,
      fileSizeBytes: dto.fileSizeBytes,
      expiresInSeconds: 900, // 15-minute expiration
      metadata: {
        'organization-id': organizationId,
        'document-type': dto.documentType,
        'original-filename': sanitizedFileName,
      },
    });

    return presigned;
  }

  /**
   * Generates a 15-minute dynamic presigned GET URL for secure regulatory document access.
   */
  async getPresignedDownloadUrl(
    documentId: string,
    requestingOrganizationId?: string,
    expiresInSeconds = 900,
  ) {
    const document = await this.prisma.document.findUnique({
      where: { id: documentId },
    });

    if (!document) {
      throw new NotFoundException(`Document with ID "${documentId}" not found`);
    }

    // Multi-tenant security check: verify document belongs to requesting organization
    if (
      requestingOrganizationId &&
      document.organizationId !== requestingOrganizationId
    ) {
      throw new ForbiddenException(
        'Access denied: You are not authorized to view documents belonging to another organization',
      );
    }

    const downloadUrl = await this.adapter.getPresignedDownloadUrl(
      document.s3Key,
      expiresInSeconds,
    );

    return {
      downloadUrl,
      fileName: document.fileName,
      mimeType: document.mimeType,
      fileSizeBytes: document.fileSizeBytes,
      verificationStatus: document.verificationStatus,
      expiresInSeconds,
    };
  }

  /**
   * Confirms successful file upload and creates Document entity with QUARANTINE status.
   */
  async confirmUpload(dto: ConfirmUploadDto, userId: string) {
    const document = await this.prisma.document.create({
      data: {
        organizationId: dto.organizationId,
        uploadedById: userId,
        documentType: dto.documentType,
        fileName: dto.fileName,
        s3Key: dto.s3Key,
        mimeType: dto.mimeType,
        fileSizeBytes: dto.fileSizeBytes,
        sha256Checksum: dto.sha256Checksum,
        verificationStatus: 'QUARANTINE',
      },
    });

    this.logger.log(
      `[DOCUMENT CREATED] Document "${document.id}" (${document.fileName}) created with QUARANTINE status`,
    );

    return document;
  }

  /**
   * Returns underlying storage adapter for testing or direct buffer uploads.
   */
  getAdapter(): IStorageAdapter {
    return this.adapter;
  }
}

