// GSTIN: 2 digits state code, 10 chars PAN, 1 char entity number, 1 char Z, 1 check digit
export const GSTIN_REGEX =
  /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

// AYUSH license formats vary by state, e.g., GA/1234 or AYUSH-MH-1234
export const AYUSH_LICENSE_REGEX = /^[A-Z0-9/-]{5,30}$/i;

export function isValidGSTIN(gstin: string): boolean {
  return GSTIN_REGEX.test(gstin);
}

export function isValidAyushLicense(license: string): boolean {
  return AYUSH_LICENSE_REGEX.test(license);
}
