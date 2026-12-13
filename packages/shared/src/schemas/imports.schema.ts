import { z } from 'zod';

export const IMPORT_ENTITIES = ['STUDENTS', 'STAFF', 'STRUCTURE'] as const;
export type ImportEntity = (typeof IMPORT_ENTITIES)[number];

export const bulkImportRequestSchema = z.object({
  entity: z.enum(IMPORT_ENTITIES),
  csvText: z.string().min(5, 'CSV content is required'),
});

export interface ImportRowValidationResult {
  rowNumber: number;
  admissionNo: string;
  studentName: string;
  classSection: string;
  guardianPhone: string;
  valid: boolean;
  error?: string;
}

export type BulkImportRequestDto = z.infer<typeof bulkImportRequestSchema>;
