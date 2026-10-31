// AyurSetu Storage Gateway Interfaces & Types
// Standard: Multi-backend abstraction supporting AWS S3, Cloudflare R2, MinIO, and Local Disk.

export interface PresignedUploadParams {
  key: string;
  mimeType: string;
  fileSizeBytes: number;
  expiresInSeconds?: number;
  metadata?: Record<string, string>;
}

export interface PresignedUploadResponse {
  uploadUrl: string;
  key: string;
  expiresInSeconds: number;
  headers: Record<string, string>;
}

export interface FileMetadata {
  key: string;
  sizeBytes: number;
  mimeType: string;
  lastModified?: Date;
  eTag?: string;
}

export interface IStorageAdapter {
  getPresignedUploadUrl(
    params: PresignedUploadParams,
  ): Promise<PresignedUploadResponse>;

  getPresignedDownloadUrl(
    key: string,
    expiresInSeconds?: number,
  ): Promise<string>;

  deleteFile(key: string): Promise<boolean>;

  fileExists(key: string): Promise<boolean>;

  getFileMetadata(key: string): Promise<FileMetadata | null>;

  uploadBuffer(
    key: string,
    buffer: Buffer,
    mimeType: string,
  ): Promise<string>;
}

