// Normalisation helpers so the same person is found whether they type an email,
// "+91 98765 43210", "9876543210" or "919876543210".

export const isEmailIdentifier = (value: string) => value.includes('@');

/** Canonical Indian mobile format: +91XXXXXXXXXX. Non-Indian numbers keep a leading + and digits only. */
export function normalizePhone(value: string): string {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return `+${digits}`;
  return `+${digits}`;
}

/** Stored phone formats that may predate normalisation. */
export function phoneLookupVariants(value: string): string[] {
  const canonical = normalizePhone(value);
  const last10 = canonical.slice(-10);
  return Array.from(
    new Set([canonical, last10, `91${last10}`, `+91 ${last10}`, `+91 ${last10.slice(0, 5)} ${last10.slice(5)}`, value.trim()]),
  );
}

/** Key used for OTPs and login throttling. */
export function normalizeIdentifier(value: string): string {
  const trimmed = value.trim();
  return isEmailIdentifier(trimmed) ? trimmed.toLowerCase() : normalizePhone(trimmed);
}
