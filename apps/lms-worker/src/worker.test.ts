import { describe, expect, it } from 'vitest';
import { verifyHmacSignature } from '@lms/shared/server';
import { buildSignedWebhookRequest } from './main';

describe('lms-worker signed webhook builder', () => {
  it('signs tenant.usage.reported payloads with valid HMAC headers', () => {
    const secret = 'worker-test-secret';
    const { rawBody, headers } = buildSignedWebhookRequest(
      {
        tenantId: 'ten-1',
        subscriptionId: 'sub-1',
        studentsCount: 864,
        teachersCount: 68,
        storageBytes: 36507222016,
      },
      secret,
    );

    expect(
      verifyHmacSignature({
        secret,
        rawBody,
        timestamp: headers['X-Timestamp'],
        signature: headers['X-Signature'],
      }),
    ).toBe(true);
  });
});
