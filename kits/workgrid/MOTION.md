# MOTION.md — Workgrid — Multi-Status OS (v2.2.0)

## 1. Motion Philosophy

A relational Work OS should feel **immediate, tactile, and joyful without ever slowing down rapid data entry**. Clicking a status cell gives a crisp micro-spring confirmation (`220ms`), inserting a new item slides the row cleanly into place, switching between Table and Kanban glides the active tab (`140ms`), and the bottom stacked progress bar smoothly recalculates proportions (`360ms`). All animations use compositor-safe `transform` and `opacity` (plus deliberate progress width transitions).

---

## 2. Physics Curves & Duration Tokens

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | View tab glide, cell focus outline snap, hover elevation |
| `--duration-base` | `220ms` | Status pill cycle flip, inline row insert, modal entrance |
| `--duration-slow` | `360ms` | Stacked progress rollup bar fill and mount-safe section reveals |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary deceleration for row inserts, drawers, and progress fills |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Instant view switching and spreadsheet cell focus snaps |
| `--ease-spring` | `cubic-bezier(0.34, 1.44, 0.64, 1)` | Tactile micro-pop when cycling a status column cell |

---

## 3. Registered 5-Profile Motion Matrix

| Profile ID | Keyframe | CSS Class | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `status-pill-flip` | `wgStatusPillFlip` | `.wg-pill-flip` | `220ms var(--ease-spring)` | Micro-scale pulse (`0.92 -> 1.04 -> 1`) confirming a live click-to-cycle status change (`Working -> Stuck -> Done -> Review`) |
| `grid-row-insert` | `wgGridRowInsert` | `.wg-row-insert` | `220ms var(--ease-out)` | Smooth `translateY(-6px) -> 0` entrance when adding a new item inline to a board group |
| `view-tab-glide` | `wgViewTabGlide` | `.wg-tab-glide` | `140ms var(--ease-snappy)` | Crisp horizontal settle when switching between `Main Table`, `Kanban`, and `Timeline` views |
| `cell-focus-snap` | `wgCellFocusSnap` | `.wg-cell-snap` | `140ms var(--ease-snappy)` | Immediate `2px` electric-indigo focus ring highlight around focused editable cells |
| `progress-bar-fill` | `wgProgressBarFill` | `.wg-progress-fill` | `360ms var(--ease-out)` | Smoothly fills and recalculates stacked Done / Working / Review / Stuck progress segments |

---

## 4. Stagger Cadence

- **Card Grid Stagger**: Landing feature cards and pricing tiers stagger by `45ms` (`--wg-delay: 0ms, 45ms, 90ms`), capped at `160ms`.
- **Table Rows**: Never delay table rows on initial render — data grids render instantaneously so operators can click status cells immediately.
- **Above-the-Fold Guarantee**: Elements visible inside `window.innerHeight - 24` on mount receive `.is-in` immediately.

---

## 5. Offscreen Pause, Reduced Motion & No-JS Guarantees

1. **Offscreen Pause**: Any ambient shimmer or pulsing badge inside `[data-offscreen="true"]` pauses via `animation-play-state: paused !important`.
2. **Reduced Motion (`prefers-reduced-motion: reduce`)**: Collapses durations to `0.01ms`, disables pill bounce and row slide transforms, updates progress bars instantaneously, and forces `.wg-reveal` to `opacity: 1; transform: none`.
3. **No-JS Visibility**: `.wg-reveal` stays visible (`opacity: 1`) without `.js-ready`, reinforced by `@media (scripting: none)`.
