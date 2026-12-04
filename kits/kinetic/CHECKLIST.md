# Kinetic — Motion Web Studio — Pre-Flight Checklist (v2.2.0)

- [ ] **Dual-Mode Tokens Imported**: `tokens.css` and `tokens/tailwind.css` imported; Studio Black (`#08090c`) default and Daylight Light (`#f7f8fa`) companion toggle cleanly.
- [ ] **Zero Hardcoded UI Hexes**: All 7 templates consume semantic CSS variables (`var(--background)`, `var(--surface)`, `var(--primary)`, `var(--highlight)`, `var(--border)`).
- [ ] **Typography Loaded**: `Space Grotesk`, `Inter`, and `JetBrains Mono` loaded via `next/font/google`; all viewport widths, timings, and commit hashes use `.kn-mono` (`tabular-nums`).
- [ ] **Specular Hero Workbench & Collision-Free SVG**: Hero card renders specular top hairline, interactive spring tabs, opaque rounded coordinate pills (`rx="6"`), and offscreen-paused blue-beam sweep.
- [ ] **Live Canvas Breakpoints & Sliders**: Desktop/Tablet/Mobile stage switcher, Radius/Padding/Stiffness sliders, Layout Guides overlay, and `Play Transition` button work visibly.
- [ ] **All 5 Motion Profiles Active**: `stage-spring-resize`, `keyframe-diamond-pop`, `blue-beam-sweep`, `inspector-accordion`, and `canvas-pan-ease` active with offscreen pause and reduced-motion fallbacks.
- [ ] **Keyboard & Capture-Phase Escape**: `Cmd/Ctrl+K` palette, custom `Select` dropdown, skip link to `#main-content`, and diff drawer Escape order verified.
- [ ] **Settings Live Propagation**: `Show layout guides`, `Default breakpoint`, and `Reduced motion preview` visibly update `Canvas`.
- [ ] **CLI & TypeScript Gates**: `npx uikits-md check kinetic --dir .` returns `0` errors and `tsc --noEmit` exits `0`.
