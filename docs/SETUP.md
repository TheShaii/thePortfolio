# Setup

Requires Node.js 22+ (developed on Node 24) and npm. Next.js itself accepts 20.9+, but Vercel no longer deploys on Node 20.

## Install

```bash
npm install
```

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

## Project layout

- `src/app/` — pages and layouts (Next.js App Router); `globals.css` holds the design tokens and shared animations
- `src/app/previews/q/` — the approved design mock-up at `/previews/q`, kept as a reference until the project is finished
- `src/components/` — site components (header, footer, grid background); `src/components/home/` — home page sections; `src/components/apps/` — parts shared by the apps section and app pages
- `src/content/` — all site copy and the apps list (with each app's tech)
- `src/assets/apps/` — app screenshots, imported by `src/content/apps.ts`
- `src/hooks/` — shared React hooks
- `public/` — static files served as-is (CV PDF later)
- `docs/` — plan and project docs

Styling uses Tailwind CSS. Colours and fonts come from tokens in `globals.css` (e.g. `bg-panel`, `text-muted`, `border-line`, `text-accent`, `font-display`); see `docs/DESIGN.md`.
