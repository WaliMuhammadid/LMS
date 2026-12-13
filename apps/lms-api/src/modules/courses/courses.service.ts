import { Injectable, NotFoundException } from '@nestjs/common';
import type { CreateLessonDto, CreateModuleDto } from '@lms/shared';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class CoursesService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Lists course offerings for the active tenant.
   */
  async listCourses(tenantId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.courseOffering.findMany({
        where: { tenantId },
        include: { subject: true, section: { include: { class: true } }, term: true },
        orderBy: { subject: { code: 'asc' } },
      }),
    );
  }

  /**
   * Returns a course workspace with modules and lessons. Students only receive published items.
   */
  async getWorkspace(tenantId: string, courseOfferingId: string, includeDrafts: boolean) {
    return this.prisma.withTenant(tenantId, async (tx) => {
      const offering = await tx.courseOffering.findFirst({
        where: { id: courseOfferingId, tenantId },
        include: {
          subject: true,
          section: { include: { class: true } },
          modules: {
            where: includeDrafts ? { tenantId } : { tenantId, isPublished: true },
            orderBy: { sortOrder: 'asc' },
            include: {
              lessons: {
                where: includeDrafts ? { tenantId } : { tenantId, isPublished: true },
                orderBy: { sortOrder: 'asc' },
              },
            },
          },
        },
      });
      if (!offering) {
        throw new NotFoundException({ code: 'COURSE_NOT_FOUND', message: 'Course offering not found.' });
      }
      return offering;
    });
  }

  /** Creates a module inside a course offering. */
  async createModule(tenantId: string, courseOfferingId: string, dto: CreateModuleDto) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.courseModule.create({
        data: { tenantId, courseOfferingId, ...dto },
      }),
    );
  }

  /** Creates a lesson inside a module. */
  async createLesson(tenantId: string, moduleId: string, dto: CreateLessonDto) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.lesson.create({
        data: {
          tenantId,
          moduleId,
          title: dto.title,
          contentType: dto.contentType,
          bodyHtml: dto.bodyHtml ?? null,
          mediaUrl: dto.mediaUrl ?? null,
          fileSizeBytes: BigInt(dto.fileSizeBytes ?? 0),
          durationSec: dto.durationSec ?? 0,
          sortOrder: dto.sortOrder ?? 0,
          isPublished: dto.isPublished ?? false,
        },
      }),
    );
  }

  /** Toggles publish status on a module. */
  async setModulePublished(tenantId: string, moduleId: string, isPublished: boolean) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.courseModule.update({
        where: { id: moduleId },
        data: { isPublished },
      }),
    );
  }

  /** Marks a lesson as completed for the student. */
  async completeLesson(tenantId: string, lessonId: string, studentId: string) {
    return this.prisma.withTenant(tenantId, (tx) =>
      tx.lessonProgress.upsert({
        where: { tenantId_lessonId_studentId: { tenantId, lessonId, studentId } },
        update: { completedAt: new Date() },
        create: { tenantId, lessonId, studentId },
      }),
    );
  }
}
