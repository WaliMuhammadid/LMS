import { z } from 'zod';

export const passwordPolicySchema = z
  .string()
  .min(10, 'Password must be at least 10 characters')
  .regex(/[A-Z]/, 'Password must contain an uppercase letter')
  .regex(/[a-z]/, 'Password must contain a lowercase letter')
  .regex(/[0-9]/, 'Password must contain a number')
  .regex(/[^A-Za-z0-9]/, 'Password must contain a special character');

export const loginSchema = z
  .object({
    identifierType: z.enum(['EMAIL', 'PHONE']).default('EMAIL'),
    email: z.string().email().optional(),
    phone: z.string().min(7).max(20).optional(),
    password: z.string().min(1, 'Password is required'),
    rememberMe: z.boolean().optional().default(false),
  })
  .refine(
    (data) => (data.identifierType === 'EMAIL' ? Boolean(data.email) : Boolean(data.phone)),
    { message: 'Email or phone number is required' },
  );

export const otpRequestSchema = z.object({
  channel: z.enum(['EMAIL', 'SMS']),
  destination: z.string().min(5).max(120),
});

export const otpVerifySchema = z.object({
  channel: z.enum(['EMAIL', 'SMS']),
  destination: z.string().min(5).max(120),
  code: z.string().regex(/^\d{6}$/, 'OTP must be 6 digits'),
});

export const setPasswordSchema = z
  .object({
    token: z.string().min(16),
    password: passwordPolicySchema,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const resetPasswordSchema = setPasswordSchema;

export const twoFactorVerifySchema = z.object({
  challengeToken: z.string().min(16),
  code: z.string().min(6).max(12),
  trustDevice: z.boolean().optional().default(false),
});

export const twoFactorConfirmSchema = z.object({
  code: z.string().regex(/^\d{6}$/, 'Authenticator code must be 6 digits'),
});

export type LoginDto = z.infer<typeof loginSchema>;
export type OtpRequestDto = z.infer<typeof otpRequestSchema>;
export type OtpVerifyDto = z.infer<typeof otpVerifySchema>;
export type SetPasswordDto = z.infer<typeof setPasswordSchema>;
export type TwoFactorVerifyDto = z.infer<typeof twoFactorVerifySchema>;
