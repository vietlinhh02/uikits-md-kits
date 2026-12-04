# CHECKLIST.md — Agentops (`uikit-agentops` v2.2.0)

Pre-flight verification gate before shipping any `Agentops — Terminal Agents` surface:

- [ ] **Typography Loaded**: `JetBrains Mono` (`400–700`) and `Inter` (`400–700`) loaded and bound via `--font-display`, `--font-sans`, `--font-mono`.
- [ ] **Dual-Mode Tokens Active**: Both default Void-Black Dark (`#070a09` / `#0f1513` / `#ecf5f0` / `#10b981`) and Sage-Paper Light (`#f5f8f6` / `#ffffff` / `#0c1713` / `#047857`) render cleanly with zero hardcoded `#hex` inside reusable TSX templates.
- [ ] **Emerald AAA Contrast Locked**: Every `#10b981` and `#34d399` filled surface in Dark mode uses `#041b12` dark ink (`>= 8.5:1 AAA`); Light mode uses `#047857` with `#ffffff` ink (`5.48:1 AA`).
- [ ] **Specular Terminal Cockpit Present**: Flagship Hero Card includes specular top hairline (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`), live streaming execution lines, `Run/Pause/Step` controls, latency strip, and collision-free SVG sparkline with opaque `rx="4"` pills.
- [ ] **Motion & Reduced Motion**: All 5 registered CLI motion primitives active; offscreen streams pause via `IntersectionObserver`; `prefers-reduced-motion: reduce` freezes blinking carets and pulses.
- [ ] **Keyboard & Overlays**: Skip link works, `Cmd/Ctrl+K` palette handles nested `Escape`, custom Select dropdown closes via capture-phase `Escape` without dismissing parent drawers.
- [ ] **Tabular Telemetry**: Every latency `ms`, token count, and span limit uses `.ao-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **Brand-Safety & Lint**: `npx uikits-md check agentops --dir .` exits `0` with `0` errors and `0` warnings; zero third-party trademarks or external placeholder URLs remain.
