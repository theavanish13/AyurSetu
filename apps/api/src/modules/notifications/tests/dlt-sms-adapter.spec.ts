// AyurSetu Indian DLT SMS Adapter Spec (AYU-BE-009-03)

import { DltSmsAdapter } from '../providers/sms/dlt-sms.adapter';
import { interpolateDltTemplate } from '../templates/dlt-templates';

describe('DltSmsAdapter & Indian DLT Compliance (AYU-BE-009-03)', () => {
  let adapter: DltSmsAdapter;

  beforeEach(() => {
    adapter = new DltSmsAdapter();
  });

  describe('DLT Template Interpolation', () => {
    it('successfully interpolates registered OTP template', () => {
      const result = interpolateDltTemplate('1407161234567890123', { otp: 654321 });

      expect(result.header).toBe('AYURST');
      expect(result.dltTeId).toBe('1407161234567890123');
      expect(result.messageText).toBe(
        'Your AyurSetu verification OTP is 654321. Valid for 10 minutes. Do not share this code with anyone. - AYURST',
      );
    });

    it('successfully interpolates multi-variable Form 25D expiry alert', () => {
      const result = interpolateDltTemplate('1407161234567890124', {
        licenseNo: 'AYU/MH-2045-M',
        daysRemaining: 15,
        expiryDate: '2026-11-15',
      });

      expect(result.messageText).toBe(
        'STATUTORY NOTICE: Your AYUSH Form 25D license AYU/MH-2045-M expires in 15 days on 2026-11-15. Renew on AyurSetu to prevent catalog suspension. - AYURST',
      );
    });

    it('throws error when required variable is missing', () => {
      expect(() => {
        interpolateDltTemplate('1407161234567890123', {});
      }).toThrow('Missing required template variable "otp"');
    });

    it('throws error for unregistered DLT template ID', () => {
      expect(() => {
        interpolateDltTemplate('9999999999999999999', { test: 'val' });
      }).toThrow('not registered on Indian DLT portal');
    });
  });

  describe('DltSmsAdapter.sendSms()', () => {
    it('delivers SMS via MSG91 primary gateway and masks recipient phone', async () => {
      const result = await adapter.sendSms({
        to: '9876543210',
        templateId: '1407161234567890123',
        variables: { otp: 112233 },
      });

      expect(result.success).toBe(true);
      expect(result.channel).toBe('SMS');
      expect(result.provider).toBe('MSG91_PRIMARY');
      expect(result.recipient).toBe('+9198****210');
      expect(result.messageId).toContain('msg91_');
    });

    it('automatically triggers secondary fallback gateway when primary fails', async () => {
      // 9999900000 triggers simulated MSG91 primary failure in adapter
      const result = await adapter.sendSms({
        to: '9999900000',
        templateId: '1407161234567890123',
        variables: { otp: 445566 },
      });

      expect(result.success).toBe(true);
      expect(result.provider).toBe('BACKUP_SMS_GATEWAY');
      expect(result.messageId).toContain('backup_sms_');
    });

    it('throws validation error for invalid mobile number format', async () => {
      await expect(
        adapter.sendSms({
          to: '12345',
          templateId: '1407161234567890123',
          variables: { otp: 111111 },
        }),
      ).rejects.toThrow('Invalid Indian mobile number format');
    });
  });
});

