# Bankline — Motion Specification (v2.2.0)

Bankline's motion language is **composed, reassuring, and decisive**. Banking users expect precision and settlement certainty — never bouncy novelty or distracting loops.

---

## 1. Motion Curves & Timing Scale

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Button press compression, focus ring reveal, underline input focus |
| `--duration-base` | `220ms` | Balance count settle, card hover lift, transfer confirmation pop |
| `--duration-slow` | `340ms` | Section scroll reveals and statement receipt drawer entry |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Primary deceleration for balance updates and alert banners |
| `--ease-decel` | `cubic-bezier(0.2, 0.7, 0.3, 1)` | Measured glide for account cards entering viewport |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Persona tab underline sweep and toggle transitions |
| `--ease-spring` | `cubic-bezier(0.34, 1.38, 0.64, 1)` | Restrained confirmation pop on posted domestic transfers |

---

## 2. The 5 Registered Motion Primitives

All animations use compositor-only properties (`transform`, `opacity`) to maintain 60fps with zero layout thrash:

| Profile Name | CSS Class | Keyframe | Duration & Curve | Trigger & Role |
| :--- | :--- | :--- | :--- | :--- |
| `balance-count-settle` | `.bk-balance-settle` | `bkBalanceCountSettle` | `260ms var(--ease-out)` | Settles tabular balances when switching accounts, currency, or privacy masking |
| `card-hover-elevate` | `.bk-card-elevate` | `bkCardHoverElevate` | `240ms var(--ease-decel)` | Staggered account card entrance (`45ms` step) + `-2px` hover lift |
| `transfer-confirm-pop` | `.bk-transfer-pop` | `bkTransferConfirmPop` | `240ms var(--ease-spring)` | Tactile scale-settle (`0.94 -> 1.015 -> 1`) when a domestic transfer posts |
| `tab-bar-glide` | `.bk-tab-glide` | `bkTabBarGlide` | `180ms var(--ease-snappy)` | Scales the `2px` trust-blue active underline under persona and view tabs |
| `alert-slide-in` | `.bk-alert-slide` | `bkAlertSlideIn` | `220ms var(--ease-out)` | Slides validation notices, transfer alerts, and toast receipts cleanly into view |

Plus a restrained ambient status pulse (`.bk-live-dot` / `.bk-skeleton`, `bkStatusPulse`) reserved strictly for live rail settlement indicators and loading placeholders.

---

## 3. Stagger Matrix

- **Account Balance Deck (3–4 tiles)**: `45ms` stagger (`--bk-stagger: 0ms, 45ms, 90ms, 135ms`), capped at `180ms`.
- **Statement Ledger Rows**: Render immediately without stagger on filter/search changes so financial records feel instantaneous.
- **Scroll Reveals (`ScrollReveal.tsx`)**: Maximum `60ms` delay between adjacent sections; elements already in the initial viewport reveal immediately on mount (`rect.top < window.innerHeight - 24`).

---

## 4. Accessibility, Offscreen Pause & No-JS Safety

1. **`prefers-reduced-motion: reduce`**: Disables all keyframes, transitions, hover transforms, and skeleton/live-dot pulses while forcing `.bk-reveal` opacity to `1` and transform to `none`.
2. **Offscreen Pause**: Any section containing repeating ambient pulses (`.bk-live-dot`, `.bk-skeleton`, or animated SVG cashflow curves) sets `data-offscreen="true"` via `IntersectionObserver` when scrolled out of view, triggering `animation-play-state: paused !important`.
3. **No-JS Visibility Guarantee**: `html.js-ready` is required before `.bk-reveal` sets `opacity: 0`, and `@media (scripting: none)` explicitly locks `.bk-reveal` to `opacity: 1; transform: none;`.
