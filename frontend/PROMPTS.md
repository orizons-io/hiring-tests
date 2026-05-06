# Prompts

> Document **5–10 representative prompts** you used. We're looking at *how* you direct the agent, not raw transcript dumps.

For at least one prompt, annotate the moment where you **steered the agent away from a bad approach** — what did the agent want to do, what did you push back on, why?

## Format

```
### Prompt N — <one-line goal>

> <the prompt you sent, verbatim>

**Why I asked this:** <1 sentence>
**What the agent produced:** <1-2 sentences>
**What I changed:** <1 sentence — or "nothing, it was good">
```

## Example annotation (delete this when you submit)

```
### Prompt 3 — Add filtering to the work-orders table

> Build server-driven filters for status and priority...

**Why I asked this:** First filtering pass needed before search.
**What the agent produced:** A useState-based local filter that ignored the API.
**What I changed:** Pushed back: "filters must hit /api/work-orders, not filter in the client.
Read src/mocks/handlers.ts — the filtering is server-driven." Got correct version next turn.
```

---

## Your prompts below
