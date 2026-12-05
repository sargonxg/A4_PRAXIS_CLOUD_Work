# Early Warning

**ID:** `early-warning`  ·  **Category:** analysis  ·  **Status:** HIDDEN / incomplete / fail-closed

> Honest status stub. This file exists so the tool catalogue index does not
> point at a missing path. It is **not** a full micro-app specification and
> does not claim a finished product surface. Hosted AI generation remains paused.

## Registry facts (source of truth)

From `src/lib/constants/tool-registry.ts`:

| Field | Value |
|---|---|
| `id` | `early-warning` |
| `name` | Early Warning |
| `surface` | `archive` |
| `visible` | `false` |
| `tier` | `calibrated-ai` |
| Declared `aiRoute` | `/api/ai/escalation-scan` (**missing in-tree**) |
| Declared schema | `EscalationAssessmentSchema` |
| Frameworks | Glasl 9-stage escalation, Zartman ripeness, source-linked event ontology |

## What exists in this repo today

- Registry entry and related-tool cross-links (marked ARCHIVE / incomplete).
- Cron route: `src/app/api/cron/early-warning-refresh/route.ts` — **fail-closed**:
  authenticates with `CRON_SECRET`, then returns **501** without mutating
  situations while `src/app/api/ai/escalation-scan` is absent.
- Capability / Genkit mentions of the `escalation-scan` route id (documented as missing).

## What is missing or incomplete

- No `src/app/api/ai/escalation-scan` route directory is present in this tree.
- No dedicated `/app/early-warning` product page is claimed here.
- Do **not** invent the AI tool in portfolio hygiene passes — stub + fail-closed only.

## How to verify current contracts

```bash
npm run audit:tool-contracts
```

See also `docs/audits/LATEST-tool-contracts.md` and the registry entry itself.
Do not treat this stub as evidence that Early Warning is production-ready.
