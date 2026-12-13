import { describe, expect, it } from 'vitest';
import {
  dictionaries,
  getContrastRatio,
  getDirection,
  meetsWcagAA,
  passwordPolicySchema,
  provisionTenantSchema,
} from './index.js';
import { decryptField, encryptField, signHmacPayload, verifyHmacSignature } from './server.js';

describe('HMAC signing and replay protection', () => {
  const secret = 'test-hmac-secret-32-chars-minimum';
  const payload = JSON.stringify({ subscriptionId: 'sub-1', slug: 'crescent' });

  it('accepts a valid signature within timestamp skew window', () => {
    const now = 1700000000;
    const { timestamp, signature } = signHmacPayload(secret, payload, now);
    expect(
      verifyHmacSignature({ secret, rawBody: payload, timestamp, signature, nowSeconds: now + 60 }),
    ).toBe(true);
  });

  it('rejects expired timestamps and tampered payloads', () => {
    const now = 1700000000;
    const { timestamp, signature } = signHmacPayload(secret, payload, now);
    expect(
      verifyHmacSignature({ secret, rawBody: payload, timestamp, signature, nowSeconds: now + 400 }),
    ).toBe(false);
    expect(
      verifyHmacSignature({ secret, rawBody: payload + ' ', timestamp, signature, nowSeconds: now }),
    ).toBe(false);
  });
});

describe('AES-256-GCM field encryption', () => {
  const key = '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef';

  it('round-trips secrets securely', () => {
    const cipher = encryptField('JBSWY3DPEHPK3PXP', key);
    expect(cipher.split(':')).toHaveLength(3);
    expect(decryptField(cipher, key)).toBe('JBSWY3DPEHPK3PXP');
  });
});

describe('WCAG 2.1 AA contrast and dark mode tokens', () => {
  it('ensures light and dark secondary text meet >= 4.5:1 AA contrast', () => {
    // Light mode secondary (#475569) on white (#FFFFFF) and Slate-50 (#F8FAFC)
    expect(meetsWcagAA('#475569', '#FFFFFF')).toBe(true);
    expect(meetsWcagAA('#475569', '#F8FAFC')).toBe(true);

    // Dark mode primary (#F8FAFC) and secondary (#94A3B8 / #CBD5E1) on #0F172A & #1E293B
    expect(meetsWcagAA('#F8FAFC', '#0F172A')).toBe(true);
    expect(meetsWcagAA('#94A3B8', '#0F172A')).toBe(true);
    expect(meetsWcagAA('#94A3B8', '#1E293B')).toBe(true);
    expect(getContrastRatio('#94A3B8', '#1E293B')).toBeGreaterThanOrEqual(4.5);
    expect(meetsWcagAA('#CBD5E1', '#1E293B')).toBe(true);
  });
});

describe('Bilingual EN/UR parity & schemas', () => {
  it('has identical translation keys in English and Urdu', () => {
    const enSections = Object.keys(dictionaries.en).sort();
    const urSections = Object.keys(dictionaries.ur).sort();
    expect(urSections).toEqual(enSections);
    for (const section of enSections) {
      const enKeys = Object.keys((dictionaries.en as Record<string, object>)[section]).sort();
      const urKeys = Object.keys((dictionaries.ur as Record<string, object>)[section]).sort();
      expect(urKeys).toEqual(enKeys);
    }
    expect(getDirection('en')).toBe('ltr');
    expect(getDirection('ur')).toBe('rtl');
  });

  it('enforces strong password policy and valid provisioning payload', () => {
    expect(passwordPolicySchema.safeParse('weak').success).toBe(false);
    expect(passwordPolicySchema.safeParse('StrongPass123!').success).toBe(true);
    const validProvision = provisionTenantSchema.safeParse({
      subscriptionId: '11111111-1111-4111-8111-111111111111',
      institutionName: 'Crescent Grammar School',
      slug: 'crescent-grammar',
      admin: { fullName: 'Tariq Mahmood', email: 'tariq@crescent.edu.pk' },
      plan: {
        planCode: 'GROWTH',
        maxStudents: 1200,
        maxTeachers: 100,
        maxStorageBytes: 107374182400,
      },
    });
    expect(validProvision.success).toBe(true);
  });
});
