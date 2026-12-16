import 'reflect-metadata';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { ConflictException, ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { formatPaisaAsPkr, pkrToPaisa } from '@lms/shared';
import { PAYMENT_GATEWAY_ADAPTERS } from '../modules/fees/payment-gateway.adapter';
import { FeesService } from '../modules/fees/fees.service';
import { buildChallanPdfBuffer, buildReceiptPdfBuffer } from '../modules/fees/fee-pdf';

describe('Integer Paisa Money Helpers & Fee PDFs', () => {
  it('converts PKR to integer paisa without float drift and generates valid Challan/Receipt PDFs', () => {
    expect(pkrToPaisa('18500.50')).toBe(1850050);
    expect(pkrToPaisa(18500)).toBe(1850000);
    expect(formatPaisaAsPkr(1850000)).toBe('PKR 18,500');

    const challan = buildChallanPdfBuffer({
      institutionName: 'Crescent Grammar School',
      invoiceNo: 'INV-2026-0412',
      studentName: 'Ali Raza',
      rollNo: '10A-018',
      billingMonth: 'October 2026',
      dueDate: '2026-11-10',
      items: [{ title: 'Tuition Fee', amountPaisa: 1500000 }],
      totalPaisa: 1500000,
    });
    expect(challan.toString('utf8', 0, 8)).toBe('%PDF-1.4');

    const receipt = buildReceiptPdfBuffer({
      institutionName: 'Crescent Grammar School',
      receiptNo: 'RCP-2026-00001',
      invoiceNo: 'INV-2026-0412',
      studentName: 'Ali Raza',
      rollNo: '10A-018',
      provider: 'PAYFAST',
      paidAt: '2026-10-14T10:24:00Z',
      amountPaisa: 1500000,
      verificationToken: 'v_abc123',
    });
    expect(receipt.toString('utf8', 0, 8)).toBe('%PDF-1.4');
    expect(receipt.toString('utf8')).toContain('RCP-2026-00001');
  });
});

describe('PaymentGatewayAdapter Signature Verification & Idempotent Webhooks', () => {
  it('rejects invalid gateway signature before modifying invoice state', async () => {
    const withTenantSpy = vi.fn();
    const service = new FeesService({ withTenant: withTenantSpy } as never, { record: vi.fn() } as never);

    await expect(
      service.handleGatewayWebhook(
        'payfast',
        {
          tenantId: 'ten-1',
          invoiceId: 'inv-1',
          amountPaisa: 1850000,
          idempotencyKey: 'idem-1',
          gatewayRef: 'PF-100',
          status: 'PAID',
        },
        'tampered-signature',
      ),
    ).rejects.toThrow(UnauthorizedException);

    expect(withTenantSpy).not.toHaveBeenCalled();
  });

  it('processes valid webhook once and treats duplicate webhook deliveries as idempotent hits', async () => {
    const payments = new Map<string, { id: string; status: string; receipt: { receiptNo: string } }>();
    let seq = 0;
    let invoicePaidPaisa = 0;
    const auditMock = { record: vi.fn() };

    const prismaMock = {
      withTenant: vi.fn(async (_tid: string, fn: (tx: unknown) => Promise<unknown>) =>
        fn({
          feePayment: {
            findUnique: vi.fn(async ({ where }: any) => {
              const k = `${where.tenantId_provider_idempotencyKey.provider}:${where.tenantId_provider_idempotencyKey.idempotencyKey}`;
              return payments.get(k) ?? null;
            }),
            create: vi.fn(async ({ data }: any) => {
              const rec = { id: 'pay-1', status: data.status, receipt: { receiptNo: '' } };
              payments.set(`${data.provider}:${data.idempotencyKey}`, rec);
              return rec;
            }),
          },
          feeInvoice: {
            findFirst: vi.fn(async () => ({
              id: 'inv-1',
              studentId: 'stu-1',
              totalPaisa: BigInt(1850000),
              paidPaisa: BigInt(invoicePaidPaisa),
              status: invoicePaidPaisa >= 1850000 ? 'PAID' : 'ISSUED',
            })),
            update: vi.fn(async ({ data }: any) => {
              invoicePaidPaisa = Number(data.paidPaisa);
            }),
          },
          $queryRawUnsafe: vi.fn(async () => {
            seq += 1;
            return [{ next_seq: seq }];
          }),
          feeReceipt: {
            create: vi.fn(async ({ data }: any) => {
              const created = { id: 'rcp-1', receiptNo: data.receiptNo };
              for (const p of payments.values()) {
                p.receipt = created;
              }
              return created;
            }),
          },
        }),
      ),
    } as never;

    const service = new FeesService(prismaMock, auditMock as never);
    const payload = {
      tenantId: 'ten-1',
      invoiceId: 'inv-1',
      amountPaisa: 1850000,
      idempotencyKey: 'evt_pf_999',
      gatewayRef: 'PF-SBX-999',
      status: 'PAID' as const,
    };
    const sig = PAYMENT_GATEWAY_ADAPTERS.PAYFAST.signSandboxWebhook(payload);

    const first = await service.handleGatewayWebhook('PAYFAST', payload, sig);
    expect(first.processed).toBe(true);
    expect(first.idempotentHit).toBe(false);
    expect(first.receiptNo).toMatch(/^RCP-\d{4}-00001$/);
    expect(invoicePaidPaisa).toBe(1850000);
    expect(auditMock.record).toHaveBeenCalledTimes(1);

    const second = await service.handleGatewayWebhook('PAYFAST', payload, sig);
    expect(second.processed).toBe(true);
    expect(second.idempotentHit).toBe(true);
    expect(invoicePaidPaisa).toBe(1850000); // Not double-credited!
    expect(seq).toBe(1); // Sequence incremented only once!
    expect(auditMock.record).toHaveBeenCalledTimes(1);
  });
});

describe('Parent Record-Scope Guard, Paid Invoice Immutability & Migration 0006 RLS', () => {
  it('blocks parent from accessing another child invoice and blocks editing a PAID invoice', async () => {
    const prismaMock = {
      withTenant: vi.fn(async (_tid: string, fn: (tx: unknown) => Promise<unknown>) =>
        fn({
          feeInvoice: {
            findFirst: vi.fn(async () => ({
              id: 'inv-other',
              studentId: 'stu-other',
              status: 'PAID',
              totalPaisa: BigInt(1850000),
              paidPaisa: BigInt(1850000),
            })),
          },
          user: { findFirst: vi.fn(async () => ({ email: 'parent@example.com', phone: '+92300' })) },
          studentGuardian: { findMany: vi.fn(async () => [{ studentId: 'stu-own' }]) },
        }),
      ),
    } as never;

    const service = new FeesService(prismaMock, { record: vi.fn() } as never);
    const parentUser = {
      userId: 'u-parent',
      tenantId: 'ten-1',
      email: 'parent@example.com',
      roles: ['PARENT_GUARDIAN'],
      permissions: [],
    };

    await expect(
      service.initiateGatewayCheckout('ten-1', parentUser, 'inv-other', { provider: 'PAYFAST' }),
    ).rejects.toThrow(ForbiddenException);

    await expect(
      service.applyWaiver('ten-1', 'u-acc', 'inv-other', { amountPaisa: 10000, reason: 'Discount' }),
    ).rejects.toThrow(ConflictException);
  });

  it('verifies FORCE ROW LEVEL SECURITY and lms_app grants exist on all Milestone 5A tables', () => {
    const sql = readFileSync(
      join(__dirname, '../../prisma/migrations/0006_fee_management_rls/migration.sql'),
      'utf8',
    );
    for (const tbl of [
      'fee_structures',
      'fee_invoices',
      'fee_invoice_items',
      'fee_waivers',
      'fee_payments',
      'bank_challan_submissions',
      'tenant_receipt_sequences',
      'fee_receipts',
      'fee_reversals',
    ]) {
      expect(sql).toContain(`'${tbl}'`);
    }
    expect(sql).toContain('FORCE ROW LEVEL SECURITY');
    expect(sql).toContain('TO lms_app');
  });
});
