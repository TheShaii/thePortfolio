# Security notes

Open and accepted risks for thePortfolio.

## Design skills (dev tooling only, not shipped in the site)

Installed 2026-12-03 in `.claude/skills/` (impeccable lives in `.agents/skills/` and is linked from there):

- `design-taste-frontend` 2.5.1 (Leonxlnx/taste-skill): copied from theSight2.0; matches GitHub.
- `impeccable` 4.13.1 (pbakaus/impeccable): copied 4.8.2 from theSight2.0, then updated with `npx skills update impeccable`.
- `motionsites-web-builder`: local copy from theHunt. It mentions the paid MotionSites MCP but works without it.

**impeccable audit flags (skills.sh, audited 2026-12-01):** accepted, low risk.
- Socket, low: the bundled `scripts/modern-screenshot.umd.js` can fetch remote resources and load web workers. This is capability breadth, not malware; no malicious indicators reported.
- Snyk W011, medium (score 0.10): indirect prompt-injection exposure when the skill inspects outside web pages. Mitigation: use it only on this project's own pages.
- Snyk W013, medium (score 0.10): its `pin`, `hooks`, `doctor` and `foundations` commands can change agent configuration. Mitigation: don't run those commands without reviewing what they change.
