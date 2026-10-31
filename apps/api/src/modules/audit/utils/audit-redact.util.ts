// AyurSetu Audit Redaction & Sanitization Utility (AYU-BE-010-05)
// Standard: Deep recursive redaction of credentials, payment instruments, and sensitive PII.

const SENSITIVE_KEY_PATTERNS = [
  /password/i,
  /passcode/i,
  /secret/i,
  /token/i,
  /hash/i,
  /authorization/i,
  /cookie/i,
  /credit[-_]?card/i,
  /card[-_]?number/i,
  /cvv/i,
  /cvc/i,
  /pin/i,
  /private[-_]?key/i,
  /session[-_]?token/i,
];

/**
 * Deeply sanitizes state objects, redacting passwords, secrets, card numbers, and masking PII.
 */
export function redactAuditPayload<T>(data: T): T {
  if (data === null || data === undefined) {
    return data;
  }

  if (typeof data !== 'object') {
    return data;
  }

  if (Array.isArray(data)) {
    return data.map((item) => redactAuditPayload(item)) as unknown as T;
  }

  const result: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(data as Record<string, unknown>)) {
    // Special masking for Indian statutory identifiers
    if (key.toLowerCase() === 'pannumber' && typeof value === 'string' && value.length === 10) {
      result[key] = `${value.substring(0, 5)}****${value.substring(9)}`;
      continue;
    }

    if (key.toLowerCase() === 'aadhaarnumber' && typeof value === 'string' && value.length === 12) {
      result[key] = `********${value.substring(8)}`;
      continue;
    }

    // Recursive traversal for nested objects and arrays
    if (typeof value === 'object' && value !== null) {
      result[key] = redactAuditPayload(value);
      continue;
    }

    // Check if key matches sensitive key pattern for primitive values
    const isSensitive = SENSITIVE_KEY_PATTERNS.some((pattern) => pattern.test(key));

    if (isSensitive) {
      result[key] = '[REDACTED]';
      continue;
    }

    result[key] = value;
  }

  return result as T;
}
