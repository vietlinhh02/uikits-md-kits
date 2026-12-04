# CHECKLIST.md — Clarity — Answer Engine Pre-Flight Quality Gate (v2.2.0)

Complete every binary verification item below before shipping any UI built with `uikit-clarity`.

---

## 1. Visual Tokens, Paper Palette & Typography (`DESIGN.md`)
- [ ] `Instrument_Serif` (`--font-instrument-serif`), `Inter` (`--font-inter`), and `JetBrains_Mono` (`--font-jetbrains-mono`) loaded in `src/app/layout.tsx` and bound to `<html>`.
- [ ] Light mode renders `#fcfcfa` canvas (`--background`), `#f3f3ee` tonal surfaces (`--surface`), `#ffffff` prompt/source cards (`--card`), `#13343b` teal-navy ink (`--foreground`), `#20808d` teal primary (`--accent`), and `#0f172a` highlight (`--highlight`).
- [ ] Dark mode (`[data-theme="dark"]` / `.dark`) switches cleanly to `#14181a` canvas, `#1d2326` surface, `#20272b` cards, `#eef3f4` ink, and `#38b2c2` accent with zero stale `#hex` flashes.
- [ ] Zero `bg-black`, `text-black`, `bg-slate-950`, `bg-zinc-950`, `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or neon rainbow gradients anywhere in TSX or CSS.
- [ ] Synthesized answer prose stays within `64ch`–`68ch` (`max-w-[68ch]`); all citation indices, latencies, source counts, and KPI values use `font-mono` + `.cl-tabular`.

## 2. Motion Choreography & Safety Guards (`MOTION.md`)
- [ ] Keyframes `clPromptPillLift`, `clCitationChipFade`, `clAnswerStreamReveal`, `clSourceCardGlide`, `clFocusRingSettle`, and `clLivePulse` imported from `tokens.css` and connected to prompt, citation, answer, source, and status elements.
- [ ] Below-the-fold sections use `<ScrollReveal />` with `0` elements stuck at `opacity: 0` after scrolling; horizontal `overflow-x-auto` tracks wrap the outer track rather than individual cards.
- [ ] Offscreen ambient indicators pause via `[data-offscreen="true"]`, `@media (prefers-reduced-motion: reduce)` disables animations, and `html.js-ready` + `@media (scripting: none)` preserve No-JS visibility.

## 3. Core Answer-Engine Interactions (`APP_PATTERNS.md`)
- [ ] `<AnswerEngineShell />`, `<FloatingPromptBar />`, `<CitationThreadPanel />`, `<CommandPalette />`, `<StatusBadge />`, `<ScrollReveal />`, and `<Sparkline />` are connected to real interactive state.
- [ ] Clicking or activating inline `[1]..[n]` citation chips highlights the linked source card and exposes the passage excerpt.
- [ ] `Cmd/Ctrl+K` opens `<CommandPalette />`, `ArrowUp`/`ArrowDown`/`Enter` selects actions, `Enter` submits `<FloatingPromptBar />` (`Shift+Enter` newline), and nested `Escape` closes only the topmost overlay while restoring focus.
- [ ] Settings controls produce observable updates across target views (default mode, citation label style, primary-source filter).
- [ ] Loading `.cl-skeleton`, Empty Inquiry, Retrieval Error (`var(--destructive)` + Retry), and Partial Coverage Warning (`var(--warning)`) states are implemented.

## 4. Accessibility, Icons & Media Hygiene (`ACCESSIBILITY.md` & `ASSETS.md`)
- [ ] First focusable element is `<a href="#main-content">Skip to content</a>` targeting `<main id="main-content">`.
- [ ] All icons come exclusively from verified `@phosphor-icons/react` exports with `aria-hidden="true"` on decorative glyphs and explicit `aria-label` on icon-only controls.
- [ ] Every `<Sparkline />` renders with `role="img"`, `aria-label`, and `<table className="sr-only">`.
- [ ] Zero external stock placeholder URLs, zero broken `<img>` elements (`complete && naturalWidth > 0`), and zero third-party trademarks or brand names (`NOTICE.md`).
- [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) verified at `390×844` and `1440×900`.

## 5. Automated CLI & TypeScript Gate
- [ ] `npx uikits-md check clarity --dir .` exits `0` with `0` errors.
- [ ] `npx tsc --noEmit` exits `0` with `0` errors.
