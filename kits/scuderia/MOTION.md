# MOTION.md — Scuderia — Chiaroscuro Auto (v2.2.0)

## 1. Motion Character: Editorial Silk & Chronometer Precision

Motion in **Scuderia — Chiaroscuro Auto** pairs two deliberate tempos: measured gallery silk (`620ms`) for chapter reveals and dossier drawers, and crisp chronometer snaps (`150ms`) for telemetry ticks and era selectors. Zero spring overshoot; every movement settles cleanly into place.

---

## 2. Easing Curves & Duration Ladder

| Token | Value | Application |
| :--- | :--- | :--- |
| `--sd-ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Chiaroscuro fades, crimson rule sweeps, archive plate rises, dossier drawer slides |
| `--sd-ease-tick` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Era tab switches, button inversions, metric bar updates |
| `--sd-dur-fast` | `150ms` | Button hover, badge feedback, tab detent |
| `--sd-dur-base` | `300ms` | Silk dossier drawer open, custom select reveal |
| `--sd-dur-slow` | `620ms` | Chapter fade, crimson chapter rule sweep, SVG sector trace |

---

## 3. Named Motion Primitives (`motionProfile`)

1. **`chiaroscuro-fade`** (`sd-chiaroscuro-fade`): Pure opacity emergence (`0 -> 1`, `420ms`) between monochrome editorial chapters without jarring bounce.
2. **`crimson-rule-sweep`** (`sd-crimson-rule-sweep`): `scaleX(0 -> 1)` horizontal sweep from `left center` over `520ms` drawing the signature `2px` racing crimson chapter rule.
3. **`archive-plate-rise`** (`sd-archive-plate-rise`): Subtle `16px` upward settle with `opacity: 0 -> 1` over `620ms` via `<ScrollReveal>` (`45ms`–`80ms` sibling stagger).
4. **`telemetry-tick`** (`sd-telemetry-tick`): Quiet chronometer pulse on the active sector apex node (`2.4s`), automatically paused offscreen via `[data-offscreen="true"]`.
5. **`drawer-silk-open`** (`sd-drawer-silk-open`): Measured `24px` horizontal glide + fade (`300ms`) when inspecting a restoration or endurance dossier.

---

## 4. Accessibility, Offscreen Pause & No-JS Safety

- **Immediate Hero Paint**: Hero photography, `Cormorant Garamond` headline, and primary CTA mount immediately at `opacity: 1` for instant LCP with zero scroll-observer delay.
- **No-JS Visibility**: `.sd-reveal` defaults to visible (`opacity: 1; transform: none;`) unless `.js-ready` is present on `<html>`.
- **Offscreen Pause**: Wrap live ambient SVG telemetry cards in an `IntersectionObserver` toggling `data-offscreen="true"` when outside the viewport so CSS halts animations cleanly.
- **Reduced Motion**: Under `@media (prefers-reduced-motion: reduce)`, all animations and transitions collapse to `0.01ms`, keeping every plate and telemetry curve static and readable.
