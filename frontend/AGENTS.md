# Agent Rules

> **Candidates: extend this file.** This is the starter template. Add your own rules. We're looking for project-specific guidance, not generic best-practices.

## Project context

This is a take-home test for Orizons. The goal is to build a slice of an operator-facing GMAO console. See `BRIEF.md` for scope.

## Stack

- Vite + React 18 + TypeScript (strict)
- Tailwind CSS + shadcn/ui (primitives in `src/components/ui/`)
- TanStack Query for server state
- React Hook Form + Zod for forms
- MSW for the mock API (do **not** modify `src/mocks/` — it's the test harness)

## Conventions

- Path alias: `@/*` resolves to `src/*`. Always use it.
- Types live in `src/api/types.ts`. Reuse them; don't redeclare.
- All copy must go through `useTranslation()` from `react-i18next`. French strings default.
- One component per file. File name matches default export. PascalCase.
- Compose shadcn primitives. Do not install additional UI libraries.

## Don't

- Don't add a router unless you have a strong reason. Single-page app is fine.
- Don't restyle shadcn primitives globally — wrap them in app-specific components if you need variants.
- Don't fetch with bare `fetch` in components — use TanStack Query hooks.
- Don't use `any`. If a third-party type is missing, declare a minimal local type.

## Run

```bash
yarn install
yarn dev          # http://localhost:5173
yarn tsc --noEmit # type-check
yarn lint         # eslint
```

---

**↑ extend above this line ↑**

*The blank space below is for the candidate's own rules.*
