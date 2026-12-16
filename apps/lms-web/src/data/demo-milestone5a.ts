import type { FeeInvoiceStatusValue, FeePaymentProviderValue } from '@lms/shared';

export interface DemoPaymentRow {
  receiptNo: string;
  studentName: string;
  classLabel: string;
  provider: FeePaymentProviderValue;
  amountPaisa: number;
  status: FeeInvoiceStatusValue;
}

export const DEMO_RECENT_PAYMENTS: DemoPaymentRow[] = [
  { receiptNo: 'RCP-2026-00014', studentName: 'Ayesha Siddiqui', classLabel: 'Grade 9-A • #14', provider: 'PAYFAST', amountPaisa: 1850000, status: 'PAID' },
  { receiptNo: 'RCP-2026-00013', studentName: 'Hamza Tariq', classLabel: 'Grade 7-B • #08', provider: 'JAZZCASH', amountPaisa: 1650000, status: 'PAID' },
  { receiptNo: 'RCP-2026-00012', studentName: 'Zainab Farooq', classLabel: 'Grade 10-A • #22', provider: 'EASYPAISA', amountPaisa: 1850000, status: 'PAID' },
  { receiptNo: 'RCP-2026-00011', studentName: 'Bilal Ahmed', classLabel: 'Grade 8-C • #05', provider: 'BANK_CHALLAN', amountPaisa: 1650000, status: 'PAID' },
  { receiptNo: 'RCP-2026-00010', studentName: 'Mahnoor Javed', classLabel: 'Grade 6-A • #19', provider: 'CASH', amountPaisa: 1500000, status: 'PAID' },
];

export interface DemoChallanQueueItem {
  id: string;
  studentName: string;
  rollNo: string;
  invoiceNo: string;
  bankName: string;
  referenceNo: string;
  paidDate: string;
  amountPaisa: number;
  uploadedAgo: string;
  status: 'PENDING' | 'VERIFIED' | 'REJECTED';
}

export const DEMO_CHALLAN_QUEUE: DemoChallanQueueItem[] = [
  {
    id: 'chl-1',
    studentName: 'Ali Raza',
    rollNo: '10A-018',
    invoiceNo: 'INV-2026-0412',
    bankName: 'HBL Gulberg Branch',
    referenceNo: 'HBL-9920144',
    paidDate: 'Oct 14, 2026',
    amountPaisa: 1850000,
    uploadedAgo: '12 mins ago',
    status: 'PENDING',
  },
  {
    id: 'chl-2',
    studentName: 'Ayesha Khan',
    rollNo: '10A-004',
    invoiceNo: 'INV-2026-0411',
    bankName: 'Meezan Bank DHA',
    referenceNo: 'MBL-5520194',
    paidDate: 'Oct 14, 2026',
    amountPaisa: 1850000,
    uploadedAgo: '28 mins ago',
    status: 'PENDING',
  },
  {
    id: 'chl-3',
    studentName: 'Bilal Ahmed',
    rollNo: '9B-011',
    invoiceNo: 'INV-2026-0409',
    bankName: 'HBL Model Town',
    referenceNo: 'HBL-8841201',
    paidDate: 'Oct 14, 2026',
    amountPaisa: 1650000,
    uploadedAgo: '1 hour ago',
    status: 'PENDING',
  },
];

export const DEMO_FEE_LINE_ITEMS = [
  { id: 'li-1', title: 'Tuition Fee', titleUr: 'ٹیوشن فیس', amountPaisa: 1500000 },
  { id: 'li-2', title: 'Computer Lab Fee', titleUr: 'کمپیوٹر لیب فیس', amountPaisa: 200000 },
  { id: 'li-3', title: 'Library & Exam Fee', titleUr: 'لائبریری و امتحان فیس', amountPaisa: 150000 },
];

export const DEMO_DEFAULTERS = [
  { id: 'df-1', studentName: 'Ali Raza', rollNo: '10A-018', guardianPhone: '+92 300 5550192', invoiceNo: 'INV-2026-0412', daysOverdue: 12, balancePaisa: 1850000, lastReminder: 'Oct 12, 2026 • SMS' },
  { id: 'df-2', studentName: 'Bilal Ahmed', rollNo: '9B-011', guardianPhone: '+92 321 5550148', invoiceNo: 'INV-2026-0398', daysOverdue: 24, balancePaisa: 2200000, lastReminder: 'Oct 05, 2026 • WhatsApp' },
  { id: 'df-3', studentName: 'Hamza Siddiqui', rollNo: '10A-015', guardianPhone: '+92 333 5550184', invoiceNo: 'INV-2026-0341', daysOverdue: 45, balancePaisa: 2800000, lastReminder: 'Sep 28, 2026 • SMS' },
  { id: 'df-4', studentName: 'Zainab Fatima', rollNo: '8A-004', guardianPhone: '+92 301 5550119', invoiceNo: 'INV-2026-0289', daysOverdue: 68, balancePaisa: 3450000, lastReminder: 'Never' },
];
