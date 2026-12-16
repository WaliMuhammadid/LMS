import express from 'express';
import helmet from 'helmet';
import {
  BillingService,
  challanProofSchema,
  demoLeadSchema,
  paymentWebhookSchema,
  signupSchema,
} from './billing.service';
import { PrismaClient } from './generated/billing-client';

const app = express();
app.use(helmet());
app.use(
  express.json({
    verify: (req, _res, buf) => {
      (req as express.Request & { rawBody?: string }).rawBody = buf.toString('utf8');
    },
  }),
);

const prisma = new PrismaClient();
const billing = new BillingService(prisma);

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'billing-api' });
});

app.get('/api/v1/plans', async (_req, res) => {
  const plans = await billing.listPlans();
  res.json({ success: true, data: plans });
});

app.get('/api/v1/settings/bank-challan', async (_req, res) => {
  const data = await billing.getBankChallanSettings();
  res.json({ success: true, data });
});

app.get('/api/v1/tenants/check-slug', async (req, res) => {
  const slug = String(req.query.slug ?? '').trim().toLowerCase();
  if (!/^[a-z0-9-]{3,50}$/.test(slug)) {
    res.status(400).json({ success: false, code: 'INVALID_SLUG' });
    return;
  }
  const data = await billing.checkSlugAvailable(slug);
  res.json({ success: true, data });
});

app.post('/api/v1/leads/demo', async (req, res) => {
  const parsed = demoLeadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR', details: parsed.error.flatten() });
    return;
  }
  const data = await billing.submitDemoLead(parsed.data);
  res.status(201).json({ success: true, data });
});

app.post('/api/v1/signup', async (req, res) => {
  const parsed = signupSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR', details: parsed.error.flatten() });
    return;
  }
  try {
    const data = await billing.signup(parsed.data);
    res.status(201).json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'SIGNUP_FAILED';
    res.status(400).json({ success: false, code });
  }
});

app.post('/api/v1/checkout/:subscriptionId/challan', async (req, res) => {
  const parsed = challanProofSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR', details: parsed.error.flatten() });
    return;
  }
  try {
    const data = await billing.submitChallanProof(req.params.subscriptionId, parsed.data);
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'CHALLAN_FAILED';
    res.status(400).json({ success: false, code });
  }
});

app.post('/api/v1/webhooks/payment', async (req, res) => {
  const parsed = paymentWebhookSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR' });
    return;
  }
  const rawBody = (req as express.Request & { rawBody?: string }).rawBody ?? JSON.stringify(req.body);
  const timestamp = String(req.headers['x-timestamp'] ?? '');
  const signature = String(req.headers['x-signature'] ?? '');
  try {
    const data = await billing.handlePaymentWebhook({
      rawBody,
      timestamp,
      signature,
      payload: parsed.data,
    });
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'WEBHOOK_FAILED';
    res.status(code === 'INVALID_WEBHOOK_SIGNATURE' ? 401 : 400).json({ success: false, code });
  }
});

app.get('/api/v1/checkout/:subscriptionId/status', async (req, res) => {
  try {
    const data = await billing.getCheckoutStatus(req.params.subscriptionId);
    res.json({ success: true, data });
  } catch {
    res.status(404).json({ success: false, code: 'SUBSCRIPTION_NOT_FOUND' });
  }
});

const port = Number(process.env.BILLING_API_PORT ?? 3002);
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Billing API listening on http://localhost:${port}`);
  });
}

export { app };
