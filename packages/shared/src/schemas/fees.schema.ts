import { z } from 'zod';

export const feePaymentProviderSchema = z.enum([
  'PAYFAST',
  'JAZZCASH',
  'EASYPAISA',
  'BANK_CHALLAN',
  'CASH',
]);

export const feeInvoiceStatusSchema = z.enum([
  'ISSUED',
  'PENDING_VERIFICATION',
  'PARTIAL',
  'PAID',
  'OVERDUE',
  'REJECTED',
  'REVERSED',
]);

export const feeLineItemSchema = z.object({
  title: z.string().trim().min(2).max(120),
  amountPaisa: z.number().int().nonnegative(),
});

export const createFeeStructureSchema = z.object({
  name: z.string().trim().min(2).max(120),
  termId: z.string().uuid(),
  classId: z.string().uuid(),
  dueDaysAfterIssue: z.number().int().min(1).max(180).default(15),
  lateFeePaisa: z.number().int().nonnegative().default(0),
  items: z.array(feeLineItemSchema).min(1),
});

export const bulkGenerateInvoicesSchema = z.object({
  feeStructureId: z.string().uuid(),
  sectionId: z.string().uuid(),
  dueDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  billingMonth: z.string().trim().min(3).max(40),
});

export const applyFeeWaiverSchema = z.object({
  amountPaisa: z.number().int().positive(),
  reason: z.string().trim().min(3).max(300),
});

export const recordCashPaymentSchema = z.object({
  amountPaisa: z.number().int().positive(),
  reason: z.string().trim().min(3).max(300),
  receivedReference: z.string().trim().max(80).optional(),
});

export const submitBankChallanSchema = z.object({
  bankName: z.string().trim().min(2).max(100),
  referenceNo: z.string().trim().min(3).max(80),
  paidDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  amountPaisa: z.number().int().positive(),
  slipStorageKey: z.string().trim().min(3).max(255),
});

export const reviewBankChallanSchema = z.object({
  decision: z.enum(['VERIFIED', 'REJECTED']),
  reason: z.string().trim().max(300).optional(),
});

export const initiateGatewayCheckoutSchema = z.object({
  provider: z.enum(['PAYFAST', 'JAZZCASH', 'EASYPAISA']),
  returnUrl: z.string().url().optional(),
});

export const createFeeReversalSchema = z.object({
  amountPaisa: z.number().int().positive(),
  reason: z.string().trim().min(5).max(300),
});

export type FeePaymentProviderValue = z.infer<typeof feePaymentProviderSchema>;
export type FeeInvoiceStatusValue = z.infer<typeof feeInvoiceStatusSchema>;
export type CreateFeeStructureDto = z.infer<typeof createFeeStructureSchema>;
export type BulkGenerateInvoicesDto = z.infer<typeof bulkGenerateInvoicesSchema>;
export type ApplyFeeWaiverDto = z.infer<typeof applyFeeWaiverSchema>;
export type RecordCashPaymentDto = z.infer<typeof recordCashPaymentSchema>;
export type SubmitBankChallanDto = z.infer<typeof submitBankChallanSchema>;
export type ReviewBankChallanDto = z.infer<typeof reviewBankChallanSchema>;
export type InitiateGatewayCheckoutDto = z.infer<typeof initiateGatewayCheckoutSchema>;
export type CreateFeeReversalDto = z.infer<typeof createFeeReversalSchema>;
