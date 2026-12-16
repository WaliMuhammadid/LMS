import { createHmac, timingSafeEqual } from 'node:crypto';
import { UnauthorizedException } from '@nestjs/common';

export type OnlineFeeGateway = 'PAYFAST' | 'JAZZCASH' | 'EASYPAISA';

export interface CheckoutInitInput {
  tenantId: string;
  invoiceId: string;
  invoiceNo: string;
  amountPaisa: number;
  returnUrl: string;
}

export interface CheckoutInitResult {
  provider: OnlineFeeGateway;
  sandboxMode: true;
  checkoutUrl: string;
  gatewaySessionId: string;
}

export interface VerifiedWebhookPayload {
  provider: OnlineFeeGateway;
  tenantId: string;
  invoiceId: string;
  amountPaisa: number;
  idempotencyKey: string;
  gatewayRef: string;
  status: 'PAID' | 'FAILED';
  rawPayload: Record<string, unknown>;
}

export interface PaymentGatewayAdapter {
  readonly provider: OnlineFeeGateway;
  createCheckoutSession(input: CheckoutInitInput): CheckoutInitResult;
  signSandboxWebhook(payload: Omit<VerifiedWebhookPayload, 'provider' | 'rawPayload'>): string;
  verifyWebhook(rawBody: Record<string, unknown>, signatureHeader: string): VerifiedWebhookPayload;
}

class HmacSandboxAdapter implements PaymentGatewayAdapter {
  constructor(
    public readonly provider: OnlineFeeGateway,
    private readonly secretEnvVar: string,
    private readonly placeholderSecret: string,
    private readonly sandboxBaseUrl: string,
  ) {}

  private getSecret(): string {
    return process.env[this.secretEnvVar] ?? this.placeholderSecret;
  }

  createCheckoutSession(input: CheckoutInitInput): CheckoutInitResult {
    const gatewaySessionId = `${this.provider.toLowerCase()}_sbx_${input.invoiceNo}`;
    const checkoutUrl = `${this.sandboxBaseUrl}/checkout?session=${encodeURIComponent(gatewaySessionId)}&amountPaisa=${input.amountPaisa}&returnUrl=${encodeURIComponent(input.returnUrl)}`;
    return {
      provider: this.provider,
      sandboxMode: true,
      checkoutUrl,
      gatewaySessionId,
    };
  }

  signSandboxWebhook(payload: Omit<VerifiedWebhookPayload, 'provider' | 'rawPayload'>): string {
    const canonical = [
      this.provider,
      payload.tenantId,
      payload.invoiceId,
      String(payload.amountPaisa),
      payload.idempotencyKey,
      payload.gatewayRef,
      payload.status,
    ].join('|');
    return createHmac('sha256', this.getSecret()).update(canonical).digest('hex');
  }

  verifyWebhook(rawBody: Record<string, unknown>, signatureHeader: string): VerifiedWebhookPayload {
    const tenantId = String(rawBody.tenantId ?? '');
    const invoiceId = String(rawBody.invoiceId ?? '');
    const amountPaisa = Number(rawBody.amountPaisa ?? 0);
    const idempotencyKey = String(rawBody.idempotencyKey ?? '');
    const gatewayRef = String(rawBody.gatewayRef ?? '');
    const status = rawBody.status === 'PAID' ? 'PAID' : 'FAILED';

    if (!tenantId || !invoiceId || !idempotencyKey || !gatewayRef || !Number.isInteger(amountPaisa) || amountPaisa <= 0) {
      throw new UnauthorizedException({
        code: 'INVALID_WEBHOOK_PAYLOAD',
        message: 'Malformed payment gateway webhook payload.',
      });
    }

    const expected = this.signSandboxWebhook({ tenantId, invoiceId, amountPaisa, idempotencyKey, gatewayRef, status });
    const provided = (signatureHeader ?? '').trim().toLowerCase();

    const expectedBuf = Buffer.from(expected, 'utf8');
    const providedBuf = Buffer.from(provided, 'utf8');
    if (expectedBuf.length !== providedBuf.length || !timingSafeEqual(expectedBuf, providedBuf)) {
      throw new UnauthorizedException({
        code: 'INVALID_GATEWAY_SIGNATURE',
        message: `${this.provider} webhook signature verification failed.`,
      });
    }

    return {
      provider: this.provider,
      tenantId,
      invoiceId,
      amountPaisa,
      idempotencyKey,
      gatewayRef,
      status,
      rawPayload: rawBody,
    };
  }
}

export const PAYMENT_GATEWAY_ADAPTERS: Record<OnlineFeeGateway, PaymentGatewayAdapter> = {
  PAYFAST: new HmacSandboxAdapter(
    'PAYFAST',
    'PAYFAST_SANDBOX_SECRET',
    'sbx-placeholder-payfast-secret-key',
    'https://sandbox.payfast.pk',
  ),
  JAZZCASH: new HmacSandboxAdapter(
    'JAZZCASH',
    'JAZZCASH_SANDBOX_SALT',
    'sbx-placeholder-jazzcash-salt-key',
    'https://sandbox.jazzcash.com.pk',
  ),
  EASYPAISA: new HmacSandboxAdapter(
    'EASYPAISA',
    'EASYPAISA_SANDBOX_KEY',
    'sbx-placeholder-easypaisa-secret-key',
    'https://sandbox.easypaisa.com.pk',
  ),
};
