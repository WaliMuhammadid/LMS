import { Worker } from 'bullmq';
import Redis from 'ioredis';
import { signHmacPayload } from '@lms/shared/server';

export interface EmailDispatchPayload {
  to: string;
  subject: string;
  template: 'SET_PASSWORD' | 'LOGIN_OTP' | 'RESET_PASSWORD';
  variables: Record<string, string>;
}

export interface UsageWebhookPayload {
  tenantId: string;
  subscriptionId: string;
  studentsCount: number;
  teachersCount: number;
  storageBytes: number;
}

/**
 * Formats an outbound signed webhook request for the Marketing & Subscription Website.
 */
export function buildSignedWebhookRequest(payload: UsageWebhookPayload, hmacSecret: string) {
  const rawBody = JSON.stringify({ event: 'tenant.usage.reported', data: payload });
  const { timestamp, signature } = signHmacPayload(hmacSecret, rawBody);
  return {
    rawBody,
    headers: {
      'Content-Type': 'application/json',
      'X-Timestamp': timestamp,
      'X-Signature': signature,
    },
  };
}

function startWorkers() {
  const redisUrl = process.env.REDIS_URL ?? 'redis://localhost:6379';
  const hmacSecret = process.env.INTERNAL_HMAC_SECRET ?? 'dev-hmac-secret-lms-website-shared';
  const webhookUrl = process.env.WEBSITE_WEBHOOK_URL ?? 'http://localhost:3002/api/v1/webhooks/lms-events';

  const connection = new Redis(redisUrl, { maxRetriesPerRequest: null });

  const emailWorker = new Worker<EmailDispatchPayload>(
    'lms-email-dispatch',
    async (job) => {
      // Lean launch: logs email payload in console mode; Resend/SES adapter plugs in here.
      console.log(`[EmailWorker] Dispatching ${job.data.template} to ${job.data.to}`);
    },
    { connection },
  );

  const webhookWorker = new Worker<UsageWebhookPayload>(
    'lms-website-webhooks',
    async (job) => {
      const req = buildSignedWebhookRequest(job.data, hmacSecret);
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: req.headers,
        body: req.rawBody,
      });
      if (!res.ok) {
        throw new Error(`Webhook delivery failed with status ${res.status}`);
      }
    },
    { connection },
  );

  const shutdown = async () => {
    await Promise.all([emailWorker.close(), webhookWorker.close(), connection.quit()]);
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
  console.log('LMS BullMQ Workers started (email-dispatch, website-webhooks)');
}

if (require.main === module) {
  startWorkers();
}
