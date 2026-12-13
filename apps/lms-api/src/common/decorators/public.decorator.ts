import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';
export const ALLOW_SUSPENDED_KEY = 'allowSuspended';

/** Marks a route as accessible without a JWT access token. */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);

/** Allows access even if the resolved tenant is SUSPENDED or CANCELLED (e.g., tenant status banner). */
export const AllowSuspended = () => SetMetadata(ALLOW_SUSPENDED_KEY, true);
