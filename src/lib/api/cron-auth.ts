import { timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';

export function getCronSecretFromRequest(request: Request): string {
  return request.headers.get('x-cron-secret')
    ?? request.headers.get('authorization')?.replace(/^bearer\s+/i, '')
    ?? '';
}

function secretsMatch(provided: string, expected: string): boolean {
  const left = Buffer.from(provided);
  const right = Buffer.from(expected);
  if (left.length === 0 || right.length === 0 || left.length !== right.length) {
    return false;
  }
  return timingSafeEqual(left, right);
}

export function isCronAuthorized(request: Request): boolean {
  const secret = (process.env.CRON_SECRET ?? '').trim();
  const requestSecret = getCronSecretFromRequest(request).trim();
  // Fail closed when CRON_SECRET is unset/blank, and compare with constant time.
  return Boolean(secret) && secretsMatch(requestSecret, secret);
}

export function requireCronSecret(request: Request, status = 401): NextResponse | null {
  if (isCronAuthorized(request)) return null;
  return NextResponse.json({ error: status === 403 ? 'forbidden' : 'unauthorized' }, { status });
}
