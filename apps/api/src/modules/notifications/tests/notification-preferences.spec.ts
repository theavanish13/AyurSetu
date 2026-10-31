// AyurSetu Notification Preferences Service Spec (AYU-BE-009-05)

import { NotificationPreferencesService } from '../preferences/notification-preferences.service';

describe('NotificationPreferencesService (AYU-BE-009-05)', () => {
  let service: NotificationPreferencesService;
  const mockUserId = 'usr-preference-test-1';

  beforeEach(() => {
    service = new NotificationPreferencesService();
  });

  describe('Statutory & Transactional Guardrails', () => {
    it('always permits TRANSACTIONAL messages even if user opted out of marketing', async () => {
      // Opt out of marketing
      await service.updatePreferences(mockUserId, {
        marketingOptOut: true,
        emailEnabled: false,
        smsEnabled: false,
      });

      const checkEmail = await service.canSend(mockUserId, 'EMAIL', 'TRANSACTIONAL');
      const checkSms = await service.canSend(mockUserId, 'SMS', 'TRANSACTIONAL');

      expect(checkEmail.allowed).toBe(true);
      expect(checkSms.allowed).toBe(true);
      expect(checkEmail.reason).toContain('Statutory and transactional communications are mandatory');
    });

    it('always permits STATUTORY alerts (Form 25D, GMP, Rule 158B) regardless of opt-outs', async () => {
      await service.updatePreferences(mockUserId, {
        marketingOptOut: true,
        whatsappEnabled: false,
      });

      const checkWhatsApp = await service.canSend(mockUserId, 'WHATSAPP', 'STATUTORY');

      expect(checkWhatsApp.allowed).toBe(true);
    });
  });

  describe('Marketing Opt-Out Enforcement', () => {
    it('permits MARKETING notifications by default for new users', async () => {
      const check = await service.canSend(mockUserId, 'EMAIL', 'MARKETING');

      expect(check.allowed).toBe(true);
    });

    it('blocks MARKETING notifications when user sets marketingOptOut: true', async () => {
      await service.updatePreferences(mockUserId, { marketingOptOut: true });

      const check = await service.canSend(mockUserId, 'EMAIL', 'MARKETING');

      expect(check.allowed).toBe(false);
      expect(check.reason).toBe('User has opted out of marketing communications');
    });

    it('blocks MARKETING notifications on disabled channels (e.g. smsEnabled: false)', async () => {
      await service.updatePreferences(mockUserId, {
        marketingOptOut: false,
        smsEnabled: false,
      });

      const check = await service.canSend(mockUserId, 'SMS', 'MARKETING');

      expect(check.allowed).toBe(false);
      expect(check.reason).toContain('User has disabled the SMS channel');
    });
  });
});

