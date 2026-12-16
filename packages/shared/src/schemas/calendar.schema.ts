import { z } from 'zod';

export const calendarEventCategorySchema = z.enum(['HOLIDAY', 'EXAM', 'PTM', 'SCHOOL_EVENT']);

export const createCalendarEventSchema = z.object({
  title: z.string().trim().min(2).max(150),
  titleUr: z.string().trim().max(150).optional(),
  category: calendarEventCategorySchema,
  startsAt: z.string().datetime(),
  endsAt: z.string().datetime().optional(),
  isAllDay: z.boolean().default(false),
  location: z.string().trim().max(150).optional(),
  courseOfferingId: z.string().uuid().nullable().optional(),
  sectionId: z.string().uuid().nullable().optional(),
  reminderMinutes: z.number().int().min(0).max(10080).default(60),
});

export const updateCalendarEventSchema = createCalendarEventSchema.partial();

export type CalendarEventCategoryValue = z.infer<typeof calendarEventCategorySchema>;
export type CreateCalendarEventDto = z.infer<typeof createCalendarEventSchema>;
export type UpdateCalendarEventDto = z.infer<typeof updateCalendarEventSchema>;
