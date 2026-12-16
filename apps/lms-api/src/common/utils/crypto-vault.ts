import crypto from 'node:crypto';

function getEncryptionKey(): Buffer {
  const secret =
    process.env.FIELD_ENCRYPTION_KEY ??
    process.env.JWT_SECRET ??
    'dev-lms-field-encryption-key-32-bytes';
  return crypto.createHash('sha256').update(secret).digest();
}

/**
 * Encrypts a sensitive string field (e.g., bank account number) using AES-256-GCM
 * and returns both the encrypted envelope (`iv:tag:ciphertext`) and last-4 digits.
 */
export function encryptSensitiveField(plaintext: string): { encrypted: string; last4: string } {
  const cleaned = plaintext.trim();
  const key = getEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const ciphertext = Buffer.concat([cipher.update(cleaned, 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return {
    encrypted: `${iv.toString('hex')}:${tag.toString('hex')}:${ciphertext.toString('hex')}`,
    last4: cleaned.slice(-4),
  };
}

/**
 * Decrypts an AES-256-GCM encrypted field (`iv:tag:ciphertext`) for authorized edit forms only.
 */
export function decryptSensitiveField(envelope: string): string {
  const parts = envelope.split(':');
  if (parts.length !== 3) {
    throw new Error('Invalid encrypted field envelope');
  }
  const [ivHex, tagHex, dataHex] = parts;
  const key = getEncryptionKey();
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(tagHex, 'hex'));
  const plaintext = Buffer.concat([
    decipher.update(Buffer.from(dataHex, 'hex')),
    decipher.final(),
  ]);
  return plaintext.toString('utf8');
}

/**
 * Encrypts a binary backup archive buffer using AES-256-GCM and returns the
 * encrypted payload (`iv + tag + ciphertext`) and SHA-256 checksum.
 */
export function encryptBackupBuffer(plainBuffer: Buffer): {
  encryptedBuffer: Buffer;
  checksumSha256: string;
} {
  const key = getEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const ciphertext = Buffer.concat([cipher.update(plainBuffer), cipher.final()]);
  const tag = cipher.getAuthTag();
  const encryptedBuffer = Buffer.concat([iv, tag, ciphertext]);
  const checksumSha256 = crypto.createHash('sha256').update(encryptedBuffer).digest('hex');
  return { encryptedBuffer, checksumSha256 };
}

/**
 * Decrypts a binary AES-256-GCM backup archive buffer (`iv + tag + ciphertext`).
 */
export function decryptBackupBuffer(encryptedBuffer: Buffer): Buffer {
  const iv = encryptedBuffer.subarray(0, 12);
  const tag = encryptedBuffer.subarray(12, 28);
  const ciphertext = encryptedBuffer.subarray(28);
  const key = getEncryptionKey();
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(ciphertext), decipher.final()]);
}
