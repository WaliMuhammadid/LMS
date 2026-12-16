import { z } from 'zod';

export const attendanceStatusSchema = z.enum(['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']);

export const saveAttendanceSessionSchema = z.object({
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  sectionId: z.string().uuid(),
  courseOfferingId: z.string().uuid().nullable().optional(),
  notifyParents: z.boolean().default(true),
  records: z
    .array(
      z.object({
        studentId: z.string().uuid(),
        status: attendanceStatusSchema,
        note: z.string().trim().max(240).optional(),
      }),
    )
    .min(1),
});

export const createLeaveRequestSchema = z.object({
  studentId: z.string().uuid(),
  fromDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  toDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  reason: z.string().trim().min(3).max(500),
  attachmentUrl: z.string().url().optional(),
});

export const reviewLeaveRequestSchema = z.object({
  decision: z.enum(['APPROVED', 'REJECTED']),
  reviewNote: z.string().trim().max(300).optional(),
});

export type AttendanceStatusValue = z.infer<typeof attendanceStatusSchema>;
export type SaveAttendanceSessionDto = z.infer<typeof saveAttendanceSessionSchema>;
export type CreateLeaveRequestDto = z.infer<typeof createLeaveRequestSchema>;
export type ReviewLeaveRequestDto = z.infer<typeof reviewLeaveRequestSchema>;
