# Orizons Frontend Take-Home — Maintenance Operator Console

This is a take-home test from Orizons. Read **`BRIEF.md`** first.

## Quickstart

```bash
yarn install
yarn dev
```

Open http://localhost:5173. The mock API is wired — no backend needed.

You should see the placeholder home page list 10 sites. Replace this page with the work-orders library described in `BRIEF.md`.

## Commands

```bash
yarn dev          # start dev server
yarn build        # production build
yarn preview      # preview production build
yarn tsc --noEmit # type-check (must pass before submitting)
yarn lint         # eslint
yarn test         # if you add tests, point this at your runner of choice
```

## What's in the box

- Vite + React 18 + TypeScript (strict)
- Tailwind CSS + Orizons design tokens (`src/tokens.css`)
- shadcn/ui primitives (`src/components/ui/`) — 8 components installed
- TanStack Query (with devtools)
- React Hook Form + Zod
- MSW (`src/mocks/`) — seeded GMAO data, ~200–600ms latency, 5% random errors
- i18n stub with French as default (`locales/`)

## What you ship

Read these in order:

1. **`BRIEF.md`** — what to build
2. **`DESIGN.md`** — visual language to match
3. **`AGENTS.md`** — starter agent rules; extend it
4. **`PROMPTS.md`** — fill with your prompts
5. **`DECISIONS.md`** — fill with your trade-offs

## Reviewer-facing tooling

The Orizons team will run `./scripts/review.sh` to bootstrap your submission. As long as `yarn install && yarn dev` works on a fresh machine, you're good.

## Reference

- Design screenshots: `public/reference/`
- Mock data: `src/mocks/seed.ts`
- API types: `src/api/types.ts`
- API handlers: `src/mocks/handlers.ts` (don't modify — it's the test harness)
