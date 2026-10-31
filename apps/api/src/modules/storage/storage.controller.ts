// AyurSetu Storage Gateway Controller
// Standard: Endpoints for presigned upload URLs, dynamic download URLs, and upload confirmation.

import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Query,
  Headers,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse as SwaggerResponse } from '@nestjs/swagger';
import { StorageService } from './storage.service';
import { PresignedUploadDto } from './dto/presigned-upload.dto';
import { ConfirmUploadDto } from './dto/confirm-upload.dto';

@ApiTags('Storage & Document Gateway')
@Controller('storage')
export class StorageController {
  constructor(private readonly storageService: StorageService) {}

  @Post('presigned-upload')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'Request direct presigned S3/R2 upload URL',
    description:
      'Generates a time-limited presigned PUT URL allowing clients to stream files directly to cloud storage without backend buffering.',
  })
  @SwaggerResponse({ status: 200, description: 'Presigned upload URL generated successfully' })
  async getPresignedUpload(
    @Body() dto: PresignedUploadDto,
    @Headers('x-organization-id') organizationId?: string,
    @Headers('x-user-id') userId?: string,
  ) {
    const orgId = dto.organizationId || organizationId || '00000000-0000-0000-0000-000000000000';
    const usrId = userId || '00000000-0000-0000-0000-000000000000';

    return this.storageService.getPresignedUploadUrl(dto, orgId, usrId);
  }

  @Get('presigned-download/:documentId')
  @ApiOperation({
    summary: 'Request 15-minute presigned download URL for a document',
    description:
      'Validates tenant authorization and generates a time-limited GET URL for secure regulatory document inspection.',
  })
  @SwaggerResponse({ status: 200, description: 'Presigned download URL generated successfully' })
  async getPresignedDownload(
    @Param('documentId') documentId: string,
    @Headers('x-organization-id') organizationId?: string,
    @Query('expiresIn') expiresIn?: number,
  ) {
    return this.storageService.getPresignedDownloadUrl(
      documentId,
      organizationId,
      expiresIn ? Number(expiresIn) : 900,
    );
  }

  @Post('confirm-upload')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'Confirm completed file upload and register Document record',
    description:
      'Records S3 key, SHA-256 checksum, and file size in the database ledger with initial QUARANTINE status.',
  })
  @SwaggerResponse({ status: 201, description: 'Document registered successfully in QUARANTINE' })
  async confirmUpload(
    @Body() dto: ConfirmUploadDto,
    @Headers('x-user-id') userId?: string,
  ) {
    const usrId = userId || '00000000-0000-0000-0000-000000000000';
    return this.storageService.confirmUpload(dto, usrId);
  }
}

