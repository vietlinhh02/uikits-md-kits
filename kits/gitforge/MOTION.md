# MOTION.md — Gitforge Engineering Micro-Physics & Check Choreography (v2.2.0)

**Mandate:** Motion in **Gitforge — Code Platform** feels like a precision mechanical switch—fast (`150ms–220ms`), deterministic, and strictly **compositor-only** (`transform` and `opacity`). Zero spring wobble, zero `blur()` filter transitions, and zero layout-thrashing animations.

---

## 1. Timing Tokens & Calibrated Cubic-Bezier Curves

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `150ms` | Branch pill snaps, active repo tab underlines, button presses, copy feedback |
| `--duration-base` | `220ms` | Diff hunk toggles, command palette entrances, check log expansions |
| `--duration-slow` | `420ms` | Merge-readiness progress bar fill and progressive section `<ScrollReveal />` |
| `--ease-standard` | `cubic-bezier(0.22, 1, 0.36, 1)` | Smooth exponential deceleration for diff rows, drawers & scroll reveals |
| `--ease-snap` | `cubic-bezier(0.25, 1, 0.5, 1)` | Instant tactile snap for buttons, branch selectors & tab underlines |
| `--ease-crisp` | `cubic-bezier(0.16, 1, 0.3, 1)` | High-velocity arrival for check badge pops & merge progress sweeps |
| `--ease-out` | `cubic-bezier(0.33, 1, 0.68, 1)` | Hover transitions on diff rows, repository items & secondary buttons |

---

## 2. Registered Motion Profiles (`meta.json` `motionProfile`)

Every registered motion profile maps 1:1 to a compositor-only `@keyframes` definition in `tokens.css`:

| Motion Profile | Keyframe & Utility Class | Duration & Curve | Visual Behavior |
| :--- | :--- | :--- | :--- |
| **`diff-row-reveal`** | `@keyframes gfDiffRowReveal` / `.gf-diff-row-enter` | `180ms` `--ease-standard` | Subtle `translate3d(-4px, 0, 0) → 0` + `opacity: 0.55 → 1` reveal as diff files expand or switch between Unified and Split mode |
| **`check-badge-pop`** | `@keyframes gfCheckBadgePop` / `.gf-check-badge-pop` | `160ms` `--ease-crisp` | Crisp `scale(0.94) → 1` + `opacity: 0 → 1` pop when CI/CD security checks update or status pills mount |
| **`branch-pill-snap`** | `@keyframes gfBranchPillSnap` / `.gf-branch-snap` & `.gf-tab[data-active="true"]::after` | `150ms` `--ease-snap` | Left-anchored `scaleX(0.36 → 1)` underline glide and crisp press scale (`0.98`) on branch pills and repository tabs |
| **`panel-hairline-fade`** | `@keyframes gfPanelHairlineFade` / `.gf-panel-fade` | `220ms` `--ease-standard` | Crisp `translate3d(0, 6px, 0) → 0` + `opacity: 0 → 1` arrival for `CommandPalette`, check log panes, and review comment composers |
| **`merge-bar-fill`** | `@keyframes gfMergeBarFill` / `.gf-merge-bar` | `420ms` `--ease-crisp` | `scaleX(0 → 1)` (`transform-origin: left center`) progress sweep along the emerald/blue merge-readiness bar |
| *Running Check Ambient* | `@keyframes gfPulseCheck` / `.gf-check-pulse`, `.gf-skeleton` | `1300ms–1500ms` `ease-in-out` | Calm `opacity: 0.42 ↔ 0.92` pulse for active CI runners and loading skeletons (auto-paused offscreen) |

---

## 3. Stagger Matrix & Element Wiring

| Surface / Sequence | Stagger Step | Max Total Delay | Implementation |
| :--- | :--- | :--- | :--- |
| **Landing Hero & Repo Header** | `0ms` (immediate) | `0ms` | Render above-the-fold chrome immediately visible; never gate hero headings on scroll |
| **KPI Metric Cards (`4-up`)** | `+45ms` per card | `135ms` | `<ScrollReveal delayMs={idx * 45}>` |
| **Pull-Request List / Check Rows** | `+25ms` per row | `150ms` | `.gf-diff-row-enter` with capped inline `animationDelay` |
| **Diff Hunk Expansion** | `0ms` per hunk | `0ms` | Apply `.gf-panel-fade` on expanded file body and `.gf-diff-row-enter` on toggled mode |
| **Horizontal Scroll Tracks** | Wrap outer track once | `0ms` | NEVER wrap individual cards inside `overflow-x-auto` containers in `<ScrollReveal />` |

---

## 4. Technical Safety Contracts

### A. Progressive No-JS & Immediate-Viewport `ScrollReveal`
`templates/ScrollReveal.tsx` pairs with `html.js-ready .gf-reveal` in `tokens.css`:
1. **No-JS & Pre-Hydration Safety**: `.gf-reveal` stays `opacity: 1` by default until JavaScript appends `js-ready` to `<html>`, and `@media (scripting: none)` explicitly locks `opacity: 1; transform: none;`.
2. **Immediate Mount Viewport Check**: On mount, if `el.getBoundingClientRect().top < window.innerHeight - 24`, `ScrollReveal` sets `is-in` immediately so content above or inside the initial viewport never waits for scroll.
3. **Observer Fallback & Trigger-Once Cleanup**: If `IntersectionObserver` is unavailable or `prefers-reduced-motion: reduce` is active, reveal immediately. Once visible, immediately call `io.disconnect()`.

### B. Offscreen Ambient Pause (`[data-offscreen="true"]`)
Running pipeline pulses (`.gf-check-pulse`) and loading skeletons (`.gf-skeleton`) must pause when scrolled out of view to avoid idle GPU/battery draw:
- `tokens.css` pauses `.gf-check-pulse` and `.gf-skeleton` whenever an ancestor or the element itself carries `data-offscreen="true"`.
- `templates/PipelineChecksPanel.tsx` observes its root panel with `IntersectionObserver` (`threshold: 0.05`) and updates `data-offscreen` automatically.

### C. Reduced-Motion Compliance (`prefers-reduced-motion: reduce`)
`@media (prefers-reduced-motion: reduce)` in `tokens.css` forces `opacity: 1 !important; transform: none !important; transition: none !important; animation: none !important;` across `.gf-reveal`, `.gf-diff-row-enter`, `.gf-check-badge-pop`, `.gf-branch-snap`, `.gf-panel-fade`, `.gf-merge-bar`, `.gf-skeleton`, `.gf-check-pulse`, and all button/tab transitions so every state change remains crisp and instantaneous.
