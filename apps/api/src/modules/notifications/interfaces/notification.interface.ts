// AyurSetu Multi-Channel Notification Interfaces (AYU-BE-009)
// Standard: Multi-provider abstraction covering Email, Indian DLT SMS, and WhatsApp Cloud API.

export type NotificationChannel = 'EMAIL' | 'SMS' | 'WHATSAPP';

export type NotificationCategory = 'TRANSACTIONAL' | 'STATUTORY' | 'MARKETING';

export type NotificationPriority = 'CRITICAL' | 'HIGH' | 'NORMAL' | 'LOW';

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
  category?: NotificationCategory;
  recipientName?: string;
  organizationId?: string;
  correlationId?: string;
  replyTo?: string;
}

export interface SendSmsOptions {
  to: string; // E.164 or 10-digit Indian mobile number
  templateId: string; // DLT registered template ID (e.g., 1407161234567890123)
  variables: Record<string, string | number>;
  category?: NotificationCategory;
  senderId?: string; // DLT registered 6-char header (default: AYURST)
  correlationId?: string;
}

export interface SendWhatsAppOptions {
  to: string; // E.164 phone number
  templateName: string;
  languageCode?: string; // default: 'en_IN'
  bodyParameters: string[];
  buttonUrlParameter?: string; // Dynamic URL suffix for button CTA
  category?: NotificationCategory;
  correlationId?: string;
}

export interface NotificationDispatchResult {
  success: boolean;
  channel: NotificationChannel;
  messageId: string;
  recipient: string; // Masked for DPDPA in logging
  sentAt: string;
  provider: string;
  metadata?: Record<string, unknown>;
}

export interface IEmailProvider {
  readonly providerName: string;
  sendEmail(options: SendEmailOptions): Promise<NotificationDispatchResult>;
}

export interface ISmsProvider {
  readonly providerName: string;
  sendSms(options: SendSmsOptions): Promise<NotificationDispatchResult>;
}

export interface IWhatsAppProvider {
  readonly providerName: string;
  sendWhatsApp(options: SendWhatsAppOptions): Promise<NotificationDispatchResult>;
}

export interface UserNotificationPreferences {
  userId: string;
  emailEnabled: boolean;
  smsEnabled: boolean;
  whatsappEnabled: boolean;
  marketingOptOut: boolean;
  updatedAt: string;
}

