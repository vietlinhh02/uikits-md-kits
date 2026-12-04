# MOTION.md — Bedrock — Carbon Infra (v2.2.0)

## 1. Productive Architectural Motion Philosophy

Bedrock motion follows a rigid, productive enterprise cadence: swift (`110ms–320ms`), zero overshoot, zero spring wobble, and strictly compositor-driven (`transform` and `opacity`). Every animation mirrors mechanical alignment on an architectural `8px` grid—snapping tiles into view, expanding plan diff bars from left to right, sweeping active tab hairlines, pulsing live execution indicators, and sliding state drawers rigidly along the horizontal rail.

---

## 2. Easing Curves & Duration Scale

| Token | Value | Use |
| :--- | :--- | :--- |
| `--duration-fast` | `110ms` | Button fills, input focus rules, active tab underline shifts |
| `--duration-base` | `200ms` | Grid tile snap, plan bar expand, rigid drawer slide |
| `--duration-slow` | `320ms` | Structural hairline sweep and section band reveal |
| `--ease-out` | `cubic-bezier(0.2, 0, 0.38, 0.9)` | Productive enterprise deceleration for bars and tiles |
| `--ease-snappy` | `cubic-bezier(0.2, 0, 0.2, 1)` | Rigid mechanical slide for drawers and overlays |

---

## 3. Registered Motion Primitives (5 Keyframes)

All 5 motion primitives are defined in `tokens.css` and exposed in `tokens/tailwind.css`:

1. **`grid-tile-snap` (`bdGridTileSnap` / `.bd-tile-snap`)**:
   - `opacity: 0; translate3d(0, 6px, 0)` -> `opacity: 1; translate3d(0, 0, 0)` (`180ms var(--ease-out)`).
   - Used for KPI tiles, module rows, and filtered state ledger results.
2. **`plan-bar-expand` (`bdPlanBarExpand` / `.bd-plan-bar`)**:
   - `scaleX(0)` -> `scaleX(1)` (`transform-origin: left center`, `240ms var(--ease-out)`).
   - Animates `+ add`, `~ change`, and `- destroy` proportion meters whenever a plan or drift scan updates.
3. **`hairline-sweep` (`bdHairlineSweep` / `.bd-hairline-sweep`)**:
   - `scaleX(0)` -> `scaleX(1)` (`280ms var(--ease-out)`).
   - Sweeps active `2px` engineering-blue tab underlines and section dividers into place.
4. **`status-square-pulse` (`bdStatusSquarePulse` / `.bd-status-pulse`)**:
   - Gentle opacity cycle (`1` -> `0.35` -> `1`, `1.8s ease-in-out infinite`) on crisp `0px` status squares for live plan runners and drift watchers.
5. **`drawer-rigid-slide` (`bdDrawerRigidSlide` / `.bd-drawer-slide`)**:
   - `opacity: 0; translate3d(16px, 0, 0)` -> `opacity: 1; translate3d(0, 0, 0)` (`200ms var(--ease-snappy)`).
   - Used when opening the workspace state JSON inspector drawer.

---

## 4. Stagger Matrix

| Pattern | Delay per Item | Max Stagger Cap | Notes |
| :--- | :--- | :--- | :--- |
| Carbon grid KPI tiles | `35ms` | `140ms` | Immediate above-fold mount safety |
| Declarative plan diff rows | `20ms` | `160ms` | Crisp top-to-bottom scan |
| State ledger rows | `18ms` | `126ms` | Capped to keep search filtering instantaneous |

---

## 5. Offscreen Pause, Reduced Motion & No-JS Visibility

- **Offscreen Pause**: Any hero stage or runner container rendering `.bd-status-pulse` MUST wire an `IntersectionObserver` toggling `data-offscreen="true"` when scrolled out of view so `animation-play-state: paused !important;` eliminates background GPU cost.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` immediately cancels all transitions, transforms, pulses, and slides while forcing `opacity: 1 !important`.
- **No-JS Visibility**: `.bd-reveal` remains visible by default unless `html.js-ready` is set, and `@media (scripting: none)` guarantees immediate visibility without JavaScript.
