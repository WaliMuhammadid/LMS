import { computeAtRiskTriggers, type AtRiskTrigger } from '@lms/shared';

export interface DemoStaffMember {
  id: string;
  staffCode: string;
  fullName: string;
  fullNameUr: string;
  designation: string;
  department: string;
  weeklyPeriods: number;
  weeklyTarget: number;
  status: 'ACTIVE' | 'ON_LEAVE' | 'INACTIVE';
  bankName: string;
  bankAccountMasked: string;
  basicSalaryPaisa: number;
  houseRentPaisa: number;
  medicalAllowancePaisa: number;
  incomeTaxPaisa: number;
  eobiPaisa: number;
}

export const DEMO_STAFF: DemoStaffMember[] = [
  {
    id: 'stf-1042',
    staffCode: 'STF-1042',
    fullName: 'Ayesha Khan',
    fullNameUr: 'عائشہ خان',
    designation: 'Senior Mathematics Teacher',
    department: 'Mathematics',
    weeklyPeriods: 18,
    weeklyTarget: 24,
    status: 'ACTIVE',
    bankName: 'HBL',
    bankAccountMasked: '•••• 4821',
    basicSalaryPaisa: 9500000,
    houseRentPaisa: 2000000,
    medicalAllowancePaisa: 1000000,
    incomeTaxPaisa: 450000,
    eobiPaisa: 150000,
  },
  {
    id: 'stf-1048',
    staffCode: 'STF-1048',
    fullName: 'Prof. Sajid Ali',
    fullNameUr: 'پروفیسر ساجد علی',
    designation: 'Physics Lecturer',
    department: 'Science',
    weeklyPeriods: 20,
    weeklyTarget: 24,
    status: 'ACTIVE',
    bankName: 'Meezan Bank',
    bankAccountMasked: '•••• 9912',
    basicSalaryPaisa: 10500000,
    houseRentPaisa: 2200000,
    medicalAllowancePaisa: 1000000,
    incomeTaxPaisa: 520000,
    eobiPaisa: 150000,
  },
  {
    id: 'stf-1054',
    staffCode: 'STF-1054',
    fullName: 'Dr. Kamran Raza',
    fullNameUr: 'ڈاکٹر کامران رضا',
    designation: 'Chemistry Coordinator',
    department: 'Science',
    weeklyPeriods: 16,
    weeklyTarget: 24,
    status: 'ON_LEAVE',
    bankName: 'UBL',
    bankAccountMasked: '•••• 3104',
    basicSalaryPaisa: 11000000,
    houseRentPaisa: 2500000,
    medicalAllowancePaisa: 1200000,
    incomeTaxPaisa: 600000,
    eobiPaisa: 150000,
  },
  {
    id: 'stf-1061',
    staffCode: 'STF-1061',
    fullName: 'Sana Nawaz',
    fullNameUr: 'ثنا نواز',
    designation: 'English & Homeroom Teacher',
    department: 'Humanities',
    weeklyPeriods: 19,
    weeklyTarget: 24,
    status: 'ACTIVE',
    bankName: 'MCB',
    bankAccountMasked: '•••• 7740',
    basicSalaryPaisa: 8500000,
    houseRentPaisa: 1800000,
    medicalAllowancePaisa: 800000,
    incomeTaxPaisa: 350000,
    eobiPaisa: 150000,
  },
];

