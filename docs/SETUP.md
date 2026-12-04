# Setup

Requires Node.js 22+ (developed on Node 24) and npm. Next.js itself accepts 20.9+, but Vercel no longer deploys on Node 20.

## Install

```bash
npm install
```

## Environment

Copy `.env.example` to `.env.local` (git-ignored) and fill in:

- `RESEND_API_KEY`: API key from the owner's free Resend account (resend.com, signed up with the email the form sends to). Without it the site runs, but the contact form shows "couldn't send" and logs `RESEND_API_KEY is not set`.

On Vercel, set the same variable in project `theportfolio` (Settings, Environment Variables), or run `vercel env add RESEND_API_KEY`. The folder is linked with `vercel link` (`.vercel/` is git-ignored).

## Run

```bash
npm run dev     # dev server at http://localhost:3000
```

## Check and build

```bash
npm run lint    # ESLint
npm run typecheck  # generate route types, then type check
npm run build   # production build
npm start       # serve the production build
```

## Test

```bash
npm test           # unit and integration tests (Vitest, tests/unit)
npm run build      # the browser tests run against the production build
npm run test:e2e   # browser flows and accessibility (Playwright + axe, tests/e2e)
```

- First time only: `npx playwright install chromium` downloads the test browser.
- `test:e2e` starts its own server on port 3200 at four sizes: desktop 1440, laptop 1024, phone 390 (touch) and desktop with reduced motion.
- No test ever sends an email. The contact action's tests replace Resend with a fake `fetch`; the browser tests give the server a fake key and never submit a valid form.
- Results and traces of failed runs go to `.playwright-results/` (git-ignored).

Before each milestone is ticked, also run:

- `npm test` and `npm run test:e2e` (all green)
- `.agents/skills/impeccable/scripts/impeccable detect --json <changed files>` (design check, expect `[]`)
- `npm audit` (expect 0 vulnerabilities) and a secret scan of `src`, `docs` and `public`
- A smoke test with the `playwright-cli` skill on the production build at 1440, 1024 and 390px wide (no sideways scroll, no console errors), including reduced motion. For the contact form: open it from the footer, send once (arrives in the owner's inbox), and check the invalid, failed and too-many messages

Screenshots and test PDFs go in `.shots/`; it and `.playwright-cli/` are git-ignored.

## Update the CV

The downloadable CV (`public/ShairaAndreaSantos_CV.pdf`) is generated from a web page, so edit the page, not the PDF:

1. Edit the content in `src/app/previews/cv/_cv/data.ts` (layout: `CvClassic.tsx`, print styles: `cv.css`).
2. `npm run build && npm start`, then check it at http://localhost:3000/previews/cv/a (it must stay two A4 pages).
3. Save the PDF with the `playwright-cli` skill, using an absolute path inside the project:

   ```bash
   playwright-cli open http://localhost:3000/previews/cv/a
   playwright-cli pdf --filename=C:/AI_Projects/thePortfolio/public/ShairaAndreaSantos_CV.pdf
   playwright-cli close
   ```

4. Read the PDF's text back (no street address or phone; sections in order) before committing.

## Project layout

- `src/app/` — pages and layouts (Next.js App Router); `globals.css` holds the design tokens and shared animations
- `src/app/previews/q/` — the approved design mock-up at `/previews/q`, kept as a reference until the project is finished
- `src/components/` — site components (header, footer, social icons, contact pop-up, grid background); `src/components/home/` — home page sections; `src/components/apps/` — parts shared by the apps section and app pages
- `src/app/actions/contact.ts` — the Server Action that sends the contact form; `src/lib/contact.ts` — its validation and email text (plain functions, for unit tests)
- `tests/unit/` — Vitest tests (contact rules, the contact action with a fake Resend, content checks); `tests/e2e/` — Playwright flows and axe scans; configs in `vitest.config.mts` and `playwright.config.ts`
- `src/content/` — all site copy and the apps list (with each app's tech)
- `src/assets/apps/` — app screenshots, imported by `src/content/apps.ts`
- `src/hooks/` — shared React hooks
- `src/app/previews/cv/` — the CV source page at `/previews/cv/a`, used to generate the CV PDF (see "Update the CV")
- `public/` — static files served as-is: `ShairaAndreaSantos_CV.pdf`
- `docs/` — plan and project docs

Styling uses Tailwind CSS. Colours and fonts come from tokens in `globals.css` (e.g. `bg-panel`, `text-muted`, `border-line`, `text-accent`, `font-display`); see `docs/DESIGN.md`.
