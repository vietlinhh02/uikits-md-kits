# EVALS.md — Newswire Automated & Visual Verification Suite (v2.2.0)

Run these 6 assertions on every build using `uikit-newswire` before release.

---

## Eval 1 — Token & Manifest Integrity
- **Check**: `meta.json` lists all 27 UTF-8 files 1:1 with disk, `version === "2.2.0"`, `radius === "0.25rem"`, `tokens/tokens.json` contains `>= 55` leaf `$value` tokens, and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`) defines `>= 18` Light/Dark variables.
- **Pass Criteria**: Zero missing files, zero binary files listed in `meta.json`, valid JSON parsing across all 4 JSON files.

## Eval 2 — Anti-Vibecode & Geometry Lint (`uikits-md check`)
- **Check**: Run `runCheck({ kitId: "newswire", targetDir, registryDir })`.
- **Pass Criteria**: `0 errors`, `0 warnings`, zero banned classes (`rounded-2xl`, `rounded-3xl`, `shadow-2xl`, `backdrop-blur-xl`), zero generic purple/indigo gradients, zero placeholder media patterns.

## Eval 3 — Dual-Mode & Zero-Hex Template Discipline
- **Check**: Inspect `templates/*.tsx` for raw `#hex` literals and verify `[data-theme="dark"]` / `.dark` switch flips surface, ink, live crimson (`#ef4444` + `#101010` ink), and amber (`#f59e0b` + `#101010` ink) cleanly.
- **Pass Criteria**: `0` hardcoded `#hex` colors in `templates/*.tsx`; every foreground/background pair maintains `>= 4.5:1` WCAG 2.2 AA contrast in both themes.

## Eval 4 — Editorial Header & Container Responsiveness
- **Check**: Inspect preview and shell at `390px` (mobile), `768px` (tablet / 50% drawer), `1024px`, and `1440px` (desktop).
- **Pass Criteria**: Zero horizontal page overflow (`scrollWidth <= clientWidth`), zero overlapping nav/utility buttons, 2-row drawer header activates cleanly under `1160px`, and tight mobile layout under `520px`.

## Eval 5 — Interactive Workflow & Keyboard Escape Order
- **Check**: Open custom desk Select inside Editions, press `Escape` -> Select closes without closing parent drawer/modal. Open `Cmd+K` palette -> search filters dispatches -> `Escape` closes palette. Update Settings (Headline size, Breaking ticker, Default desk) -> Save -> verify target screens update immediately.
- **Pass Criteria**: Every state mutation is observable, reversible via Reset, and keyboard-accessible.

## Eval 6 — Motion, Offscreen Pause & Brand Safety
- **Check**: Toggle `prefers-reduced-motion: reduce` -> all animations halt while content stays `opacity: 1`. Scroll telemetry hero offscreen -> `[data-offscreen="true"]` pauses ambient animations. Run brand-safety scan across all pack and preview files.
- **Pass Criteria**: `0` brand leaks, `0` clipart SVGs of real-world subjects, `0` SVG text collisions, `0` TypeScript or ESLint errors.
