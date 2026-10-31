// AyurSetu Global Validation Pipe Configuration
// Standard: Strict payload validation, rogue property rejection, and structured error formatting.

import {
  ValidationPipe,
  ValidationPipeOptions,
  BadRequestException,
  ValidationError,
} from '@nestjs/common';

export interface FormattedFieldError {
  field: string;
  constraints: Record<string, string>;
  messages: string[];
}

/**
 * Recursively formats class-validator ValidationError objects into flattened field errors.
 */
export function formatValidationErrors(
  errors: ValidationError[],
  parentPath = '',
): FormattedFieldError[] {
  const result: FormattedFieldError[] = [];

  for (const err of errors) {
    const currentPath = parentPath
      ? `${parentPath}.${err.property}`
      : err.property;

    if (err.constraints) {
      result.push({
        field: currentPath,
        constraints: err.constraints,
        messages: Object.values(err.constraints),
      });
    }

    if (err.children && err.children.length > 0) {
      result.push(...formatValidationErrors(err.children, currentPath));
    }
  }

  return result;
}

/**
 * Creates a pre-configured NestJS ValidationPipe enforcing production security standards.
 */
export function createGlobalValidationPipe(
  customOptions?: ValidationPipeOptions,
): ValidationPipe {
  return new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
    transformOptions: {
      enableImplicitConversion: true,
    },
    validationError: {
      target: false,
      value: false,
    },
    exceptionFactory: (validationErrors: ValidationError[] = []) => {
      const fieldErrors = formatValidationErrors(validationErrors);
      const messages = fieldErrors.flatMap((f) => f.messages);

      return new BadRequestException({
        statusCode: 400,
        error: 'Bad Request',
        message: messages,
        details: fieldErrors,
      });
    },
    ...customOptions,
  });
}

