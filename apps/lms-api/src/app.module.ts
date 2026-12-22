import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { EntitlementGuard } from './common/guards/entitlement.guard';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RbacGuard } from './common/guards/rbac.guard';
import { RateLimitMiddleware } from './common/middleware/rate-limit.middleware';
import { TenantResolverMiddleware } from './common/middleware/tenant-resolver.middleware';
import { AuditController } from './modules/audit/audit.controller';
import { AuditService } from './modules/audit/audit.service';
import { AuthController } from './modules/auth/auth.controller';
import { AuthService } from './modules/auth/auth.service';
import { SsoController } from './modules/auth/sso.controller';
import { TotpService } from './modules/auth/totp.service';
import { HealthController } from './modules/health/health.controller';
import { ProvisioningController } from './modules/provisioning/provisioning.controller';
import { ProvisioningService } from './modules/provisioning/provisioning.service';
import { RbacController } from './modules/rbac/rbac.controller';
import { RbacService } from './modules/rbac/rbac.service';
import { AcademicsController } from './modules/academics/academics.controller';
import { AcademicsService } from './modules/academics/academics.service';
import { SisController } from './modules/sis/sis.controller';
import { SisService } from './modules/sis/sis.service';
import { ImportsController } from './modules/imports/imports.controller';
import { ImportsService } from './modules/imports/imports.service';
import { CoursesController } from './modules/courses/courses.controller';
import { CoursesService } from './modules/courses/courses.service';
import { AssignmentsController } from './modules/assignments/assignments.controller';
import { AssignmentsService } from './modules/assignments/assignments.service';
import { QuizzesController } from './modules/quizzes/quizzes.controller';
import { QuizzesService } from './modules/quizzes/quizzes.service';
import { LiveClassesController } from './modules/live-classes/live-classes.controller';
import { LiveClassesService } from './modules/live-classes/live-classes.service';
import { GradebookController } from './modules/gradebook/gradebook.controller';
import { GradebookService } from './modules/gradebook/gradebook.service';
import { AttendanceController } from './modules/attendance/attendance.controller';
import { AttendanceService } from './modules/attendance/attendance.service';
import { CalendarController } from './modules/calendar/calendar.controller';
import { CalendarService } from './modules/calendar/calendar.service';
import { FeesController } from './modules/fees/fees.controller';
import { FeesService } from './modules/fees/fees.service';
import { CommunicationController } from './modules/communication/communication.controller';
import { CommunicationService } from './modules/communication/communication.service';
import { NotificationsService } from './modules/communication/notifications.service';
import { StaffController } from './modules/staff/staff.controller';
import { StaffService } from './modules/staff/staff.service';
import { AnalyticsController } from './modules/analytics/analytics.controller';
import { AnalyticsService } from './modules/analytics/analytics.service';
import { ReportsController } from './modules/reports/reports.controller';
import { ReportsService } from './modules/reports/reports.service';
import { LibraryController } from './modules/library/library.controller';
import { LibraryService } from './modules/library/library.service';
import { TransportController } from './modules/transport/transport.controller';
import { TransportService } from './modules/transport/transport.service';
import { HostelController } from './modules/hostel/hostel.controller';
import { HostelService } from './modules/hostel/hostel.service';
import { StorageController } from './modules/storage/storage.controller';
import { StorageService } from './modules/storage/storage.service';
import { TenantController } from './modules/tenant/tenant.controller';
import { TenantService } from './modules/tenant/tenant.service';
import { PrismaService } from './prisma/prisma.service';
import { RedisService } from './redis/redis.service';

@Module({
  controllers: [
    HealthController,
    ProvisioningController,
    AuthController,
    SsoController,
    TenantController,
    RbacController,
    AuditController,
    StorageController,
    AcademicsController,
    SisController,
    ImportsController,
    CoursesController,
    AssignmentsController,
    QuizzesController,
    LiveClassesController,
    GradebookController,
    AttendanceController,
    CalendarController,
    FeesController,
    CommunicationController,
    StaffController,
    AnalyticsController,
    ReportsController,
    LibraryController,
    TransportController,
    HostelController,
  ],
  providers: [
    PrismaService,
    RedisService,
    AuditService,
    ProvisioningService,
    TotpService,
    AuthService,
    TenantService,
    RbacService,
    StorageService,
    AcademicsService,
    SisService,
    ImportsService,
    CoursesService,
    AssignmentsService,
    QuizzesService,
    LiveClassesService,
    GradebookService,
    AttendanceService,
    CalendarService,
    FeesService,
    CommunicationService,
    NotificationsService,
    StaffService,
    AnalyticsService,
    ReportsService,
    LibraryService,
    TransportService,
    HostelService,
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RbacGuard },
    { provide: APP_GUARD, useClass: EntitlementGuard },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(RateLimitMiddleware, TenantResolverMiddleware).forRoutes('*');
  }
}
