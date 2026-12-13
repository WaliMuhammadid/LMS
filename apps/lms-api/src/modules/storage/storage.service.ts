import { BadRequestException, ForbiddenException, Injectable } from '@nestjs/common';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { randomUUID } from 'node:crypto';
import type { PresignUploadDto } from '@lms/shared';
import { loadEnv } from '../../config/env';
import { PrismaService } from '../../prisma/prisma.service';

const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/webp',
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/csv',
  'video/mp4',
]);

@Injectable()
export class StorageService {
  private readonly env = loadEnv();
  private readonly s3: S3Client;

  constructor(private readonly prisma: PrismaService) {
    this.s3 = new S3Client({
      endpoint: this.env.S3_ENDPOINT,
      region: this.env.S3_REGION,
      forcePathStyle: true,
      credentials: {
        accessKeyId: this.env.S3_ACCESS_KEY_ID,
        secretAccessKey: this.env.S3_SECRET_ACCESS_KEY,
      },
    });
  }

  /**
   * Validates MIME allowlist and tenant storage quota, then returns a short-lived
   * tenant-prefixed R2/S3 presigned PUT URL.
   */
  async createPresignedUpload(tenantId: string, dto: PresignUploadDto) {
    if (!ALLOWED_MIME_TYPES.has(dto.mimeType)) {
      throw new BadRequestException({
        code: 'UNSUPPORTED_FILE_TYPE',
        message: `File MIME type '${dto.mimeType}' is not allowed.`,
      });
    }

    await this.prisma.withTenant(tenantId, async (tx) => {
      const ent = await tx.tenantEntitlement.findUniqueOrThrow({ where: { tenantId } });
      const projected = ent.currentStorageBytes + BigInt(dto.sizeBytes);
      if (projected > ent.maxStorageBytes) {
        throw new ForbiddenException({
          code: 'STORAGE_QUOTA_EXCEEDED',
          message: 'Institution storage limit reached. Upgrade plan or remove unused files.',
        });
      }
    });

    const sanitizedName = dto.fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
    const objectKey = `${tenantId}/${dto.module.toLowerCase()}/${dto.entityId}/${randomUUID()}-${sanitizedName}`;
    const command = new PutObjectCommand({
      Bucket: this.env.S3_BUCKET,
      Key: objectKey,
      ContentType: dto.mimeType,
      ContentLength: dto.sizeBytes,
    });

    const uploadUrl = await getSignedUrl(this.s3, command, { expiresIn: 600 });
    return { uploadUrl, objectKey, expiresInSeconds: 600 };
  }
}
