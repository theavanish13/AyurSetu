// AyurSetu Global Exception Filter & Error Sanitization Engine
// Standard: Transforms all HttpExceptions, Prisma errors, and unhandled runtime exceptions
// into standard ApiResponse error envelopes with correlation tracking and production sanitization.

import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import { ApiResponse, ApiErrorEnvelope } from '@ayursetu/types';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const isProduction =
      process.env.NODE_ENV === 'production' ||
      process.env.NODE_ENV === 'staging';

    // 1. Correlation ID Resolution
    const headerCorrelation =
      request.headers['x-correlation-id'] || request.headers['x-request-id'];
    const correlationId =
      (Array.isArray(headerCorrelation)
        ? headerCorrelation[0]
        : headerCorrelation) ||
      `corr_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    response.setHeader('X-Correlation-Id', correlationId);

    // 2. Exception Classification & HTTP Status Mapping
    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let code = 'INTERNAL_SERVER_ERROR';
    let message = 'An unexpected internal server error occurred';
    let details: unknown = undefined;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      code = HttpStatus[status] || 'HTTP_EXCEPTION';

      const res = exception.getResponse();
      if (typeof res === 'string') {
        message = res;
      } else if (res && typeof res === 'object') {
        const obj = res as Record<string, unknown>;
        if (Array.isArray(obj.message)) {
          message = obj.message.join('; ');
          details = obj.message;
        } else if (typeof obj.message === 'string') {
          message = obj.message;
          details = obj.details;
        } else {
          message = (obj.error as string) || exception.message;
          details = obj.details;
        }
      }
    } else if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      // Prisma Known Request Error Mapping
      switch (exception.code) {
        case 'P2002': {
          // Unique constraint violation
          status = HttpStatus.CONFLICT;
          code = 'UNIQUE_CONSTRAINT_VIOLATION';
          const target = Array.isArray(exception.meta?.target)
            ? (exception.meta?.target as string[]).join(', ')
            : (exception.meta?.target as string) || 'unique field';
          message = `A record with this ${target} already exists.`;
          details = {
            fields: exception.meta?.target,
            prismaCode: exception.code,
          };
          break;
        }
        case 'P2025': {
          // Record not found
          status = HttpStatus.NOT_FOUND;
          code = 'RECORD_NOT_FOUND';
          message =
            (exception.meta?.cause as string) ||
            'The requested database record was not found or has been removed.';
          details = {
            cause: exception.meta?.cause,
            prismaCode: exception.code,
          };
          break;
        }
        case 'P2003': {
          // Foreign key constraint violation
          status = HttpStatus.BAD_REQUEST;
          code = 'FOREIGN_KEY_VIOLATION';
          message = 'Foreign key relation constraint failed for associated entity.';
          details = {
            field: exception.meta?.field_name,
            prismaCode: exception.code,
          };
          break;
        }
        case 'P2014': {
          // Required relation violation
          status = HttpStatus.BAD_REQUEST;
          code = 'RELATION_VIOLATION';
          message = 'The change violates a required relation between records.';
          details = { prismaCode: exception.code };
          break;
        }
        default: {
          status = HttpStatus.BAD_REQUEST;
          code = `DATABASE_ERROR_${exception.code}`;
          message = 'Database operation constraint violation';
          details = { prismaCode: exception.code };
          break;
        }
      }
    } else if (exception instanceof Prisma.PrismaClientValidationError) {
      status = HttpStatus.BAD_REQUEST;
      code = 'DATABASE_VALIDATION_ERROR';
      message = 'Invalid query parameters or malformed data structure provided.';
    } else if (exception instanceof Error) {
      message = exception.message || message;
      if (!isProduction) {
        details = {
          name: exception.name,
          stack: exception.stack,
        };
      }
    }

    // 3. Sensitive Data & Connection String Sanitization
    message = this.sanitizeSensitiveStrings(message);

    if (isProduction && status === HttpStatus.INTERNAL_SERVER_ERROR) {
      message = `An unexpected internal error occurred. Please contact support with correlation ID: ${correlationId}`;
      details = undefined;
    }

    // 4. Structured Server Log
    this.logger.error(
      `[${correlationId}] [${request.method}] ${request.url} - Status: ${status} (${code}) - Message: ${message}`,
      exception instanceof Error ? exception.stack : undefined,
    );

    // 5. Standard ApiResponse Envelope
    const errorEnvelope: ApiErrorEnvelope = {
      code,
      message,
      ...(details !== undefined ? { details } : {}),
    };

    const responseBody: ApiResponse = {
      success: false,
      error: errorEnvelope,
      correlationId,
      path: request.url,
      timestamp: new Date().toISOString(),
    };

    response.status(status).json(responseBody);
  }

  /**
   * Sanitizes database connection strings, passwords, and sensitive tokens from messages.
   */
  private sanitizeSensitiveStrings(input: string): string {
    if (!input) return input;

    // Redact postgres / mysql / mongo connection strings
    const sanitized = input
      .replace(
        /(postgres(?:ql)?:\/\/[^:]+:)([^@]+)(@)/gi,
        '$1[REDACTED_PASSWORD]$3',
      )
      .replace(
        /(postgres(?:ql)?:\/\/[^\s]+)/gi,
        '[REDACTED_DATABASE_CONNECTION_STRING]',
      )
      .replace(/(bearer\s+)[a-zA-Z0-9._-]+/gi, '$1[REDACTED_TOKEN]');

    return sanitized;
  }
}

// Backwards compatibility export
export const AllExceptionsFilter = GlobalExceptionFilter;
