import { Controller, Get, NotImplementedException, Param, Req } from '@nestjs/common';
import { Public } from '../../common/decorators/public.decorator';
import { PrismaService } from '../../prisma/prisma.service';
import type { LmsRequest } from '../../common/types/request-context';

@Controller('api/v1/auth/sso')
export class SsoController {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Returns enabled OIDC/SAML SSO providers configured for the resolved tenant.
   */
  @Public()
  @Get('providers')
  async listProviders(@Req() req: LmsRequest) {
    if (!req.tenant) {
      return { success: true, data: [], requestId: req.requestId };
    }
    const providers = await this.prisma.withTenant(req.tenant.id, (tx) =>
      tx.ssoProvider.findMany({
        where: { tenantId: req.tenant!.id, enabled: true },
        select: { id: true, protocol: true, name: true },
      }),
    );
    return { success: true, data: providers, requestId: req.requestId };
  }

  /**
   * SSO callback placeholder reserved for OIDC/SAML handshake in enterprise deployments.
   */
  @Public()
  @Get(':provider/callback')
  ssoCallback(@Param('provider') provider: string) {
    throw new NotImplementedException({
      code: 'SSO_CALLBACK_READY',
      message: `SSO callback endpoint for '${provider}' requires tenant IdP credentials configuration.`,
    });
  }
}
