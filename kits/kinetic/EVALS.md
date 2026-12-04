# Kinetic — Motion Web Studio — Evaluation Assertions (v2.2.0)

Automated and visual assertions an agent or reviewer MUST confirm before release:

1. **Obsidian Studio Chrome & Electric-Blue Contrast**:
   - Default Dark canvas renders `#08090c`, inspector panes `#12151e` with specular top hairlines, electric-blue primary pills `#0066ff` (`4.83:1 AA` with `#ffffff`), and ice-cyan highlights `#38bdf8` (`9.5:1 AAA` with `#08090c`).
2. **Hero Motion Workbench & Zero SVG Text Collisions**:
   - Hero workbench card displays interactive spring preset tabs (`Snappy`, `Elastic`, `Silk`), collision-free precision SVG plot with opaque rounded label pills (`rx="6"`), offscreen-paused blue-beam sweep, and working `Replay Spring` control.
3. **Interactive Canvas Breakpoints & Sliders**:
   - Switching `Desktop` / `Tablet` / `Mobile` resizes the live stage with spring feedback; tweaking Radius, Padding, and Spring Stiffness sliders visibly updates the rendered preview card; `Play Transition` animates it unless Reduced Motion Preview is active.
4. **Settings Live Propagation to Canvas**:
   - Toggling `Show layout guides`, changing `Default breakpoint`, or toggling `Reduced motion preview` in Settings produces immediately observable changes inside `Canvas`.
5. **Keyboard & Nested Escape Fidelity**:
   - `Cmd/Ctrl+K` opens `[aria-modal="true"]` palette; custom `KineticSelect` handles `ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter` and capture-phase `Escape` without closing parent panels.
6. **Zero Overflow, Zero Header Overlaps & CLI Gate**:
   - Verified `0px` horizontal overflow and `0` overlapping/clipped header buttons across `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` widths, and `npx uikits-md check kinetic` exits with `0` errors.
