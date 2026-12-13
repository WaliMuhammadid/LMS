'use client';

import { useEffect, useState } from 'react';

const EDUCATOR_ROLES = new Set([
  'SUPER_ADMIN',
  'INSTITUTION_ADMIN',
  'PRINCIPAL_DEAN',
  'HOD',
  'TEACHER',
]);

/**
 * Reads the signed-in user's roles from localStorage (lms_user) to conditionally
 * show educator-only secondary actions while keeping student/parent views clean.
 */
export function useUserRoles(): string[] {
  const [roles, setRoles] = useState<string[]>(['TEACHER']);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem('lms_user');
      if (!raw) return;
      const parsed = JSON.parse(raw) as { roles?: unknown };
      if (Array.isArray(parsed.roles) && parsed.roles.every((r) => typeof r === 'string')) {
        setRoles(parsed.roles);
      }
    } catch {
      // Keep default demo educator role if localStorage JSON is malformed.
    }
  }, []);

  return roles;
}

/**
 * Returns true when the current user holds an educator or institution admin role.
 */
export function isEducatorRole(roles: string[]): boolean {
  return roles.some((role) => EDUCATOR_ROLES.has(role));
}
