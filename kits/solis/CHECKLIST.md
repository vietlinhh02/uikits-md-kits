# CHECKLIST.md — Solis — Biometric Wellness Pre-Flight Verification Gate (v2.2.0)

Complete every gate below before marking any `uikit-solis` deliverable finished.

---

## 1. Tokens & Theme Parity
- [ ] `tokens.css` and `tokens/tailwind.css` imported immediately after `@import "tailwindcss";`.
- [ ] Light Mode (`:root, [data-theme="light"], .light`) anchors canvas to `#f7f1e8`, cards to `#ffffff`, ink to `#2f241f`, cobalt CTA to `#2a72de`, botanical highlight to `#224228`.
- [ ] Espresso-Night Dark Mode (`[data-theme="dark"], .dark`) anchors canvas to `#141210`, cards to `#1e1b18`, ink to `#f5efe6`, night cobalt CTA to `#5c9dff` (`#141210` ink).
- [ ] Zero hardcoded `#hex` color classes or styles inside React templates (`templates/*.tsx`).
- [ ] `tokens/tokens.json`, `tokens/figma-variables.json`, `lint.json`, and `meta.json` parse as valid JSON.

## 2. Typography & Geometry
- [ ] `Instrument Serif` (weight `400`, never faux-bold) applied exclusively to display/section headings (`.sl-display`).
- [ ] `Inter` used for navigation, body copy (`<= 68ch`), forms, and buttons.
- [ ] `JetBrains Mono` with `tabular-nums` applied to all readiness scores, HRV (`ms`), RHR (`bpm`), skin temp (`°C`/`°F`), and sleep durations (`7h 48m`).
- [ ] Soft rounded geometry respected: `1rem` (`16px`) cards, `0.75rem` (`12px`) inputs, `1.5rem` (`24px`) botanical bands, `9999px` pill buttons.
- [ ] Zero banned classes (`rounded-3xl`, `rounded-2xl`, `shadow-2xl`, `bg-black`, `bg-slate-950`, neon gradients).

## 3. Motion & Resilience
- [ ] `<BiometricScoreRing>` animates radial arc (`ring-arc-sweep`) and eases score count (`metric-count-ease`), pausing ambient `.sl-breath-halo` when scrolled offscreen (`[data-offscreen="true"]`).
- [ ] `<ScrollReveal>` uses `html.js-ready` + `@media (scripting: none)` no-JS visibility safety, immediate above-the-fold reveal, trigger-once `IntersectionObserver`, and passive scroll fallback.
- [ ] Outer horizontal rails (not individual horizontally scrolled cards) are wrapped in `<ScrollReveal>`.
- [ ] `@media (prefers-reduced-motion: reduce)` disables all animations and reveals all content immediately.

## 4. Accessibility & Interactive Controls
- [ ] Skip link (`Skip to biometric overview` -> `#main-content`) is the first focusable element.
- [ ] `Cmd/Ctrl+K` opens `<CommandPalette>`, `ArrowUp`/`ArrowDown` navigates options, `Enter` executes, and nested `Escape` closes only the topmost overlay while restoring focus.
- [ ] Mobile navigation drawer defaults closed on viewports `< 1024px` and collapses horizontally on desktop without resetting active views.
- [ ] Every `<BiometricScoreRing>` includes `role="meter"` and every `<SleepStagesPanel>` / `<Sparkline>` includes `<table className="sr-only">`.
- [ ] `@media (forced-colors: active)` preserves visible borders, rings, and focus indicators.

## 5. Brand Safety, Media & Automated Verification
- [ ] `@phosphor-icons/react` used exclusively for all icons.
- [ ] Zero third-party brand names, trademarks, unverified stock image domains, or bare image text stubs across all files.
- [ ] `npx uikits-md check solis --dir .` exits with `0` errors and `0` warnings.
- [ ] TypeScript strict check (`tsc --noEmit`) exits with code `0`.
- [ ] Responsive layout verified at `390×844`, `768×1024`, and `1440×900` with zero horizontal overflow in both Light and Dark modes.
