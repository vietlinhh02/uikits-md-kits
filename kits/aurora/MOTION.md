# Aurora — Electric Mobility — Motion Specification (v2.2.0)

## 1. Motion Philosophy

Aurora's motion language mirrors electric powertrain delivery: silent, instant, and zero-overshoot. Every calibration bar, trim switch, and button inversion moves along composed `0.33s` automotive timing curves using GPU-composited `transform` and `opacity`.

---

## 2. Timing Curves & Duration Scale

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `160ms` | `0px` ghost-to-solid button inversion and trim highlight |
| `--duration-base` | `330ms` | Signature `0.33s` range bar calibration and drawer reveal |
| `--duration-slow` | `520ms` | Minimal showroom stage entrance (`ScrollReveal`) |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Composed deceleration for WLTP range and kW bars |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Instantaneous `0px` control inversion and trim switches |
| `--ease-smooth` | `cubic-bezier(0.25, 0.1, 0.25, 1)` | Subtle overhead aurora light ribbon drift |

---

## 3. Registered Motion Profiles (5 Primitives)

1. **`aurora-ribbon-drift` (`.au-ribbon-drift`)**: Gentle horizontal shimmer (`translateX(-4% <-> 4%)`) over `6.4s` on the showroom horizon glow, paused automatically offscreen via `IntersectionObserver` (`data-offscreen="true"`) and toggleable in Settings.
2. **`range-bar-calibrate` (`.au-range-calibrate`)**: Left-origin `scaleX(0.35 -> 1)` horizontal fill over `330ms var(--ease-out)` whenever the user switches trim, wheel aero package, or km/mi units.
3. **`btn-zero-invert` (`.au-btn-ghost`)**: Crisp `160ms` polarity inversion (`transparent/white` -> `white/obsidian`) on architectural `0px` ghost controls.
4. **`stage-minimal-fade` (`.au-stage-fade`)**: Quiet `10px` vertical settle over `420ms` as screens and specification panels enter.
5. **`trim-switch-snap` (`.au-trim-snap`)**: Rapid `220ms` metric snap when toggling between `Standard RWD`, `Long Range AWD`, and `Performance Dual`.

---

## 4. Offscreen Pause, Reduced Motion & No-JS Fallback

- Ambient aurora ribbon drift halts immediately when outside the viewport via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.
- `@media (scripting: none)` guarantees all `.au-reveal` modules remain at `opacity: 1; transform: none;`.
- `@media (prefers-reduced-motion: reduce)` collapses all animation durations to `0.01ms` while keeping interactive trim calculations and unit switches instantaneous.
