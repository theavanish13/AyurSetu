// AyurSetu TransformInterceptor & Response Envelope Spec (AYU-BE-006)
// Standard: Verifies standard JSON envelope wrapping, pagination metadata preservation,
// sensitive field stripping, @BypassTransform decorator, and correlation ID propagation.

import { ExecutionContext, CallHandler } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { of, lastValueFrom } from 'rxjs';
import {
  TransformInterceptor,
  sanitizeSensitiveResponse,
} from '../transform.interceptor';
import { BYPASS_TRANSFORM_KEY } from '../../decorators/bypass-transform.decorator';

describe('TransformInterceptor (AYU-BE-006)', () => {
  let interceptor: TransformInterceptor<any>;
  let reflector: jest.Mocked<Reflector>;
  let mockContext: ExecutionContext;
  let mockRequest: any;
  let mockResponse: any;

  beforeEach(() => {
    reflector = {
      getAllAndOverride: jest.fn(),
    } as unknown as jest.Mocked<Reflector>;

    interceptor = new TransformInterceptor(reflector);

    mockRequest = {
      url: '/api/v1/products',
      method: 'GET',
      headers: {},
    };

    mockResponse = {
      getHeader: jest.fn(),
      setHeader: jest.fn(),
    };

    mockContext = {
      switchToHttp: () => ({
        getRequest: () => mockRequest,
        getResponse: () => mockResponse,
      }),
      getHandler: jest.fn(),
      getClass: jest.fn(),
    } as unknown as ExecutionContext;
  });

  describe('1. Standard Envelope Generation (AYU-BE-006-01)', () => {
    it('should wrap a standard object payload in { success: true, data, timestamp, correlationId }', async () => {
      const payload = { id: 'prod-001', name: 'Triphala Churna', price: 450 };
      const callHandler: CallHandler = {
        handle: () => of(payload),
      };

      const result$ = interceptor.intercept(mockContext, callHandler);
      const result: any = await lastValueFrom(result$);

      expect(result).toEqual(
        expect.objectContaining({
          success: true,
          data: payload,
          path: '/api/v1/products',
          correlationId: expect.stringMatching(/^corr_/),
          timestamp: expect.any(String),
        }),
      );
      expect(mockResponse.setHeader).toHaveBeenCalledWith(
        'X-Correlation-Id',
        result.correlationId,
      );
    });

    it('should wrap null or empty payloads safely with data: null', async () => {
      const callHandler: CallHandler = {
        handle: () => of(null),
      };

      const result$ = interceptor.intercept(mockContext, callHandler);
      const result: any = await lastValueFrom(result$);

      expect(result.success).toBe(true);
      expect(result.data).toBeNull();
      expect(result.correlationId).toBeDefined();
    });
  });

  describe('2. Paginated Response Metadata (AYU-BE-006-02)', () => {
    it('should lift paginated payload data and meta into standard envelope properties', async () => {
      const paginatedData = [
        { id: '1', sku: 'AYU-ASH-001', name: 'Ashwagandha' },
        { id: '2', sku: 'AYU-BRA-002', name: 'Brahmi Vati' },
      ];

      const paginatedPayload = {
        data: paginatedData,
        meta: {
          total: 45,
          page: 1,
          limit: 10,
          totalPages: 5,
          hasNextPage: true,
          hasPrevPage: false,
        },
      };

      const callHandler: CallHandler = {
        handle: () => of(paginatedPayload),
      };

      const result$ = interceptor.intercept(mockContext, callHandler);
      const result: any = await lastValueFrom(result$);

      expect(result.success).toBe(true);
      expect(result.data).toEqual(paginatedData);
      expect(result.meta).toEqual(paginatedPayload.meta);
      expect(result.meta.total).toBe(45);
      expect(result.meta.totalPages).toBe(5);
    });
  });

  describe('3. Sensitive Field Stripping (AYU-BE-006-03)', () => {
    it('should automatically remove password and token hash properties from response objects', () => {
      const sensitiveUser = {
        id: 'usr-123',
        email: 'doctor@ayursetu.com',
        role: 'VERIFIED_DOCTOR',
        password: 'PlainTextPassword123',
        passwordHash: '$2b$10$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW',
        refreshTokenHash: 'sha256$hash987654321',
        twoFactorSecret: 'JBSWY3DPEHPK3PXP',
        organization: {
          id: 'org-456',
          name: 'AyurSetu Clinic',
          secretKey: 'top-secret-internal-key',
        },
      };

      const cleaned = sanitizeSensitiveResponse(sensitiveUser);

      expect(cleaned.id).toBe('usr-123');
      expect(cleaned.email).toBe('doctor@ayursetu.com');
      expect((cleaned as any).password).toBeUndefined();
      expect((cleaned as any).passwordHash).toBeUndefined();
      expect((cleaned as any).refreshTokenHash).toBeUndefined();
      expect((cleaned as any).twoFactorSecret).toBeUndefined();
      expect((cleaned as any).organization.secretKey).toBeUndefined();
      expect(cleaned.organization.name).toBe('AyurSetu Clinic');
    });

    it('should sanitize arrays of sensitive entities within intercepted responses', async () => {
      const usersList = [
        { id: 'u1', name: 'Vaidya Sharma', passwordHash: 'hash1' },
        { id: 'u2', name: 'Dr. Patel', passwordHash: 'hash2' },
      ];

      const callHandler: CallHandler = {
        handle: () => of(usersList),
      };

      const result$ = interceptor.intercept(mockContext, callHandler);
      const result: any = await lastValueFrom(result$);

      expect(result.data).toHaveLength(2);
      expect(result.data[0].passwordHash).toBeUndefined();
      expect(result.data[1].passwordHash).toBeUndefined();
      expect(result.data[0].name).toBe('Vaidya Sharma');
    });
  });

  describe('4. BypassTransform Decorator (AYU-BE-006-04)', () => {
    it('should return raw data unmodified when @BypassTransform() is present', async () => {
      reflector.getAllAndOverride.mockReturnValue(true);

      const rawStream = Buffer.from('%PDF-1.4 ...raw pdf binary...');
      const callHandler: CallHandler = {
        handle: () => of(rawStream),
      };

      const result$ = interceptor.intercept(mockContext, callHandler);
      const result: any = await lastValueFrom(result$);

      expect(reflector.getAllAndOverride).toHaveBeenCalledWith(
        BYPASS_TRANSFORM_KEY,
        expect.any(Array),
      );
      // Raw data returned directly without { success: true } wrapper
      expect(result).toBe(rawStream);
      expect(result.success).toBeUndefined();
    });
  });

  describe('5. Correlation ID Propagation', () => {
    it('should preserve incoming X-Correlation-Id header', async () => {
      mockRequest.headers['x-correlation-id'] = 'client-req-uuid-999';

      const callHandler: CallHandler = {
        handle: () => of({ status: 'OK' }),
      };

      const result$ = interceptor.intercept(mockContext, callHandler);
      const result: any = await lastValueFrom(result$);

      expect(result.correlationId).toBe('client-req-uuid-999');
      expect(mockResponse.setHeader).toHaveBeenCalledWith(
        'X-Correlation-Id',
        'client-req-uuid-999',
      );
    });
  });
});

