// AyurSetu WhatsApp Provider Spec (AYU-BE-009-04)

import { WhatsAppProvider } from '../providers/whatsapp/whatsapp.provider';

describe('WhatsAppProvider (AYU-BE-009-04)', () => {
  let provider: WhatsAppProvider;

  beforeEach(() => {
    provider = new WhatsAppProvider();
  });

  describe('sendWhatsApp()', () => {
    it('dispatches WhatsApp interactive template message with body and button parameters', async () => {
      const result = await provider.sendWhatsApp({
        to: '+919876543210',
        templateName: 'ayursetu_order_tracking_v1',
        languageCode: 'en_IN',
        bodyParameters: ['ORD-2026-901', 'IN_TRANSIT', 'Delhivery Surface'],
        buttonUrlParameter: 'ORD-2026-901',
      });

      expect(result.success).toBe(true);
      expect(result.channel).toBe('WHATSAPP');
      expect(result.provider).toBe('META_WHATSAPP_CLOUD_API');
      expect(result.recipient).toBe('+9198****210');
      expect(result.messageId).toContain('wamid.HBgM');
      expect(result.metadata?.templateName).toBe('ayursetu_order_tracking_v1');
    });

    it('normalizes 10-digit phone number to Indian E.164 (+91XXXXXXXXXX)', async () => {
      const result = await provider.sendWhatsApp({
        to: '9876543210',
        templateName: 'ayursetu_regulatory_sla_alert_v1',
        bodyParameters: ['CASE-101', 'SCRUTINY_PASSED', '24 Hours'],
      });

      expect(result.success).toBe(true);
      expect(result.recipient).toBe('+9198****210');
    });

    it('throws error when recipient is simulated as unregistered on WhatsApp', async () => {
      await expect(
        provider.sendWhatsApp({
          to: '+919999900000',
          templateName: 'ayursetu_order_tracking_v1',
          bodyParameters: ['ORD-999'],
        }),
      ).rejects.toThrow('Recipient phone number not registered on WhatsApp');
    });
  });
});

