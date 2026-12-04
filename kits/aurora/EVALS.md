# Aurora — Electric Mobility — Evaluation Assertions (v2.2.0)

Automated and visual assertions to verify before releasing any Aurora surface:

1. **Strict `0px` Sharp Geometry**:
   - All buttons, cards, trim tiles, dropdowns, and drawers render `0px` corners (`maxCornerRadiusRem: 0.125`), and `uikits-md check aurora` passes with `0` errors.
2. **Studio EV Photography Centerpiece (`CLS === 0`)**:
   - Hero embeds verified `/media/aurora-hero-ev.webp` (`fetchPriority="high"`, `object-fit: cover`, locked `16:9` ratio, contrast-safe bottom scrim). Zero cartoon car SVGs anywhere.
3. **High-Contrast Amber-Gold (`#f59e0b` + `#0a0b10` Ink)**:
   - Dark mode amber primary fills pair exclusively with `#0a0b10` obsidian ink (`9.8:1 AAA`); Light mode uses `#b45309` with `#ffffff` ink (`5.02:1 AA`).
4. **Live Configurator & Unit Propagation**:
   - Switching Trim, Wheel Aero, and Paint recalculates WLTP range, 0–100s sprint, charging kW, and price in real time; toggling `km` / `mi` in Settings updates displayed values across `Configurator` and `Home`.
5. **Keyboard & Capture-Phase Escape**:
   - `Cmd/Ctrl+K` opens `[aria-modal="true"]` palette; custom `AuroraSelect` region dropdown supports `ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter` and capture-phase `Escape`.
6. **Zero Overflow & Drawer Header Integrity**:
   - `0px` horizontal overflow and `0` overlapping/clipped header buttons across `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` widths.
