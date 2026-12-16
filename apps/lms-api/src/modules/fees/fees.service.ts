import { randomBytes } from 'node:crypto';
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type {
  ApplyFeeWaiverDto,
  BulkGenerateInvoicesDto,
  CreateFeeReversalDto,
  CreateFeeStructureDto,
  InitiateGatewayCheckoutDto,
  RecordCashPaymentDto,
  ReviewBankChallanDto,
  SubmitBankChallanDto,
} from '@lms/shared';
import type { AuthenticatedUserContext } from '../../common/types/request-context';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { buildChallanPdfBuffer, buildReceiptPdfBuffer } from './fee-pdf';
import { PAYMENT_GATEWAY_ADAPTERS, type OnlineFeeGateway } from './payment-gateway.adapter';

type TxClient = Parameters<Parameters<PrismaService['withTenant']>[1]>[0];

const FINANCE_ADMIN_ROLES = new Set([
  'SUPER_ADMIN',
  'INSTITUTION_ADMIN',
  'PRINCIPAL_DEAN',
  'ACCOUNTANT',
]);

@Injectable()
export class FeesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  private isFinanceAdmin(user: AuthenticatedUserContext): boolean {
    return user.roles.some((r) => FINANCE_ADMIN_ROLES.has(r));
  }

  private async getLinkedStudentIdsForParent(
    tx: TxClient,
    tenantId: string,
    user: AuthenticatedUserContext,
  ): Promise<string[]> {
    const dbUser = await tx.user.findFirst({
      where: { id: user.userId, tenantId },
      select: { email: true, phone: true },
    });
    if (!dbUser) return [];

    const orClauses: Array<{ email?: string; phone?: string }> = [];
    if (dbUser.email) orClauses.push({ email: dbUser.email });
    if (dbUser.phone) orClauses.push({ phone: dbUser.phone });
    if (orClauses.length === 0) return [];

    const links = await tx.studentGuardian.findMany({
      where: {
        tenantId,
        guardian: { tenantId, OR: orClauses },
      },
      select: { studentId: true },
    });
    return links.map((l) => l.studentId);
  }

  /**
   * Enforces parent record-scope isolation: parents may only read or pay invoices of linked children.
   */
  private async assertParentStudentScope(
    tx: TxClient,
    tenantId: string,
    user: AuthenticatedUserContext,
    studentId: string,
  ): Promise<void> {
    if (this.isFinanceAdmin(user)) return;
    const allowedIds = await this.getLinkedStudentIdsForParent(tx, tenantId, user);
    if (!allowedIds.includes(studentId)) {
      throw new ForbiddenException({
        code: 'PARENT_SCOPE_DENIED',
        message: 'Parents can only access fee invoices and receipts for their own linked children.',
      });
    }
  }

  /**
   * Atomically allocates the next gapless sequential receipt number for a tenant inside the active transaction.
   */
  async allocateNextReceiptSequence(tx: TxClient, tenantId: string): Promise<{ sequenceNo: number; receiptNo: string }> {
    const rows = await tx.$queryRawUnsafe<Array<{ next_seq: number }>>(
      `INSERT INTO "tenant_receipt_sequences" ("tenant_id", "next_seq")
       VALUES ($1::uuid, 1)
       ON CONFLICT ("tenant_id")
       DO UPDATE SET "next_seq" = "tenant_receipt_sequences"."next_seq" + 1
       RETURNING "next_seq"`,
      tenantId,
    );
    const sequenceNo = Number(rows[0]?.next_seq ?? 1);
    const year = new Date().getUTCFullYear();
    const receiptNo = `RCP-${year}-${String(sequenceNo).padStart(5, '0')}`;
    return { sequenceNo, receiptNo };
  }

  async createFeeStructure(tenantId: string, actorUserId: string, dto: CreateFeeStructureDto) {
    const totalPaisa = dto.items.reduce((sum, item) => sum + item.amountPaisa, 0);
    const created = await this.prisma.withTenant(tenantId, (tx) =>
      tx.feeStructure.create({
        data: {
          tenantId,
          name: dto.name,
          termId: dto.termId,
          classId: dto.classId,
          dueDaysAfterIssue: dto.dueDaysAfterIssue,
          lateFeePaisa: BigInt(dto.lateFeePaisa),
          itemsJson: dto.items,
          totalPaisa: BigInt(totalPaisa),
        },
      }),
    );

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'FEE_STRUCTURE_CREATED',
      entityType: 'FeeStructure',
      entityId: created.id,
      afterJson: { name: dto.name, totalPaisa },
    });

    return { ...created, totalPaisa: Number(created.totalPaisa), lateFeePaisa: Number(created.lateFeePaisa) };
  }

  async bulkGenerateInvoices(tenantId: string, actorUserId: string, dto: BulkGenerateInvoicesDto) {
    const dueDate = new Date(`${dto.dueDate}T00:00:00.000Z`);

    const summary = await this.prisma.withTenant(tenantId, async (tx) => {
      const structure = await tx.feeStructure.findFirst({
        where: { id: dto.feeStructureId, tenantId },
      });
      if (!structure) {
        throw new NotFoundException({ code: 'FEE_STRUCTURE_NOT_FOUND', message: 'Fee structure not found.' });
      }

      const items = (Array.isArray(structure.itemsJson) ? structure.itemsJson : []) as Array<{
        title: string;
        amountPaisa: number;
      }>;

      const enrollments = await tx.enrollment.findMany({
        where: { tenantId, sectionId: dto.sectionId, status: 'ACTIVE' },
        include: { student: true },
      });

      let createdCount = 0;
      for (const enr of enrollments) {
        const invoiceNo = `INV-${dto.dueDate.slice(0, 4)}-${enr.student.admissionNo.replace(/[^A-Za-z0-9]/g, '').slice(-6)}-${dto.billingMonth.slice(0, 3).toUpperCase()}`;
        const existing = await tx.feeInvoice.findUnique({
          where: { tenantId_invoiceNo: { tenantId, invoiceNo } },
        });
        if (existing) continue;

        const invoice = await tx.feeInvoice.create({
          data: {
            tenantId,
            invoiceNo,
            studentId: enr.studentId,
            feeStructureId: structure.id,
            termId: structure.termId,
            billingMonth: dto.billingMonth,
            dueDate,
            subtotalPaisa: structure.totalPaisa,
            totalPaisa: structure.totalPaisa,
          },
        });

        if (items.length > 0) {
          await tx.feeInvoiceItem.createMany({
            data: items.map((item) => ({
              tenantId,
              invoiceId: invoice.id,
              title: item.title,
              amountPaisa: BigInt(item.amountPaisa),
            })),
          });
        }
        createdCount += 1;
      }

      return { createdCount, totalPerStudentPaisa: Number(structure.totalPaisa) };
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'BULK_INVOICES_GENERATED',
      entityType: 'Section',
      entityId: dto.sectionId,
      afterJson: summary,
    });

    return summary;
  }

  async listInvoices(tenantId: string, user: AuthenticatedUserContext) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      let studentFilter: string[] | undefined;
      if (!this.isFinanceAdmin(user)) {
        studentFilter = await this.getLinkedStudentIdsForParent(tx, tenantId, user);
      }

      const invoices = await tx.feeInvoice.findMany({
        where: {
          tenantId,
          ...(studentFilter ? { studentId: { in: studentFilter } } : {}),
        },
        include: { student: true, items: true },
        orderBy: { issuedAt: 'desc' },
      });

      return invoices.map((inv) => ({
        ...inv,
        subtotalPaisa: Number(inv.subtotalPaisa),
        waiverPaisa: Number(inv.waiverPaisa),
        lateFeePaisa: Number(inv.lateFeePaisa),
        totalPaisa: Number(inv.totalPaisa),
        paidPaisa: Number(inv.paidPaisa),
      }));
    });
  }

  /**
   * Applies a fee waiver to an unpaid invoice; rejects mutations on already-PAID invoices.
   */
  async applyWaiver(tenantId: string, actorUserId: string, invoiceId: string, dto: ApplyFeeWaiverDto) {
    const result = await this.prisma.withTenant(tenantId, async (tx) => {
      const invoice = await tx.feeInvoice.findFirst({ where: { id: invoiceId, tenantId } });
      if (!invoice) {
        throw new NotFoundException({ code: 'INVOICE_NOT_FOUND', message: 'Invoice not found.' });
      }
      if (invoice.status === 'PAID') {
        throw new ConflictException({
          code: 'PAID_INVOICE_IMMUTABLE',
          message: 'Paid invoices cannot be edited or waived; add a reversal entry with a reason instead.',
        });
      }

      const newWaiver = Number(invoice.waiverPaisa) + dto.amountPaisa;
      const newTotal = Math.max(0, Number(invoice.subtotalPaisa) + Number(invoice.lateFeePaisa) - newWaiver);
      const newStatus = Number(invoice.paidPaisa) >= newTotal ? 'PAID' : invoice.status;

      await tx.feeWaiver.create({
        data: {
          tenantId,
          invoiceId: invoice.id,
          studentId: invoice.studentId,
          amountPaisa: BigInt(dto.amountPaisa),
          reason: dto.reason,
          approvedBy: actorUserId,
        },
      });

      return tx.feeInvoice.update({
        where: { id: invoice.id },
        data: {
          waiverPaisa: BigInt(newWaiver),
          totalPaisa: BigInt(newTotal),
          status: newStatus,
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'FEE_WAIVER_APPLIED',
      entityType: 'FeeInvoice',
      entityId: invoiceId,
      afterJson: { amountPaisa: dto.amountPaisa, reason: dto.reason },
    });

    return { ...result, totalPaisa: Number(result.totalPaisa), waiverPaisa: Number(result.waiverPaisa) };
  }

  private async finalizeVerifiedPaymentTx(
    tx: TxClient,
    params: {
      tenantId: string;
      invoiceId: string;
      provider: 'PAYFAST' | 'JAZZCASH' | 'EASYPAISA' | 'BANK_CHALLAN' | 'CASH';
      amountPaisa: number;
      idempotencyKey: string;
      gatewayRef: string | null;
      rawPayloadJson?: object;
    },
  ) {
    const existing = await tx.feePayment.findUnique({
      where: {
        tenantId_provider_idempotencyKey: {
          tenantId: params.tenantId,
          provider: params.provider,
          idempotencyKey: params.idempotencyKey,
        },
      },
      include: { receipt: true },
    });

    if (existing && existing.status === 'VERIFIED') {
      return { payment: existing, receipt: existing.receipt, idempotentHit: true };
    }

    const invoice = await tx.feeInvoice.findFirst({ where: { id: params.invoiceId, tenantId: params.tenantId } });
    if (!invoice) {
      throw new NotFoundException({ code: 'INVOICE_NOT_FOUND', message: 'Invoice not found.' });
    }
    if (invoice.status === 'PAID') {
      throw new ConflictException({ code: 'INVOICE_ALREADY_PAID', message: 'Invoice is already fully paid.' });
    }

    const now = new Date();
    const payment = await tx.feePayment.create({
      data: {
        tenantId: params.tenantId,
        invoiceId: invoice.id,
        studentId: invoice.studentId,
        provider: params.provider,
        amountPaisa: BigInt(params.amountPaisa),
        status: 'VERIFIED',
        idempotencyKey: params.idempotencyKey,
        gatewayRef: params.gatewayRef,
        rawPayloadJson: params.rawPayloadJson,
        paidAt: now,
      },
    });

    const newPaid = Number(invoice.paidPaisa) + params.amountPaisa;
    const isFullyPaid = newPaid >= Number(invoice.totalPaisa);
    await tx.feeInvoice.update({
      where: { id: invoice.id },
      data: {
        paidPaisa: BigInt(newPaid),
        status: isFullyPaid ? 'PAID' : 'PARTIAL',
        ...(isFullyPaid ? { paidAt: now } : {}),
      },
    });

    const { sequenceNo, receiptNo } = await this.allocateNextReceiptSequence(tx, params.tenantId);
    const verificationToken = `v_${randomBytes(12).toString('hex')}`;
    const receipt = await tx.feeReceipt.create({
      data: {
        tenantId: params.tenantId,
        receiptNo,
        sequenceNo,
        invoiceId: invoice.id,
        paymentId: payment.id,
        studentId: invoice.studentId,
        amountPaisa: BigInt(params.amountPaisa),
        provider: params.provider,
        verificationToken,
        issuedAt: now,
      },
    });

    return { payment, receipt, idempotentHit: false };
  }

  async recordCashPayment(tenantId: string, actorUserId: string, invoiceId: string, dto: RecordCashPaymentDto) {
    const idempotencyKey = `cash-${invoiceId}-${dto.receivedReference ?? Date.now()}`;
    const outcome = await this.prisma.withTenant(tenantId, (tx) =>
      this.finalizeVerifiedPaymentTx(tx, {
        tenantId,
        invoiceId,
        provider: 'CASH',
        amountPaisa: dto.amountPaisa,
        idempotencyKey,
        gatewayRef: dto.receivedReference ?? 'COUNTER_CASH',
      }),
    );

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'CASH_PAYMENT_RECORDED',
      entityType: 'FeeInvoice',
      entityId: invoiceId,
      afterJson: { amountPaisa: dto.amountPaisa, reason: dto.reason, receiptNo: outcome.receipt?.receiptNo },
    });

    return {
      receiptNo: outcome.receipt?.receiptNo,
      amountPaisa: dto.amountPaisa,
      idempotentHit: outcome.idempotentHit,
    };
  }

  async initiateGatewayCheckout(
    tenantId: string,
    user: AuthenticatedUserContext,
    invoiceId: string,
    dto: InitiateGatewayCheckoutDto,
  ) {
    const adapter = PAYMENT_GATEWAY_ADAPTERS[dto.provider];
    const invoice = await this.prisma.withTenant(tenantId, async (tx) => {
      const inv = await tx.feeInvoice.findFirst({ where: { id: invoiceId, tenantId } });
      if (!inv) {
        throw new NotFoundException({ code: 'INVOICE_NOT_FOUND', message: 'Invoice not found.' });
      }
      await this.assertParentStudentScope(tx, tenantId, user, inv.studentId);
      if (inv.status === 'PAID') {
        throw new ConflictException({ code: 'INVOICE_ALREADY_PAID', message: 'Invoice is already paid.' });
      }
      return inv;
    });

    const remainingPaisa = Math.max(0, Number(invoice.totalPaisa) - Number(invoice.paidPaisa));
    return adapter.createCheckoutSession({
      tenantId,
      invoiceId: invoice.id,
      invoiceNo: invoice.invoiceNo,
      amountPaisa: remainingPaisa,
      returnUrl: dto.returnUrl ?? `https://lms.localhost:3000/fees/checkout?invoiceId=${invoice.id}`,
    });
  }

  /**
   * Verifies gateway HMAC signature BEFORE touching invoice state, then processes payment idempotently.
   */
  async handleGatewayWebhook(providerRaw: string, rawBody: Record<string, unknown>, signatureHeader: string) {
    const provider = providerRaw.toUpperCase() as OnlineFeeGateway;
    const adapter = PAYMENT_GATEWAY_ADAPTERS[provider];
    if (!adapter) {
      throw new BadRequestException({ code: 'UNSUPPORTED_GATEWAY', message: `Unsupported provider: ${providerRaw}` });
    }

    const verified = adapter.verifyWebhook(rawBody, signatureHeader);
    if (verified.status !== 'PAID') {
      return { processed: false, status: 'FAILED' };
    }

    const outcome = await this.prisma.withTenant(verified.tenantId, (tx) =>
      this.finalizeVerifiedPaymentTx(tx, {
        tenantId: verified.tenantId,
        invoiceId: verified.invoiceId,
        provider: verified.provider,
        amountPaisa: verified.amountPaisa,
        idempotencyKey: verified.idempotencyKey,
        gatewayRef: verified.gatewayRef,
        rawPayloadJson: verified.rawPayload,
      }),
    );

    if (!outcome.idempotentHit) {
      await this.audit.record({
        tenantId: verified.tenantId,
        action: 'GATEWAY_PAYMENT_VERIFIED',
        entityType: 'FeeInvoice',
        entityId: verified.invoiceId,
        afterJson: {
          provider: verified.provider,
          amountPaisa: verified.amountPaisa,
          gatewayRef: verified.gatewayRef,
          receiptNo: outcome.receipt?.receiptNo,
        },
      });
    }

    return {
      processed: true,
      idempotentHit: outcome.idempotentHit,
      receiptNo: outcome.receipt?.receiptNo,
    };
  }

  async submitBankChallan(
    tenantId: string,
    user: AuthenticatedUserContext,
    invoiceId: string,
    dto: SubmitBankChallanDto,
  ) {
    const submission = await this.prisma.withTenant(tenantId, async (tx) => {
      const invoice = await tx.feeInvoice.findFirst({ where: { id: invoiceId, tenantId } });
      if (!invoice) {
        throw new NotFoundException({ code: 'INVOICE_NOT_FOUND', message: 'Invoice not found.' });
      }
      await this.assertParentStudentScope(tx, tenantId, user, invoice.studentId);
      if (invoice.status === 'PAID') {
        throw new ConflictException({ code: 'INVOICE_ALREADY_PAID', message: 'Invoice is already paid.' });
      }

      const challan = await tx.bankChallanSubmission.create({
        data: {
          tenantId,
          invoiceId: invoice.id,
          studentId: invoice.studentId,
          bankName: dto.bankName,
          referenceNo: dto.referenceNo,
          paidDate: new Date(`${dto.paidDate}T00:00:00.000Z`),
          amountPaisa: BigInt(dto.amountPaisa),
          slipStorageKey: dto.slipStorageKey,
          status: 'PENDING',
        },
      });

      await tx.feeInvoice.update({
        where: { id: invoice.id },
        data: { status: 'PENDING_VERIFICATION' },
      });

      return challan;
    });

    await this.audit.record({
      tenantId,
      actorUserId: user.userId,
      action: 'BANK_CHALLAN_SUBMITTED',
      entityType: 'BankChallanSubmission',
      entityId: submission.id,
      afterJson: { invoiceId, bankName: dto.bankName, referenceNo: dto.referenceNo },
    });

    return { ...submission, amountPaisa: Number(submission.amountPaisa) };
  }

  async reviewBankChallan(
    tenantId: string,
    actorUserId: string,
    submissionId: string,
    dto: ReviewBankChallanDto,
  ) {
    if (dto.decision === 'REJECTED' && (!dto.reason || dto.reason.trim().length < 3)) {
      throw new BadRequestException({
        code: 'REJECTION_REASON_REQUIRED',
        message: 'A rejection reason is required when rejecting a bank challan.',
      });
    }

    const result = await this.prisma.withTenant(tenantId, async (tx) => {
      const challan = await tx.bankChallanSubmission.findFirst({ where: { id: submissionId, tenantId } });
      if (!challan) {
        throw new NotFoundException({ code: 'CHALLAN_NOT_FOUND', message: 'Challan submission not found.' });
      }
      if (challan.status !== 'PENDING') {
        throw new ConflictException({ code: 'CHALLAN_ALREADY_REVIEWED', message: 'Challan already reviewed.' });
      }

      const now = new Date();
      await tx.bankChallanSubmission.update({
        where: { id: challan.id },
        data: {
          status: dto.decision,
          reviewedBy: actorUserId,
          rejectionReason: dto.reason ?? null,
          reviewedAt: now,
        },
      });

      if (dto.decision === 'REJECTED') {
        await tx.feeInvoice.update({
          where: { id: challan.invoiceId },
          data: { status: 'REJECTED' },
        });
        return { decision: 'REJECTED' as const, receiptNo: null };
      }

      const paid = await this.finalizeVerifiedPaymentTx(tx, {
        tenantId,
        invoiceId: challan.invoiceId,
        provider: 'BANK_CHALLAN',
        amountPaisa: Number(challan.amountPaisa),
        idempotencyKey: `challan-${challan.id}`,
        gatewayRef: challan.referenceNo,
      });

      return { decision: 'VERIFIED' as const, receiptNo: paid.receipt?.receiptNo ?? null };
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: `BANK_CHALLAN_${dto.decision}`,
      entityType: 'BankChallanSubmission',
      entityId: submissionId,
      afterJson: { decision: dto.decision, reason: dto.reason, receiptNo: result.receiptNo },
    });

    return result;
  }

  async createReversal(tenantId: string, actorUserId: string, invoiceId: string, dto: CreateFeeReversalDto) {
    const reversal = await this.prisma.withTenant(tenantId, async (tx) => {
      const invoice = await tx.feeInvoice.findFirst({ where: { id: invoiceId, tenantId } });
      if (!invoice) {
        throw new NotFoundException({ code: 'INVOICE_NOT_FOUND', message: 'Invoice not found.' });
      }

      const created = await tx.feeReversal.create({
        data: {
          tenantId,
          invoiceId: invoice.id,
          amountPaisa: BigInt(dto.amountPaisa),
          reason: dto.reason,
          reversedBy: actorUserId,
        },
      });

      await tx.feeInvoice.update({
        where: { id: invoice.id },
        data: { status: 'REVERSED' },
      });

      return created;
    });

    await this.audit.record({
      tenantId,
      actorUserId,
      action: 'FEE_INVOICE_REVERSED',
      entityType: 'FeeInvoice',
      entityId: invoiceId,
      afterJson: { amountPaisa: dto.amountPaisa, reason: dto.reason },
    });

    return { ...reversal, amountPaisa: Number(reversal.amountPaisa) };
  }

  async getDefaultersReport(tenantId: string) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const now = new Date();
      const overdue = await tx.feeInvoice.findMany({
        where: {
          tenantId,
          dueDate: { lt: now },
          status: { in: ['ISSUED', 'PARTIAL', 'OVERDUE', 'REJECTED'] },
        },
        include: {
          student: {
            include: {
              studentGuardians: { include: { guardian: true }, where: { isPrimaryContact: true } },
            },
          },
        },
        orderBy: { dueDate: 'asc' },
      });

      return overdue.map((inv) => {
        const balancePaisa = Math.max(0, Number(inv.totalPaisa) - Number(inv.paidPaisa));
        const daysOverdue = Math.max(1, Math.floor((now.getTime() - inv.dueDate.getTime()) / (1000 * 60 * 60 * 24)));
        return {
          invoiceId: inv.id,
          invoiceNo: inv.invoiceNo,
          studentName: inv.student.fullName,
          rollNo: inv.student.rollNo ?? inv.student.admissionNo,
          guardianPhone: inv.student.studentGuardians[0]?.guardian.phone ?? 'N/A',
          daysOverdue,
          balancePaisa,
        };
      });
    });
  }

  async downloadChallanPdf(tenantId: string, user: AuthenticatedUserContext, invoiceId: string): Promise<Buffer> {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const inv = await tx.feeInvoice.findFirst({
        where: { id: invoiceId, tenantId },
        include: { student: true, items: true },
      });
      if (!inv) {
        throw new NotFoundException({ code: 'INVOICE_NOT_FOUND', message: 'Invoice not found.' });
      }
      await this.assertParentStudentScope(tx, tenantId, user, inv.studentId);
      const tenant = await tx.tenant.findUniqueOrThrow({ where: { id: tenantId } });

      return buildChallanPdfBuffer({
        institutionName: tenant.name,
        invoiceNo: inv.invoiceNo,
        studentName: inv.student.fullName,
        rollNo: inv.student.rollNo ?? inv.student.admissionNo,
        billingMonth: inv.billingMonth,
        dueDate: inv.dueDate.toISOString().slice(0, 10),
        items: inv.items.map((i) => ({ title: i.title, amountPaisa: Number(i.amountPaisa) })),
        totalPaisa: Number(inv.totalPaisa),
      });
    });
  }

  async downloadReceiptPdf(tenantId: string, user: AuthenticatedUserContext, receiptId: string): Promise<Buffer> {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const receipt = await tx.feeReceipt.findFirst({
        where: { id: receiptId, tenantId },
        include: { student: true, invoice: true },
      });
      if (!receipt) {
        throw new NotFoundException({ code: 'RECEIPT_NOT_FOUND', message: 'Receipt not found.' });
      }
      await this.assertParentStudentScope(tx, tenantId, user, receipt.studentId);
      const tenant = await tx.tenant.findUniqueOrThrow({ where: { id: tenantId } });

      return buildReceiptPdfBuffer({
        institutionName: tenant.name,
        receiptNo: receipt.receiptNo,
        invoiceNo: receipt.invoice.invoiceNo,
        studentName: receipt.student.fullName,
        rollNo: receipt.student.rollNo ?? receipt.student.admissionNo,
        provider: receipt.provider,
        paidAt: receipt.issuedAt.toISOString(),
        amountPaisa: Number(receipt.amountPaisa),
        verificationToken: receipt.verificationToken,
      });
    });
  }
}
