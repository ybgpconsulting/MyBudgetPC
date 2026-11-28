import crypto from 'node:crypto';

export function getCredentialVersion(passwordHash: string, secret: string): string {
  return crypto.createHmac('sha256', secret).update(passwordHash).digest('base64url');
}

export function credentialVersionMatches(version: string, passwordHash: string, secret: string): boolean {
  const supplied = Buffer.from(version, 'base64url');
  const current = Buffer.from(getCredentialVersion(passwordHash, secret), 'base64url');
  return supplied.length === current.length && crypto.timingSafeEqual(supplied, current);
}
