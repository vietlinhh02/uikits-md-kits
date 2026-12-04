# Touring — German Motorsport — Pre-Flight Checklist (v2.2.0)

- [ ] **Sharp `2px` Machined Geometry**: All buttons, atelier cards, selects, and drawers use `2px` (`0.125rem`) corners; zero `rounded-xl`/`rounded-2xl`/`rounded-3xl` in templates.
- [ ] **Dual-Mode Tokens Loaded**: `tokens.css` and `tokens/tailwind.css` imported; Dark Graphite (`#0c0e12`) default and Daylight Bay (`#f4f5f7`) toggle cleanly with verified WCAG contrast (`#1c69d4` cobalt `5.30:1 AA` with white).
- [ ] **Verified Motorsport Studio Media**: Hero embeds `/media/touring-hero-motorsport.webp` (`fetchPriority="high"`, `aspect-ratio: 16/9`, `CLS === 0`, contrast-safe scrim); zero cartoon vehicle SVGs.
- [ ] **Typography & Tabular Numerals**: `Barlow Condensed`, `Inter`, and `JetBrains Mono` loaded via `next/font/google`; all RPM, weight, downforce, lap time, and price figures use `.tr-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **Live Tachometer & Atelier Calculator**: Drive modes sweep the SVG tachometer; Atelier options recalculate curb weight, downforce, and commission total live; Settings (`km/h` vs `mph`, tri-tone telemetry, default circuit) update `Home`, `Atelier`, and `Track Days`.
- [ ] **All 5 Motion Profiles Active**: `tachometer-sweep`, `tri-pinstripe-draw`, `trim-swatch-snap`, `spec-counter-roll`, and `panel-precision-rise` active with offscreen pause and reduced-motion fallbacks.
- [ ] **Keyboard & Capture-Phase Escape**: `Cmd/Ctrl+K` palette, custom `TouringSelect` circuit filter, skip link, and telemetry drawer Escape priority verified.
- [ ] **CLI & TypeScript Gates**: `npx uikits-md check touring --dir .` returns `0` errors and `tsc --noEmit` exits `0`.
