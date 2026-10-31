// AyurSetu Local Disk Storage Adapter
// Standard: Offline filesystem storage for development, testing, and zero-cloud environments.

import * as fs from 'fs/promises';
import * as path from 'path';
import { Logger } from '@nestjs/common';
import {
  IStorageAdapter,
  PresignedUploadParams,
  PresignedUploadResponse,
  FileMetadata,
} from '../storage.interface';

export class LocalStorageAdapter implements IStorageAdapter {
  private readonly logger = new Logger(LocalStorageAdapter.name);
  private readonly uploadDir: string;
  private readonly baseUrl: string;

  constructor(
    uploadDir = path.join(process.cwd(), 'uploads'),
    baseUrl = 'http://localhost:4000/api/v1/storage/local',
  ) {
    this.uploadDir = uploadDir;
    this.baseUrl = baseUrl;
    this.ensureUploadDir();
  }

  private async ensureUploadDir(): Promise<void> {
    try {
      await fs.mkdir(this.uploadDir, { recursive: true });
    } catch (err) {
      this.logger.error(`Could not create uploads directory: ${(err as Error).message}`);
    }
  }

  private getFilePath(key: string): string {
    // Sanitize key path to prevent directory traversal
    const safeKey = key.replace(/\.\./g, '').replace(/^[/\\]+/, '');
    return path.join(this.uploadDir, safeKey);
  }

  async getPresignedUploadUrl(
    params: PresignedUploadParams,
  ): Promise<PresignedUploadResponse> {
    const filePath = this.getFilePath(params.key);
    await fs.mkdir(path.dirname(filePath), { recursive: true });

    // Local presigned endpoint accepts standard PUT/POST
    const uploadUrl = `${this.baseUrl}/${params.key}`;

    return {
      uploadUrl,
      key: params.key,
      expiresInSeconds: params.expiresInSeconds || 900,
      headers: {
        'Content-Type': params.mimeType,
      },
    };
  }

  async getPresignedDownloadUrl(
    key: string,
    _expiresInSeconds = 900,
  ): Promise<string> {
    return `${this.baseUrl}/${key}`;
  }

  async deleteFile(key: string): Promise<boolean> {
    try {
      const filePath = this.getFilePath(key);
      await fs.unlink(filePath);
      return true;
    } catch {
      return false;
    }
  }

  async fileExists(key: string): Promise<boolean> {
    try {
      const filePath = this.getFilePath(key);
      await fs.access(filePath);
      return true;
    } catch {
      return false;
    }
  }

  async getFileMetadata(key: string): Promise<FileMetadata | null> {
    try {
      const filePath = this.getFilePath(key);
      const stat = await fs.stat(filePath);

      return {
        key,
        sizeBytes: stat.size,
        mimeType: 'application/octet-stream',
        lastModified: stat.mtime,
      };
    } catch {
      return null;
    }
  }

  async uploadBuffer(
    key: string,
    buffer: Buffer,
    _mimeType: string,
  ): Promise<string> {
    const filePath = this.getFilePath(key);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, buffer);
    return key;
  }
}

