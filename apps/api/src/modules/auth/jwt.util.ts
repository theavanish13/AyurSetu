// AyurSetu minimal HS256 JWT signer/verifier built on node:crypto.

import * as crypto from 'crypto';

export interface AccessTokenPayload {
  sub: string;
  email: string;
  role: string;
  sid: string;
  typ: 'access';
  iat: number;
  exp: number;
}

const b64url = (input: Buffer | string) =>
  Buffer.from(input).toString('base64').replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');

const fromB64url = (input: string) =>
  Buffer.from(input.replace(/-/g, '+').replace(/_/g, '/'), 'base64');

/** Parses durations such as "15m", "7d", "3600" (seconds) into seconds. */
export function parseDurationSeconds(value: string, fallbackSeconds: number): number {
  const match = /^(\d+)\s*([smhd]?)$/.exec(String(value).trim());
  if (!match) return fallbackSeconds;
  const n = Number(match[1]);
  const unit = match[2] || 's';
  return n * { s: 1, m: 60, h: 3600, d: 86400 }[unit as 's' | 'm' | 'h' | 'd'];
}

export function signJwt(payload: Omit<AccessTokenPayload, 'iat' | 'exp'>, secret: string, ttlSeconds: number): string {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const body = b64url(JSON.stringify({ ...payload, iat: now, exp: now + ttlSeconds }));
  const signature = b64url(crypto.createHmac('sha256', secret).update(`${header}.${body}`).digest());
  return `${header}.${body}.${signature}`;
}

/** Returns the payload when the signature and expiry are valid, otherwise null. */
export function verifyJwt(token: string, secret: string): AccessTokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, body, signature] = parts;

  try {
    const { alg } = JSON.parse(fromB64url(header).toString('utf8'));
    if (alg !== 'HS256') return null;

    const expected = crypto.createHmac('sha256', secret).update(`${header}.${body}`).digest();
    const actual = fromB64url(signature);
    if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return null;

    const payload = JSON.parse(fromB64url(body).toString('utf8')) as AccessTokenPayload;
    if (payload.typ !== 'access' || typeof payload.exp !== 'number') return null;
    if (payload.exp <= Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

export const sha256Hex = (value: string) => crypto.createHash('sha256').update(value).digest('hex');
