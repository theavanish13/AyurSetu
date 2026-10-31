// AyurSetu XSS & HTML Injection Sanitization Engine
// Standard: Recursively strips XSS attack vectors, script tags, event handlers, and raw HTML from incoming payloads.

import { PipeTransform, Injectable, ArgumentMetadata } from '@nestjs/common';

/**
 * Strips script tags, iframe, object, embed, inline event handlers, javascript: URIs,
 * and raw HTML markup from a string while retaining textual content.
 */
export function stripHtmlAndXss(input: string): string {
  if (typeof input !== 'string') return input;

  let sanitized = input;

  // 1. Remove dangerous wrapper blocks including inner content
  sanitized = sanitized.replace(
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    '',
  );
  sanitized = sanitized.replace(
    /<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi,
    '',
  );
  sanitized = sanitized.replace(
    /<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi,
    '',
  );
  sanitized = sanitized.replace(
    /<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi,
    '',
  );
  sanitized = sanitized.replace(
    /<embed\b[^<]*(?:(?!<\/embed>)<[^<]*)*<\/embed>/gi,
    '',
  );

  // 2. Strip inline event handlers (e.g. onerror=, onload=, onclick=)
  sanitized = sanitized.replace(/\bon[a-z]+\s*=\s*(?:'[^']*'|"[^"]*"|[^\s>]+)/gi, '');

  // 3. Strip pseudo-protocol execution schemes (javascript:, vbscript:, data:text/html)
  sanitized = sanitized.replace(/(?:javascript|vbscript|data):[^\s"'>]+/gi, '');

  // 4. Strip remaining HTML tags
  sanitized = sanitized.replace(/<[^>]+>/g, '');

  // 5. Normalize multiple whitespace and trim
  return sanitized.replace(/\s{2,}/g, ' ').trim();
}

/**
 * Recursively traverses an arbitrary data structure (string, array, object)
 * and sanitizes all string values.
 */
export function recursivelySanitize<T>(value: T): T {
  if (value === null || value === undefined) {
    return value;
  }

  if (typeof value === 'string') {
    return stripHtmlAndXss(value) as unknown as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => recursivelySanitize(item)) as unknown as T;
  }

  if (typeof value === 'object' && !(value instanceof Date)) {
    const sanitizedObj: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(value)) {
      sanitizedObj[key] = recursivelySanitize(val);
    }
    return sanitizedObj as T;
  }

  return value;
}

@Injectable()
export class SanitizePipe implements PipeTransform {
  transform(value: any, _metadata: ArgumentMetadata) {
    return recursivelySanitize(value);
  }
}

