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
import {
  PortalAdminService,
  customerChangePlanSchema,
  customerOtpRequestSchema,
  customerOtpVerifySchema,
  lmsUsageWebhookSchema,
  superAdminChallanReviewSchema,
  superAdminCompleteSetupSchema,
  superAdminLifecycleSchema,
  superAdminLoginSchema,
  superAdminPlanUpdateSchema,
  superAdminVerify2faSchema,
  verifyBillingToken,
} from './portal-admin.service';

const app = express();
app.use(helmet());

const billingBuckets = new Map<string, { count: number; resetAt: number }>();
app.use((req, res, next) => {
  if (req.path === '/health') return next();
  const ip =
    (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim() ||
    req.ip ||
    'unknown';
  const isSensitive =
    req.path.includes('/auth/') || req.path === '/api/v1/signup' || req.path === '/api/v1/demo-leads';
  const limit = isSensitive ? 20 : 120;
  const key = `${isSensitive ? 'auth' : 'api'}:${ip}`;
  const now = Date.now();
  const cur = billingBuckets.get(key);
  const count = !cur || cur.resetAt <= now ? 1 : cur.count + 1;
  billingBuckets.set(key, { count, resetAt: !cur || cur.resetAt <= now ? now + 60_000 : cur.resetAt });
  res.setHeader('X-RateLimit-Limit', String(limit));
  res.setHeader('X-RateLimit-Remaining', String(Math.max(0, limit - count)));
  if (count > limit) {
    res.setHeader('Retry-After', '60');
    res.status(429).json({ success: false, code: 'RATE_LIMIT_EXCEEDED' });
    return;
  }
  next();
});

app.use(
  express.json({
    limit: '1mb',
    verify: (req, _res, buf) => {
      (req as express.Request & { rawBody?: string }).rawBody = buf.toString('utf8');
    },
  }),
);

const prisma = new PrismaClient();
const billing = new BillingService(prisma);
const portalAdmin = new PortalAdminService(prisma, billing);

function getBearerCustomer(req: express.Request): { customerId: string; email: string } | null {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) return null;
  const parsed = verifyBillingToken<{ kind: string; customerId: string; email: string; exp: number }>(
    auth.slice(7),
  );
  return parsed?.kind === 'CUSTOMER' ? parsed : null;
}

function getBearerSuperAdmin(req: express.Request): { adminId: string; email: string } | null {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) return null;
  const parsed = verifyBillingToken<{ kind: string; adminId: string; email: string; exp: number }>(
    auth.slice(7),
  );
  return parsed?.kind === 'SUPER_ADMIN' ? parsed : null;
}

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

// =============================================================================
// MILESTONE 8: LMS Usage Webhook, Customer Billing Portal, Super-Admin Console
// =============================================================================

app.post('/api/v1/webhooks/lms-usage', async (req, res) => {
  const parsed = lmsUsageWebhookSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR' });
    return;
  }
  const rawBody = (req as express.Request & { rawBody?: string }).rawBody ?? JSON.stringify(req.body);
  try {
    const data = await portalAdmin.ingestLmsUsageWebhook({
      rawBody,
      timestamp: String(req.headers['x-timestamp'] ?? ''),
      signature: String(req.headers['x-signature'] ?? ''),
      payload: parsed.data,
    });
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'WEBHOOK_FAILED';
    res.status(code === 'INVALID_WEBHOOK_SIGNATURE' ? 401 : 400).json({ success: false, code });
  }
});

app.post('/api/v1/portal/auth/request-otp', async (req, res) => {
  const parsed = customerOtpRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR' });
    return;
  }
  try {
    const data = await portalAdmin.requestCustomerOtp(parsed.data.email);
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'OTP_REQUEST_FAILED';
    res.status(code === 'OTP_RATE_LIMIT_EXCEEDED' ? 429 : 400).json({ success: false, code });
  }
});

