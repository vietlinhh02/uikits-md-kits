# Aurora — Electric Mobility — Pre-Flight Checklist (v2.2.0)

- [ ] **Strict `0px` Sharp Geometry**: All buttons, trim cards, inputs, selects, and drawers use `0px` corners; zero `rounded-xl`/`rounded-2xl`/`rounded-3xl` in templates.
- [ ] **Dual-Mode Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported; Dark (`#0a0b10`) default and Light (`#fafafa`) showroom toggle cleanly with verified WCAG contrast (`#f59e0b` paired strictly with `#0a0b10` dark ink).
- [ ] **Verified Studio EV Media**: Hero embeds `/media/aurora-hero-ev.webp` (`fetchPriority="high"`, `aspect-ratio: 16/9`, `CLS === 0`, contrast-safe scrim); zero cartoon vehicle SVGs.
- [ ] **Typography & Tabular Numerals**: `Space Grotesk`, `Inter`, and `JetBrains Mono` loaded via `next/font/google`; all WLTP ranges, kW figures, and prices use `.au-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **Live Configurator & Settings Propagation**: Trim, wheel aero, and paint update range/0–100/kW/price live; Settings (`km`/`mi`, aurora stage glow, default region) observably update `Configurator`, `Home`, and `Deliveries`.
- [ ] **All 5 Motion Profiles Active**: `aurora-ribbon-drift`, `range-bar-calibrate`, `btn-zero-invert`, `stage-minimal-fade`, and `trim-switch-snap` active with offscreen pause and reduced-motion fallbacks.
- [ ] **Keyboard & Capture-Phase Escape**: `Cmd/Ctrl+K` palette, custom `AuroraSelect` region filter, skip link, and hub drawer Escape priority verified.
- [ ] **CLI & TypeScript Gates**: `npx uikits-md check aurora --dir .` returns `0` errors and `tsc --noEmit` exits `0`.
