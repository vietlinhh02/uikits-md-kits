# EVALS.md — Letterpress Automated & Visual Verification Suite (v2.2.0)

Run these 6 deterministic assertions before shipping any application built with `uikit-letterpress`.

---

## Eval 1 — Semantic Token Purity & Dual-Mode Readiness
- **Check**: Inspect all TSX templates and app views for inline `#hex` color literals inside styles or Tailwind arbitrary classes.
- **Pass Criteria**: `0` hardcoded UI `#hex` values in TSX; toggling `[data-theme="dark"]` flips canvas (`#fbf8f1` → `#151412`), paper sheets (`#ffffff` → `#201e1b`), cobalt (`#1d4ed8` → `#60a5fa`), and marker wash (`#fde047` → `#5b3e82`) cleanly with `>= 4.5:1` contrast everywhere.

## Eval 2 — Highlighter & Ink Contrast Lock
- **Check**: Inspect every `.lp-mark` / `--lp-highlight` span in Light and Dark modes.
- **Pass Criteria**: `border-radius` is `0px`; Light mode pairs `#fde047` strictly with `#1f1d1a` (`12.75:1 AAA`); Dark mode pairs `#5b3e82` strictly with `#f5f1e8` (`7.58:1 AAA`); font weight steps to `600`.

## Eval 3 — Hero Letter Sheet Craft & Zero Collisions
- **Check**: Inspect the landing Hero Card at `390px`, `768px`, `1024px`, and `1440px`.
- **Pass Criteria**: Layered white sheet displays specular hairline edge, animated highlighter sweep, calligraphic SVG signature (`lp-signature-path`), working interactive toggle, `tabular-nums` edition badges, and `0` overlapping text nodes or clipped buttons.

## Eval 4 — Keyboard & Capture-Phase Nested Escape
- **Check**: Press `Cmd/Ctrl+K` to open `CommandPalette`, navigate with `ArrowUp`/`ArrowDown`, close with `Escape`. Open the custom Topic Select on Archive and press `Escape`.
- **Pass Criteria**: Select dropdown closes cleanly on `Escape` without dismissing any enclosing preview drawer or modal, returning focus to its trigger; `CommandPalette` traps Escape cleanly and restores focus.

## Eval 5 — Live Settings Propagation
- **Check**: Toggle **Show marker highlights**, switch **Reading measure** (`64ch` ↔ `76ch`), and update **Default archive topic** in Settings, then save.
- **Pass Criteria**: Letters workspace reflects marker visibility and reading width immediately; Archive pre-selects the saved default topic.

## Eval 6 — CLI Anti-Vibecode & Reduced-Motion Gate
- **Check**: Run `npx uikits-md check letterpress --dir .` and emulate `prefers-reduced-motion: reduce`.
- **Pass Criteria**: `0` errors (`rounded-3xl`, `shadow-2xl`, `bg-black`, neon gradients, and placeholder references absent); under reduced motion, all `.lp-reveal` sections remain `opacity: 1` and `.lp-signature-path` renders fully traced at `stroke-dashoffset: 0`.
