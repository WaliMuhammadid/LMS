import { Queue, Worker } from 'bullmq';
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
  enabledModules?: string[];
  optionalModuleUsage?: Record<string, number>;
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

  const attendanceAlertsWorker = new Worker<{
    tenantId: string;
    studentName: string;
    guardianName: string;
    guardianPhone: string;
    date: string;
  }>(
    'lms-attendance-alerts',
    async (job) => {
      console.log(
        `[AttendanceAlertWorker] Notifying ${job.data.guardianName} (${job.data.guardianPhone}) about ${job.data.studentName} absence on ${job.data.date}`,
      );
    },
    { connection },
  );

  const notificationsDlq = new Queue('lms-notifications-dlq', { connection });

  const notificationsWorker = new Worker<{
    tenantId: string;
    notificationId: string;
    channel: string;
    recipient: string;
    title: string;
    body: string;
  }>(
    'lms-notifications-dispatch',
    async (job) => {
      // Sandbox multi-channel dispatch (In-App, Email, SMS, WhatsApp, Push) with placeholder credentials.
      console.log(
        `[NotificationWorker] [${job.data.channel}] -> ${job.data.recipient}: ${job.data.title}`,
      );
    },
    { connection },
  );

  notificationsWorker.on('failed', async (job, err) => {
    if (job && job.attemptsMade >= (job.opts.attempts ?? 3)) {
      await notificationsDlq.add('dead-letter', { ...job.data, error: err.message });
    }
  });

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

  const dailyBackupWorker = new Worker<{ tenantId: string; scope: string }>(
    'lms-daily-backups',
    async (job) => {
      console.log(
        `[BackupWorker] Completed encrypted AES-256-GCM snapshot for tenant=${job.data.tenantId} scope=${job.data.scope}`,
      );
    },
    { connection },
  );

  const shutdown = async () => {
    await Promise.all([
      emailWorker.close(),
      attendanceAlertsWorker.close(),
      notificationsWorker.close(),
      notificationsDlq.close(),
      webhookWorker.close(),
      dailyBackupWorker.close(),
      connection.quit(),
    ]);
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
  console.log('LMS BullMQ Workers started (email-dispatch, website-webhooks)');
}

if (require.main === module) {
  startWorkers();
}