export interface DemoLeaveRequest {
  id: string;
  staffName: string;
  designation: string;
  leaveType: 'ANNUAL' | 'SICK' | 'CASUAL';
  dates: string;
  daysCount: number;
  reason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export const DEMO_LEAVES: DemoLeaveRequest[] = [
  {
    id: 'lv-1',
    staffName: 'Ayesha Khan',
    designation: 'Senior Mathematics Teacher',
    leaveType: 'ANNUAL',
    dates: '2026-11-24 to 2026-11-26',
    daysCount: 3,
    reason: 'Family wedding in Lahore; substitute lesson plans shared.',
    status: 'PENDING',
  },
  {
    id: 'lv-2',
    staffName: 'Dr. Kamran Raza',
    designation: 'Chemistry Coordinator',
    leaveType: 'SICK',
    dates: '2026-11-18 to 2026-11-19',
    daysCount: 2,
    reason: 'Seasonal fever; medical certificate attached.',
    status: 'PENDING',
  },
  {
    id: 'lv-3',
    staffName: 'Sana Nawaz',
    designation: 'English & Homeroom Teacher',
    leaveType: 'CASUAL',
    dates: '2026-11-12',
    daysCount: 1,
    reason: 'Personal documentation appointment.',
    status: 'APPROVED',
  },
];

export interface DemoAtRiskStudent {
  id: string;
  name: string;
  section: string;
  attendancePct: number;
  gpa: number;
  overdueAmountPaisa: number;
  triggers: AtRiskTrigger[];
}

export const DEMO_AT_RISK_STUDENTS: DemoAtRiskStudent[] = [
  {
    id: 'stu-1',
    name: 'Ali Raza',
    section: 'Grade 10-A',
    attendancePct: 68.4,
    gpa: 1.85,
    overdueAmountPaisa: 0,
    triggers: computeAtRiskTriggers({
      attendancePct: 68.4,
      failingSubjectsCount: 2,
      overdueAmountPaisa: 0,
    }),
  },
  {
    id: 'stu-2',
    name: 'Bilal Ahmed',
    section: 'Grade 9-B',
    attendancePct: 71.0,
    gpa: 1.6,
    overdueAmountPaisa: 0,
    triggers: computeAtRiskTriggers({
      attendancePct: 71.0,
      failingSubjectsCount: 3,
      overdueAmountPaisa: 0,
    }),
  },
  {
    id: 'stu-3',
    name: 'Hamza Siddiqui',
    section: 'Grade 10-A',
    attendancePct: 82.5,
    gpa: 2.4,
    overdueAmountPaisa: 1200000,
    triggers: computeAtRiskTriggers({
      attendancePct: 82.5,
      failingSubjectsCount: 0,
      overdueAmountPaisa: 1200000,
    }),
  },
  {
    id: 'stu-4',
    name: 'Zainab Fatima',
    section: 'Grade 8-A',
    attendancePct: 64.2,
    gpa: 1.45,
    overdueAmountPaisa: 0,
    triggers: computeAtRiskTriggers({
      attendancePct: 64.2,
      failingSubjectsCount: 2,
      overdueAmountPaisa: 0,
    }),
  },
];

export const DEMO_REPORT_CARDS = [
  {
    type: 'TRANSCRIPTS' as const,
    title: 'Student Transcripts & Report Cards',
    desc: 'Official term-wise academic transcripts, GPA summaries, and printable report cards.',
    planGated: false,
  },
  {
    type: 'ATTENDANCE_REGISTER' as const,
    title: 'Attendance Registers (Daily & Subject)',
    desc: 'Daily homeroom roll-calls, subject-level attendance percentages, and absence alerts.',
    planGated: false,
  },
  {
    type: 'FEE_COLLECTION_DEFAULTERS' as const,
    title: 'Fee Collection & Defaulters',
    desc: 'Tuition ledger, paid challans, reversals, and overdue balance aging lists.',
    planGated: false,
  },
  {
    type: 'STAFF_PAYROLL_LEAVE' as const,
    title: 'Staff Payroll & Leave Summary',
    desc: 'Monthly salary disbursements (masked bank accounts), deductions, and leave balances.',
    planGated: false,
  },
  {
    type: 'ACADEMIC_AT_RISK' as const,
    title: 'Academic Performance & At-Risk',
    desc: 'Cohort grade distributions, subject pass rates, and early-warning student flags.',
    planGated: false,
  },
  {
    type: 'AUDIT_LOGS' as const,
    title: 'Immutable Audit Logs',
    desc: 'Tamper-evident system activity trail for grade edits, payroll runs, and exports.',
    planGated: false,
  },
  {
    type: 'LIBRARY_ANALYTICS' as const,
    title: 'Library Circulation & Inventory',
    desc: 'Book circulation, overdue fines, and catalog utilization metrics.',
    planGated: true,
  },
  {
    type: 'TRANSPORT_ANALYTICS' as const,
    title: 'Transport Routes & Fleet',
    desc: 'Bus route occupancy, stop manifests, and transport fee reconciliation.',
    planGated: true,
  },
];
