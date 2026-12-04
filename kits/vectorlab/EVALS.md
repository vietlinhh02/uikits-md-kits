# EVALS.md — Vectorlab Automated & Visual Agent Assertions (v2.2.0)

Run all 6 evaluation assertions after generating or modifying any interface built with `uikit-vectorlab`.

---

## Eval 1 — Dual-Mode Token & Zero-Hex Purity
- **Check**: Scan all generated component `.tsx` files for raw `#hex` colors inside Tailwind arbitrary classes or inline styles (excluding canvas pixel buffers).
- **Pass Criteria**: `0` hardcoded `#hex` colors in templates; toggling `data-theme="dark"` switches canvas (`#f5f5f7` → `#111115`), surface (`#ffffff` → `#1b1b22`), and primary glossy pill (`#121216` → `#f5f5f7`) cleanly with zero broken contrast.

## Eval 2 — WCAG 2.2 AA/AAA Amber & Ink Discipline
- **Check**: Verify contrast ratio of `--foreground` on `--background`, `--primary-foreground` on `--primary`, and `--vl-highlight-ink` on `--vl-highlight`.
- **Pass Criteria**: Body ink >= `11:1` AAA, glossy primary pill >= `17:1` AAA, diamond amber (`#f59e0b`) paired strictly with dark `#121216` / `#111115` ink (`>= 8.3:1` AAA), zero white text on `#f59e0b`.

## Eval 3 — Typography Voice Separation
- **Check**: Inspect computed `font-family` on `h1`/`h2`, navigation buttons, body copy, and coordinate telemetry pills.
- **Pass Criteria**: Display headlines use `Cormorant Garamond` with negative tracking; menus, pills, and inspector labels use `Inter`; numeric coordinates and shortcuts use `JetBrains Mono` with `tabular-nums`.

## Eval 4 — Live Inspector & Precision SVG Integrity
- **Check**: Adjust Corner Radius, Shadow Blur, Stroke Width, and Fill Swatch in `VectorInspectorStage`; inspect SVG bounding boxes at `1280px` and `720px`.
- **Pass Criteria**: Live SVG artwork morphs immediately on every change; opaque `rx="6"` coordinate pills never overlap curves, tangent handles, or each other; zero primitive clipart SVGs of real-world objects exist.

## Eval 5 — Zero-Overlap Drawer Header & Responsive Overflow
- **Check**: Measure `document.documentElement.scrollWidth - window.innerWidth` and pairwise bounding-box intersections of all visible interactive elements in `<header>` at `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px`.
- **Pass Criteria**: `0px` horizontal overflow, `0` overlapping header buttons/links, `0` clipped controls outside the viewport.

## Eval 6 — Keyboard Traps, Capture-Phase Escape & Reduced Motion
- **Check**: Press `Cmd/Ctrl+K` to open `CommandPalette`, verify `[aria-modal="true"]`, press `Escape` to close; open custom Channel Select, press `Escape` and verify only the listbox closes; emulate `prefers-reduced-motion: reduce`.
- **Pass Criteria**: All keyboard workflows complete without pointer input; reduced motion disables all keyframe animations while preserving `opacity: 1` visibility across every section.
