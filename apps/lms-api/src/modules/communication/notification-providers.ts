import type { NotificationChannelValue } from '@lms/shared';

export interface ChannelDispatchInput {
  channel: NotificationChannelValue;
  recipient: string;
  title: string;
  body: string;
}

export interface ChannelDispatchResult {
  provider: string;
  sandboxMode: true;
  externalId: string;
}

export interface NotificationProviderAdapter {
  readonly channel: NotificationChannelValue;
  send(input: ChannelDispatchInput): Promise<ChannelDispatchResult>;
}

class SandboxChannelAdapter implements NotificationProviderAdapter {
  constructor(
    public readonly channel: NotificationChannelValue,
    private readonly providerName: string,
    private readonly envVarName: string,
    private readonly placeholderCredential: string,
  ) {}

  async send(input: ChannelDispatchInput): Promise<ChannelDispatchResult> {
    const _credential = process.env[this.envVarName] ?? this.placeholderCredential;
    void _credential;
    return {
      provider: this.providerName,
      sandboxMode: true,
      externalId: `sbx_${this.channel.toLowerCase()}_${Date.now()}_${input.recipient.slice(-4)}`,
    };
  }
}

export const NOTIFICATION_PROVIDER_ADAPTERS: Record<NotificationChannelValue, NotificationProviderAdapter> = {
  IN_APP: new SandboxChannelAdapter('IN_APP', 'InAppDatabase', 'IN_APP_KEY', 'sbx-in-app-local'),
  EMAIL: new SandboxChannelAdapter('EMAIL', 'ResendSandbox', 'RESEND_SANDBOX_KEY', 'sbx-placeholder-resend-key'),
  SMS: new SandboxChannelAdapter('SMS', 'PkSmsSandbox', 'SMS_SANDBOX_TOKEN', 'sbx-placeholder-sms-token'),
  WHATSAPP: new SandboxChannelAdapter('WHATSAPP', 'WhatsAppCloudSandbox', 'WHATSAPP_SANDBOX_TOKEN', 'sbx-placeholder-wa-token'),
  PUSH: new SandboxChannelAdapter('PUSH', 'FcmSandbox', 'FCM_SANDBOX_KEY', 'sbx-placeholder-fcm-key'),
};

/**
 * Checks whether an HH:MM wall-clock time falls inside a quiet-hours window (supports overnight spans like 22:00-07:00).
 */
export function isWithinQuietHours(nowHHMM: string, quietStart: string, quietEnd: string): boolean {
  const toMinutes = (hhmm: string) => {
    const [h, m] = hhmm.split(':').map(Number);
    return (h ?? 0) * 60 + (m ?? 0);
  };
  const now = toMinutes(nowHHMM);
  const start = toMinutes(quietStart);
  const end = toMinutes(quietEnd);
  if (start === end) return false;
  if (start < end) {
    return now >= start && now < end;
  }
  return now >= start || now < end;
}

/**
 * Renders a bilingual notification template in EN or UR with simple {{var}} interpolation.
 */
export function renderBilingualTemplate(
  template: { titleEn: string; titleUr: string; bodyEn: string; bodyUr: string },
  locale: 'en' | 'ur',
  vars: Record<string, string>,
): { title: string; body: string } {
  const rawTitle = locale === 'ur' ? template.titleUr : template.titleEn;
  const rawBody = locale === 'ur' ? template.bodyUr : template.bodyEn;
  const interpolate = (text: string) =>
    Object.entries(vars).reduce((acc, [k, v]) => acc.replaceAll(`{{${k}}}`, v), text);
  return { title: interpolate(rawTitle), body: interpolate(rawBody) };
}
