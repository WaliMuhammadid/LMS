import { BadRequestException, ForbiddenException } from '@nestjs/common';
import { describe, expect, it, vi } from 'vitest';
import type { AuthenticatedUserContext, ResolvedTenantContext } from '../common/types/request-context';
import {
  decryptBackupBuffer,
  decryptSensitiveField,
  encryptBackupBuffer,
  encryptSensitiveField,
} from '../common/utils/crypto-vault';
import { AnalyticsService } from '../modules/analytics/analytics.service';
import { ReportsService } from '../modules/reports/reports.service';
import { StaffService } from '../modules/staff/staff.service';

const TENANT_ID = '11111111-1111-1111-1111-111111111111';
const TEACHER_A_USER = '22222222-2222-2222-2222-222222222221';
const TEACHER_B_USER = '22222222-2222-2222-2222-222222222222';
const ADMIN_USER = '33333333-3333-3333-3333-333333333333';
const STUDENT_USER = '44444444-4444-4444-4444-444444444444';

function makeUser(userId: string, role: string): AuthenticatedUserContext {
  return {
    userId,
    tenantId: TENANT_ID,
    sessionId: 'sess-1',
    email: `${role.toLowerCase()}@school.edu.pk`,
    fullName: role,
    roles: [role as AuthenticatedUserContext['roles'][number]],
    permissions: [],
  };
}

