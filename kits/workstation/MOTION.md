# MOTION.md — Workstation Precision Hardware Motion Spec (v2.2.0)

## 1. Motion Philosophy

Motion in **Workstation — Tech Retail** mirrors precision machined hardware detents: immediate actuation, crisp deceleration, and zero spongy bounce. Every animation is strictly compositor-only (`transform` and `opacity`).

## 2. Easing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--ease-chevron` | `cubic-bezier(0.22, 1, 0.36, 1)` | Directional blue chevron slides (`+4px`), pill CTA feedback |
| `--ease-tile` | `cubic-bezier(0.16, 1, 0.3, 1)` | Hardware plinth elevation, scroll reveals, spec drawer entrance |
| `--ease-snap` | `cubic-bezier(0.25, 1, 0.5, 1)` | Configurator price settles, radio tier selections, dropdown toggles |
| `--duration-fast` | `150ms` | Button hover states, chevron shifts, focus transitions |
| `--duration-base` | `260ms` | Card lift, configurator price & wattage recalculation settle |
| `--duration-slow` | `440ms` | Below-the-fold band & device tile reveals |

## 3. Five Signature Motion Profiles

1. **`chevron-slide-right`**: Hovering any `.ws-chevron-cta` shifts its `CaretRight` icon `translate3d(4px, 0, 0)` over `150ms var(--ease-chevron)`.
2. **`device-tile-rise`**: Hardware plinth tiles reveal with `wsDeviceTileRise` (`translate3d(0, 14px, 0) -> 0`, `440ms var(--ease-tile)`) staggered at `60ms` intervals (capped at `240ms`).
3. **`config-price-settle`**: Selecting CPU, RAM, NVMe, or Display tiers triggers `wsConfigPriceSettle` (`opacity 0.45 -> 1`, `translate3d(0, 4px, 0) -> 0`, `220ms`) on the recalculated price total so buyers immediately see live price telemetry respond.
4. **`band-polarity-fade`**: Transitions between white gallery bands and dark studio contrast slabs use `wsBandPolarityFade` (`10px` vertical slide + opacity settle).
5. **`pill-cta-snap`**: Primary signal-blue pill buttons depress subtly (`scale(0.985)`) on `:active` and lift cleanly with `--ws-shadow-pill` on `:hover`.

## 4. Ambient Telemetry & Offscreen Pausing

Live thermal/stock status indicators (`.ws-live-dot`) run `wsTelemetryPulse` (`2.4s ease-in-out infinite`). Containers track viewport intersection via `IntersectionObserver` and set `data-offscreen="true"` when outside the viewport, forcing `animation-play-state: paused !important` so zero offscreen GPU work occurs.

## 5. Reduced-Motion & No-JS Safety

- **No-JS Visibility**: `.ws-reveal` defaults to `opacity: 1; transform: none;`. Elements only begin hidden when `.js-ready` is explicitly attached AND the node starts below the initial fold. Above-the-fold hero content is NEVER gated behind scroll observers.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` forces `animation-duration: 0.01ms !important`, `transition-duration: 0.01ms !important`, and `opacity: 1; transform: none` on all `.ws-reveal` blocks.
