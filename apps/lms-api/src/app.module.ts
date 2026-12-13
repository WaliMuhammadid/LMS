import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_FILTER, APP_GUARD } from '@nestjs/core';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { EntitlementGuard } from './common/guards/entitlement.guard';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { RbacGuard } from './common/guards/rbac.guard';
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
    { provide: APP_FILTER, useClass: HttpExceptionFilter },
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: RbacGuard },
    { provide: APP_GUARD, useClass: EntitlementGuard },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(TenantResolverMiddleware).forRoutes('*');
  }
}
