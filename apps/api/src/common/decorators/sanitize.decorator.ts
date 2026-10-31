// AyurSetu Property-Level Sanitization Decorators
// Standard: class-transformer integration for automated property trimming and XSS removal.

import { Transform } from 'class-transformer';
import { stripHtmlAndXss } from '../pipes/sanitize.pipe';

/**
 * Trims leading and trailing whitespace from string properties.
 */
export function Trim() {
  return Transform(({ value }) => {
    if (typeof value === 'string') {
      return value.trim();
    }
    return value;
  });
}

/**
 * Strips script tags, HTML injection, and XSS attack vectors from string properties.
 */
export function Sanitize() {
  return Transform(({ value }) => {
    if (typeof value === 'string') {
      return stripHtmlAndXss(value);
    }
    return value;
  });
}

