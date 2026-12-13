import { z } from 'zod';
import { ACADEMIC_MODES, LOCALES } from '../types/tenant.js';

export const updateBrandingSchema = z.object({
  name: z.string().min(2).max(120).optional(),
  primaryColor: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'Must be a 6-digit hex color')
    .optional(),
  logoLightUrl: z.string().url().optional().or(z.literal('')),
  logoDarkUrl: z.string().url().optional().or(z.literal('')),
  address: z.string().max(250).optional(),
  contactEmail: z.string().email().optional(),
  contactPhone: z.string().max(25).optional(),
});

export const updateTenantSettingsSchema = z.object({
  academicMode: z.enum(ACADEMIC_MODES).optional(),
  defaultLocale: z.enum(LOCALES).optional(),
  timezone: z.string().max(60).optional(),
  currency: z.string().length(3).optional(),
  require2faForAdmins: z.boolean().optional(),
});

export const presignUploadSchema = z.object({
  module: z.enum(['BRANDING', 'SIS_DOCUMENTS', 'COURSE_CONTENT', 'SUBMISSIONS', 'CHALLANS']),
  fileName: z.string().min(1).max(180),
  mimeType: z.string().min(3).max(120),
  sizeBytes: z.number().int().positive().max(250 * 1024 * 1024),
  entityId: z.string().max(80).default('general'),
});

export type UpdateBrandingDto = z.infer<typeof updateBrandingSchema>;
export type UpdateTenantSettingsDto = z.infer<typeof updateTenantSettingsSchema>;
export type PresignUploadDto = z.infer<typeof presignUploadSchema>;
