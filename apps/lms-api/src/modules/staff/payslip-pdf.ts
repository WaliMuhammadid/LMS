import { formatPaisaAsPkr, maskBankAccount } from '@lms/shared';
import { buildSimplePdf } from '../../common/utils/pdf-builder';

export function buildPayslipPdfBuffer(params: {
  institutionName: string;
  monthKey: string;
  staffCode: string;
  staffName: string;
  designation: string;
  bankName: string;
  bankAccountLast4: string;
  basicSalaryPaisa: number;
  houseRentPaisa: number;
  medicalAllowancePaisa: number;
  otherAllowancesPaisa: number;
  incomeTaxPaisa: number;
  eobiPaisa: number;
  otherDeductionsPaisa: number;
  grossPaisa: number;
  totalDeductionsPaisa: number;
  netPayPaisa: number;
  status: string;
}): Buffer {
  const lines = [
    `${params.institutionName} - OFFICIAL PAYSLIP`,
    `Pay Period: ${params.monthKey} | Status: ${params.status}`,
    '------------------------------------------------------------------------',
    `Employee: ${params.staffName} (${params.staffCode})`,
    `Designation: ${params.designation}`,
    `Bank Account: ${params.bankName} ${maskBankAccount(params.bankAccountLast4)} (AES-256 Encrypted)`,
    '------------------------------------------------------------------------',
    'EARNINGS',
    `  Basic Salary:       ${formatPaisaAsPkr(params.basicSalaryPaisa)}`,
    `  House Rent:         ${formatPaisaAsPkr(params.houseRentPaisa)}`,
    `  Medical Allowance:  ${formatPaisaAsPkr(params.medicalAllowancePaisa)}`,
    `  Other Allowances:   ${formatPaisaAsPkr(params.otherAllowancesPaisa)}`,
    `  Gross Earnings:     ${formatPaisaAsPkr(params.grossPaisa)}`,
    '------------------------------------------------------------------------',
    'DEDUCTIONS',
    `  Income Tax:         ${formatPaisaAsPkr(params.incomeTaxPaisa)}`,
    `  EOBI:               ${formatPaisaAsPkr(params.eobiPaisa)}`,
    `  Other Deductions:   ${formatPaisaAsPkr(params.otherDeductionsPaisa)}`,
    `  Total Deductions:   ${formatPaisaAsPkr(params.totalDeductionsPaisa)}`,
    '------------------------------------------------------------------------',
    `NET PAY TRANSFERRED:  ${formatPaisaAsPkr(params.netPayPaisa)}`,
    '------------------------------------------------------------------------',
    'Confidential: Generated for employee and authorized Finance/Admin only.',
  ];
  return buildSimplePdf(lines);
}
