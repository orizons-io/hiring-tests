# Orizons Hiring Tests

Take-home technical tests for engineering candidates. Each subdirectory is a self-contained test you can hand to a candidate.

## Tests

| Test | Time | Audience | Status |
|---|---|---|---|
| [`frontend/`](./frontend) | ~4 hours | Mid-to-senior frontend / fullstack engineers | ✅ Ready |
| `backend/` | ~4 hours | Mid-to-senior backend engineers | 🔜 Coming next |
| `fullstack/` | ~6–8 hours | Mid-to-senior fullstack engineers | 🔜 Coming next |

## Philosophy

These tests assume candidates use **AI coding agents** (Claude Code, Cursor, etc.). We're not measuring raw code production — we're measuring judgment, taste, AI direction, and product sense.

Each test scores candidates on four pillars:

1. **Problem understanding** — Did they scope ruthlessly?
2. **AI direction** — Did they steer the agent or just paste output?
3. **Product / UX taste** — Does the result feel polished?
4. **Engineering discipline** — Tests, types, no broken windows.

Every test ships with three deliverable templates the candidate must fill:

- `AGENTS.md` — agent rules they extend
- `PROMPTS.md` — annotated prompts with at least one steering moment
- `DECISIONS.md` — explicit trade-off doc

## How to send a test

1. Pick the right test directory (e.g. `frontend/`)
2. Tarball it or grant repo access to the candidate
3. Point them at the test's `BRIEF.md`
4. Set a deadline (typically 1 week to deliver ~4h of work)

## How to review a submission

```bash
./<test-dir>/scripts/review.sh <path-to-candidate-repo>
```

Then score using the matching sheet in the internal `orizon-backend/docs/hiring/` folder.

## License

Internal Orizons hiring material. Public for transparency, but the rubric and reviewer notes stay private.
