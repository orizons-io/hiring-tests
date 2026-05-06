# Design Language — Orizons Operator Console

The visual North Star is **calm, dense, professional**. Operators stare at this UI for hours; flashy elements distract.

## Principles

1. **Typography is the layout.** Hierarchy through size and weight, not boxes and borders.
2. **Density without crowding.** Generous whitespace inside cards, tight inside tables.
3. **No neon.** Use the muted palette in `src/tokens.css`. Status colors are signals, not decorations.
4. **Semantic color > brand color.** Reserve primary blue for the one most-important action per screen.
5. **Loading is a designed state, not a spinner.** Skeletons that match the final layout.
6. **Errors are actionable.** "Failed to load" is not enough. Tell the user what to try.

## Tokens

All colors flow from `src/tokens.css`. Never hardcode hex. If you need a new token, add it there with a comment explaining the use case.

Status colors:

- `--status-open` — open work orders
- `--status-in-progress` — work in progress
- `--status-done` — completed

Priority:

- `--priority-low` / `--priority-medium` / `--priority-high`

## Spacing

Use Tailwind's default spacing scale. Common patterns:

- Card internal padding: `p-6`
- Page outer gutter: `p-8` to `p-12`
- Between major sections: `space-y-6` or `space-y-8`
- Inside dense tables: `py-2 px-3`

## Component patterns

- **Tables** are dense (`text-sm`, `py-2`). Hover row reveals subtle background change. First column is the most-scannable identifier.
- **Drawers** open from the right. Header sticky. Body scrollable. Footer with primary CTA on the right.
- **Modals** are for create flows. Compact. Single primary action.
- **Badges** indicate status only. Solid fill for active states, outlined for inactive.

## Anti-patterns

- Heavy drop shadows
- Gradient backgrounds
- Emoji as iconography (use `lucide-react`)
- More than 2 font weights on one screen
- Centered text in dense interfaces
- Round-corner radius > `--radius` for anything except chips/badges

## Reference screenshots

See `public/reference/` for three target images. Match the *feel*, not the pixels.
