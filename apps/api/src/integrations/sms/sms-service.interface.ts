export interface SendSmsParams {
  to: string;
  templateId: string;
  variables?: Record<string, string>;
}

export interface SendWhatsAppParams {
  to: string;
  templateName: string;
  languageCode: string;
  components?: unknown[];
}

export interface ISmsService {
  sendSms(params: SendSmsParams): Promise<{ messageId: string }>;
  sendWhatsAppMessage?(
    params: SendWhatsAppParams,
  ): Promise<{ messageId: string }>;
}
