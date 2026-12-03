# ACCESSIBILITY.md — Chassis — Industrial Hardware WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Landmarks**: First child in `<HardwareGridShell />` is `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` paired with `<main id="main-content">`.
2. **Toggle & Sequencer Semantics**: Sequencer pads use `aria-pressed`; channel `MUTE` & transport buttons expose explicit text/aria-labels; active nav tabs set `aria-current="page"`.
3. **Drawer & Command Dialog**: Mobile nav drawer and `<CommandPalette />` implement `role="dialog"`, `aria-modal="true"`, and `Esc` close.
4. **Rotary Encoder Keyboard Parity**: Always pair visual SVG dials with focusable `-` and `+` buttons (`aria-label="Decrease ..."`) so keyboard/screen-reader users can step exact values.
5. **Focus Rings & Forced Colors**: `:focus-visible` renders `2px solid var(--focus-ring)` (`#ff4d00`) and honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
6. **Sparkline Semantics**: `<Sparkline />` sets `role="img"` + descriptive `aria-label`.
