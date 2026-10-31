// AyurSetu Indian Telecom DLT (Distributed Ledger Technology) Templates (AYU-BE-009-03)
// Standard: TRAI compliance under Telecom Commercial Communications Customer Preference Regulations (TCCCPR).

export interface DltTemplateDefinition {
  templateId: string;
  header: string; // Registered 6-char sender ID (e.g., AYURST)
  category: 'TRANSACTIONAL' | 'SERVICE_IMPLICIT' | 'SERVICE_EXPLICIT';
  pattern: string;
  expectedVariables: string[];
}

export const DLT_TEMPLATES: Record<string, DltTemplateDefinition> = {
  // 1. User Authentication OTP
  OTP_LOGIN: {
    templateId: '1407161234567890123',
    header: 'AYURST',
    category: 'SERVICE_IMPLICIT',
    pattern: 'Your AyurSetu verification OTP is {#var#}. Valid for 10 minutes. Do not share this code with anyone. - AYURST',
    expectedVariables: ['otp'],
  },

  // 2. Rule 158B Manufacturing License Expiry Warning
  LICENSE_EXPIRY_WARNING: {
    templateId: '1407161234567890124',
    header: 'AYURST',
    category: 'SERVICE_IMPLICIT',
    pattern: 'STATUTORY NOTICE: Your AYUSH Form 25D license {#var#} expires in {#var#} days on {#var#}. Renew on AyurSetu to prevent catalog suspension. - AYURST',
    expectedVariables: ['licenseNo', 'daysRemaining', 'expiryDate'],
  },

  // 3. Order Dispatched & Tracking Link
  ORDER_DISPATCHED: {
    templateId: '1407161234567890125',
    header: 'AYURST',
    category: 'SERVICE_IMPLICIT',
    pattern: 'AyurSetu Order #{#var#} dispatched via {#var#}. AWB: {#var#}. Live tracking: {#var#}. - AYURST',
    expectedVariables: ['orderNumber', 'courier', 'awb', 'trackUrl'],
  },

  // 4. Regulatory Consultation Case Stage Progression
  REGULATORY_CASE_STAGE: {
    templateId: '1407161234567890126',
    header: 'AYURST',
    category: 'SERVICE_IMPLICIT',
    pattern: 'AyurSetu Case #{#var#} transitioned to stage: {#var#}. View consultant scrutiny at {#var#}. - AYURST',
    expectedVariables: ['caseId', 'stage', 'portalUrl'],
  },
};

/**
 * Validates and interpolates DLT template variables into the approved statutory SMS text.
 */
export function interpolateDltTemplate(
  templateId: string,
  variables: Record<string, string | number>,
): { header: string; messageText: string; dltTeId: string } {
  const template = Object.values(DLT_TEMPLATES).find((t) => t.templateId === templateId);

  if (!template) {
    throw new Error(
      `DLT Validation Error: Template ID "${templateId}" is not registered on Indian DLT portal`,
    );
  }

  let message = template.pattern;

  // Replace each {#var#} with matching expected variable in sequential order
  for (const varName of template.expectedVariables) {
    const value = variables[varName];
    if (value === undefined || value === null) {
      throw new Error(
        `DLT Validation Error: Missing required template variable "${varName}" for DLT Template ${templateId}`,
      );
    }
    message = message.replace('{#var#}', String(value));
  }

  // Ensure no un-replaced placeholders remain
  if (message.includes('{#var#}')) {
    throw new Error(
      `DLT Validation Error: Incomplete variable mapping for DLT Template ${templateId}`,
    );
  }

  return {
    header: template.header,
    messageText: message,
    dltTeId: template.templateId,
  };
}

