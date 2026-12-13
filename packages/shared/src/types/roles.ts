export const SYSTEM_ROLES = [
  'SUPER_ADMIN',
  'INSTITUTION_ADMIN',
  'PRINCIPAL_DEAN',
  'HOD',
  'TEACHER',
  'STUDENT',
  'PARENT_GUARDIAN',
  'ACCOUNTANT',
  'LIBRARIAN',
  'STAFF',
] as const;

export type SystemRoleCode = (typeof SYSTEM_ROLES)[number];

export const PERMISSION_ACTIONS = ['READ', 'CREATE', 'UPDATE', 'DELETE', 'APPROVE', 'EXPORT'] as const;
export type PermissionAction = (typeof PERMISSION_ACTIONS)[number];

export const PERMISSION_SCOPES = ['ALL', 'CAMPUS', 'DEPARTMENT', 'ASSIGNED', 'SELF'] as const;
export type PermissionScope = (typeof PERMISSION_SCOPES)[number];

export interface RolePermissionEntry {
  resource: string;
  action: PermissionAction;
  scope: PermissionScope;
}
