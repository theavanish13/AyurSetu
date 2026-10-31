// AyurSetu Background Queue Constants & Tokens (AYU-BE-008)
// Standard: BullMQ queue identifiers, statutory job names, and prioritization hierarchy.

export const QUEUES = {
  NOTIFICATIONS: 'ayu-notifications',
  DOC_PROCESSING: 'ayu-doc-processing',
  LICENSE_EXPIRY: 'ayu-license-expiry',
  PAYMENT_RECON: 'ayu-payment-recon',
  ORDER_TRACKING: 'ayu-order-tracking',
  DEAD_LETTER: 'ayu-dlq',
} as const;

export type QueueName = (typeof QUEUES)[keyof typeof QUEUES];

export const JOBS = {
  // Notification Jobs
  SEND_TRANSACTIONAL_EMAIL: 'send-transactional-email',
  SEND_SMS_OTP: 'send-sms-otp',
  SEND_WHATSAPP_UPDATE: 'send-whatsapp-update',

  // Document Processing Jobs
  PROCESS_DOCUMENT: 'process-document',
  VERIFY_DOCUMENT_HASH: 'verify-document-hash',
  VIRUS_SCAN: 'virus-scan',

  // Statutory Compliance & License Expiry Jobs
  SCAN_LICENSE_EXPIRY: 'scan-license-expiry',
  AUDIT_RULE_158B_COMPLIANCE: 'audit-rule-158b-compliance',

  // Payment & Escrow Reconciliation Jobs
  RECONCILE_PAYMENTS: 'reconcile-payments',
  RECONCILE_ESCROW_HOLDS: 'reconcile-escrow-holds',
  RELEASE_CART_RESERVATIONS: 'release-cart-reservations',

  // Logistics & Order Tracking Jobs
  POLL_ORDER_TRACKING: 'poll-order-tracking',

  // Dead Letter Poison Jobs
  DEAD_LETTER_ENTRY: 'dead-letter-entry',
} as const;

export type JobName = (typeof JOBS)[keyof typeof JOBS];

export enum JobPriority {
  CRITICAL = 1, // OTP, Payment authorization, Expiry day T-0 enforcement
  HIGH = 2,     // Statutory T-30/T-15 alerts, Order placed, Document verification
  NORMAL = 3,   // Standard transactional notifications, Cart reservation cleanup
  LOW = 4,      // Marketing summaries, telemetry digests
}

export const QUEUE_CONCURRENCY = {
  [QUEUES.NOTIFICATIONS]: 10,
  [QUEUES.DOC_PROCESSING]: 4,
  [QUEUES.LICENSE_EXPIRY]: 2,
  [QUEUES.PAYMENT_RECON]: 5,
  [QUEUES.ORDER_TRACKING]: 10,
  [QUEUES.DEAD_LETTER]: 1,
} as const;

export const DEFAULT_RETRY_CONFIG = {
  attempts: 5,
  backoff: {
    type: 'exponential',
    delay: 2000, // 2s -> 4s -> 8s -> 16s -> 32s
  },
  removeOnComplete: {
    count: 1000,
    age: 86400, // 24 hours
  },
  removeOnFail: false, // Retain failed jobs for inspection and DLQ routing
} as const;

