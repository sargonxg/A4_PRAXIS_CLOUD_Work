# PRAXIS local tour (verified commands)

Date: 2026-12-04  
Scope: commands actually run in this working tree during the audit hygiene pass.
Do not treat this as a production deployment receipt.

**Engineer entry:** run this tour first. Status and non-claims:
[ADVANTAGE.md](ADVANTAGE.md) (invitation-only access; hosted AI generation paused).

## Environment

- Node packages installed with `npm install` (dependencies present under
  `node_modules/`).
- No interactive `gcloud` / Firebase credentials assumed.
- Backend `pytest` was **not** run here (`pytest` not installed in the default
  Python environment).

## Quickstart trio (README)

| # | Command | Result |
|---|---|---|
| 1 | `npm install` | Succeeded (dependencies installed). |
| 2 | `npm run typecheck` | Passed (`tsc --noEmit`, exit 0). |
| 3 | `npm run audit:repo-shape` | Passed with one non-blocking warning: graphify `built_at_commit` lags current `HEAD`. |

## Additional checks run

| Command | Result |
|---|---|
| `npx vitest run tests/unit/lib/api/cron-auth.test.ts` | Passed — 1 file, 7 tests (includes timing-safe / length-mismatch coverage). |
| `npm run lint` | Exit 0 — 0 errors, 62 existing warnings (no new errors introduced by this pass). |
| `npm run audit:tool-contracts` | Passed — 55/55 tools >=6/7 operating-contract checks (report rewrite discarded to avoid date-only churn). |

## Honest gaps

- Full `npx vitest run`, `npm run build`, `npm run audit:gate`, and
  `cd backend && pytest -q` are the broader CONTRIBUTING gate; they need a
  longer CI-like session and/or Python extras.
- Authenticated browser lanes need disposable Firebase credentials
  (`docs/testing/AUTHENTICATED_RUNTIME_TEST_LANE.md`).
- `docs/tools/early-warning.md` is an honest stub: the registry lists
  `/api/ai/escalation-scan`, but that route directory is not present in-tree.
- Invitation-only workspace access and paused AI generation mean a green local
  tour does not grant hosted Ask / memo generation.
