import { NextResponse } from 'next/server';
import { requireCronSecret } from '@/lib/api/cron-auth';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export const maxDuration = 60;

/**
 * Cron job placeholder for Early Warning refresh.
 *
 * Fail-closed: `POST /api/ai/escalation-scan` is **not** implemented in this
 * tree (`src/app/api/ai/escalation-scan` is missing). Queuing
 * `pendingEscalationRefresh` would advertise a broken client path. Until the
 * AI route exists, this endpoint authenticates and returns 501 without
 * mutating situation documents.
 *
 * Historical intent (kept for provenance): mark active situations so a future
 * authenticated tool page could re-fetch escalation scans under the user's
 * credit budget — not a shared cron identity.
 */
export async function GET(req: Request) {
  const forbidden = requireCronSecret(req, 403);
  if (forbidden) return forbidden;

  const routeDir = join(process.cwd(), 'src/app/api/ai/escalation-scan');
  if (!existsSync(routeDir)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'escalation-scan route missing',
        detail:
          'Early Warning AI route /api/ai/escalation-scan is not present. Cron refuses to queue refreshes (fail-closed). See docs/tools/early-warning.md.',
      },
      { status: 501 },
    );
  }

  return NextResponse.json(
    {
      ok: false,
      error: 'not implemented',
      detail: 'Route directory exists but refresh orchestration is not wired in this portfolio pass.',
    },
    { status: 501 },
  );
}
