// AyurSetu NotificationsController Spec (AYU-BE-009)

import { Test, TestingModule } from '@nestjs/testing';
import { NotificationsController } from '../notifications.controller';
import { NotificationsService } from '../notifications.service';
import { SendEmailDto } from '../dto/send-email.dto';
import { SendSmsDto } from '../dto/send-sms.dto';
import { SendWhatsAppDto } from '../dto/send-whatsapp.dto';
import { UpdateNotificationPreferencesDto } from '../dto/update-preferences.dto';

describe('NotificationsController (AYU-BE-009)', () => {
  let controller: NotificationsController;
  let service: Partial<Record<keyof NotificationsService, jest.Mock>>;

  beforeEach(async () => {
    service = {
      findAll: jest.fn().mockReturnValue('Notifications service initialized'),
      sendEmail: jest.fn().mockResolvedValue({
        success: true,
        channel: 'EMAIL',
        messageId: 'email-1',
      }),
      sendSms: jest.fn().mockResolvedValue({
        success: true,
        channel: 'SMS',
        messageId: 'sms-1',
      }),
      sendWhatsApp: jest.fn().mockResolvedValue({
        success: true,
        channel: 'WHATSAPP',
        messageId: 'wa-1',
      }),
      getPreferences: jest.fn().mockResolvedValue({
        userId: 'usr-1',
        emailEnabled: true,
        smsEnabled: true,
        whatsappEnabled: true,
        marketingOptOut: false,
      }),
      updatePreferences: jest.fn().mockResolvedValue({
        userId: 'usr-1',
        emailEnabled: true,
        smsEnabled: false,
        whatsappEnabled: true,
        marketingOptOut: true,
      }),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotificationsController],
      providers: [{ provide: NotificationsService, useValue: service }],
    }).compile();

    controller = module.get<NotificationsController>(NotificationsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAll() returns initialization message', () => {
    expect(controller.findAll()).toBe('Notifications service initialized');
  });

  it('sendEmail() delegates to NotificationsService', async () => {
    const dto: SendEmailDto = {
      to: 'patron@example.com',
      subject: 'Order Receipt',
      html: '<p>Receipt</p>',
    };

    const res = await controller.sendEmail(dto);
    expect(res.success).toBe(true);
    expect(service.sendEmail).toHaveBeenCalledWith(dto);
  });

  it('sendSms() delegates to NotificationsService', async () => {
    const dto: SendSmsDto = {
      to: '9876543210',
      templateId: '1407161234567890123',
      variables: { otp: 123456 },
    };

    const res = await controller.sendSms(dto);
    expect(res.success).toBe(true);
    expect(service.sendSms).toHaveBeenCalledWith(dto);
  });

  it('sendWhatsApp() delegates to NotificationsService', async () => {
    const dto: SendWhatsAppDto = {
      to: '+919876543210',
      templateName: 'ayursetu_order_tracking_v1',
      bodyParameters: ['ORD-1'],
    };

    const res = await controller.sendWhatsApp(dto);
    expect(res.success).toBe(true);
    expect(service.sendWhatsApp).toHaveBeenCalledWith(dto);
  });

  it('getPreferences() retrieves user preferences', async () => {
    const res = await controller.getPreferences('usr-1');
    expect(res.userId).toBe('usr-1');
    expect(service.getPreferences).toHaveBeenCalledWith('usr-1');
  });

  it('updatePreferences() updates user preferences', async () => {
    const dto: UpdateNotificationPreferencesDto = {
      smsEnabled: false,
      marketingOptOut: true,
    };

    const res = await controller.updatePreferences('usr-1', dto);
    expect(res.marketingOptOut).toBe(true);
    expect(service.updatePreferences).toHaveBeenCalledWith('usr-1', dto);
  });
});
