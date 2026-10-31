// AyurSetu Validation Pipeline & Payload Sanitization Spec (AYU-BE-005)
// Standard: Verifies rogue property rejection, statutory validators (PAN, GSTIN, AYUSH), XSS stripping, and PaginationDto.

import { IsString, IsNotEmpty, IsOptional } from 'class-validator';
import { BadRequestException } from '@nestjs/common';
import {
  createGlobalValidationPipe,
  formatValidationErrors,
} from '../validation.pipe';
import {
  stripHtmlAndXss,
  recursivelySanitize,
  SanitizePipe,
} from '../sanitize.pipe';
import {
  IsPan,
  IsGstin,
  IsAyushLicense,
  IsFssaiLicense,
  IsDrugBatchNumber,
  IsPincode,
  IsPanConstraint,
  IsGstinConstraint,
  IsAyushLicenseConstraint,
  IsFssaiLicenseConstraint,
  IsDrugBatchNumberConstraint,
  IsPincodeConstraint,
} from '../../validators/statutory.validator';
import { PaginationQueryDto } from '../../dto/pagination-query.dto';

// Sample DTO for validation pipe testing
class TestManufacturerRegistrationDto {
  @IsString()
  @IsNotEmpty()
  companyName!: string;

  @IsPan()
  panNumber!: string;

  @IsGstin()
  gstin!: string;

  @IsAyushLicense()
  ayushLicense!: string;

  @IsOptional()
  @IsFssaiLicense()
  fssaiLicense?: string;

  @IsOptional()
  @IsDrugBatchNumber()
  batchSeries?: string;

  @IsOptional()
  @IsPincode()
  pincode?: string;
}

