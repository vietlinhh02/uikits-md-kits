# CHECKLIST.md — Tempo — Audio Studio Pre-Flight Verification Gate (v2.2.0)

Complete every gate below before considering a `uikit-tempo` implementation ready to ship.

---

## 1. Tokens & Dual-Mode Parity
- [ ] `tokens.css` (and `tokens/tailwind.css` if using Tailwind v4 `@theme`) is imported in the root stylesheet immediately after Tailwind.
- [ ] `Plus Jakarta Sans` (`--font-plus-jakarta-sans`) and `JetBrains Mono` (`--font-jetbrains-mono`) are loaded and `.tm-root` is applied to `<body>`.
- [ ] Zero hardcoded `#hex` values or dark-only classes (`bg-slate-900`, `bg-indigo-600`, `text-purple-500`) exist inside TSX templates.
- [ ] Dark mode (`#101012` / `#18181c` / `#f5f5f7` / `#1ed760` + `#07140b` ink) is the default `:root` theme, AND `[data-theme="light"]` / `.light` (`#f8f9fa` / `#ffffff` / `#111315` / `#128a3d`) switches cleanly with zero contrast regressions.

## 2. Geometry & Audio-Studio Polish
- [ ] Decks, cards, and modals use `0.75rem` (`12px`, `var(--radius)`); primary buttons, search bars, and filter chips use pill geometry (`9999px`); play/pause controls use circular `.tm-play-orb` geometry.
- [ ] Zero banned classes from `lint.json` (`rounded-3xl`, `shadow-2xl`, generic indigo/purple/fuchsia gradients).
- [ ] All timecodes, BPM, LUFS loudness values, bitrates, and queue numbers use `font-mono tabular-nums`.
- [ ] Sticky bottom transport bar stays visible, functional, and non-overlapping across desktop (`1440px`), tablet (`768px`), and mobile (`390px`).

## 3. Motion, Offscreen Pause & Reduced Motion
- [ ] All 5 registered motion profiles (`equalizer-bar-pulse`, `cover-art-lift`, `play-orb-spring`, `queue-row-glide`, `transport-progress-flow`) animate exclusively via `transform` and `opacity`.
- [ ] `<AudioWaveformCanvas />` pauses `requestAnimationFrame` automatically when scrolled offscreen (`IntersectionObserver`) or when tab visibility is hidden.
- [ ] Under `prefers-reduced-motion: reduce`, `<AudioWaveformCanvas />` renders crisp static frequency bars and `.tm-reveal` elements display immediately at `opacity: 1`.
- [ ] With JavaScript disabled (`@media (scripting: none)`), all `.tm-reveal` sections remain fully visible.

## 4. Accessibility & Keyboard Ergonomics
- [ ] Skip link (`<a href="#main-content">`) is the first focusable control on every route.
- [ ] Dark `#1ed760` play orbs and primary pills ALWAYS pair with `#07140b` (`9.82:1 AAA`), never white ink.
- [ ] `⌘K` opens `<CommandPalette />`; `ArrowUp`/`ArrowDown`/`Enter` navigate both command items and `<TrackQueueTable />` rows; nested `Escape` clears filters before closing dialogs and restores focus.
- [ ] Every icon-only control has a descriptive `aria-label`; `<Sparkline />` provides an `sr-only` summary table; `@media (forced-colors: active)` is preserved.

## 5. Brand Safety, Media & Automated Verification
- [ ] All icons come exclusively from `@phosphor-icons/react`.
- [ ] Zero third-party brand/competitor names, external placeholder image hosts, or bare unstyled media placeholders appear anywhere in code, fixtures, or docs.
- [ ] `npx uikits-md check tempo --dir .` passes with `0` errors.
- [ ] `tsc --noEmit` passes with `0` errors and zero runtime console errors at `390×844` and `1440×900`.
