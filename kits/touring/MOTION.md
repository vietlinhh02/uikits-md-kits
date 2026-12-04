# Touring — German Motorsport — Motion Specification (v2.2.0)

## 1. Motion Philosophy

Touring's motion is mechanical, damped, and exact—like a dual-clutch upshift or analog-digital tachometer needle snapping into place with zero spongy wobble. Every transition targets GPU-composited `transform`, `opacity`, or `stroke-dashoffset`.

---

## 2. Timing Curves & Duration Scale

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `150ms` | Trim swatch selection and `2px` button state snap |
| `--duration-base` | `280ms` | Tri-tone pinstripe draw, counter settle, drawer reveal |
| `--duration-slow` | `480ms` | Tachometer arc sweep and panel entrance (`ScrollReveal`) |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Fast initial torque with damped mechanical settle |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Crisp atelier option toggle and drive-mode switch |

---

## 3. Registered Motion Profiles (5 Primitives)

1. **`tachometer-sweep` (`.tr-tach-sweep`)**: Sweeps the semicircular RPM gauge stroke cleanly over `480ms var(--ease-out)` whenever drive mode switches (`Road 7,400 RPM`, `Sport 8,200 RPM`, `Track 8,800 RPM`).
2. **`tri-pinstripe-draw` (`.tr-pinstripe-draw`)**: Horizontal left-to-right `scaleX(0 -> 1)` draw over `340ms` revealing the `4px` tri-tone performance rule.
3. **`trim-swatch-snap` (`.tr-swatch-snap`)**: Rapid `180ms` vertical lock when selecting exterior paint, forged center-lock wheels, or brake packages.
4. **`spec-counter-roll` (`.tr-counter-roll`)**: Crisp `260ms` settle on recalculated curb weight (`kg`), downforce (`kg`), and build price cells.
5. **`panel-precision-rise` (`.tr-panel-rise`)**: Measured `10px` entrance over `360ms` for atelier and track-day panels.

---

## 4. Offscreen Pause, Reduced Motion & No-JS Safety

- Ambient redline indicator pulses pause automatically offscreen via `IntersectionObserver` (`[data-offscreen="true"] * { animation-play-state: paused !important; }`).
- `@media (scripting: none)` enforces full visibility on `.tr-reveal`.
- `@media (prefers-reduced-motion: reduce)` collapses all durations to `0.01ms` while keeping interactive tachometer readings, weight/downforce calculators, and unit switches instant.
