# CHECKLIST.md — Harbor — Container Platform Pre-Flight Gate (v2.2.0)

Verify every item below before declaring any Harbor UI build complete.

## 1. Tokens, Modes & Contrast
- [ ] `tokens.css` and `tokens/tailwind.css` imported in root stylesheet.
- [ ] Zero hardcoded `#hex` colors, `bg-black`, `text-black`, or `bg-zinc-950` in TSX templates.
- [ ] Light mode renders `#faf9f7` warm off-white ground, `#ffffff` cards, `#141923` ink, `#1d63ed` primary (`#ffffff` ink, `5.17:1 AA`).
- [ ] Dark mode renders `#0d1117` canvas, `#151b24` cards, `#f1f5f9` ink, `#3b82f6` primary (`#0d1117` ink, `5.15:1 AA`).
- [ ] Single engineering-blue filled CTA per action cluster, paired with matched-height outlined control.

## 2. Typography & Tabular Precision
- [ ] `Space Grotesk`, `Inter`, and `JetBrains Mono` loaded in root layout and bound to `--font-display`, `--font-sans`, `--font-mono`.
- [ ] Display headlines use `Space Grotesk` weight `400` with tight negative tracking; oversized stats use weight `300`.
- [ ] Every OCI layer size, SHA256 digest, port mapping, cache percentage, CPU/RAM metric, and CLI chip uses `.hb-mono` (`tabular-nums`).

## 3. Motion & Performance
- [ ] All 5 registered behaviors implemented: `layer-bar-stack`, `container-status-pulse`, `band-contrast-rise`, `cmd-copy-confirm`, `panel-crisp-open`.
- [ ] Repeating pulses (`.hb-status-pulse`, `.hb-skeleton`) pause when `[data-offscreen="true"]`.
- [ ] `.hb-reveal` stays visible with JS disabled (`@media (scripting: none)`) and `<ScrollReveal />` checks initial viewport on mount.
- [ ] `@media (prefers-reduced-motion: reduce)` disables transforms, reveals, and pulses.

## 4. Accessibility & Interaction
- [ ] Skip link (`<a href="#main-content">Skip to content</a>`) is the first focusable element; `<main id="main-content">` exists on every page.
- [ ] `CommandPalette` supports `Cmd/Ctrl+K`, `ArrowUp`/`ArrowDown`, `Enter`, and nested `Escape` (clear query → close & restore focus).
- [ ] Status badges always pair color with a verified `@phosphor-icons/react` icon and text label.
- [ ] Copy buttons announce confirmation via `aria-live="polite"`.
- [ ] Loading (`.hb-skeleton`), Empty, and Error states shipped on data views.

## 5. Responsive, Brand-Safety & Automated Checks
- [ ] Zero horizontal overflow at `390×844`, `768×1024`, and `1440×900`; sidebar collapses cleanly on mobile.
- [ ] Exclusive verified `@phosphor-icons/react` icons; zero external placeholder URLs; zero third-party brand names.
- [ ] `npx uikits-md check harbor --dir .` exits `0` with `0` errors.
- [ ] `tsc --noEmit` exits `0` with strict TypeScript enabled.
