import { SetMetadata } from '@nestjs/common';
import type { PermissionAction } from '@lms/shared';

export const REQUIRED_PERMISSION_KEY = 'requiredPermission';

export interface RequiredPermissionMeta {
  resource: string;
  action: PermissionAction;
}

/** Attaches RBAC resource + action metadata enforced by RbacGuard. */
export const RequirePermission = (resource: string, action: PermissionAction) =>
  SetMetadata(REQUIRED_PERMISSION_KEY, { resource, action } satisfies RequiredPermissionMeta);
