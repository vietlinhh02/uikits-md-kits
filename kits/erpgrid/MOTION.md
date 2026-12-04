# Erpgrid — Enterprise Suite — Motion & Choreography Specification (v2.2.0)

## 1. Motion Philosophy

Enterprise accounting and procurement operators repeat actions hundreds of times per shift. Erpgrid motion is therefore **crisp, swift, and zero-overshoot**: short `130ms–210ms` frame snaps confirm state changes immediately without delaying keyboard input or table scanning. Every keyframe runs exclusively on GPU-composited `transform` and `opacity` (plus subtle background focus fades on mutated ledger rows).

---

## 2. Easing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `130ms` | Row hover highlights, approve/hold presses, density toggles, checkbox changes |
| `--duration-base` | `210ms` | Frame panel snaps, KPI tile settles, audit drawer opens, gauge fills |
| `--duration-slow` | `340ms` | Progressive scroll reveals and multi-entity telemetry transitions |
| `--ease-frame` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Decisive zero-overshoot settle for application frames and KPI tiles |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Fast interactive controls, tab bars, and ledger row state confirmations |
| `--ease-steady` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Smooth lateral opening for right-hand audit trail inspection drawers |

---

## 3. The 5 Registered Motion Profiles

| Profile ID | Keyframe / Mechanism | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- |
| `frame-panel-snap` | `epFramePanelSnap` (`translate3d(0, 8px, 0) -> 0`, `opacity: 0 -> 1`) | `210ms var(--ease-frame)` | Snaps application frames and switched entity views crisply into place with zero spring overshoot. |
| `row-focus-glide` | `epRowFocusGlide` (subtle cobalt wash fade on updated row) | `320ms var(--ease-snappy)` | Visually confirms a newly approved, held, or created purchase-order row inside the procurement ledger. |
| `kpi-tile-settle` | `epKpiTileSettle` (`translate3d(0, 5px, 0) -> 0`, `opacity: 0 -> 1`) | `210ms var(--ease-frame)` | Subtle micro-settle when entity switches or PO approvals recalculate Committed Spend and Close Readiness. |
| `tab-bar-shift` | `epTabBarShift` (`scaleX(0.35 -> 1)`, `opacity: 0.6 -> 1`) | `180ms var(--ease-snappy)` | Draws the 2px enterprise cobalt active indicator bar beneath navigation tabs and entity switches. |
| `drawer-steady-open` | `epDrawerSteadyOpen` (`translate3d(20px, 0, 0) -> 0`, `opacity: 0 -> 1`) | `210ms var(--ease-steady)` | Slides SOX audit trail and journal entry drawers cleanly from the right edge with Escape focus restoration. |

---

## 4. Stagger Matrix

| Pattern | Step Delay | Maximum Cap | Notes |
| :--- | :--- | :--- | :--- |
| KPI Strip (4 tiles) | `30ms` | `90ms` | Above-fold hero gauges mount visible immediately without delaying LCP. |
| Ledger Rows | `0ms` (instant) | `0ms` | Dense tables never stagger row entrance; only mutated rows glide briefly. |
| Cost-Center Utilization Bars | `35ms` | `140ms` | Smooth width updates (`210ms var(--ease-frame)`) when approving or holding POs. |

---

## 5. Ambient Motion, Offscreen Pausing & Progressive Safety

1. **Close-Period Live Pulse (`.ep-live-dot`)**: A quiet `2.4s` opacity pulse indicates active real-time ledger synchronization inside the Hero Frame. An `IntersectionObserver` sets `data-offscreen="true"` when the frame leaves the viewport, pausing animations automatically.
2. **No-JS Visibility Guarantee**: `.ep-reveal` defaults to visible (`opacity: 1; transform: none;`) and `@media (scripting: none)` enforces visibility if JavaScript is unavailable.
3. **Reduced Motion (`prefers-reduced-motion: reduce`)**: Collapses all animation and transition durations to `0.01ms`, pauses `.ep-live-dot`, and locks gauges and frames to final positions immediately.
