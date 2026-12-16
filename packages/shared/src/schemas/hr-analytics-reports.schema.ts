import { z } from 'zod';

export const STAFF_EMPLOYMENT_STATUSES = ['ACTIVE', 'ON_LEAVE', 'INACTIVE'] as const;
export type StaffEmploymentStatus = (typeof STAFF_EMPLOYMENT_STATUSES)[number];

export const STAFF_LEAVE_TYPES = ['ANNUAL', 'SICK', 'CASUAL', 'UNPAID'] as const;
export type StaffLeaveType = (typeof STAFF_LEAVE_TYPES)[number];

export const STAFF_LEAVE_STATUSES = ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'] as const;
export type StaffLeaveStatus = (typeof STAFF_LEAVE_STATUSES)[number];

export const PAYROLL_RUN_STATUSES = ['DRAFT', 'PROCESSED', 'RELEASED'] as const;
export type PayrollRunStatus = (typeof PAYROLL_RUN_STATUSES)[number];

export const REPORT_TYPES = [
  'TRANSCRIPTS',
  'ATTENDANCE_REGISTER',
  'FEE_COLLECTION_DEFAULTERS',
  'STAFF_PAYROLL_LEAVE',
  'ACADEMIC_AT_RISK',
  'AUDIT_LOGS',
  'LIBRARY_ANALYTICS',
  'TRANSPORT_ANALYTICS',
] as const;
export type ReportType = (typeof REPORT_TYPES)[number];

export const REPORT_FORMATS = ['PDF', 'XLSX'] as const;
export type ReportFormat = (typeof REPORT_FORMATS)[number];

export const BACKUP_SCOPES = ['FULL_TENANT', 'ACADEMIC_ONLY', 'FINANCE_HR_ONLY'] as const;
export type BackupScope = (typeof BACKUP_SCOPES)[number];

export const staffProfileCreateSchema = z.object({
  userId: z.string().uuid(),
  staffCode: z.string().trim().min(2).max(40),
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email(),
  phone: z.string().trim().min(5).max(30).optional(),
  departmentId: z.string().uuid().optional(),
  designation: z.string().trim().min(2).max(100),
  roleCode: z.string().trim().min(2).max(50),
  joiningDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  weeklyWorkloadPeriods: z.number().int().min(0).max(60).default(18),
  weeklyWorkloadTarget: z.number().int().min(1).max(60).default(24),
  baseSalaryPaisa: z.number().int().min(0),
  houseRentPaisa: z.number().int().min(0).default(0),
  medicalAllowancePaisa: z.number().int().min(0).default(0),
  otherAllowancesPaisa: z.number().int().min(0).default(0),
  incomeTaxPaisa: z.number().int().min(0).default(0),
  eobiPaisa: z.number().int().min(0).default(0),
  bankName: z.string().trim().min(2).max(100),
  bankAccountNumber: z.string().trim().min(6).max(40),
  annualLeaveBalance: z.number().int().min(0).max(60).default(15),
  sickLeaveBalance: z.number().int().min(0).max(60).default(10),
  casualLeaveBalance: z.number().int().min(0).max(60).default(5),
});

export type StaffProfileCreateDto = z.infer<typeof staffProfileCreateSchema>;

export const staffProfileUpdateSchema = staffProfileCreateSchema
  .omit({ userId: true, staffCode: true })
  .partial()
  .extend({
    status: z.enum(STAFF_EMPLOYMENT_STATUSES).optional(),
    reason: z.string().trim().min(3).max(250).optional(),
  });

export type StaffProfileUpdateDto = z.infer<typeof staffProfileUpdateSchema>;

export const staffLeaveCreateSchema = z.object({
  leaveType: z.enum(STAFF_LEAVE_TYPES),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  daysCount: z.number().int().min(1).max(60),
  reason: z.string().trim().min(5).max(500),
});

export type StaffLeaveCreateDto = z.infer<typeof staffLeaveCreateSchema>;

export const staffLeaveReviewSchema = z.object({
  decision: z.enum(['APPROVED', 'REJECTED']),
  reviewNotes: z.string().trim().min(3).max(400),
});

export type StaffLeaveReviewDto = z.infer<typeof staffLeaveReviewSchema>;

export const payrollRunCreateSchema = z.object({
  monthKey: z.string().regex(/^\d{4}-\d{2}$/),
  reason: z.string().trim().min(3).max(250).optional(),
});

export type PayrollRunCreateDto = z.infer<typeof payrollRunCreateSchema>;

export const payslipAdjustmentSchema = z.object({
  otherAllowancesPaisa: z.number().int().min(0),
  otherDeductionsPaisa: z.number().int().min(0),
  reason: z.string().trim().min(3).max(250),
});

export type PayslipAdjustmentDto = z.infer<typeof payslipAdjustmentSchema>;

export const generateReportSchema = z.object({
  reportType: z.enum(REPORT_TYPES),
  format: z.enum(REPORT_FORMATS),
  termId: z.string().uuid().optional(),
  sectionId: z.string().uuid().optional(),
  fromDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  toDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
});

export type GenerateReportDto = z.infer<typeof generateReportSchema>;

export const createBackupExportSchema = z.object({
  scope: z.enum(BACKUP_SCOPES).default('FULL_TENANT'),
  reason: z.string().trim().min(3).max(250),
});

export type CreateBackupExportDto = z.infer<typeof createBackupExportSchema>;

/**
 * Masks a bank account number so only the last 4 digits are ever exposed.
 */
export function maskBankAccount(accountNumber: string): string {
  const cleaned = accountNumber.replace(/\s+/g, '');
  if (!cleaned) return '••••';
  const last4 = cleaned.slice(-4);
  return `•••• ${last4}`;
}

export interface AtRiskTrigger {
  code: 'LOW_ATTENDANCE' | 'FAILING_SUBJECTS' | 'OVERDUE_FEES';
  label: string;
  severity: 'HIGH' | 'MEDIUM';
}

/**
 * Computes standardized early-warning risk triggers for a student.
 */
export function computeAtRiskTriggers(input: {
  attendancePct: number;
  failingSubjectsCount: number;
  overdueAmountPaisa: number;
}): AtRiskTrigger[] {
  const triggers: AtRiskTrigger[] = [];
  if (input.attendancePct < 75) {
    triggers.push({
      code: 'LOW_ATTENDANCE',
      label: 'Attendance < 75%',
      severity: input.attendancePct < 65 ? 'HIGH' : 'MEDIUM',
    });
  }
  if (input.failingSubjectsCount >= 2) {
    triggers.push({
      code: 'FAILING_SUBJECTS',
      label: 'Failing >= 2 Subjects',
      severity: 'HIGH',
    });
  }
  if (input.overdueAmountPaisa > 0) {
    triggers.push({
      code: 'OVERDUE_FEES',
      label: 'Overdue Fees',
      severity: 'MEDIUM',
    });
  }
  return triggers;
}
