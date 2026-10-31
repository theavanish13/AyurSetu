// AyurSetu GlobalExceptionFilter Unit Spec
// Standard: Verifies error formatting, Prisma error mapping, correlation tracking, and production sanitization.

import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  HttpStatus,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { ArgumentsHost } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { GlobalExceptionFilter } from '../http-exception.filter';

describe('GlobalExceptionFilter (AYU-BE-004)', () => {
  let filter: GlobalExceptionFilter;
  let mockResponse: any;
  let mockRequest: any;
  let mockArgumentsHost: ArgumentsHost;

  beforeEach(() => {
    filter = new GlobalExceptionFilter();

    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
      setHeader: jest.fn().mockReturnThis(),
    };

    mockRequest = {
      url: '/api/v1/regulatory/applications',
      method: 'POST',
      headers: {},
    };

    mockArgumentsHost = {
      switchToHttp: jest.fn().mockReturnValue({
        getResponse: () => mockResponse,
        getRequest: () => mockRequest,
      }),
    } as unknown as ArgumentsHost;
  });

  describe('Standard HttpException Formatting', () => {
    it('should format 400 BadRequestException with string message into standard envelope', () => {
      const exception = new BadRequestException('License number format is invalid');

      filter.catch(exception, mockArgumentsHost);

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          error: {
            code: 'BAD_REQUEST',
            message: 'License number format is invalid',
          },
          path: '/api/v1/regulatory/applications',
          correlationId: expect.stringMatching(/^corr_/),
          timestamp: expect.any(String),
        }),
      );
    });

    it('should format validation errors array into semicolon-joined message and details array', () => {
      const exception = new BadRequestException({
        message: ['batchNumber should not be empty', 'mfgDate must be a valid ISO string'],
        error: 'Bad Request',
        statusCode: 400,
      });

      filter.catch(exception, mockArgumentsHost);

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          error: {
            code: 'BAD_REQUEST',
            message: 'batchNumber should not be empty; mfgDate must be a valid ISO string',
            details: [
              'batchNumber should not be empty',
              'mfgDate must be a valid ISO string',
            ],
          },
        }),
      );
    });

    it('should format 401 UnauthorizedException', () => {
      filter.catch(new UnauthorizedException('JWT access token expired'), mockArgumentsHost);

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.UNAUTHORIZED);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          error: {
            code: 'UNAUTHORIZED',
            message: 'JWT access token expired',
          },
        }),
      );
    });

    it('should format 403 ForbiddenException', () => {
      filter.catch(
        new ForbiddenException('Insufficient permissions: Requires AYUSH_OFFICER role'),
        mockArgumentsHost,
      );

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.FORBIDDEN);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          error: expect.objectContaining({
            code: 'FORBIDDEN',
            message: 'Insufficient permissions: Requires AYUSH_OFFICER role',
          }),
        }),
      );
    });

    it('should format 404 NotFoundException', () => {
      filter.catch(
        new NotFoundException('Product SKU AYU-ASH-001 not found'),
        mockArgumentsHost,
      );

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          error: expect.objectContaining({
            code: 'NOT_FOUND',
            message: 'Product SKU AYU-ASH-001 not found',
          }),
        }),
      );
    });

    it('should format 409 ConflictException', () => {
      filter.catch(
        new ConflictException('Organization GSTIN already registered'),
        mockArgumentsHost,
      );

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.CONFLICT);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          error: expect.objectContaining({
            code: 'CONFLICT',
            message: 'Organization GSTIN already registered',
          }),
        }),
      );
    });
  });

  describe('Prisma Database Error Mapping (AYU-BE-004-03)', () => {
    it('should map Prisma P2002 unique constraint violation to 409 Conflict', () => {
      const prismaError = new Prisma.PrismaClientKnownRequestError(
        'Unique constraint failed on the constraint: users_email_key',
        {
          code: 'P2002',
          clientVersion: '6.3.1',
          meta: { target: ['email'] },
        },
      );

      filter.catch(prismaError, mockArgumentsHost);

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.CONFLICT);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          error: {
            code: 'UNIQUE_CONSTRAINT_VIOLATION',
            message: 'A record with this email already exists.',
            details: {
              fields: ['email'],
              prismaCode: 'P2002',
            },
          },
        }),
      );
    });

    it('should map Prisma P2025 record not found to 404 Not Found', () => {
      const prismaError = new Prisma.PrismaClientKnownRequestError(
        'An operation failed because it depends on one or more records that were required but not found.',
        {
          code: 'P2025',
          clientVersion: '6.3.1',
          meta: { cause: 'Record to update not found.' },
        },
      );

      filter.catch(prismaError, mockArgumentsHost);

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          error: {
            code: 'RECORD_NOT_FOUND',
            message: 'Record to update not found.',
            details: {
              cause: 'Record to update not found.',
              prismaCode: 'P2025',
            },
          },
        }),
      );
    });

    it('should map Prisma P2003 foreign key constraint violation to 400 Bad Request', () => {
      const prismaError = new Prisma.PrismaClientKnownRequestError(
        'Foreign key constraint failed on the field: organizationId',
        {
          code: 'P2003',
          clientVersion: '6.3.1',
          meta: { field_name: 'organizationId' },
        },
      );

      filter.catch(prismaError, mockArgumentsHost);

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          error: {
            code: 'FOREIGN_KEY_VIOLATION',
            message: 'Foreign key relation constraint failed for associated entity.',
            details: {
              field: 'organizationId',
              prismaCode: 'P2003',
            },
          },
        }),
      );
    });

    it('should map PrismaClientValidationError to 400 Bad Request', () => {
      const validationError = new Prisma.PrismaClientValidationError(
        'Unknown arg `nonExistentField` in data',
        { clientVersion: '6.3.1' },
      );

      filter.catch(validationError, mockArgumentsHost);

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          error: {
            code: 'DATABASE_VALIDATION_ERROR',
            message: 'Invalid query parameters or malformed data structure provided.',
          },
        }),
      );
    });
  });

  describe('Correlation ID Tracking & Headers', () => {
    it('should preserve and propagate caller X-Correlation-Id header', () => {
      mockRequest.headers['x-correlation-id'] = 'client-provided-corr-12345';

      filter.catch(new BadRequestException('Test error'), mockArgumentsHost);

      expect(mockResponse.setHeader).toHaveBeenCalledWith(
        'X-Correlation-Id',
        'client-provided-corr-12345',
      );
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          correlationId: 'client-provided-corr-12345',
        }),
      );
    });

    it('should fallback to X-Request-Id header when X-Correlation-Id is absent', () => {
      mockRequest.headers['x-request-id'] = 'req-trace-9999';

      filter.catch(new BadRequestException('Test error'), mockArgumentsHost);

      expect(mockResponse.setHeader).toHaveBeenCalledWith(
        'X-Correlation-Id',
        'req-trace-9999',
      );
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          correlationId: 'req-trace-9999',
        }),
      );
    });
  });

  describe('Production Sanitization & Credential Protection (AYU-BE-004-04)', () => {
    const originalEnv = process.env.NODE_ENV;

    afterEach(() => {
      process.env.NODE_ENV = originalEnv;
    });

    it('should redact database connection strings from error messages', () => {
      const errorWithUrl = new Error(
        'Connection failed to postgresql://postgres:SuperSecretPassword123@db.supabase.co:5432/ayursetu',
      );

      filter.catch(errorWithUrl, mockArgumentsHost);

      const jsonCall = mockResponse.json.mock.calls[0][0];
      expect(jsonCall.error.message).not.toContain('SuperSecretPassword123');
      expect(jsonCall.error.message).toContain(
        '[REDACTED_DATABASE_CONNECTION_STRING]',
      );
    });

    it('should sanitize unhandled 500 errors and suppress stack traces in production mode', () => {
      process.env.NODE_ENV = 'production';

      const unhandledError = new Error('Database server query memory limit exceeded');
      unhandledError.stack = 'Error: Database server query...\n    at Query.run (/app/dist/query.js:50)';

      filter.catch(unhandledError, mockArgumentsHost);

      expect(mockResponse.status).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
      const jsonCall = mockResponse.json.mock.calls[0][0];

      expect(jsonCall.error.message).toContain('An unexpected internal error occurred');
      expect(jsonCall.error.message).toContain('Please contact support with correlation ID');
      expect(jsonCall.error.details).toBeUndefined();
      expect(JSON.stringify(jsonCall)).not.toContain('Query.run');
    });
  });
});

