# Arena — Console Store Verification Evals (`EVALS.md` v2.2.0)

Run these 6 automated and visual assertions whenever shipping or upgrading an Arena Console Store surface.

---

## Eval 1 — Pack Structure, DTCG Tokens & CLI Lint Gate
- **Check**: All 27 UTF-8 files listed in `meta.json` exist 1:1 on disk; `tokens/tokens.json` contains `>= 55` `$value` leaves; `tokens/figma-variables.json` declares `schemaVersion: "1.0.0"` with `>= 18` Light/Dark variables; `npx uikits-md check arena --dir .` exits `0` with `errors === 0`.
- **Pass Condition**: Zero banned classes (`rounded-3xl`, `bg-slate-900`, vibecode gradients), zero placeholder URLs, zero missing `alt` attributes, and all required tokens present.

## Eval 2 — Dual-Mode Contrast & Cyan Ink Discipline
- **Check**: Inspect both `[data-theme="dark"]` (`#0a0f1c`) and `[data-theme="light"]` (`#f4f7fc`). Measure contrast on body copy, muted captions, `#0070d1` / `#005bb5` cobalt pills, and every filled `#38bdf8` cyan chip.
- **Pass Condition**: Every text pair meets `>= 4.5:1` WCAG 2.2 AA (`#0a0f1c` dark ink is strictly used on filled `#38bdf8` cyan controls).

## Eval 3 — Bespoke Studio Hero Media & Zero Clipart
- **Check**: Inspect the Hero Theater Stage at `1440px`, `768px`, and `390px`. Verify `/media/arena-hero-esports.webp` loads with `naturalWidth > 0`, `fetchPriority="high"`, locked `aspect-ratio`, `CLS === 0`, and contrast-safe scrim.
- **Pass Condition**: Zero cartoon `<svg>` silhouettes of controllers or consoles; hero text maintains `>= 7:1` contrast over the scrim.

## Eval 4 — Responsive Drawer Header & Zero Horizontal Overflow
- **Check**: Test container widths `390px`, `720px`, `960px`, `1160px`, and `1440px` (matching both the 50% live preview drawer and standalone viewport).
- **Pass Condition**: Header transitions cleanly into its 2-row layout `<= 1160px` with zero colliding nav items, zero clipped buttons, and `document.documentElement.scrollWidth <= window.innerWidth`.

## Eval 5 — Interactive Workflow, Settings Propagation & Nested Escape
- **Check**:
  1. Switch controller profile (`Esports 120 Hz` → `Cinema Haptics`) and verify polling Hz, latency, and sparkline update.
  2. Build a console bundle in `Library` and confirm 10% discount, storage bar, and regional total recalculate live.
  3. Open `Settings`, change Store Region to `JP`, toggle `Show Frame-Rate Badges` off, set `Default Genre` to `Racing`, click `Save Preferences`, and confirm `Library` and `Releases` reflect `¥` prices, hidden badges, and `Racing` filter.
  4. Open `ArenaSelect` dropdown and press `Escape` — verify dropdown closes without dismissing any parent modal or slide-over drawer.
  5. Press `⌘K`, type `"Valkyrie"`, press `Escape` once (clears query), press `Escape` again (closes palette and restores focus).
- **Pass Condition**: Every interactive assertion produces observable UI changes with zero console errors.

## Eval 6 — Motion, Offscreen Pause & Reduced Motion
- **Check**: Verify `.ar-tile` cyan-ring hover scale, offscreen `IntersectionObserver` pausing `.ar-live-pulse` (`data-offscreen="true"`), and emulate `prefers-reduced-motion: reduce`.
- **Pass Condition**: Reduced motion immediately suppresses all looping and hover transform motion while keeping every section at `opacity: 1`.
