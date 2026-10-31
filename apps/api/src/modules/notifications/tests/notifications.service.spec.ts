// AyurSetu NotificationsService Spec (AYU-BE-009)

import { Test, TestingModule } from '@nestjs/testing';
import { NotificationsService } from '../notifications.service';
import { EmailProvider } from '../providers/email/email.provider';
import { DltSmsAdapter } from '../providers/sms/dlt-sms.adapter';
import { WhatsAppProvider } from '../providers/whatsapp/whatsapp.provider';
import { NotificationPreferencesService } from '../preferences/notification-preferences.service';
import { QueuesService } from '../../../queues/queues.service';

describe('NotificationsService (AYU-BE-009)', () => {
  let service: NotificationsService;
  let emailProvider: Partial<Record<keyof EmailProvider, jest.Mock>>;
  let smsAdapter: Partial<Record<keyof DltSmsAdapter, jest.Mock>>;
  let whatsAppProvider: Partial<Record<keyof WhatsAppProvider, jest.Mock>>;
  let preferencesService: Partial<Record<keyof NotificationPreferencesService, jest.Mock>>;
  let queuesService: Partial<Record<keyof QueuesService, jest.Mock>>;

  beforeEach(async () => {
    emailProvider = {
      sendEmail: jest.fn().mockResolvedValue({
        success: true,
        channel: 'EMAIL',
        messageId: 'email-123',
        recipient: 'u***r@example.com',
        sentAt: '2026-10-31T06:00:00.000Z',
        provider: 'AYURSETU_EMAIL_GATEWAY',
      }),
    };

    smsAdapter = {
      sendSms: jest.fn().mockResolvedValue({
        success: true,
        channel: 'SMS',
        messageId: 'sms-123',
        recipient: '+9198****210',
        sentAt: '2026-10-31T06:00:00.000Z',
        provider: 'MSG91_PRIMARY',
      }),
    };

    whatsAppProvider = {
      sendWhatsApp: jest.fn().mockResolvedValue({
        success: true,
        channel: 'WHATSAPP',
        messageId: 'wa-123',
        recipient: '+9198****210',
        sentAt: '2026-10-31T06:00:00.000Z',
        provider: 'META_WHATSAPP_CLOUD_API',
      }),
    };

    preferencesService = {
      canSend: jest.fn().mockResolvedValue({ allowed: true }),
      getPreferences: jest.fn().mockResolvedValue({
        userId: 'usr-1',
        emailEnabled: true,
        smsEnabled: true,
        whatsappEnabled: true,
        marketingOptOut: false,
        updatedAt: '2026-10-31T06:00:00.000Z',
      }),
      updatePreferences: jest.fn().mockImplementation((_, updates) =>
        Promise.resolve({
          userId: 'usr-1',
          emailEnabled: true,
          smsEnabled: true,
          whatsappEnabled: true,
          marketingOptOut: false,
          updatedAt: '2026-10-31T06:00:00.000Z',
          ...updates,
        }),
      ),
    };

    queuesService = {
      enqueueEmail: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotificationsService,
        { provide: EmailProvider, useValue: emailProvider },
        { provide: DltSmsAdapter, useValue: smsAdapter },
        { provide: WhatsAppProvider, useValue: whatsAppProvider },
        { provide: NotificationPreferencesService, useValue: preferencesService },
        { provide: QueuesService, useValue: queuesService },
      ],
    }).compile();

    service = module.get<NotificationsService>(NotificationsService);
  });

  describe('sendEmail()', () => {
    it('dispatches email through EmailProvider when preferences allow', async () => {
      const result = await service.sendEmail({
        to: 'vaidya@ayursetu.in',
        subject: 'Welcome to AyurSetu',
        html: '<p>Welcome</p>',
        category: 'TRANSACTIONAL',
        userId: 'usr-1',
      });

      expect(result.success).toBe(true);
      expect(emailProvider.sendEmail).toHaveBeenCalledWith(
        expect.objectContaining({
          to: 'vaidya@ayursetu.in',
          subject: 'Welcome to AyurSetu',
        }),
      );
    });

    it('suppresses email when user has opted out of marketing', async () => {
      preferencesService.canSend!.mockResolvedValueOnce({
        allowed: false,
        reason: 'User opted out',
      });

      const result = await service.sendEmail({
        to: 'user@example.com',
        subject: 'Weekly Deals',
        html: '<p>Deals</p>',
        category: 'MARKETING',
        userId: 'usr-opted-out',
      });

      expect(result.success).toBe(false);
      expect(result.messageId).toBe('suppressed_opt_out');
      expect(emailProvider.sendEmail).not.toHaveBeenCalled();
    });
  });

  describe('sendSms()', () => {
    it('dispatches DLT SMS through DltSmsAdapter', async () => {
      const result = await service.sendSms({
        to: '9876543210',
        templateId: '1407161234567890123',
        variables: { otp: 123456 },
        userId: 'usr-1',
      });

      expect(result.success).toBe(true);
      expect(smsAdapter.sendSms).toHaveBeenCalledWith(
        expect.objectContaining({
          to: '9876543210',
          templateId: '1407161234567890123',
        }),
      );
    });
  });

  describe('sendWhatsApp()', () => {
    it('dispatches template message through WhatsAppProvider', async () => {
      const result = await service.sendWhatsApp({
        to: '+919876543210',
        templateName: 'ayursetu_order_tracking_v1',
        bodyParameters: ['ORD-1', 'DISPATCHED'],
        userId: 'usr-1',
      });

      expect(result.success).toBe(true);
      expect(whatsAppProvider.sendWhatsApp).toHaveBeenCalled();
    });
  });

  describe('dispatchMultiChannel()', () => {
    it('dispatches notifications across both EMAIL and SMS simultaneously', async () => {
      const results = await service.dispatchMultiChannel({
        channels: ['EMAIL', 'SMS'],
        emailOptions: {
          to: 'vaidya@ayursetu.in',
          subject: 'Statutory Notice',
          html: '<p>Notice</p>',
        },
        smsOptions: {
          to: '9876543210',
          templateId: '1407161234567890124',
          variables: { licenseNo: 'L-1', daysRemaining: 15, expiryDate: '2026-11-15' },
        },
        category: 'STATUTORY',
      });

      expect(results).toHaveLength(2);
      expect(emailProvider.sendEmail).toHaveBeenCalled();
      expect(smsAdapter.sendSms).toHaveBeenCalled();
    });
  });
});

