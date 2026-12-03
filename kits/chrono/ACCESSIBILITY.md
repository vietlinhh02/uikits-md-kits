# ACCESSIBILITY.md — Chrono — Scheduling & Booking WCAG 2.2 AA Contract (v2.1.0)

1. **Skip Link & Landmarks**: Render `<a href="#main-content" className="sr-only focus:not-sr-only ...">Skip to content</a>` first in DOM order paired with `<main id="main-content">`.
2. **Switch & Active Nav Semantics**: Weekly day toggles MUST use `role="switch"` + `aria-checked`; active nav tabs carry `aria-current="page"`.
3. **Drawer & Command Dialog**: Mobile nav and `<CommandPalette />` expose `role="dialog"`, `aria-modal="true"`, and `Esc` dismissal.
4. **Timezone & Select Labeling**: All `<select>` controls (`timezone`, `start time`, `end time`) carry descriptive `aria-label` or bound `<label>`.
5. **Focus Rings & Forced Colors**: `:focus-visible` uses `2px solid var(--focus-ring)` and honors `@media (forced-colors: active)` and `@media (prefers-reduced-motion: reduce)`.
6. **Sparkline Accessibility**: `<Sparkline />` uses `role="img"` + descriptive `aria-label`.
