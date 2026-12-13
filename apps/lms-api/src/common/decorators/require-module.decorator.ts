import { SetMetadata } from '@nestjs/common';
import type { OptionalModule } from '@lms/shared';

export const REQUIRED_MODULE_KEY = 'requiredModule';

/** Attaches plan-gated module metadata enforced by EntitlementGuard. */
export const RequireModule = (moduleCode: OptionalModule) =>
  SetMetadata(REQUIRED_MODULE_KEY, moduleCode);
