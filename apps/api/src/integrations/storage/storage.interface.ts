export interface UploadFileParams {
  key: string;
  buffer: Buffer;
  mimeType: string;
  metadata?: Record<string, string>;
}

export interface UploadResult {
  key: string;
  url: string;
  eTag?: string;
}

export interface IStorageService {
  upload(params: UploadFileParams): Promise<UploadResult>;
  getPresignedUrl(key: string, expiresInSeconds?: number): Promise<string>;
  delete(key: string): Promise<boolean>;
}
