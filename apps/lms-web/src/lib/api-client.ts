import type { ApiResponse } from '@lms/shared';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

/**
 * Resolves the tenant slug from the browser hostname or falls back to the demo tenant.
 */
export function resolveClientTenantSlug(): string {
  if (typeof window === 'undefined') {
    return 'crescent-grammar';
  }
  const host = window.location.hostname.toLowerCase();
  const parts = host.split('.');
  if (parts.length >= 2 && parts[parts.length - 1] === 'localhost' && parts[0] !== 'localhost') {
    return parts[0];
  }
  if (parts.length >= 3 && !['www', 'api'].includes(parts[0])) {
    return parts[0];
  }
  return window.localStorage.getItem('lms_tenant_slug') ?? 'crescent-grammar';
}

/**
 * Executes a typed JSON API request against lms-api with tenant and bearer headers.
 */
export async function apiRequest<T>(
  path: string,
  options: RequestInit & { token?: string } = {},
): Promise<ApiResponse<T>> {
  const { token, headers, ...rest } = options;
  const authToken =
    token ?? (typeof window !== 'undefined' ? window.localStorage.getItem('lms_access_token') ?? undefined : undefined);

  const response = await fetch(`${API_BASE}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      'X-Tenant-Slug': resolveClientTenantSlug(),
      ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
      ...(headers ?? {}),
    },
  });

  return response.json() as Promise<ApiResponse<T>>;
}
