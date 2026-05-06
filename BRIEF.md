# Frontend Take-Home — Maintenance Operator Console

Welcome. We're hiring engineers who direct AI agents well. This brief is intentionally short so you have room to make decisions.

## The product

Orizons builds a GMAO (Computerized Maintenance Management) platform. Field technicians use it to triage, plan, and complete work orders on equipment across many sites.

You'll build a slice of the **Operator Console** — the desktop UI a technician opens at the start of their day to see what's on their plate.

## The mission (4 hours, AI agents expected)

Build the operator's main page and supporting flows. The mock API is already wired (`/api/sites`, `/api/equipment`, `/api/work-orders` — see `src/mocks/handlers.ts`).

### Required

1. **Work-orders library page** — table with status badge, priority, equipment, site, scheduled date. Server-driven filtering (status, priority, site), search, pagination, sort.
2. **Work-order detail drawer** — opens from a row click. Shows full info, equipment context, change-status action, "Mark complete" CTA.
3. **Create work-order modal** — site → equipment cascade, validation, optimistic update on submit.
4. **Empty / loading / error states** — explicit and designed. Never just a spinner on a white page.
5. **One delight** — your choice. Keyboard shortcut, undo toast, skeleton loading, micro-animations, dark mode, command palette — pick one and execute it well. We'll ask you why you picked it.

### Stretch (do not over-invest)

- Bulk actions on the table
- Virtualized list for very large pages
- Command palette

## Constraints

- TanStack Query for server state — no manual fetch hooks
- React Hook Form + Zod for forms
- All copy translatable via the i18n stub provided. French is the default; English fallback.
- No external UI kits beyond the shadcn primitives in `src/components/ui/`. Compose, don't import a dashboard template.
- Keyboard navigable, focus visible, semantic HTML.

## What we evaluate

We commoditize code production. We're looking at:

- **Problem understanding** — Did you scope ruthlessly? What did you cut and why?
- **AI direction** — How well did you steer the agent? Did you write project-specific rules?
- **Product / UX taste** — Empty states, loading states, spacing, the "would I ship this" gut check.
- **Engineering discipline** — Tests, types, no broken windows.

## Deliverables

In addition to your code, **fill these three files** before submitting:

- `AGENTS.md` — extend the starter template with the rules you gave your agent
- `PROMPTS.md` — 5–10 representative prompts. Annotate **at least one** moment where you steered the agent away from a bad approach
- `DECISIONS.md` — explicit trade-offs. What did you cut? What would you do with 2 more hours?

We read your `git log` as a process artifact. Use granular conventional commits, not one "initial commit."

## Submitting

Push to a private repo (GitHub, GitLab, whatever) and grant access to the email in your invite. Or send a tarball.

Have fun.