app.post('/api/v1/portal/auth/verify-otp', async (req, res) => {
  const parsed = customerOtpVerifySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR' });
    return;
  }
  try {
    const data = await portalAdmin.verifyCustomerOtp(parsed.data.email, parsed.data.otpCode);
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'OTP_VERIFY_FAILED';
    res.status(401).json({ success: false, code });
  }
});

app.get('/api/v1/portal/subscription', async (req, res) => {
  const caller = getBearerCustomer(req);
  if (!caller) {
    res.status(401).json({ success: false, code: 'UNAUTHORIZED' });
    return;
  }
  try {
    const data = await portalAdmin.getCustomerPortalOverview(caller.customerId);
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'NOT_FOUND';
    res.status(404).json({ success: false, code });
  }
});

app.get('/api/v1/portal/invoices/:paymentId', async (req, res) => {
  const caller = getBearerCustomer(req);
  if (!caller) {
    res.status(401).json({ success: false, code: 'UNAUTHORIZED' });
    return;
  }
  try {
    const data = await portalAdmin.getCustomerInvoiceById(caller.customerId, req.params.paymentId);
    res.json({ success: true, data });
  } catch {
    res.status(403).json({ success: false, code: 'CUSTOMER_ACCESS_DENIED' });
  }
});

app.post('/api/v1/portal/subscriptions/:id/change-plan', async (req, res) => {
  const caller = getBearerCustomer(req);
  if (!caller) {
    res.status(401).json({ success: false, code: 'UNAUTHORIZED' });
    return;
  }
  const parsed = customerChangePlanSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR' });
    return;
  }
  try {
    const data = await portalAdmin.customerChangePlan(caller.customerId, req.params.id, parsed.data);
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'PLAN_CHANGE_FAILED';
    res.status(code === 'CUSTOMER_ACCESS_DENIED' ? 403 : 400).json({ success: false, code });
  }
});

app.post('/api/v1/portal/subscriptions/:id/cancel', async (req, res) => {
  const caller = getBearerCustomer(req);
  if (!caller) {
    res.status(401).json({ success: false, code: 'UNAUTHORIZED' });
    return;
  }
  try {
    const data = await portalAdmin.customerCancelSubscription(caller.customerId, req.params.id);
    res.json({ success: true, data });
  } catch {
    res.status(403).json({ success: false, code: 'CUSTOMER_ACCESS_DENIED' });
  }
});

app.post('/api/v1/portal/subscriptions/:id/reactivate', async (req, res) => {
  const caller = getBearerCustomer(req);
  if (!caller) {
    res.status(401).json({ success: false, code: 'UNAUTHORIZED' });
    return;
  }
  try {
    const data = await portalAdmin.customerReactivateSubscription(caller.customerId, req.params.id);
    res.json({ success: true, data });
  } catch {
    res.status(403).json({ success: false, code: 'CUSTOMER_ACCESS_DENIED' });
  }
});

app.post('/api/v1/super-admin/auth/login', async (req, res) => {
  const parsed = superAdminLoginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR' });
    return;
  }
  try {
    const data = await portalAdmin.superAdminLogin(parsed.data.email, parsed.data.password);
    res.json({ success: true, data });
  } catch {
    res.status(401).json({ success: false, code: 'INVALID_ADMIN_CREDENTIALS' });
  }
});

app.post('/api/v1/super-admin/auth/verify-2fa', async (req, res) => {
  const parsed = superAdminVerify2faSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR' });
    return;
  }
  try {
    const data = await portalAdmin.superAdminVerify2fa(
      parsed.data.challengeToken,
      parsed.data.totpCode,
    );
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'INVALID_TOTP_CODE';
    res.status(401).json({ success: false, code });
  }
});

