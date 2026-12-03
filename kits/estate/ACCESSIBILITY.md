# ACCESSIBILITY.md — Estate — Real Estate & Property WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Landmarks**: First child in `<PropertyPortalShell />` is `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` paired with `<main id="main-content">`.
2. **High-Contrast Mint Buttons**: ALWAYS render dark `#1e2340` / `#0f1219` ink over `#00deb6` bright mint controls (`>= 10.6:1` AAA) — never white text on mint.
3. **Nav, Wishlist & Dialog Semantics**: Active nav tabs set `aria-current="page"`; bookmark buttons set descriptive `aria-label` (`Save property` / `Remove bookmark`); `<CommandPalette />` and mobile drawer expose `role="dialog"`, `aria-modal="true"`, and `Esc` dismissal.
4. **Select & Range Controls**: Bedroom select (`aria-label="Minimum bedrooms"`) and mortgage sliders carry clear labels and live `tabular-nums` dollar readouts.
5. **Focus Rings & Forced Colors**: `:focus-visible` renders `2px solid var(--focus-ring)` (`#00deb6`) and honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
