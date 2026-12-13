import { z } from 'zod';

export const createAdmissionSchema = z.object({
  fullName: z.string().min(2).max(150),
  fullNameUr: z.string().max(150).optional(),
  dob: z.string().min(8),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  bformCnic: z.string().max(30).optional(),
  bloodGroup: z.string().max(10).optional(),
  campusId: z.string().uuid(),
  academicYearId: z.string().uuid(),
  classId: z.string().uuid(),
  sectionId: z.string().uuid(),
  admissionDate: z.string().min(8),
  submitImmediately: z.boolean().optional().default(true),
  guardian: z.object({
    fullName: z.string().min(2).max(150),
    relation: z.enum(['FATHER', 'MOTHER', 'GUARDIAN']),
    phone: z.string().min(7).max(25),
    email: z.string().email().optional().or(z.literal('')),
    isPrimaryContact: z.boolean().optional().default(true),
  }),
});

export const linkGuardianSchema = z.object({
  fullName: z.string().min(2).max(150),
  relation: z.enum(['FATHER', 'MOTHER', 'GUARDIAN']),
  phone: z.string().min(7).max(25),
  email: z.string().email().optional().or(z.literal('')),
  isPrimaryContact: z.boolean().optional().default(false),
});

export const promoteStudentsSchema = z.object({
  studentIds: z.array(z.string().uuid()).min(1),
  targetAcademicYearId: z.string().uuid(),
  targetClassId: z.string().uuid(),
  targetSectionId: z.string().uuid(),
  action: z.enum(['PROMOTE', 'TRANSFER', 'WITHDRAW']).default('PROMOTE'),
});

export type CreateAdmissionDto = z.infer<typeof createAdmissionSchema>;
export type LinkGuardianDto = z.infer<typeof linkGuardianSchema>;
export type PromoteStudentsDto = z.infer<typeof promoteStudentsSchema>;
