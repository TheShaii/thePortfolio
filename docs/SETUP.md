# Setup

Requires Node.js 20+ (developed on Node 24) and npm.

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

- `src/app/` — pages and layouts (Next.js App Router)
- `public/` — static files (images, CV PDF)
- `docs/` — plan and project docs

Styling uses Tailwind CSS (set up by `create-next-app`).
