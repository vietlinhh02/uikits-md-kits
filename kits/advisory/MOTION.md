# Advisory — Consulting Hub — Motion & Choreography Specification (v2.2.0)

## 1. Motion Philosophy

Advisory motion mirrors the restraint of printed architectural folios and quiet executive briefings: **zero elastic bounce, zero neon shimmer, zero distracting loops**. Every transition communicates structural order through measured deceleration (`cubic-bezier(0.22, 1, 0.36, 1)`) and crisp hairline rule draws (`cubic-bezier(0.25, 0.46, 0.45, 0.94)`). All animations run strictly on compositor-friendly properties (`transform`, `opacity`).

---

## 2. Easing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `160ms` | Link underlines, button state shifts, tab borders, checkbox toggles |
| `--duration-base` | `260ms` | Report card lift, formal abstract drawer slide, metric settle |
| `--duration-slow` | `460ms` | Editorial band rise, teal hairline rule expansion, scroll reveals |
| `--ease-editorial` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary authoritative ease-out for bands, drawers, and KPI updates |
| `--ease-rule` | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Left-to-right `scaleX(0 -> 1)` rule expansion under hero/section leads |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Immediate interactive button and keyboard focus states |

---

## 3. The 5 Registered Motion Profiles

| Profile ID | Keyframe / Mechanism | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- |
| `editorial-band-rise` | `avEditorialBandRise` (`translate3d(0, 14px, 0) -> 0`, `opacity: 0 -> 1`) | `460ms var(--ease-editorial)` | Progressive scroll reveal (`ScrollReveal.tsx`) for editorial bands and publication sections. Above-the-fold hero content mounts immediately visible. |
| `hairline-rule-expand` | `avHairlineRuleExpand` (`scaleX(0 -> 1)`, `transform-origin: left center`) | `460ms var(--ease-rule)` | Draws the signature 2px deep-teal architectural rule beneath hero headlines, active sector workbenches, and chapter titles. |
| `report-card-lift` | `avReportCardLift` + `translateY(-2px)` hover & border shift to `--av-teal` | `260ms var(--ease-editorial)` | Entrance stagger (`45ms` per card, capped at `180ms`) for report tiles and crisp hairline focus response on hover. |
| `drawer-formal-slide` | `avDrawerFormalSlide` (`translate3d(24px, 0, 0) -> 0`, `opacity: 0 -> 1`) | `260ms var(--ease-editorial)` | Opens formal research abstract drawers, methodology panels, and mobile navigation sheets with immediate Escape dismissal. |
| `metric-settle` | `avMetricSettle` (`translate3d(0, 6px, 0) -> 0`, `opacity: 0 -> 1`) | `260ms var(--ease-editorial)` | Subtle vertical settle whenever sector selection, forecast scenario, or USD/EUR currency updates KPI figures and regional margin bars. |

---

## 4. Stagger Matrix

| Pattern | Step Delay | Maximum Cap | Notes |
| :--- | :--- | :--- | :--- |
| Macro KPI Strip (4 cells) | `40ms` | `120ms` | Above-fold cells appear immediately without blocking LCP. |
| Insight Report Grid (3–6 cards) | `45ms` | `180ms` | Never stagger past 180ms so executive readers scan immediately. |
| Sector Margin Bars (4 regions) | `35ms` | `140ms` | Width transitions use `transform: scaleX(...)` or crisp width easing on scenario changes. |

---

## 5. Ambient Motion, Offscreen Pausing & Progressive Safety

1. **Restrained Live Briefing Beacon (`.av-beacon`)**: A subtle `2.6s` opacity pulse (`1 -> 0.42 -> 1`) marks live quarterly briefing feeds. Attach an `IntersectionObserver` to set `data-offscreen="true"` on the enclosing stage whenever scrolled out of view so `animation-play-state: paused` halts compositor work automatically.
2. **No-JS Visibility Guarantee**: `.av-reveal` defaults to `opacity: 1; transform: none;`. Hiding occurs strictly behind `.js-ready .av-reveal`, and `@media (scripting: none)` explicitly forces full visibility.
3. **Reduced Motion (`prefers-reduced-motion: reduce`)**: Collapses all animation and transition durations to `0.01ms`, halts `.av-beacon`, and locks `.av-reveal` to `opacity: 1; transform: none;`.
