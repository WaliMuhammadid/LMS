import { formatPaisaAsPkr } from '@lms/shared';

function escapePdf(input: string): string {
  return input.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function buildSimplePdf(lines: string[]): Buffer {
  const ops = [
    'BT',
    '/F1 11 Tf',
    '50 750 Td',
    ...lines.map((line, idx) => `${idx === 0 ? '' : '0 -18 Td '}(${escapePdf(line)}) Tj`),
    'ET',
  ].join('\n');

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${Buffer.byteLength(ops, 'utf8')} >>\nstream\n${ops}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  ];

  let body = '%PDF-1.4\n';
  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(body, 'utf8'));
    body += obj;
  }

  const xref = Buffer.byteLength(body, 'utf8');
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const off of offsets) {
    body += `${String(off).padStart(10, '0')} 00000 n \n`;
  }
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

  return Buffer.from(body, 'utf8');
}

export function buildChallanPdfBuffer(params: {
  institutionName: string;
  invoiceNo: string;
  studentName: string;
  rollNo: string;
  billingMonth: string;
  dueDate: string;
  items: Array<{ title: string; amountPaisa: number }>;
  totalPaisa: number;
}): Buffer {
  return buildSimplePdf([
    `${params.institutionName} - Bank Fee Challan (Bank / School / Student Copy)`,
    `Invoice No: ${params.invoiceNo} | Billing Month: ${params.billingMonth}`,
    `Student: ${params.studentName} (${params.rollNo}) | Due Date: ${params.dueDate}`,
    '------------------------------------------------------------------------',
    ...params.items.map((i) => `${i.title}: ${formatPaisaAsPkr(i.amountPaisa)}`),
    '------------------------------------------------------------------------',
    `Payable Before Due Date: ${formatPaisaAsPkr(params.totalPaisa)}`,
  ]);
}

export function buildReceiptPdfBuffer(params: {
  institutionName: string;
  receiptNo: string;
  invoiceNo: string;
  studentName: string;
  rollNo: string;
  provider: string;
  paidAt: string;
  amountPaisa: number;
  verificationToken: string;
}): Buffer {
  return buildSimplePdf([
    `${params.institutionName} - Official Fee Payment Receipt`,
    `Receipt No: ${params.receiptNo} | Invoice: ${params.invoiceNo}`,
    `Student: ${params.studentName} (${params.rollNo})`,
    `Payment Method: ${params.provider} | Paid At: ${params.paidAt}`,
    `Total Paid: ${formatPaisaAsPkr(params.amountPaisa)}`,
    `Verification Token: ${params.verificationToken}`,
  ]);
}
