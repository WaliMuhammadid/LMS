import { z } from 'zod';
import { ACADEMIC_MODES, LOCALES, OPTIONAL_MODULES, TENANT_STATUSES } from '../types/tenant.js';

export const provisionTenantSchema = z.object({
  subscriptionId: z.string().uuid(),
  institutionName: z.string().min(2).max(120),
  slug: z
    .string()
    .min(3)
    .max(50)
    .regex(/^[a-z0-9-]+$/, 'Slug must contain lowercase letters, numbers, or hyphens'),
  academicMode: z.enum(ACADEMIC_MODES).default('K12_SCHOOL'),
  defaultLocale: z.enum(LOCALES).default('en'),
  currency: z.string().length(3).default('PKR'),
  timezone: z.string().default('Asia/Karachi'),
  admin: z.object({
    fullName: z.string().min(2).max(120),
    email: z.string().email(),
    phone: z.string().min(7).max(20).optional(),
  }),
  plan: z.object({
    planCode: z.string().min(2).max(40),
    status: z.enum(TENANT_STATUSES).default('ACTIVE'),
    maxStudents: z.number().int().positive(),
    maxTeachers: z.number().int().positive(),
    maxStorageBytes: z.number().int().positive(),
    enabledModules: z.array(z.enum(OPTIONAL_MODULES)).default([]),
  }),
});

export const updateEntitlementsSchema = z.object({
  planCode: z.string().min(2).max(40),
  maxStudents: z.number().int().positive(),
  maxTeachers: z.number().int().positive(),
  maxStorageBytes: z.number().int().positive(),
  enabledModules: z.array(z.enum(OPTIONAL_MODULES)),
});

export const updateLifecycleSchema = z.object({
  status: z.enum(TENANT_STATUSES),
  reason: z.string().max(120).optional(),
  graceEndsAt: z.string().datetime().nullable().optional(),
});

export type ProvisionTenantDto = z.infer<typeof provisionTenantSchema>;
export type UpdateEntitlementsDto = z.infer<typeof updateEntitlementsSchema>;
export type UpdateLifecycleDto = z.infer<typeof updateLifecycleSchema>;