app.post('/api/v1/super-admin/auth/complete-setup', async (req, res) => {
  const parsed = superAdminCompleteSetupSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR' });
    return;
  }
  try {
    const data = await portalAdmin.superAdminCompleteFirstLoginSetup(
      parsed.data.challengeToken,
      parsed.data.newPassword,
      parsed.data.totpCode,
    );
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'INVALID_SETUP_CHALLENGE';
    res.status(400).json({ success: false, code });
  }
});

app.get('/api/v1/super-admin/overview', async (req, res) => {
  const admin = getBearerSuperAdmin(req);
  if (!admin) {
    res.status(401).json({ success: false, code: 'SUPER_ADMIN_2FA_REQUIRED' });
    return;
  }
  const data = await portalAdmin.getSuperAdminOverview();
  res.json({ success: true, data });
});

app.get('/api/v1/super-admin/customers', async (req, res) => {
  const admin = getBearerSuperAdmin(req);
  if (!admin) {
    res.status(401).json({ success: false, code: 'SUPER_ADMIN_2FA_REQUIRED' });
    return;
  }
  const data = await portalAdmin.listAdminCustomers();
  res.json({ success: true, data });
});

app.get('/api/v1/super-admin/challans', async (req, res) => {
  const admin = getBearerSuperAdmin(req);
  if (!admin) {
    res.status(401).json({ success: false, code: 'SUPER_ADMIN_2FA_REQUIRED' });
    return;
  }
  const data = await portalAdmin.listPendingChallans();
  res.json({ success: true, data });
});

app.post('/api/v1/super-admin/challans/:paymentId/review', async (req, res) => {
  const admin = getBearerSuperAdmin(req);
  if (!admin) {
    res.status(401).json({ success: false, code: 'SUPER_ADMIN_2FA_REQUIRED' });
    return;
  }
  const parsed = superAdminChallanReviewSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR' });
    return;
  }
  try {
    const data = await portalAdmin.reviewChallan(admin.adminId, req.params.paymentId, parsed.data);
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'CHALLAN_REVIEW_FAILED';
    res.status(400).json({ success: false, code });
  }
});

app.post('/api/v1/super-admin/subscriptions/:id/lifecycle', async (req, res) => {
  const admin = getBearerSuperAdmin(req);
  if (!admin) {
    res.status(401).json({ success: false, code: 'SUPER_ADMIN_2FA_REQUIRED' });
    return;
  }
  const parsed = superAdminLifecycleSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR' });
    return;
  }
  try {
    const data = await portalAdmin.updateSubscriptionLifecycle(
      admin.adminId,
      req.params.id,
      parsed.data,
    );
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'LIFECYCLE_FAILED';
    res.status(400).json({ success: false, code });
  }
});

app.patch('/api/v1/super-admin/plans/:code', async (req, res) => {
  const admin = getBearerSuperAdmin(req);
  if (!admin) {
    res.status(401).json({ success: false, code: 'SUPER_ADMIN_2FA_REQUIRED' });
    return;
  }
  const parsed = superAdminPlanUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, code: 'VALIDATION_ERROR' });
    return;
  }
  try {
    const data = await portalAdmin.updatePlan(admin.adminId, req.params.code, parsed.data);
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'PLAN_UPDATE_FAILED';
    res.status(400).json({ success: false, code });
  }
});

app.post('/api/v1/super-admin/provisioning/:subscriptionId/retry', async (req, res) => {
  const admin = getBearerSuperAdmin(req);
  if (!admin) {
    res.status(401).json({ success: false, code: 'SUPER_ADMIN_2FA_REQUIRED' });
    return;
  }
  try {
    const data = await billing.provisionTenantForSubscription(req.params.subscriptionId);
    res.json({ success: true, data });
  } catch (err) {
    const code = err instanceof Error ? err.message : 'RETRY_FAILED';
    res.status(400).json({ success: false, code });
  }
});

const port = Number(process.env.BILLING_API_PORT ?? 3002);
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Billing API listening on http://localhost:${port}`);
  });
}

export { app };
