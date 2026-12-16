import { z } from 'zod';

export const chatThreadTypeSchema = z.enum(['DIRECT', 'GROUP', 'COURSE_FORUM']);

export const notificationChannelSchema = z.enum(['IN_APP', 'EMAIL', 'SMS', 'WHATSAPP', 'PUSH']);

export const notificationCategorySchema = z.enum([
  'OTP_SECURITY',
  'ABSENCE_ALERT',
  'FEE_BILLING',
  'ASSIGNMENT_GRADE',
  'DIRECT_MESSAGE',
  'ANNOUNCEMENT',
]);

export const notificationDeliveryStatusSchema = z.enum(['QUEUED', 'SENT', 'FAILED', 'READ', 'UNREAD']);

export const CRITICAL_NOTIFICATION_CATEGORIES = [
  'OTP_SECURITY',
  'ABSENCE_ALERT',
  'FEE_BILLING',
] as const;

export const createAnnouncementSchema = z.object({
  title: z.string().trim().min(2).max(160),
  titleUr: z.string().trim().max(160).optional(),
  body: z.string().trim().min(3).max(4000),
  bodyUr: z.string().trim().max(4000).optional(),
  audienceScope: z.enum(['ALL', 'STUDENTS', 'PARENTS', 'TEACHERS', 'SECTION']),
  sectionId: z.string().uuid().optional(),
  isPinned: z.boolean().default(false),
  isUrgent: z.boolean().default(false),
  channels: z.array(notificationChannelSchema).min(1).default(['IN_APP']),
});

export const createChatThreadSchema = z.object({
  type: chatThreadTypeSchema,
  title: z.string().trim().max(150).optional(),
  courseOfferingId: z.string().uuid().optional(),
  participantUserIds: z.array(z.string().uuid()).min(1),
});

export const sendChatMessageSchema = z.object({
  body: z.string().trim().min(1).max(2000),
  attachmentKey: z.string().trim().max(255).optional(),
});

export const reportChatMessageSchema = z.object({
  reason: z.string().trim().max(300).optional(),
});

export const updateNotificationPreferencesSchema = z.object({
  quietHoursEnabled: z.boolean().default(false),
  quietStart: z.string().regex(/^\d{2}:\d{2}$/).default('22:00'),
  quietEnd: z.string().regex(/^\d{2}:\d{2}$/).default('07:00'),
  categories: z.record(
    notificationCategorySchema,
    z.object({
      IN_APP: z.boolean(),
      EMAIL: z.boolean(),
      SMS: z.boolean(),
      WHATSAPP: z.boolean(),
      PUSH: z.boolean(),
    }),
  ),
});

export const upsertNotificationTemplateSchema = z.object({
  code: z.string().trim().min(2).max(60),
  category: notificationCategorySchema,
  titleEn: z.string().trim().min(2).max(160),
  titleUr: z.string().trim().min(2).max(160),
  bodyEn: z.string().trim().min(2).max(2000),
  bodyUr: z.string().trim().min(2).max(2000),
});

export type ChatThreadTypeValue = z.infer<typeof chatThreadTypeSchema>;
export type NotificationChannelValue = z.infer<typeof notificationChannelSchema>;
export type NotificationCategoryValue = z.infer<typeof notificationCategorySchema>;
export type NotificationDeliveryStatusValue = z.infer<typeof notificationDeliveryStatusSchema>;
export type CreateAnnouncementDto = z.infer<typeof createAnnouncementSchema>;
export type CreateChatThreadDto = z.infer<typeof createChatThreadSchema>;
export type SendChatMessageDto = z.infer<typeof sendChatMessageSchema>;
export type ReportChatMessageDto = z.infer<typeof reportChatMessageSchema>;
export type UpdateNotificationPreferencesDto = z.infer<typeof updateNotificationPreferencesSchema>;
export type UpsertNotificationTemplateDto = z.infer<typeof upsertNotificationTemplateSchema>;
