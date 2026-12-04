# EVALS.md — Horizon Automated & Visual Verification Gates (v2.2.0)

Run all 6 assertions before shipping any Horizon application or preview:

| Eval ID | Gate | Pass Criteria |
| :--- | :--- | :--- |
| `HZ-01` | **CLI & Token Integrity** | `runCheck({ kitId: "horizon" })` exits `0` (`summary.errors === 0`); all 8 `requiredTokens` resolve in Light and Dark modes. |
| `HZ-02` | **Studio Photography & Zero Clipart** | Hero embeds `/media/horizon-hero-drone.webp` via `<img>` with `fetchPriority="high"`, `naturalWidth > 0`, locked `aspect-ratio` (`CLS === 0`), descriptive `alt`, and zero clipart `<svg>` hardware illustrations. |
| `HZ-03` | **WCAG 2.2 AA/AAA Contrast** | Primary `#0066cc` pill uses `#ffffff` ink (`5.57:1` AA) in Light mode; `#38bdf8` pill uses `#0b0d10` ink (`10.1:1` AAA) in Dark mode; body text clears `>= 16:1`. |
| `HZ-04` | **Keyboard & Capture-Phase Escape** | Opening `<HorizonSelect />` inside a screen or overlay closes ONLY the dropdown on `Escape` without dismissing the parent drawer or Command Palette. |
| `HZ-05` | **Live Settings Propagation** | Toggling Metric/Imperial or RAW Bitrate visibility in Settings immediately updates Specs comparator bars, Home telemetry strip, and Firmware default model filter. |
| `HZ-06` | **Drawer & Mobile Responsiveness + Brand Hygiene** | Zero horizontal overflow or header button collisions at `390px`, `768px`, `960px`, and `1440px`; zero banned third-party brands or placeholder media URLs anywhere in the codebase. |