describe('Milestone 6 Part 6A Security & Business Rules', () => {
  it('encrypts and decrypts bank account numbers with AES-256-GCM and masks last 4 digits', () => {
    const { encrypted, last4 } = encryptSensitiveField('PK36HABB0000123456784821');
    expect(last4).toBe('4821');
    expect(encrypted).not.toContain('PK36HABB');
    expect(decryptSensitiveField(encrypted)).toBe('PK36HABB0000123456784821');

    const plainBackup = Buffer.from(JSON.stringify({ ok: true }), 'utf8');
    const { encryptedBuffer, checksumSha256 } = encryptBackupBuffer(plainBackup);
    expect(checksumSha256).toHaveLength(64);
    expect(encryptedBuffer.toString('utf8')).not.toContain('"ok":true');
    expect(decryptBackupBuffer(encryptedBuffer).toString('utf8')).toBe('{"ok":true}');
  });

  it('prevents teachers from viewing other teachers payslips or full bank account numbers', async () => {
    const enc = encryptSensitiveField('PK36HABB0000123456784821');
    const teacherAPayslip = {
      id: 'ps-a',
      tenantId: TENANT_ID,
      payrollRunId: 'run-1',
      staffId: 'stf-a',
      userId: TEACHER_A_USER,
      staffCode: 'STF-101',
      staffName: 'Ayesha Khan',
      designation: 'Math Teacher',
      bankName: 'HBL',
      bankAccountLast4: '4821',
      basicSalaryPaisa: 9500000,
      houseRentPaisa: 2000000,
      medicalAllowancePaisa: 1000000,
      otherAllowancesPaisa: 0,
      incomeTaxPaisa: 450000,
      eobiPaisa: 150000,
      otherDeductionsPaisa: 0,
      grossPaisa: 12500000,
      totalDeductionsPaisa: 600000,
      netPayPaisa: 11900000,
      status: 'RELEASED',
      payrollRun: { monthKey: '2026-11' },
    };
    const teacherBPayslip = {
      ...teacherAPayslip,
      id: 'ps-b',
      staffId: 'stf-b',
      userId: TEACHER_B_USER,
      staffCode: 'STF-102',
      staffName: 'Bilal Ahmed',
      bankAccountLast4: '9912',
    };

    const staffRows = [
      {
        id: 'stf-a',
        tenantId: TENANT_ID,
        userId: TEACHER_A_USER,
        staffCode: 'STF-101',
        fullName: 'Ayesha Khan',
        email: 'ayesha@school.edu.pk',
        phone: null,
        departmentId: null,
        designation: 'Math Teacher',
        roleCode: 'TEACHER',
        status: 'ACTIVE',
        joiningDate: new Date('2023-08-01'),
        weeklyWorkloadPeriods: 18,
        weeklyWorkloadTarget: 24,
        baseSalaryPaisa: 9500000,
        houseRentPaisa: 2000000,
        medicalAllowancePaisa: 1000000,
        otherAllowancesPaisa: 0,
        incomeTaxPaisa: 450000,
        eobiPaisa: 150000,
        bankName: 'HBL',
        bankAccountEnc: enc.encrypted,
        bankAccountLast4: enc.last4,
        annualLeaveBalance: 12,
        sickLeaveBalance: 7,
        casualLeaveBalance: 4,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'stf-b',
        tenantId: TENANT_ID,
        userId: TEACHER_B_USER,
        staffCode: 'STF-102',
        fullName: 'Bilal Ahmed',
        email: 'bilal@school.edu.pk',
        phone: null,
        departmentId: null,
        designation: 'Physics Teacher',
        roleCode: 'TEACHER',
        status: 'ACTIVE',
        joiningDate: new Date('2023-08-01'),
        weeklyWorkloadPeriods: 20,
        weeklyWorkloadTarget: 24,
        baseSalaryPaisa: 10500000,
        houseRentPaisa: 2000000,
        medicalAllowancePaisa: 1000000,
        otherAllowancesPaisa: 0,
        incomeTaxPaisa: 500000,
        eobiPaisa: 150000,
        bankName: 'Meezan',
        bankAccountEnc: enc.encrypted,
        bankAccountLast4: '9912',
        annualLeaveBalance: 15,
        sickLeaveBalance: 10,
        casualLeaveBalance: 5,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    const mockTx = {
      staffProfile: {
        findMany: vi.fn(async () => staffRows),
        findFirst: vi.fn(async ({ where }: { where: { id: string } }) =>
          staffRows.find((s) => s.id === where.id) ?? null,
        ),
      },
      payslip: {
        findMany: vi.fn(async ({ where }: { where: { userId?: string } }) => {
          const all = [teacherAPayslip, teacherBPayslip];
          return where.userId ? all.filter((p) => p.userId === where.userId) : all;
        }),
        findFirst: vi.fn(async ({ where }: { where: { id: string } }) => {
          return [teacherAPayslip, teacherBPayslip].find((p) => p.id === where.id) ?? null;
        }),
      },
    };

    const mockPrisma = {
      withTenant: vi.fn(async (_t: string, fn: (tx: typeof mockTx) => Promise<unknown>) => fn(mockTx)),
    };
    const mockAudit = { record: vi.fn(async () => undefined) };

    const service = new StaffService(mockPrisma as never, mockAudit as never);
    const teacherA = makeUser(TEACHER_A_USER, 'TEACHER');
    const admin = makeUser(ADMIN_USER, 'INSTITUTION_ADMIN');
    const student = makeUser(STUDENT_USER, 'STUDENT');

    // Teacher A listing payslips ONLY receives Teacher A's payslip
    const ownPayslips = await service.listPayslips(TENANT_ID, teacherA);
    expect(ownPayslips).toHaveLength(1);
    expect(ownPayslips[0].userId).toBe(TEACHER_A_USER);
    expect(ownPayslips[0].bankAccountMasked).toBe('•••• 4821');

    // Teacher A trying to fetch Teacher B's payslip is rejected with 403
    await expect(service.getPayslipById(TENANT_ID, teacherA, 'ps-b')).rejects.toThrow(
      ForbiddenException,
    );

    // Student cannot access payslips at all
    await expect(service.listPayslips(TENANT_ID, student)).rejects.toThrow(ForbiddenException);

    // Teacher A listing staff directory sees own salary, NOT Teacher B's salary, and never full bank account
    const directory = await service.listStaff(TENANT_ID, teacherA);
    expect(directory[0].baseSalaryPaisa).toBe(9500000);
    expect(directory[1].baseSalaryPaisa).toBeUndefined();
    expect(directory[0].bankAccountMasked).toBe('•••• 4821');
    expect((directory[0] as Record<string, unknown>).bankAccountEnc).toBeUndefined();

    // Teacher A cannot request full bank account even on own record
    await expect(service.getStaffById(TENANT_ID, teacherA, 'stf-a', true)).rejects.toThrow(
      ForbiddenException,
    );

    // Admin can view full bank account in edit form and it is audit-logged
    const adminView = await service.getStaffById(TENANT_ID, admin, 'stf-a', true);
    expect((adminView as { bankAccountNumber?: string }).bankAccountNumber).toBe(
      'PK36HABB0000123456784821',
    );
    expect(mockAudit.record).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'STAFF_BANK_ACCOUNT_VIEWED' }),
    );
  });

  it('restricts at-risk students from students/parents and scopes teachers to assigned sections', async () => {
    const mockTx = {
      courseOffering: {
        findMany: vi.fn(async () => [{ sectionId: 'sec-10a' }]),
      },
      student: {
        findMany: vi.fn(async () => [
          {
            id: 'stu-1',
            rollNo: '10A-01',
            fullName: 'Ali Raza',
            enrollments: [{ section: { name: 'Grade 10-A' } }],
            attendanceRecords: [{ status: 'ABSENT' }, { status: 'ABSENT' }, { status: 'PRESENT' }],
            termResults: [
              { letterGrade: 'F', weightedPercentage: 40 },
              { letterGrade: 'F', weightedPercentage: 45 },
            ],
            feeInvoices: [{ totalPaisa: BigInt(500000), paidPaisa: BigInt(0) }],
          },
        ]),
      },
    };
    const mockPrisma = {
      withTenant: vi.fn(async (_t: string, fn: (tx: typeof mockTx) => Promise<unknown>) => fn(mockTx)),
    };
    const mockAudit = { record: vi.fn(async () => undefined) };
    const analytics = new AnalyticsService(mockPrisma as never, mockAudit as never);

    await expect(
      analytics.getAtRiskStudents(TENANT_ID, makeUser(STUDENT_USER, 'STUDENT')),
    ).rejects.toThrow(ForbiddenException);

    await expect(
      analytics.getAtRiskStudents(TENANT_ID, makeUser(STUDENT_USER, 'PARENT_GUARDIAN')),
    ).rejects.toThrow(ForbiddenException);

    const teacherScoped = await analytics.getAtRiskStudents(
      TENANT_ID,
      makeUser(TEACHER_A_USER, 'TEACHER'),
    );
    expect(teacherScoped).toHaveLength(1);
    expect(teacherScoped[0].triggers.map((t) => t.code)).toEqual([
      'LOW_ATTENDANCE',
      'FAILING_SUBJECTS',
      'OVERDUE_FEES',
    ]);
  });

  it('enforces MODULE_NOT_IN_PLAN on plan-gated reports and audit-logs report/backup downloads', async () => {
    const mockTx = {
      student: { findMany: vi.fn(async () => []) },
      staffProfile: { findMany: vi.fn(async () => []) },
      feeInvoice: { findMany: vi.fn(async () => []) },
      reportExportJob: {
        create: vi.fn(async ({ data }: { data: Record<string, unknown> }) => ({
          id: 'rep-1',
          ...data,
          createdAt: new Date(),
        })),
        findFirst: vi.fn(async () => ({
          id: 'rep-1',
          tenantId: TENANT_ID,
          reportType: 'STAFF_PAYROLL_LEAVE',
          format: 'PDF',
          fileName: 'staff.pdf',
          createdAt: new Date(),
        })),
      },
      tenantBackupArchive: {
        create: vi.fn(async ({ data }: { data: Record<string, unknown> }) => ({
          id: 'bak-1',
          ...data,
          createdAt: new Date(),
        })),
        findFirst: vi.fn(async () => ({
          id: 'bak-1',
          tenantId: TENANT_ID,
          scope: 'FULL_TENANT',
          encryptionAlg: 'AES-256-GCM',
        })),
      },
    };
    const mockPrisma = {
      withTenant: vi.fn(async (_t: string, fn: (tx: typeof mockTx) => Promise<unknown>) => fn(mockTx)),
    };
    const mockAudit = { record: vi.fn(async () => undefined) };

    const reports = new ReportsService(mockPrisma as never, mockAudit as never);
    const tenant: ResolvedTenantContext = {
      id: TENANT_ID,
      slug: 'crescent',
      name: 'Crescent Grammar School',
      academicMode: 'K12_SCHOOL',
      status: 'ACTIVE',
      planCode: 'STARTER',
      enabledModules: [],
      defaultLocale: 'en',
    };
    const admin = makeUser(ADMIN_USER, 'INSTITUTION_ADMIN');

    await expect(
      reports.generateReport(tenant, admin, {
        reportType: 'LIBRARY_ANALYTICS',
        format: 'PDF',
      }),
    ).rejects.toMatchObject({
      response: expect.objectContaining({ code: 'MODULE_NOT_IN_PLAN' }),
    });

    await reports.generateReport(tenant, admin, {
      reportType: 'STAFF_PAYROLL_LEAVE',
      format: 'PDF',
    });
    expect(mockAudit.record).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'REPORT_EXPORTED' }),
    );

    await reports.downloadReport(TENANT_ID, admin, 'rep-1');
    expect(mockAudit.record).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'REPORT_DOWNLOADED' }),
    );

    await reports.createBackupExport(TENANT_ID, admin, {
      scope: 'FULL_TENANT',
      reason: 'Monthly archival',
    });
    expect(mockAudit.record).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'BACKUP_CREATED' }),
    );

    await reports.downloadBackup(TENANT_ID, admin, 'bak-1');
    expect(mockAudit.record).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'BACKUP_DOWNLOADED' }),
    );
  });

  it('blocks editing a released payslip and only allows an audit-logged reversal/adjustment entry with a reason', async () => {
    const releasedPayslip = {
      id: 'ps-released',
      tenantId: TENANT_ID,
      payrollRunId: 'run-1',
      staffId: 'stf-a',
      userId: TEACHER_A_USER,
      staffCode: 'STF-101',
      staffName: 'Ayesha Khan',
      designation: 'Math Teacher',
      bankName: 'HBL',
      bankAccountLast4: '4821',
      basicSalaryPaisa: 9500000,
      houseRentPaisa: 2000000,
      medicalAllowancePaisa: 1000000,
      otherAllowancesPaisa: 0,
      incomeTaxPaisa: 450000,
      eobiPaisa: 150000,
      otherDeductionsPaisa: 0,
      grossPaisa: 12500000,
      totalDeductionsPaisa: 600000,
      netPayPaisa: 11900000,
      status: 'RELEASED',
    };

    const updateSpy = vi.fn();
    const mockTx = {
      payslip: {
        findFirst: vi.fn(async () => releasedPayslip),
        update: updateSpy,
      },
    };
    const mockPrisma = {
      withTenant: vi.fn(async (_t: string, fn: (tx: typeof mockTx) => Promise<unknown>) => fn(mockTx)),
    };
    const mockAudit = { record: vi.fn(async () => undefined) };

    const service = new StaffService(mockPrisma as never, mockAudit as never);
    const admin = makeUser(ADMIN_USER, 'INSTITUTION_ADMIN');

    await expect(
      service.adjustPayslip(TENANT_ID, admin, 'ps-released', {
        otherAllowancesPaisa: 500000,
        otherDeductionsPaisa: 0,
        reason: 'Direct edit attempt',
      }),
    ).rejects.toThrow(BadRequestException);
    expect(updateSpy).not.toHaveBeenCalled();

    const reversal = await service.reverseReleasedPayslip(TENANT_ID, admin, 'ps-released', {
      otherAllowancesPaisa: 500000,
      otherDeductionsPaisa: 0,
      reason: 'Correction for missed lab allowance',
    });

    expect(reversal.netAdjustmentPaisa).toBe(500000);
    expect(reversal.bankAccountMasked).toBe('•••• 4821');
    expect(updateSpy).not.toHaveBeenCalled();
    expect(mockAudit.record).toHaveBeenCalledWith(
      expect.objectContaining({
        action: 'PAYSLIP_REVERSAL_ADJUSTMENT',
        entityId: 'ps-released',
        afterJson: expect.objectContaining({
          reason: 'Correction for missed lab allowance',
          bankAccountMasked: '•••• 4821',
        }),
      }),
    );
  });
});
