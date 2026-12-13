import { createHmac, timingSafeEqual } from 'node:crypto';

export interface SignedHeaders {
  timestamp: string;
  signature: string;
}

/**
 * Signs a raw request payload using HMAC-SHA256 with a timestamp prefix
 * to bind signature validity to a bounded replay window.
 */
export function signHmacPayload(
  secret: string,
  rawBody: string,
  timestampSec: number = Math.floor(Date.now() / 1000),
): SignedHeaders {
  const timestamp = String(timestampSec);
  const signature = createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`)
    .digest('hex');
  return { timestamp, signature };
}

/**
 * Verifies an HMAC-SHA256 signature in constant time and rejects timestamps
 * outside the allowed clock skew window (default 300 seconds).
 */
export function verifyHmacSignature(params: {
  secret: string;
  rawBody: string;
  timestamp: string;
  signature: string;
  maxSkewSeconds?: number;
  nowSeconds?: number;
}): boolean {
  const {
    secret,
    rawBody,
    timestamp,
    signature,
    maxSkewSeconds = 300,
    nowSeconds = Math.floor(Date.now() / 1000),
  } = params;

  const parsedTs = Number(timestamp);
  if (!Number.isFinite(parsedTs) || Math.abs(nowSeconds - parsedTs) > maxSkewSeconds) {
    return false;
  }

  const expected = createHmac('sha256', secret)
    .update(`${timestamp}.${rawBody}`)
    .digest('hex');

  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expBuf.length) {
    return false;
  }
  return timingSafeEqual(sigBuf, expBuf);
}
