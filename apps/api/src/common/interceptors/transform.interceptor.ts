// AyurSetu Response Serialization & Standard Envelope Interceptor
// Standard: Wraps all successful responses in uniform JSON envelope, extracts pagination metadata,
// strips sensitive credentials, and supports @BypassTransform for raw streams/webhooks.

import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Optional,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request, Response } from 'express';
import { instanceToPlain } from 'class-transformer';
import { ApiResponse } from '@ayursetu/types';
import { BYPASS_TRANSFORM_KEY } from '../decorators/bypass-transform.decorator';

// Sensitive property keys to automatically strip from response payloads
const SENSITIVE_KEYS = new Set([
  'password',
  'passwordHash',
  'refreshToken',
  'refreshTokenHash',
  'twoFactorSecret',
  'otpSecret',
  'secretKey',
  'privateKey',
]);

/**
 * Recursively strips sensitive credential fields from response objects and arrays.
 */
export function sanitizeSensitiveResponse<T>(data: T): T {
  if (data === null || data === undefined) {
    return data;
  }

  // If object has class-transformer decorators, transform to plain object first
  let transformed: any = data;
  if (typeof data === 'object' && data.constructor && data.constructor.name !== 'Object' && !Array.isArray(data) && !(data instanceof Date)) {
    transformed = instanceToPlain(data);
  }

  if (Array.isArray(transformed)) {
    return transformed.map((item) => sanitizeSensitiveResponse(item)) as unknown as T;
  }

  if (typeof transformed === 'object' && !(transformed instanceof Date)) {
    const cleanObj: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(transformed)) {
      if (!SENSITIVE_KEYS.has(key)) {
        cleanObj[key] = sanitizeSensitiveResponse(value);
      }
    }
    return cleanObj as T;
  }

  return transformed;
}

@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, ApiResponse<T> | T>
{
  constructor(@Optional() private readonly reflector?: Reflector) {}

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T> | T> {
    // 1. Check for @BypassTransform() decorator on handler or controller class
    if (this.reflector) {
      const isBypassed = this.reflector.getAllAndOverride<boolean>(
        BYPASS_TRANSFORM_KEY,
        [context.getHandler(), context.getClass()],
      );

      if (isBypassed) {
        return next.handle();
      }
    }

    const http = context.switchToHttp();
    const request = http.getRequest<Request>();
    const response = http.getResponse<Response>();

    // 2. Correlation ID Propagation
    const existingHeader =
      response?.getHeader?.('X-Correlation-Id') ||
      request?.headers?.['x-correlation-id'] ||
      request?.headers?.['x-request-id'];

    const correlationId =
      (Array.isArray(existingHeader) ? existingHeader[0] : String(existingHeader || '')) ||
      `corr_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

    if (response?.setHeader && !response.getHeader?.('X-Correlation-Id')) {
      response.setHeader('X-Correlation-Id', correlationId);
    }

    return next.handle().pipe(
      map((payload) => {
        // Handle null, undefined, or primitive empty response
        if (payload === undefined || payload === null) {
          return {
            success: true,
            data: null as unknown as T,
            correlationId,
            path: request?.url,
            timestamp: new Date().toISOString(),
          };
        }

        // 3. Paginated Payload Detection (e.g., from BaseRepository.findPaginated)
        let responseData: any = payload;
        let responseMeta: any = undefined;

        if (
          typeof payload === 'object' &&
          'data' in payload &&
          'meta' in payload &&
          Array.isArray(payload.data)
        ) {
          responseData = payload.data;
          responseMeta = payload.meta;
        }

        // 4. Sensitive Field Stripping
        const sanitizedData = sanitizeSensitiveResponse(responseData);

        // 5. Standard ApiResponse Envelope
        const envelope: ApiResponse<T> = {
          success: true,
          data: sanitizedData,
          ...(responseMeta ? { meta: responseMeta } : {}),
          correlationId,
          path: request?.url,
          timestamp: new Date().toISOString(),
        };

        return envelope;
      }),
    );
  }
}
