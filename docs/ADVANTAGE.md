# Advantage and honest status (PRAXIS)

PRAXIS is a **ContextCapsule-native policy workspace**: questions, attached
sources/context and reviewable briefs stay inside a governed cockpit. Its
inspectable value for an engineer today is the **local audit surface** and the
capsule/tool contracts — not a claim that hosted AI generation is available.

## Status (honest)

| Live / inspectable here | Not claimed in this portfolio pass |
| --- | --- |
| Public site shell + signed-in Home / Capsules code | Open self-serve production for uninvited users |
| Local typecheck, repo-shape and tool-contract audits | Hosted AI generation always on |
| Historical live receipts dated in `STATUS.md` | Paid upgrades / checkout as an active service |
| Teaching demo under `tacitus-demo/` | That demo is a run of the production AI stack |

**Invitation-only workspace access. Hosted AI generation remains paused.**
Public examples may still be browsable; continuing a question does not resume
generation. Paid upgrades stay unavailable while generation is paused.

## What local audits prove

Commands recorded in [TOUR.md](TOUR.md) prove repository shape, TypeScript
compile health and tool-contract coverage in this working tree. They do **not**
prove provider availability, invitation grant, authenticated ownership or a
live hosted deployment.

## What an engineer should run first

```bash
npm install
npm run typecheck
npm run audit:repo-shape
```

Verified receipts: [TOUR.md](TOUR.md). Broader gates:
[CONTRIBUTING.md](../CONTRIBUTING.md) · [TESTING.md](../TESTING.md).

Optional teaching surface (no model/credentials):

```bash
python3 -m http.server 8765 --bind 127.0.0.1 --directory tacitus-demo
```

Open `http://127.0.0.1:8765/`.

## Non-claims

- Green local tests ≠ cleared dependency advisories (see README security status)
- Architecture docs and capsule catalogs ≠ a working live Ask journey for every
  registered tool route
- Historical production receipts retain their dates; this pass does not resume
  paused services

## Dependabot posture

See [SECURITY_ADVISORIES.md](SECURITY_ADVISORIES.md) for must-fix vs accept vs won’t-fix while AI remains paused.
