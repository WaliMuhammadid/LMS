import type { Request } from 'express';
import type { OptionalModule, PermissionAction, SystemRoleCode, TenantStatus } from '@lms/shared';

export interface ResolvedTenantContext {
  id: string;
  slug: string;
  name: string;
  status: TenantStatus;
  academicMode: string;
  defaultLocale: string;
  planCode: string;
  enabledModules: OptionalModule[];
}

export interface AuthenticatedUserContext {
  userId: string;
  tenantId: string;
  sessionId: string;
  email: string | null;
  fullName: string;
  roles: SystemRoleCode[];
  permissions: Array<{ resource: string; action: PermissionAction; scope: string }>;
}

export interface LmsRequest extends Request {
  requestId: string;
  rawBody?: string;
  tenant?: ResolvedTenantContext;
  user?: AuthenticatedUserContext;
}
