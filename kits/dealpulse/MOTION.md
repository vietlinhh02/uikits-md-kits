# MOTION.md — Dealpulse — Community Deals (v2.2.0)

## 1. Motion Philosophy

Community deal voting thrives on **instant, crisp tactile feedback**. Upvoting a hot deal snaps the temperature meter (`220ms` spring), posting a fresh deal slides the card to the top of the feed (`220ms`), switching category filters clicks cleanly (`140ms`), and the `HOT` flame indicator pulses gently without competing with reading speed.

---

## 2. Physics Curves & Duration Tokens

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Filter pill snap, sort toggle, category focus |
| `--duration-base` | `220ms` | Hot/Cold vote temperature pop, new deal insert, alert drawer open |
| `--duration-slow` | `360ms` | Mount-safe section scroll reveals |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary deceleration for feed rows and drawers |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Crisp category filter snaps |
| `--ease-spring` | `cubic-bezier(0.34, 1.48, 0.64, 1)` | Tactile scale pop when clicking Hot (+10°) or Cold (-10°) |

---

## 3. Registered 5-Profile Motion Matrix

| Profile ID | Keyframe | CSS Class | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- | :--- |
| `vote-temp-pop` | `dpVoteTempPop` | `.dp-vote-pop` | `220ms var(--ease-spring)` | Tactile scale pop (`0.92 -> 1.08 -> 1`) confirming a community Hot/Cold temperature vote |
| `deal-row-insert` | `dpDealRowInsert` | `.dp-row-insert` | `220ms var(--ease-out)` | Crisp `translateY(-8px) -> 0` entrance when posting a new community deal |
| `badge-hot-pulse` | `dpBadgeHotPulse` | `.dp-hot-pulse` | `2000ms ease-in-out infinite` | Subtle rhythmic pulse on trending `+300°` hot-deal flames (paused offscreen!) |
| `filter-pill-snap` | `dpFilterPillSnap` | `.dp-pill-snap` | `140ms var(--ease-snappy)` | Immediate micro-settle when switching category pills or sort orders |
| `drawer-fast-open` | `dpDrawerFastOpen` | `.dp-drawer-open` | `220ms var(--ease-out)` | Fast reveal for price-history sparkline drawers and Post Deal modal |

---

## 4. Stagger Cadence & Safeguards

- **Feed Rows**: Render immediately with `0ms` delay so dense deal lists never feel sluggish; stagger landing highlights by `45ms` capped at `150ms`.
- **Offscreen Pause**: Wrap repeating `.dp-hot-pulse` badges inside `IntersectionObserver`-watched containers setting `data-offscreen="true"` when outside the viewport.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**: Collapses durations to `0.01ms`, halts `.dp-hot-pulse`, and forces `.dp-reveal` to `opacity: 1; transform: none`.
- **No-JS Visibility**: `.dp-reveal` stays visible without `.js-ready` and under `@media (scripting: none)`.
