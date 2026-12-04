# CHECKLIST.md — Gitforge Pre-Flight Verification Gate (v2.2.0)

Verify every binary check below before shipping any UI built with `uikit-gitforge`.

---

## 1. Tokens, Polarity & Visual Grammar (`DESIGN.md`)
- [ ] `Inter` (`--font-inter`) and `JetBrains_Mono` (`--font-jetbrains-mono`) are loaded and `.gf-root` is applied on `<body>`.
- [ ] `tokens.css` and `tokens/tailwind.css` are imported directly below `@import "tailwindcss";` in `globals.css`.
- [ ] Light mode resolves `#ffffff` canvas, `#f6f8fa` chrome, `#d0d7de` hairlines, `#1f2328` ink, `#0969da` engineering blue CTA, and `#1a7f37` merge highlight.
- [ ] Dark mode (`[data-theme="dark"]` / `.dark`) resolves `#0d1117` canvas, `#161b22` surface, `#e6edf3` ink, `#2f81f7` accent with `#0d1117` ink (`5.05:1 AA`), and `#000000` pure-black contrast bands with **zero** hardcoded hex colors in TSX.
- [ ] Zero `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `blur-3xl`, or multi-stop indigo/purple/pink gradients appear anywhere.
- [ ] Every commit SHA, PR number, branch ref, diff gutter number, line delta, and runner duration uses `.gf-mono` (`font-mono tabular-nums`).

## 2. Motion Physics, Offscreen Pause & No-JS Safety (`MOTION.md`)
- [ ] All 5 registered motion profiles (`diff-row-reveal`, `check-badge-pop`, `branch-pill-snap`, `panel-hairline-fade`, `merge-bar-fill`) animate compositor properties (`transform`, `opacity`) only.
- [ ] `<ScrollReveal />` adds `html.js-ready`, performs immediate above-the-fold mount checks, disconnects observers once revealed, and wraps outer horizontal tracks—zero elements stuck at `opacity: 0`.
- [ ] Offscreen pulses and skeletons pause via `[data-offscreen="true"]`, and `@media (prefers-reduced-motion: reduce)` + `@media (scripting: none)` keep all content immediately visible.

## 3. Interactive Templates & Full App States (`APP_PATTERNS.md`)
- [ ] `<CodeHostShell />`, `<PullRequestDiffCard />`, `<PipelineChecksPanel />`, `<CommandPalette />`, `<StatusBadge />`, `<ScrollReveal />`, and `<Sparkline />` wire live interactive state with zero dead controls.
- [ ] Settings controls (`Branch Protection`, `Default Diff Mode`, `Theme Polarity`) visibly affect their target workspace and PR screens.
- [ ] Styled Loading (`.gf-skeleton`), Empty (dashed hairline card + recovery CTA), and Error (`role="alert"` crimson wash + retry button) states exist for async views.

## 4. Accessibility, Icons & Brand Safety (`ACCESSIBILITY.md`, `ASSETS.md`, `NOTICE.md`)
- [ ] Skip-to-content link targeting `#main-content` is the first focusable element on every route.
- [ ] Mobile drawer and `<CommandPalette />` implement `role="dialog"`, `aria-modal="true"`, nested `Escape`, and trigger focus restore.
- [ ] Icons come strictly from `@phosphor-icons/react` (`aria-hidden="true"` when decorative, `aria-label` when icon-only).
- [ ] Zero third-party trademarks, borrowed product names, or external stock placeholder URLs exist in code or docs.
- [ ] Verified `0px` horizontal overflow at `390×844` and `1440×900`.

## 5. Automated CLI, JSON & TypeScript Gate
- [ ] `meta.json`, `lint.json`, `tokens/tokens.json`, and `tokens/figma-variables.json` parse as valid JSON and match all 27 UTF-8 pack files 1:1.
- [ ] `npx uikits-md check gitforge --dir .` exits `0` with `0` errors.
- [ ] `tsc --noEmit` exits `0` in strict mode across all templates and pages.
