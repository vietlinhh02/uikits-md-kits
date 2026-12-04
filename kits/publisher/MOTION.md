# MOTION.md — Publisher — Independent Press

## 1. Motion Philosophy

Independent press motion feels like a heavy rag-paper galley proof settling onto a press table: **decisive, compositor-only, zero rubbery bounce, and respectful of reading focus**. Motion guides transitions between bands, clarifies live revenue slider recalculations, and confirms issue publishing without ever delaying keyboard workflows.

---

## 2. Easing Curves & Duration Scale

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | 6px button press detent, access toggle switch, badge updates |
| `--duration-base` | `240ms` | Issue card hover lift, metric fade transitions, dropdown open |
| `--duration-slow` | `420ms` | Alternating editorial band scroll reveal (`pbBandEditorialRise`) |
| `--ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary decelerated curve for bands and cards |
| `--ease-crisp` | `cubic-bezier(0.4, 0, 0.2, 1)` | Direct studio response for buttons and toggles |
| `--ease-drawer` | `cubic-bezier(0.16, 1, 0.3, 1)` | Slide-over member detail drawer entry |
| `--ease-settle` | `cubic-bezier(0.25, 1, 0.5, 1)` | Live telemetry recalculation and modal fade |

---

## 3. Named Motion Profile & Keyframes

All 5 signature choreography patterns animate strictly GPU-composited properties (`opacity` and `transform` / `translate3d` / `scale`):

1. **`band-editorial-rise` (`pbBandEditorialRise`)**: `translate3d(0, 14px, 0)` + `opacity: 0` -> `translate3d(0, 0, 0)` + `opacity: 1` (`420ms var(--ease-editorial)`). Used on alternating white/slate/obsidian section intros.
2. **`btn-crisp-press` (`pbBtnCrispPress`)**: Immediate `scale(0.975)` active press on `.pb-btn-primary` (`140ms var(--ease-crisp)`), reinforcing tactile 6px controls.
3. **`issue-card-lift` (`pbIssueCardLift`)**: Subtle `-2px` upward translate on hover plus staggered `60ms` card entry (`260ms var(--ease-editorial)`).
4. **`metric-fade-in` (`pbMetricFadeIn`)**: `translate3d(0, 6px, 0)` settle (`220ms var(--ease-settle)`) when command palette items or calculated MRR blocks mount.
5. **`drawer-clean-slide` (`pbDrawerCleanSlide`)**: `translate3d(18px, 0, 0)` -> `0` (`260ms var(--ease-drawer)`) for the subscriber activity detail drawer.

---

## 4. Stagger Matrix

| Surface | Element | Stagger Interval | Max Cumulative Delay |
| :--- | :--- | :--- | :--- |
| Hero / Revenue Cards | 3 KPI metric cards | `60ms` | `120ms` |
| Publication Showcase Band | 4 independent press cards | `55ms` | `165ms` |
| Issue Ledger Rows | First 6 visible rows | `35ms` | `175ms` |
| Pricing Plan Grid | 4 audience tiers | `50ms` | `150ms` |

---

## 5. Mandatory Safety & Performance Guards

- **No-JS & Above-the-Fold Visibility**: Scroll reveals only hide elements when `html.js-ready` is present AND the element mounts below the viewport (`rect.top >= window.innerHeight - 24`). If scripts or `IntersectionObserver` are unavailable, `@media (scripting: none)` guarantees `opacity: 1; transform: none;`.
- **Offscreen Ambient Pause**: Any repeating animation (such as the live delivery pulse dot or SVG revenue highlight pulse) MUST sit inside a container tracked by `IntersectionObserver` toggling `data-offscreen="true"`, pausing animations immediately via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1`, `transform: none`, `transition: none`, and `animation: none` across all reveals, drawers, cards, and pulses.