describe('Request Validation Pipeline (AYU-BE-005)', () => {
  const pipe = createGlobalValidationPipe();

  describe('1. Global ValidationPipe & Whitelisting Security (AYU-BE-005-01)', () => {
    it('should successfully validate and transform a compliant payload', async () => {
      const validPayload = {
        companyName: 'Patanjali Ayurvedic Ltd',
        panNumber: 'AAACP1234K',
        gstin: '27AAACP1234K1Z5',
        ayushLicense: 'AYUSH-MH-1234',
        fssaiLicense: '10012011000123',
        pincode: '400001',
      };

      const result = await pipe.transform(validPayload, {
        type: 'body',
        metatype: TestManufacturerRegistrationDto,
      });

      expect(result).toBeInstanceOf(TestManufacturerRegistrationDto);
      expect(result.companyName).toBe('Patanjali Ayurvedic Ltd');
      expect(result.panNumber).toBe('AAACP1234K');
    });

    it('should strictly reject non-whitelisted rogue properties with 400 Bad Request', async () => {
      const roguePayload = {
        companyName: 'Kerala Ayurveda Ltd',
        panNumber: 'AAACP1234K',
        gstin: '27AAACP1234K1Z5',
        ayushLicense: 'AYUSH-MH-1234',
        adminOverrideToken: 'MALICIOUS_INJECTION_PARAM',
        isSuperAdmin: true,
      };

      await expect(
        pipe.transform(roguePayload, {
          type: 'body',
          metatype: TestManufacturerRegistrationDto,
        }),
      ).rejects.toThrow(BadRequestException);

      try {
        await pipe.transform(roguePayload, {
          type: 'body',
          metatype: TestManufacturerRegistrationDto,
        });
      } catch (err) {
        const badReq = err as BadRequestException;
        const response = badReq.getResponse() as any;
        expect(response.statusCode).toBe(400);
        expect(response.message.some((m: string) => m.includes('adminOverrideToken should not exist'))).toBe(true);
        expect(response.message.some((m: string) => m.includes('isSuperAdmin should not exist'))).toBe(true);
      }
    });

    it('should format validation errors into structured field objects', () => {
      const mockErrors: any[] = [
        {
          property: 'gstin',
          constraints: {
            isGstin: 'gstin must be a valid 15-character Indian Goods and Services Tax Identification Number',
          },
        },
        {
          property: 'address',
          children: [
            {
              property: 'pincode',
              constraints: {
                isPincode: 'pincode must be a valid 6-digit Indian PIN code',
              },
            },
          ],
        },
      ];

      const formatted = formatValidationErrors(mockErrors);
      expect(formatted).toHaveLength(2);
      expect(formatted[0].field).toBe('gstin');
      expect(formatted[1].field).toBe('address.pincode');
      expect(formatted[1].messages[0]).toContain('6-digit Indian PIN code');
    });
  });

  describe('2. Indian Statutory Validators (AYU-BE-005-02)', () => {
    const panValidator = new IsPanConstraint();
    const gstinValidator = new IsGstinConstraint();
    const ayushValidator = new IsAyushLicenseConstraint();
    const fssaiValidator = new IsFssaiLicenseConstraint();
    const batchValidator = new IsDrugBatchNumberConstraint();
    const pincodeValidator = new IsPincodeConstraint();

    describe('PAN Validator', () => {
      it('should accept valid Indian PAN formats', () => {
        expect(panValidator.validate('ABCDE1234F')).toBe(true); // Individual
        expect(panValidator.validate('AAACP1234K')).toBe(true); // Company
        expect(panValidator.validate('ZZZFA9999Z')).toBe(true); // Firm
        expect(panValidator.validate('abcde1234f')).toBe(true); // Lowercase input
      });

      it('should reject invalid PAN formats', () => {
        expect(panValidator.validate('ABC1234')).toBe(false); // Too short
        expect(panValidator.validate('ABCDE12345')).toBe(false); // 10th char must be letter
        expect(panValidator.validate('123DE1234F')).toBe(false); // Starts with numbers
        expect(panValidator.validate('ABCDE1234FG')).toBe(false); // Too long (11 chars)
        expect(panValidator.validate(12345)).toBe(false); // Non-string
      });
    });

    describe('GSTIN Validator', () => {
      it('should accept valid 15-digit GSTIN formats with valid state codes', () => {
        expect(gstinValidator.validate('27AAACP1234K1Z5')).toBe(true); // Maharashtra (27)
        expect(gstinValidator.validate('07ABCDE1234F1Z9')).toBe(true); // Delhi (07)
        expect(gstinValidator.validate('29AABCS1429B1ZB')).toBe(true); // Karnataka (29)
      });

      it('should reject invalid GSTIN formats', () => {
        expect(gstinValidator.validate('00AAACP1234K1Z5')).toBe(false); // Invalid state code 00
        expect(gstinValidator.validate('99AAACP1234K1Z5')).toBe(false); // Invalid state code 99
        expect(gstinValidator.validate('27AAACP1234K1A5')).toBe(false); // 14th char not 'Z'
        expect(gstinValidator.validate('SHORTGSTIN')).toBe(false);
      });
    });

    describe('AYUSH License Validator', () => {
      it('should accept official AYUSH license number formats', () => {
        expect(ayushValidator.validate('AYUSH-MH-1234')).toBe(true);
        expect(ayushValidator.validate('GA/1234')).toBe(true);
        expect(ayushValidator.validate('DL-123-AYU')).toBe(true);
        expect(ayushValidator.validate('UK/AYU-MFG/2024-099')).toBe(true);
      });

      it('should reject malformed AYUSH license strings', () => {
        expect(ayushValidator.validate('A')).toBe(false); // Too short
        expect(ayushValidator.validate('AYU#$@!%')).toBe(false); // Disallowed symbols
      });
    });

    describe('FSSAI License Validator', () => {
      it('should accept 14-digit FSSAI licenses starting with 1 or 2', () => {
        expect(fssaiValidator.validate('10012011000123')).toBe(true);
        expect(fssaiValidator.validate('20014022000456')).toBe(true);
      });

      it('should reject invalid FSSAI licenses', () => {
        expect(fssaiValidator.validate('30012011000123')).toBe(false); // Starts with 3
        expect(fssaiValidator.validate('10012011')).toBe(false); // Too short
        expect(fssaiValidator.validate('1001201100012399')).toBe(false); // Too long
      });
    });

    describe('Rule 161 Drug Batch Number Validator', () => {
      it('should accept valid pharmaceutical batch identifiers', () => {
        expect(batchValidator.validate('B-2024-001')).toBe(true);
        expect(batchValidator.validate('ASH/BATCH/99')).toBe(true);
        expect(batchValidator.validate('LOT12345')).toBe(true);
      });

      it('should reject invalid batch identifiers', () => {
        expect(batchValidator.validate('X')).toBe(false); // Too short (< 3 chars)
        expect(batchValidator.validate('LOT@@@###')).toBe(false);
      });
    });

    describe('PIN Code Validator', () => {
      it('should accept valid 6-digit Indian PIN codes', () => {
        expect(pincodeValidator.validate('110001')).toBe(true); // New Delhi
        expect(pincodeValidator.validate('400001')).toBe(true); // Mumbai
        expect(pincodeValidator.validate(560001)).toBe(true); // Bengaluru (number)
      });

      it('should reject invalid PIN codes', () => {
        expect(pincodeValidator.validate('011001')).toBe(false); // Starts with 0
        expect(pincodeValidator.validate('999999')).toBe(false); // Starts with 9
        expect(pincodeValidator.validate('11001')).toBe(false); // 5 digits
      });
    });
  });

  describe('3. Payload Sanitization & XSS Stripping (AYU-BE-005-04)', () => {
    const sanitizePipe = new SanitizePipe();

    it('should strip script tags and inline javascript execution from strings', () => {
      const malicious =
        '<script>alert("pwned")</script>Pure Ashwagandha Powder <img src="x" onerror="stealCookies()">';
      const cleaned = stripHtmlAndXss(malicious);

      expect(cleaned).not.toContain('<script>');
      expect(cleaned).not.toContain('alert');
      expect(cleaned).not.toContain('onerror');
      expect(cleaned).toContain('Pure Ashwagandha Powder');
    });

    it('should strip iframe and javascript pseudo-protocol attacks', () => {
      const payload = '<iframe src="http://evil.com"></iframe>Read details at javascript:evil() now';
      const cleaned = stripHtmlAndXss(payload);

      expect(cleaned).not.toContain('<iframe');
      expect(cleaned).not.toContain('javascript:');
      expect(cleaned).toBe('Read details at now');
    });

    it('should preserve benign Ayurvedic botanical descriptions with Latin binomials and symbols', () => {
      const botanicalDescription =
        'Ashwagandha (*Withania somnifera*) root extract, standard 5% withanolides; Moisture <= 10.0%, Heavy metals within API limits.';
      const cleaned = stripHtmlAndXss(botanicalDescription);

      expect(cleaned).toBe(botanicalDescription);
    });

    it('should recursively sanitize nested objects and arrays in incoming request payloads', () => {
      const complexPayload = {
        name: '<b>Brahmi Vati</b>',
        tags: ['<script>xss()</script>Brain Tonic', 'Mental Clarity'],
        details: {
          manufacturer: 'Kerala Ayurveda <style>body{display:none}</style>',
          batch: 'BATCH-001',
        },
      };

      const sanitized = sanitizePipe.transform(complexPayload, { type: 'body' });
      expect(recursivelySanitize(complexPayload)).toEqual(sanitized);

      expect(sanitized.name).toBe('Brahmi Vati');
      expect(sanitized.tags[0]).toBe('Brain Tonic');
      expect(sanitized.tags[1]).toBe('Mental Clarity');
      expect(sanitized.details.manufacturer).toBe('Kerala Ayurveda');
      expect(sanitized.details.batch).toBe('BATCH-001');
    });
  });

  describe('4. Pagination Query DTO (AYU-BE-005-03)', () => {
    it('should set default values for empty pagination parameters', () => {
      const dto = new PaginationQueryDto();

      expect(dto.page).toBe(1);
      expect(dto.limit).toBe(10);
      expect(dto.sortBy).toBe('createdAt');
      expect(dto.sortOrder).toBe('desc');
      expect(dto.skip).toBe(0);
      expect(dto.take).toBe(10);
    });

    it('should calculate skip and take accurately for arbitrary pages and limits', () => {
      const dto = new PaginationQueryDto();
      dto.page = 4;
      dto.limit = 25;

      expect(dto.skip).toBe(75);
      expect(dto.take).toBe(25);

      const params = dto.toPaginationParams();
      expect(params).toEqual({
        page: 4,
        limit: 25,
        sortBy: 'createdAt',
        sortOrder: 'desc',
      });
    });

    it('should validate and coerce query parameters using ValidationPipe', async () => {
      const rawQuery = {
        page: '3',
        limit: '20',
        sortBy: 'totalAmount',
        sortOrder: 'asc',
        search: '  <b>Triphala</b>  ',
      };

      const transformed = await pipe.transform(rawQuery, {
        type: 'query',
        metatype: PaginationQueryDto,
      });

      expect(transformed.page).toBe(3);
      expect(transformed.limit).toBe(20);
      expect(transformed.sortBy).toBe('totalAmount');
      expect(transformed.sortOrder).toBe('asc');
      expect(transformed.search).toBe('Triphala'); // HTML stripped and trimmed
    });

    it('should reject invalid pagination sortOrder and out-of-range limits', async () => {
      const invalidQuery = {
        page: 0, // Min is 1
        limit: 500, // Max is 100
        sortOrder: 'invalid_order',
      };

      await expect(
        pipe.transform(invalidQuery, {
          type: 'query',
          metatype: PaginationQueryDto,
        }),
      ).rejects.toThrow(BadRequestException);
    });
  });
});

