# CHECKLIST.md — Letterpress Pre-Flight Ship Gate (v2.2.0)

Confirm every item before handoff:

## Tokens, Palette & Theme
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";`.
- [ ] Light (`#fbf8f1` paper / `#ffffff` sheets / `#1f1d1a` ink / `#1d4ed8` cobalt / `#fde047` marker) and Evening Dark (`#151412` / `#201e1b` / `#f5f1e8` / `#60a5fa` / `#5b3e82`) switch cleanly.
- [ ] Zero hardcoded `#hex` colors inside TSX components.
- [ ] Zero `bg-black`, `bg-slate-950`, `rounded-3xl`, `shadow-2xl`, or neon multi-stop gradients.

## Typography & Reading Craft
- [ ] `Instrument Serif`, `Inter`, and `JetBrains Mono` loaded via `next/font/google`.
- [ ] Long-form letter prose constrained to `64ch`–`76ch` (`line-height: 1.65`–`1.68`).
- [ ] Every `.lp-mark` yellow highlighter span uses `0px` radius, `font-weight: 600`, and locked dark ink (`#1f1d1a` in Light mode).
- [ ] All large integers and metrics use `tabular-nums` and `.toLocaleString("en-US")`.

## Interactive Workflows & Controls
- [ ] Hero Letter Sheet includes working interactive controls (marker highlight toggle / signature replay / stationery stock switch) and zero overlapping labels.
- [ ] Pastel check-in composer validates input and appends live posts to the feed.
- [ ] Custom Select supports `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, and capture-phase `Escape`.
- [ ] `CommandPalette` responds to `Cmd/Ctrl+K`, filters live, and restores focus on close.
- [ ] Saved Settings visibly update target screens (`Letters` and `Archive`).

## Motion, Accessibility & Verification
- [ ] `.lp-reveal` stays visible without JS and respects `@media (prefers-reduced-motion: reduce)`.
- [ ] Ambient animations pause when offscreen (`[data-offscreen="true"]`).
- [ ] Skip-to-content link is first in DOM focus order; all icons from `@phosphor-icons/react` have labels where icon-only.
- [ ] Zero horizontal overflow or header overlap at `390px`, `768px`, `1024px`, and `1440px`.
- [ ] `npx uikits-md check letterpress --dir .` exits `0` with `0` errors.
