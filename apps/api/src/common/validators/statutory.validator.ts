// AyurSetu Indian Statutory Identifiers Validation Suite
// Standard: class-validator custom constraints for PAN, GSTIN, AYUSH licenses, FSSAI, and drug batch numbers.

import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

// -----------------------------------------------------------------------------
// 1. Permanent Account Number (PAN) Validator
// -----------------------------------------------------------------------------
// Format: 5 uppercase letters, 4 digits, 1 uppercase letter (e.g., ABCPE1234F)
export const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

@ValidatorConstraint({ name: 'isPan', async: false })
export class IsPanConstraint implements ValidatorConstraintInterface {
  validate(value: any): boolean {
    if (typeof value !== 'string') return false;
    return PAN_REGEX.test(value.toUpperCase().trim());
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} must be a valid 10-character Indian Permanent Account Number (PAN)`;
  }
}

export function IsPan(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsPanConstraint,
    });
  };
}

// -----------------------------------------------------------------------------
// 2. Goods and Services Tax Identification Number (GSTIN) Validator
// -----------------------------------------------------------------------------
// Format: 2-digit State Code (01-37, 97) + 10-char PAN + 1-digit entity code (1-9, A-Z) + 'Z' + 1 checksum char
export const GSTIN_REGEX =
  /^(0[1-9]|[1-2][0-9]|3[0-7]|97)[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

@ValidatorConstraint({ name: 'isGstin', async: false })
export class IsGstinConstraint implements ValidatorConstraintInterface {
  validate(value: any): boolean {
    if (typeof value !== 'string') return false;
    const cleanGstin = value.toUpperCase().trim();
    if (!GSTIN_REGEX.test(cleanGstin)) return false;

    // Verify embedded PAN segment matches PAN specification
    const embeddedPan = cleanGstin.substring(2, 12);
    return PAN_REGEX.test(embeddedPan);
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} must be a valid 15-character Indian Goods and Services Tax Identification Number (GSTIN)`;
  }
}

export function IsGstin(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsGstinConstraint,
    });
  };
}

// -----------------------------------------------------------------------------
// 3. AYUSH Drug Manufacturing & Wholesale License Validator
// -----------------------------------------------------------------------------
// Formats governed by Drugs & Cosmetics Act Rule 153/158B:
// e.g., AYUSH-MH-1234, GA/1234, DL-123-AYU, HP-AYU-2024-0012
export const AYUSH_LICENSE_REGEX =
  /^[A-Z]{2,4}[/-]?(?:AYU|ISM|HOM|UN)?[/-]?[A-Z0-9/-]{3,24}$/i;

@ValidatorConstraint({ name: 'isAyushLicense', async: false })
export class IsAyushLicenseConstraint implements ValidatorConstraintInterface {
  validate(value: any): boolean {
    if (typeof value !== 'string') return false;
    const clean = value.trim();
    if (clean.length < 5 || clean.length > 32) return false;
    return AYUSH_LICENSE_REGEX.test(clean);
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} must be a valid AYUSH state drug manufacturing or wholesale license number`;
  }
}

export function IsAyushLicense(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsAyushLicenseConstraint,
    });
  };
}

// -----------------------------------------------------------------------------
// 4. Food Safety and Standards Authority of India (FSSAI) License Validator
// -----------------------------------------------------------------------------
// Format: Exactly 14 digits (1st digit 1 or 2: central/state license)
export const FSSAI_REGEX = /^[12][0-9]{13}$/;

@ValidatorConstraint({ name: 'isFssaiLicense', async: false })
export class IsFssaiLicenseConstraint implements ValidatorConstraintInterface {
  validate(value: any): boolean {
    if (typeof value !== 'string') return false;
    return FSSAI_REGEX.test(value.trim());
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} must be a valid 14-digit FSSAI license or registration number`;
  }
}

export function IsFssaiLicense(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsFssaiLicenseConstraint,
    });
  };
}

// -----------------------------------------------------------------------------
// 5. Pharmaceutical Batch Number Validator (Rule 161 Compliance)
// -----------------------------------------------------------------------------
// Rule 161 of Drugs & Cosmetics Rules requires distinct batch numbers
// Alphanumeric with optional hyphens/slashes, 3 to 20 characters
export const DRUG_BATCH_REGEX = /^[A-Z0-9][A-Z0-9/-]{1,18}[A-Z0-9]$/i;

@ValidatorConstraint({ name: 'isDrugBatchNumber', async: false })
export class IsDrugBatchNumberConstraint
  implements ValidatorConstraintInterface
{
  validate(value: any): boolean {
    if (typeof value !== 'string') return false;
    const clean = value.trim();
    return DRUG_BATCH_REGEX.test(clean);
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} must be a valid Rule 161 compliant pharmaceutical batch number (alphanumeric, 3-20 chars)`;
  }
}

export function IsDrugBatchNumber(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsDrugBatchNumberConstraint,
    });
  };
}

// -----------------------------------------------------------------------------
// 6. Indian Postal Index Number (PIN Code) Validator
// -----------------------------------------------------------------------------
// Format: 6 digits, first digit 1-8 (9 is reserved for army postal)
export const PINCODE_REGEX = /^[1-8][0-9]{5}$/;

@ValidatorConstraint({ name: 'isPincode', async: false })
export class IsPincodeConstraint implements ValidatorConstraintInterface {
  validate(value: any): boolean {
    if (typeof value !== 'string' && typeof value !== 'number') return false;
    return PINCODE_REGEX.test(String(value).trim());
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} must be a valid 6-digit Indian PIN code (100000 - 899999)`;
  }
}

export function IsPincode(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsPincodeConstraint,
    });
  };
}

