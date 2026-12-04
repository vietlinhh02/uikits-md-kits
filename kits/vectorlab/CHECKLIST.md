# CHECKLIST.md — Vectorlab Pre-Flight Verification Gate (v2.2.0)

Complete every item before delivering or merging a `uikit-vectorlab` interface:

## Tokens & Theme Integrity
- [ ] `tokens.css` and `tokens/tailwind.css` are loaded after `@import "tailwindcss";`.
- [ ] Both `:root` / `[data-theme="light"]` (`#f5f5f7` canvas, `#ffffff` cards) and `[data-theme="dark"]` (`#111115` canvas, `#1b1b22` cards) render cleanly.
- [ ] Zero hardcoded `#hex` color values appear in reusable `.tsx` templates.
- [ ] Primary glossy pills use `#121216` with `#ffffff` ink in light mode and `#f5f5f7` with `#111115` ink in dark mode.
- [ ] Diamond amber `#f59e0b` is paired exclusively with `#121216` / `#111115` dark ink.

## Typography & Craft
- [ ] `Cormorant Garamond` is used for hero/section display headings and pricing figures only; `Inter` handles all menus, buttons, forms, and prose; `JetBrains Mono` with `tabular-nums` handles coordinates, sliders, and build IDs.
- [ ] Pastel ambient halo glow appears on at most one primary hero CTA and the hero artboard backdrop—never on secondary controls.
- [ ] Hero artboard SVG renders specular top hairline framing, labeled coordinate grid, live Bezier anchors/handles, and opaque `rx="6"` coordinate pills with zero text collisions.
- [ ] Zero clipart SVG drawings of physical objects, zero external stock placeholder URLs, and zero third-party trademarks.

## Interaction, Motion & Accessibility
- [ ] Skip link (`Skip to content`) is the first focusable element targeting `#main-content`.
- [ ] `Cmd/Ctrl+K` opens `CommandPalette` (`role="dialog" aria-modal="true"`) and `Escape` closes it cleanly.
- [ ] Custom dropdowns implement `ArrowUp`/`ArrowDown`, `Home`/`End`, `Enter`/`Space`, and capture-phase `Escape`.
- [ ] Settings toggles visibly affect their target workspace/activity screens and persist during the session.
- [ ] `@media (prefers-reduced-motion: reduce)` disables all animations; offscreen ambient animations pause via `[data-offscreen="true"]`; content remains visible if JS fails.
- [ ] Every `<Sparkline>` includes an accessible `<table className="sr-only">`.

## Build & Responsive Audits
- [ ] Header has zero overlapping or clipped controls at `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px`.
- [ ] `npx uikits-md check vectorlab --dir .` passes with `0` errors.
- [ ] TypeScript strict check (`tsc --noEmit`) passes with `0` errors across all templates and preview components.
