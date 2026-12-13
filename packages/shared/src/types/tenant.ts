export const ACADEMIC_MODES = ['K12_SCHOOL', 'COLLEGE_UNIVERSITY', 'HYBRID'] as const;
export type AcademicMode = (typeof ACADEMIC_MODES)[number];

export const TENANT_STATUSES = ['TRIAL', 'ACTIVE', 'GRACE_PERIOD', 'SUSPENDED', 'CANCELLED'] as const;
export type TenantStatus = (typeof TENANT_STATUSES)[number];

export const OPTIONAL_MODULES = ['LIBRARY', 'TRANSPORT', 'HOSTEL', 'LIVE_CLASSES_ZOOM', 'WHATSAPP', 'SSO'] as const;
export type OptionalModule = (typeof OPTIONAL_MODULES)[number];

export const LOCALES = ['en', 'ur'] as const;
export type SupportedLocale = (typeof LOCALES)[number];

export interface TenantBranding {
  logoLightUrl?: string;
  logoDarkUrl?: string;
  faviconUrl?: string;
  primaryColor: string;
  address?: string;
  contactEmail?: string;
  contactPhone?: string;
}

export interface TenantEntitlementsDto {
  planCode: string;
  maxStudents: number;
  maxTeachers: number;
  maxStorageBytes: number;
  enabledModules: OptionalModule[];
  currentStudents: number;
  currentTeachers: number;
  currentStorageBytes: number;
}
