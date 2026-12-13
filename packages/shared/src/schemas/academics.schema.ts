import { z } from 'zod';

export const createCampusSchema = z.object({
  name: z.string().min(2).max(120),
  code: z.string().min(2).max(20).toUpperCase(),
  address: z.string().max(250).optional(),
  isMain: z.boolean().optional().default(false),
});

export const createDepartmentSchema = z.object({
  campusId: z.string().uuid(),
  name: z.string().min(2).max(120),
  code: z.string().min(2).max(20).toUpperCase(),
});

export const createProgramSchema = z.object({
  departmentId: z.string().uuid(),
  name: z.string().min(2).max(120),
  degreeType: z.enum(['K12', 'INTERMEDIATE', 'BS', 'MS']).default('K12'),
  totalSemesters: z.number().int().min(1).max(12).default(1),
});

export const createClassSchema = z.object({
  programId: z.string().uuid().optional(),
  name: z.string().min(1).max(80),
  levelOrder: z.number().int().min(1).max(30).default(1),
});

export const createSectionSchema = z.object({
  classId: z.string().uuid(),
  name: z.string().min(1).max(40),
  capacity: z.number().int().min(1).max(200).default(35),
  homeroomTeacherName: z.string().max(120).optional(),
});

export const createSubjectSchema = z.object({
  departmentId: z.string().uuid().optional(),
  code: z.string().min(2).max(30).toUpperCase(),
  name: z.string().min(2).max(120),
  nameUr: z.string().max(120).optional(),
  creditHours: z.number().min(0.5).max(12).default(3),
  isElective: z.boolean().optional().default(false),
});

export const createAcademicYearSchema = z.object({
  name: z.string().min(4).max(40),
  startDate: z.string().min(8),
  endDate: z.string().min(8),
  isActive: z.boolean().optional().default(false),
});

export const createTermSchema = z.object({
  academicYearId: z.string().uuid(),
  name: z.string().min(2).max(60),
  startDate: z.string().min(8),
  endDate: z.string().min(8),
  isActive: z.boolean().optional().default(false),
});

export const createCourseOfferingSchema = z.object({
  termId: z.string().uuid(),
  sectionId: z.string().uuid(),
  subjectId: z.string().uuid(),
  teacherId: z.string().uuid().optional(),
  teacherName: z.string().max(120).optional(),
});

export const createTimetableSlotSchema = z.object({
  courseOfferingId: z.string().uuid(),
  dayOfWeek: z.number().int().min(1).max(6),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, 'Use HH:MM 24h format'),
  endTime: z.string().regex(/^\d{2}:\d{2}$/, 'Use HH:MM 24h format'),
  roomName: z.string().min(1).max(60),
});

export type CreateCampusDto = z.infer<typeof createCampusSchema>;
export type CreateDepartmentDto = z.infer<typeof createDepartmentSchema>;
export type CreateProgramDto = z.infer<typeof createProgramSchema>;
export type CreateClassDto = z.infer<typeof createClassSchema>;
export type CreateSectionDto = z.infer<typeof createSectionSchema>;
export type CreateSubjectDto = z.infer<typeof createSubjectSchema>;
export type CreateAcademicYearDto = z.infer<typeof createAcademicYearSchema>;
export type CreateTermDto = z.infer<typeof createTermSchema>;
export type CreateCourseOfferingDto = z.infer<typeof createCourseOfferingSchema>;
export type CreateTimetableSlotDto = z.infer<typeof createTimetableSlotSchema>;
