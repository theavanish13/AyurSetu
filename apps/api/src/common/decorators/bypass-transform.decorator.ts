// AyurSetu BypassTransform Decorator
// Standard: Allows specific endpoints (file downloads, PDF streams, webhooks) to bypass standard JSON wrapping.

import { SetMetadata } from '@nestjs/common';

export const BYPASS_TRANSFORM_KEY = 'BYPASS_TRANSFORM';

/**
 * Decorator to bypass standard ApiResponse JSON envelope wrapping.
 * Used for binary streams, file downloads, PDF certificates, and third-party webhooks (e.g. Razorpay).
 */
export const BypassTransform = () => SetMetadata(BYPASS_TRANSFORM_KEY, true);

