import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  maskBankAccount,
  type PayrollRunCreateDto,
  type PayslipAdjustmentDto,
  type StaffLeaveCreateDto,
  type StaffLeaveReviewDto,
  type StaffProfileCreateDto,
  type StaffProfileUpdateDto,
} from '@lms/shared';
import type { AuthenticatedUserContext } from '../../common/types/request-context';
import { decryptSensitiveField, encryptSensitiveField } from '../../common/utils/crypto-vault';
import { PrismaService } from '../../prisma/prisma.service';
import { AuditService } from '../audit/audit.service';
import { buildPayslipPdfBuffer } from './payslip-pdf';

const FINANCE_OR_ADMIN_ROLES = new Set(['SUPER_ADMIN', 'INSTITUTION_ADMIN', 'ACCOUNTANT']);

function isFinanceOrAdmin(roles: string[]): boolean {
  return roles.some((r) => FINANCE_OR_ADMIN_ROLES.has(r));
}

@Injectable()
export class StaffService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
  ) {}

  private sanitizeStaffView(
    record: {
      id: string;
      tenantId: string;
      userId: string;
      staffCode: string;
      fullName: string;
      email: string;
      phone: string | null;
      departmentId: string | null;
      designation: string;
      roleCode: string;
      status: string;
      joiningDate: Date;
      weeklyWorkloadPeriods: number;
      weeklyWorkloadTarget: number;
      baseSalaryPaisa: number;
      houseRentPaisa: number;
      medicalAllowancePaisa: number;
      otherAllowancesPaisa: number;
      incomeTaxPaisa: number;
      eobiPaisa: number;
      bankName: string;
      bankAccountLast4: string;
      annualLeaveBalance: number;
      sickLeaveBalance: number;
      casualLeaveBalance: number;
      createdAt: Date;
      updatedAt: Date;
    },
    caller: AuthenticatedUserContext,
    fullBankAccountNumber?: string,
  ) {
    const canSeeSalary = isFinanceOrAdmin(caller.roles) || record.userId === caller.userId;
    return {
      id: record.id,
      tenantId: record.tenantId,
      userId: record.userId,
      staffCode: record.staffCode,
      fullName: record.fullName,
      email: record.email,
      phone: record.phone,
      departmentId: record.departmentId,
      designation: record.designation,
      roleCode: record.roleCode,
      status: record.status,
      joiningDate: record.joiningDate.toISOString().slice(0, 10),
      weeklyWorkloadPeriods: record.weeklyWorkloadPeriods,
      weeklyWorkloadTarget: record.weeklyWorkloadTarget,
      bankName: record.bankName,
      bankAccountMasked: maskBankAccount(record.bankAccountLast4),
      ...(fullBankAccountNumber ? { bankAccountNumber: fullBankAccountNumber } : {}),
      annualLeaveBalance: record.annualLeaveBalance,
      sickLeaveBalance: record.sickLeaveBalance,
      casualLeaveBalance: record.casualLeaveBalance,
      ...(canSeeSalary
        ? {
            baseSalaryPaisa: record.baseSalaryPaisa,
            houseRentPaisa: record.houseRentPaisa,
            medicalAllowancePaisa: record.medicalAllowancePaisa,
            otherAllowancesPaisa: record.otherAllowancesPaisa,
            incomeTaxPaisa: record.incomeTaxPaisa,
            eobiPaisa: record.eobiPaisa,
          }
        : {}),
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
  }

  async listStaff(tenantId: string, caller: AuthenticatedUserContext) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const rows = await tx.staffProfile.findMany({
        where: { tenantId },
        orderBy: { fullName: 'asc' },
      });
      return rows.map((row) => this.sanitizeStaffView(row, caller));
    });
  }

  async getStaffById(
    tenantId: string,
    caller: AuthenticatedUserContext,
    staffId: string,
    includeFullBank = false,
  ) {
    if (includeFullBank && !isFinanceOrAdmin(caller.roles)) {
      throw new ForbiddenException({
        code: 'BANK_ACCOUNT_ACCESS_DENIED',
        message: 'Only Admin or Finance roles can view full bank account numbers in edit mode.',
      });
    }

    const row = await this.prisma.withTenant(tenantId, async (tx) => {
      return tx.staffProfile.findFirst({ where: { id: staffId, tenantId } });
    });
    if (!row) {
      throw new NotFoundException({ code: 'STAFF_NOT_FOUND', message: 'Staff profile not found.' });
    }

    let decrypted: string | undefined;
    if (includeFullBank) {
      decrypted = decryptSensitiveField(row.bankAccountEnc);
      await this.audit.record({
        tenantId,
        actorUserId: caller.userId,
        actorRole: caller.roles[0] ?? null,
        action: 'STAFF_BANK_ACCOUNT_VIEWED',
        entityType: 'StaffProfile',
        entityId: row.id,
        afterJson: { bankAccountMasked: maskBankAccount(row.bankAccountLast4) },
      });
    }

    return this.sanitizeStaffView(row, caller, decrypted);
  }

  async createStaff(
    tenantId: string,
    caller: AuthenticatedUserContext,
    dto: StaffProfileCreateDto,
  ) {
    const { encrypted, last4 } = encryptSensitiveField(dto.bankAccountNumber);

    const created = await this.prisma.withTenant(tenantId, async (tx) => {
      return tx.staffProfile.create({
        data: {
          tenantId,
          userId: dto.userId,
          staffCode: dto.staffCode,
          fullName: dto.fullName,
          email: dto.email,
          phone: dto.phone ?? null,
          departmentId: dto.departmentId ?? null,
          designation: dto.designation,
          roleCode: dto.roleCode,
          joiningDate: new Date(dto.joiningDate),
          weeklyWorkloadPeriods: dto.weeklyWorkloadPeriods,
          weeklyWorkloadTarget: dto.weeklyWorkloadTarget,
          baseSalaryPaisa: dto.baseSalaryPaisa,
          houseRentPaisa: dto.houseRentPaisa,
          medicalAllowancePaisa: dto.medicalAllowancePaisa,
          otherAllowancesPaisa: dto.otherAllowancesPaisa,
          incomeTaxPaisa: dto.incomeTaxPaisa,
          eobiPaisa: dto.eobiPaisa,
          bankName: dto.bankName,
          bankAccountEnc: encrypted,
          bankAccountLast4: last4,
          annualLeaveBalance: dto.annualLeaveBalance,
          sickLeaveBalance: dto.sickLeaveBalance,
          casualLeaveBalance: dto.casualLeaveBalance,
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'STAFF_CREATED',
      entityType: 'StaffProfile',
      entityId: created.id,
      afterJson: {
        staffCode: created.staffCode,
        fullName: created.fullName,
        baseSalaryPaisa: created.baseSalaryPaisa,
        bankAccountMasked: maskBankAccount(last4),
      },
    });

    return this.sanitizeStaffView(created, caller);
  }

  async updateStaff(
    tenantId: string,
    caller: AuthenticatedUserContext,
    staffId: string,
    dto: StaffProfileUpdateDto,
  ) {
    const existing = await this.prisma.withTenant(tenantId, async (tx) => {
      return tx.staffProfile.findFirst({ where: { id: staffId, tenantId } });
    });
    if (!existing) {
      throw new NotFoundException({ code: 'STAFF_NOT_FOUND', message: 'Staff profile not found.' });
    }

    const encUpdate = dto.bankAccountNumber
      ? encryptSensitiveField(dto.bankAccountNumber)
      : null;

    const updated = await this.prisma.withTenant(tenantId, async (tx) => {
      return tx.staffProfile.update({
        where: { id: staffId },
        data: {
          ...(dto.fullName !== undefined ? { fullName: dto.fullName } : {}),
          ...(dto.email !== undefined ? { email: dto.email } : {}),
          ...(dto.phone !== undefined ? { phone: dto.phone } : {}),
          ...(dto.designation !== undefined ? { designation: dto.designation } : {}),
          ...(dto.status !== undefined ? { status: dto.status } : {}),
          ...(dto.weeklyWorkloadPeriods !== undefined
            ? { weeklyWorkloadPeriods: dto.weeklyWorkloadPeriods }
            : {}),
          ...(dto.baseSalaryPaisa !== undefined ? { baseSalaryPaisa: dto.baseSalaryPaisa } : {}),
          ...(dto.houseRentPaisa !== undefined ? { houseRentPaisa: dto.houseRentPaisa } : {}),
          ...(dto.medicalAllowancePaisa !== undefined
            ? { medicalAllowancePaisa: dto.medicalAllowancePaisa }
            : {}),
          ...(dto.otherAllowancesPaisa !== undefined
            ? { otherAllowancesPaisa: dto.otherAllowancesPaisa }
            : {}),
          ...(dto.incomeTaxPaisa !== undefined ? { incomeTaxPaisa: dto.incomeTaxPaisa } : {}),
          ...(dto.eobiPaisa !== undefined ? { eobiPaisa: dto.eobiPaisa } : {}),
          ...(dto.bankName !== undefined ? { bankName: dto.bankName } : {}),
          ...(encUpdate
            ? { bankAccountEnc: encUpdate.encrypted, bankAccountLast4: encUpdate.last4 }
            : {}),
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'STAFF_UPDATED',
      entityType: 'StaffProfile',
      entityId: updated.id,
      beforeJson: {
        baseSalaryPaisa: existing.baseSalaryPaisa,
        bankAccountMasked: maskBankAccount(existing.bankAccountLast4),
      },
      afterJson: {
        baseSalaryPaisa: updated.baseSalaryPaisa,
        bankAccountMasked: maskBankAccount(updated.bankAccountLast4),
        reason: dto.reason ?? null,
      },
    });

    return this.sanitizeStaffView(updated, caller);
  }

  async listLeaves(tenantId: string, caller: AuthenticatedUserContext) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const canSeeAll =
        isFinanceOrAdmin(caller.roles) ||
        caller.roles.includes('PRINCIPAL_DEAN') ||
        caller.roles.includes('HOD');

      if (canSeeAll) {
        return tx.staffLeaveRequest.findMany({
          where: { tenantId },
          include: {
            staff: {
              select: { id: true, staffCode: true, fullName: true, designation: true },
            },
          },
          orderBy: { createdAt: 'desc' },
        });
      }

      const selfProfile = await tx.staffProfile.findFirst({
        where: { tenantId, userId: caller.userId },
      });
      if (!selfProfile) return [];

      return tx.staffLeaveRequest.findMany({
        where: { tenantId, staffId: selfProfile.id },
        include: {
          staff: {
            select: { id: true, staffCode: true, fullName: true, designation: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      });
    });
  }

  async applyLeave(
    tenantId: string,
    caller: AuthenticatedUserContext,
    dto: StaffLeaveCreateDto,
  ) {
    const profile = await this.prisma.withTenant(tenantId, async (tx) => {
      return tx.staffProfile.findFirst({ where: { tenantId, userId: caller.userId } });
    });
    if (!profile) {
      throw new NotFoundException({
        code: 'STAFF_PROFILE_NOT_FOUND',
        message: 'No staff profile linked to the current user.',
      });
    }

    const created = await this.prisma.withTenant(tenantId, async (tx) => {
      return tx.staffLeaveRequest.create({
        data: {
          tenantId,
          staffId: profile.id,
          leaveType: dto.leaveType,
          startDate: new Date(dto.startDate),
          endDate: new Date(dto.endDate),
          daysCount: dto.daysCount,
          reason: dto.reason,
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'STAFF_LEAVE_APPLIED',
      entityType: 'StaffLeaveRequest',
      entityId: created.id,
      afterJson: { leaveType: dto.leaveType, daysCount: dto.daysCount },
    });

    return created;
  }

  async reviewLeave(
    tenantId: string,
    caller: AuthenticatedUserContext,
    leaveId: string,
    dto: StaffLeaveReviewDto,
  ) {
    const updated = await this.prisma.withTenant(tenantId, async (tx) => {
      const existing = await tx.staffLeaveRequest.findFirst({
        where: { id: leaveId, tenantId },
        include: { staff: true },
      });
      if (!existing) {
        throw new NotFoundException({ code: 'LEAVE_NOT_FOUND', message: 'Leave request not found.' });
      }
      if (existing.status !== 'PENDING') {
        throw new BadRequestException({
          code: 'LEAVE_ALREADY_REVIEWED',
          message: 'Leave request has already been reviewed.',
        });
      }

      if (dto.decision === 'APPROVED') {
        const balanceUpdate: Record<string, { decrement: number }> = {};
        if (existing.leaveType === 'ANNUAL') {
          balanceUpdate.annualLeaveBalance = { decrement: existing.daysCount };
        } else if (existing.leaveType === 'SICK') {
          balanceUpdate.sickLeaveBalance = { decrement: existing.daysCount };
        } else if (existing.leaveType === 'CASUAL') {
          balanceUpdate.casualLeaveBalance = { decrement: existing.daysCount };
        }
        if (Object.keys(balanceUpdate).length > 0) {
          await tx.staffProfile.update({
            where: { id: existing.staffId },
            data: balanceUpdate,
          });
        }
      }

      return tx.staffLeaveRequest.update({
        where: { id: leaveId },
        data: {
          status: dto.decision,
          reviewedByUserId: caller.userId,
          reviewedAt: new Date(),
          reviewNotes: dto.reviewNotes,
        },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'STAFF_LEAVE_REVIEWED',
      entityType: 'StaffLeaveRequest',
      entityId: leaveId,
      afterJson: { decision: dto.decision, reviewNotes: dto.reviewNotes },
    });

    return updated;
  }

  async listPayrollRuns(tenantId: string, caller: AuthenticatedUserContext) {
    if (!isFinanceOrAdmin(caller.roles)) {
      throw new ForbiddenException({
        code: 'PAYROLL_ACCESS_DENIED',
        message: 'Only Finance/Admin roles can view full payroll runs.',
      });
    }

    return this.prisma.withTenant(tenantId, async (tx) => {
      return tx.payrollRun.findMany({
        where: { tenantId },
        orderBy: { monthKey: 'desc' },
      });
    });
  }

  async createPayrollRun(
    tenantId: string,
    caller: AuthenticatedUserContext,
    dto: PayrollRunCreateDto,
  ) {
    if (!isFinanceOrAdmin(caller.roles)) {
      throw new ForbiddenException({
        code: 'PAYROLL_ACCESS_DENIED',
        message: 'Only Finance/Admin roles can run payroll.',
      });
    }

    const result = await this.prisma.withTenant(tenantId, async (tx) => {
      const existing = await tx.payrollRun.findFirst({
        where: { tenantId, monthKey: dto.monthKey },
      });
      if (existing) {
        throw new BadRequestException({
          code: 'PAYROLL_RUN_EXISTS',
          message: `Payroll run for ${dto.monthKey} already exists.`,
        });
      }

      const activeStaff = await tx.staffProfile.findMany({
        where: { tenantId, status: { in: ['ACTIVE', 'ON_LEAVE'] } },
      });

      const run = await tx.payrollRun.create({
        data: {
          tenantId,
          monthKey: dto.monthKey,
          status: 'PROCESSED',
          processedByUserId: caller.userId,
          staffCount: activeStaff.length,
        },
      });

      let totalGrossPaisa = 0;
      let totalDeductionsPaisa = 0;
      let totalNetPaisa = 0;

      for (const staff of activeStaff) {
        const grossPaisa =
          staff.baseSalaryPaisa +
          staff.houseRentPaisa +
          staff.medicalAllowancePaisa +
          staff.otherAllowancesPaisa;
        const deductionsPaisa = staff.incomeTaxPaisa + staff.eobiPaisa;
        const netPayPaisa = Math.max(0, grossPaisa - deductionsPaisa);

        totalGrossPaisa += grossPaisa;
        totalDeductionsPaisa += deductionsPaisa;
        totalNetPaisa += netPayPaisa;

        await tx.payslip.create({
          data: {
            tenantId,
            payrollRunId: run.id,
            staffId: staff.id,
            userId: staff.userId,
            staffCode: staff.staffCode,
            staffName: staff.fullName,
            designation: staff.designation,
            bankName: staff.bankName,
            bankAccountLast4: staff.bankAccountLast4,
            basicSalaryPaisa: staff.baseSalaryPaisa,
            houseRentPaisa: staff.houseRentPaisa,
            medicalAllowancePaisa: staff.medicalAllowancePaisa,
            otherAllowancesPaisa: staff.otherAllowancesPaisa,
            incomeTaxPaisa: staff.incomeTaxPaisa,
            eobiPaisa: staff.eobiPaisa,
            otherDeductionsPaisa: 0,
            grossPaisa,
            totalDeductionsPaisa: deductionsPaisa,
            netPayPaisa,
            status: 'PROCESSED',
          },
        });
      }

      return tx.payrollRun.update({
        where: { id: run.id },
        data: { totalGrossPaisa, totalDeductionsPaisa, totalNetPaisa },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'PAYROLL_RUN_CREATED',
      entityType: 'PayrollRun',
      entityId: result.id,
      afterJson: {
        monthKey: result.monthKey,
        staffCount: result.staffCount,
        totalNetPaisa: result.totalNetPaisa,
        reason: dto.reason ?? null,
      },
    });

    return result;
  }

  async adjustPayslip(
    tenantId: string,
    caller: AuthenticatedUserContext,
    payslipId: string,
    dto: PayslipAdjustmentDto,
  ) {
    if (!isFinanceOrAdmin(caller.roles)) {
      throw new ForbiddenException({
        code: 'PAYROLL_ACCESS_DENIED',
        message: 'Only Finance/Admin roles can adjust payslips.',
      });
    }

    const { before, after } = await this.prisma.withTenant(tenantId, async (tx) => {
      const existing = await tx.payslip.findFirst({ where: { id: payslipId, tenantId } });
      if (!existing) {
        throw new NotFoundException({ code: 'PAYSLIP_NOT_FOUND', message: 'Payslip not found.' });
      }
      if (existing.status === 'RELEASED') {
        throw new BadRequestException({
          code: 'PAYSLIP_ALREADY_RELEASED',
          message: 'Released payslips cannot be modified.',
        });
      }

      const grossPaisa =
        existing.basicSalaryPaisa +
        existing.houseRentPaisa +
        existing.medicalAllowancePaisa +
        dto.otherAllowancesPaisa;
      const totalDeductionsPaisa =
        existing.incomeTaxPaisa + existing.eobiPaisa + dto.otherDeductionsPaisa;
      const netPayPaisa = Math.max(0, grossPaisa - totalDeductionsPaisa);

      const updated = await tx.payslip.update({
        where: { id: payslipId },
        data: {
          otherAllowancesPaisa: dto.otherAllowancesPaisa,
          otherDeductionsPaisa: dto.otherDeductionsPaisa,
          grossPaisa,
          totalDeductionsPaisa,
          netPayPaisa,
        },
      });
      return { before: existing, after: updated };
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'PAYSLIP_ADJUSTED',
      entityType: 'Payslip',
      entityId: payslipId,
      beforeJson: {
        netPayPaisa: before.netPayPaisa,
        bankAccountMasked: maskBankAccount(before.bankAccountLast4),
      },
      afterJson: {
        netPayPaisa: after.netPayPaisa,
        bankAccountMasked: maskBankAccount(after.bankAccountLast4),
        reason: dto.reason,
      },
    });

    return after;
  }

  /**
   * Records an immutable reversal/adjustment entry for an already-released payslip
   * without modifying the original released payslip record.
   */
  async reverseReleasedPayslip(
    tenantId: string,
    caller: AuthenticatedUserContext,
    payslipId: string,
    dto: PayslipAdjustmentDto,
  ) {
    if (!isFinanceOrAdmin(caller.roles)) {
      throw new ForbiddenException({
        code: 'PAYROLL_ACCESS_DENIED',
        message: 'Only Finance/Admin roles can record payslip reversals.',
      });
    }

    const existing = await this.prisma.withTenant(tenantId, async (tx) => {
      return tx.payslip.findFirst({ where: { id: payslipId, tenantId } });
    });
    if (!existing) {
      throw new NotFoundException({ code: 'PAYSLIP_NOT_FOUND', message: 'Payslip not found.' });
    }
    if (existing.status !== 'RELEASED') {
      throw new BadRequestException({
        code: 'PAYSLIP_NOT_RELEASED',
        message: 'Only released payslips require a reversal/adjustment entry.',
      });
    }

    const netAdjustmentPaisa = dto.otherAllowancesPaisa - dto.otherDeductionsPaisa;
    const reversalEntry = {
      originalPayslipId: existing.id,
      staffCode: existing.staffCode,
      staffName: existing.staffName,
      bankAccountMasked: maskBankAccount(existing.bankAccountLast4),
      adjustmentAllowancesPaisa: dto.otherAllowancesPaisa,
      adjustmentDeductionsPaisa: dto.otherDeductionsPaisa,
      netAdjustmentPaisa,
      reason: dto.reason,
      recordedByUserId: caller.userId,
      recordedAt: new Date().toISOString(),
    };

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'PAYSLIP_REVERSAL_ADJUSTMENT',
      entityType: 'Payslip',
      entityId: existing.id,
      beforeJson: {
        netPayPaisa: existing.netPayPaisa,
        status: existing.status,
        bankAccountMasked: maskBankAccount(existing.bankAccountLast4),
      },
      afterJson: reversalEntry,
    });

    return reversalEntry;
  }

  async releasePayrollRun(tenantId: string, caller: AuthenticatedUserContext, runId: string) {
    if (!isFinanceOrAdmin(caller.roles)) {
      throw new ForbiddenException({
        code: 'PAYROLL_ACCESS_DENIED',
        message: 'Only Finance/Admin roles can release payroll.',
      });
    }

    const released = await this.prisma.withTenant(tenantId, async (tx) => {
      const run = await tx.payrollRun.findFirst({ where: { id: runId, tenantId } });
      if (!run) {
        throw new NotFoundException({ code: 'PAYROLL_RUN_NOT_FOUND', message: 'Payroll run not found.' });
      }
      const now = new Date();
      await tx.payslip.updateMany({
        where: { tenantId, payrollRunId: runId },
        data: { status: 'RELEASED', releasedAt: now },
      });
      return tx.payrollRun.update({
        where: { id: runId },
        data: { status: 'RELEASED', releasedByUserId: caller.userId, releasedAt: now },
      });
    });

    await this.audit.record({
      tenantId,
      actorUserId: caller.userId,
      actorRole: caller.roles[0] ?? null,
      action: 'PAYROLL_RUN_RELEASED',
      entityType: 'PayrollRun',
      entityId: runId,
      afterJson: { monthKey: released.monthKey, status: 'RELEASED' },
    });

    return released;
  }

  async listPayslips(tenantId: string, caller: AuthenticatedUserContext, runId?: string) {
    const canSeeAll = isFinanceOrAdmin(caller.roles);
    const isNonStaffOnly =
      !canSeeAll &&
      caller.roles.every((r) => r === 'STUDENT' || r === 'PARENT_GUARDIAN');
    if (isNonStaffOnly) {
      throw new ForbiddenException({
        code: 'PAYSLIP_ACCESS_DENIED',
        message: 'Students and parents cannot access staff payslips.',
      });
    }

    return this.prisma.withTenant(tenantId, async (tx) => {
      const rows = await tx.payslip.findMany({
        where: {
          tenantId,
          ...(runId ? { payrollRunId: runId } : {}),
          ...(canSeeAll ? {} : { userId: caller.userId }),
        },
        include: { payrollRun: { select: { monthKey: true } } },
        orderBy: { createdAt: 'desc' },
      });
      return rows.map((p) => ({
        ...p,
        bankAccountMasked: maskBankAccount(p.bankAccountLast4),
      }));
    });
  }

  async getPayslipById(tenantId: string, caller: AuthenticatedUserContext, payslipId: string) {
    const payslip = await this.prisma.withTenant(tenantId, async (tx) => {
      return tx.payslip.findFirst({
        where: { id: payslipId, tenantId },
        include: { payrollRun: { select: { monthKey: true } } },
      });
    });
    if (!payslip) {
      throw new NotFoundException({ code: 'PAYSLIP_NOT_FOUND', message: 'Payslip not found.' });
    }
    if (!isFinanceOrAdmin(caller.roles) && payslip.userId !== caller.userId) {
      throw new ForbiddenException({
        code: 'PAYSLIP_ACCESS_DENIED',
        message: 'You can only view your own payslip.',
      });
    }
    return {
      ...payslip,
      bankAccountMasked: maskBankAccount(payslip.bankAccountLast4),
    };
  }

  async getPayslipPdf(tenantId: string, caller: AuthenticatedUserContext, payslipId: string) {
    const payslip = await this.getPayslipById(tenantId, caller, payslipId);
    const tenant = await this.prisma.tenant.findUnique({ where: { id: tenantId } });
    const buffer = buildPayslipPdfBuffer({
      institutionName: tenant?.name ?? 'LMS Institution',
      monthKey: payslip.payrollRun.monthKey,
      staffCode: payslip.staffCode,
      staffName: payslip.staffName,
      designation: payslip.designation,
      bankName: payslip.bankName,
      bankAccountLast4: payslip.bankAccountLast4,
      basicSalaryPaisa: payslip.basicSalaryPaisa,
      houseRentPaisa: payslip.houseRentPaisa,
      medicalAllowancePaisa: payslip.medicalAllowancePaisa,
      otherAllowancesPaisa: payslip.otherAllowancesPaisa,
      incomeTaxPaisa: payslip.incomeTaxPaisa,
      eobiPaisa: payslip.eobiPaisa,
      otherDeductionsPaisa: payslip.otherDeductionsPaisa,
      grossPaisa: payslip.grossPaisa,
      totalDeductionsPaisa: payslip.totalDeductionsPaisa,
      netPayPaisa: payslip.netPayPaisa,
      status: payslip.status,
    });
    return { buffer, fileName: `payslip-${payslip.staffCode}-${payslip.payrollRun.monthKey}.pdf` };
  }
}
