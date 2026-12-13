import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().min(1).default('postgresql://lms_user:lms_pass@localhost:5432/lms_db?schema=public'),
  REDIS_URL: z.string().default('redis://localhost:6379'),
  JWT_ACCESS_SECRET: z.string().min(16).default('change-me-access-secret-32-chars-min'),
  JWT_REFRESH_SECRET: z.string().min(16).default('change-me-refresh-secret-32-chars-min'),
  JWT_ACCESS_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
  FIELD_ENCRYPTION_KEY: z
    .string()
    .length(64)
    .default('0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef'),
  INTERNAL_SERVICE_KEY: z.string().default('dev-service-key-lms-provisioning'),
  INTERNAL_HMAC_SECRET: z.string().default('dev-hmac-secret-lms-website-shared'),
  S3_ENDPOINT: z.string().default('http://localhost:9000'),
  S3_REGION: z.string().default('auto'),
  S3_ACCESS_KEY_ID: z.string().default('minioadmin'),
  S3_SECRET_ACCESS_KEY: z.string().default('minioadmin'),
  S3_BUCKET: z.string().default('lms-uploads'),
  LMS_BASE_DOMAIN: z.string().default('localhost:3000'),
});

export type AppEnv = z.infer<typeof envSchema>;

/**
 * Parses and validates runtime environment variables once at startup.
 */
export function loadEnv(): AppEnv {
  return envSchema.parse(process.env);
}
