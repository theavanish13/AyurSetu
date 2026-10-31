// AyurSetu Audit Redaction Spec (AYU-BE-010-05)

import { redactAuditPayload } from '../utils/audit-redact.util';

describe('Audit Redaction Engine (AYU-BE-010-05)', () => {
  it('redacts sensitive credentials (passwords, tokens, secrets, hashes)', () => {
    const raw = {
      username: 'ayush_admin',
      password: 'SuperSecretPassword123!',
      passwordHash: '$2b$10$abcdefghijklmnopqrstuvwxyz123456',
      refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      twoFactorSecret: 'JBSWY3DPEHPK3PXP',
      sessionToken: 'sess_12345',
    };

    const sanitized = redactAuditPayload(raw);

    expect(sanitized.password).toBe('[REDACTED]');
    expect(sanitized.passwordHash).toBe('[REDACTED]');
    expect(sanitized.refreshToken).toBe('[REDACTED]');
    expect(sanitized.twoFactorSecret).toBe('[REDACTED]');
    expect(sanitized.sessionToken).toBe('[REDACTED]');
    expect(sanitized.username).toBe('ayush_admin');
  });

  it('redacts payment instruments (card numbers, cvv, pin)', () => {
    const raw = {
      orderId: 'ORD-101',
      cardNumber: '4532123456789012',
      cvv: '123',
      pin: '4321',
    };

    const sanitized = redactAuditPayload(raw);

    expect(sanitized.cardNumber).toBe('[REDACTED]');
    expect(sanitized.cvv).toBe('[REDACTED]');
    expect(sanitized.pin).toBe('[REDACTED]');
    expect(sanitized.orderId).toBe('ORD-101');
  });

  it('partially masks Indian statutory identifiers (PAN, Aadhaar)', () => {
    const raw = {
      panNumber: 'ABCDE1234F',
      aadhaarNumber: '123456789012',
    };

    const sanitized = redactAuditPayload(raw);

    expect(sanitized.panNumber).toBe('ABCDE****F');
    expect(sanitized.aadhaarNumber).toBe('********9012');
  });

  it('deeply redacts nested objects and arrays recursively', () => {
    const raw = {
      user: {
        profile: {
          password: 'secretPassword',
          address: {
            city: 'Varanasi',
            state: 'Uttar Pradesh',
          },
        },
      },
      tokens: [
        { type: 'access', token: 'tok_abc' },
        { type: 'refresh', secret: 'sec_xyz' },
      ],
    };

    const sanitized = redactAuditPayload(raw);

    expect(sanitized.user.profile.password).toBe('[REDACTED]');
    expect(sanitized.user.profile.address.city).toBe('Varanasi');
    expect(sanitized.tokens[0].token).toBe('[REDACTED]');
    expect(sanitized.tokens[1].secret).toBe('[REDACTED]');
  });
});

