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

## Personal data

- **Old CV** (`ShairaAndreaSantos_CV_2026.pdf`, project root) contains the home address and phone. It was deleted by the user in milestone 6, when the `*CV*.pdf` ignore rule was removed at the user's request. Never commit a CV that has the address or phone.
- **Public CV** (`public/ShairaAndreaSantos_CV.pdf`) shows the name, "Quezon City, Philippines" and the Gmail address, by the user's choice; no street address or phone. Its extracted text was checked before commit. Regenerate it only from the CV page restored from git (see `docs/SETUP.md`, Update the CV).
- **No ignore rule for CVs any more:** a CV PDF dropped anywhere in the project would show up in `git status`. Stage files by name, never `git add -A`, and check every staged PDF.
- **App screenshots** can show the signed-in owner's email. It appeared in both TheNexus screenshots supplied (milestones 4 and 5) and was covered with matching background before commit. Rule: inspect every new screenshot before it goes into `src/assets/apps/`.
- **Name and email on the site** are the owner's real ones (milestone 6, by the user's choice), matching the public CV. 
- **Social links** (milestone 7): public GitHub and LinkedIn profile URLs in the footer, by the user's choice; not on the CV. They open in a new tab with `rel="noopener noreferrer"`, so the opened page gets no handle back to the site.

## Contact form (milestone 7)

- **Input:** checked again on the server (`src/lib/contact.ts`): name 1-100 characters, a valid email up to 200, message 10-5,000. The email is plain text, so nothing typed becomes HTML; the visitor's address only goes in Reply-To.
- **Bots:** a hidden honeypot field (`company`); a filled one gets a fake "sent" and nothing is sent.
- **Rate limit:** 3 sends per visitor IP per 10 minutes, kept in server memory, so per instance and reset on a cold start. Resend's free cap (100 a day) is the hard limit behind it. Cloudflare Turnstile can be added if spam gets through.
- **Secret:** `RESEND_API_KEY` lives only in `.env.local` (git-ignored) and Vercel env vars; `.env.example` lists the name with no value. Server logs record only that sending failed and Resend's status code, never the message or the visitor's details.
- **External service:** messages pass through Resend (resend.com), under the owner's own free account.
- `.vercel/` (project link) and `.env.local` (holds a Vercel OIDC token after `vercel link`) are git-ignored.

## Accepted risks

- **Unknown app pages return HTTP 200** (`/apps/<unknown>`): with Cache Components the shell is sent before the slug check, so the not-found page streams with `<meta name="robots" content="noindex">` instead of a 404 status. Low risk (no data exposed; not indexed). A real 404 would need a Proxy check (`dynamicParams = false` is not available with Cache Components). Accepted in milestone 4; still true in milestone 9, where the 404 page got the site's design and every other unknown address returns a real 404.
- **Real email is public** on the site and in the CV (milestone 6, user's choice), so it may attract spam. No phone or street address anywhere. Accepted by the user.
- **Contact form rate limit is per server instance** (in memory): a determined sender could get past it across instances. Low risk for a portfolio; Resend's daily cap limits the damage. Accepted in milestone 7.

## Milestone checks

The site is static apart from the contact form (milestone 7): no auth, cookies or stored data. External links to the apps use `target="_blank"` with `rel="noopener noreferrer"`.

| Milestone | `npm audit` | Secret scan (keys, tokens, passwords, personal email, phone patterns in `src`, `docs`) | Notes |
|---|---|---|---|
| 2. Design direction | 0 vulnerabilities | clean | GSAP 3.15.1 added |
| 3. Layout and Home | 0 vulnerabilities | clean | |
| 4. Apps showcase | 0 vulnerabilities | clean | Owner's email covered in TheNexus screenshot |
| 5. About me | 0 vulnerabilities | clean | Owner's email covered in new TheNexus screenshot |
| 6. Resume / CV | 0 vulnerabilities | clean (only hit: the owner's email in the CV, intentional) | CV PDF text checked: no address or phone |
| 7. Contact | 0 vulnerabilities | clean (only hits: words in the design skill's own files) | Contact form reviewed: server validation, plain-text email, honeypot, rate limit, key only in env |
| 8. Testing | 0 vulnerabilities | clean | Test dependencies added (Vitest, Vite, Playwright, axe), all pinned; tests never call Resend (fake `fetch`, fake key, no valid submit in browser tests) |
| 9. Polish and release | 0 vulnerabilities | clean, working tree and full git history (only history hits: font-data strings in the design skill's files starting with `re_`; no `.env` ever committed; `.env*` and `.vercel` ignored) | Preview pages removed. Live on HTTPS at https://theshaiiportfolio.vercel.app; `RESEND_API_KEY` only in Vercel env; production build (no debug); no phone number in `src`, `docs`, `public`. Live checks: one real test message sent from the live site (the form reported it sent; arrival in the inbox to be confirmed by the owner); invalid input rejected on the server without sending. "Too many" and "couldn't send" not triggered live (that would send real mail or break the key); covered by unit tests |
