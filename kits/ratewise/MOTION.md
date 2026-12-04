# Ratewise — Finance Compare Motion Specification (`MOTION.md`)

## 1. Kinetic Character

Ratewise's motion language is **analytical, steady, and editorial**: rows settle decisively when re-sorted, yield comparison bars glide smoothly as deposit sliders move, and mint panels reveal without theatrical bounce. Every keyframe runs exclusively on GPU-composited properties (`transform`, `opacity`).

---

## 2. Easing Curves & Duration Ladder

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `140ms` | Category tab switches, compare checkboxes, 4px button presses |
| `--duration-base` | `220ms` | Comparison row ranking settle, yield bar glide, top-pick badge pop |
| `--duration-slow` | `360ms` | Mint section band fade, rate brief calculator drawer entrance |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Decelerated settle for ranked comparison rows |
| `--ease-decel` | `cubic-bezier(0.215, 0.61, 0.355, 1)` | Calm editorial reveal for mint panels and disclosures |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Immediate slider-linked bar rescale and filter snaps |
| `--ease-spring` | `cubic-bezier(0.34, 1.42, 0.64, 1)` | Restrained pop when a new Top Pick ribbon assigns |

---

## 3. Registered Motion Profiles (5 Kit Primitives + Skeleton)

| Profile ID | CSS Class / Keyframe | Duration & Curve | Trigger & Behavior |
| :--- | :--- | :--- | :--- |
| `rank-row-settle` | `.rw-rank-settle` / `rwRankRowSettle` | `210ms var(--ease-out)` | Crisp `8px` vertical settle when sorting or filtering comparison matrix rows (`40ms` stagger capped at `200ms`). |
| `slider-bar-glide` | `.rw-bar-glide` / `rwSliderBarGlide` | `240ms var(--ease-snappy)` | Left-anchored `scaleX` glide updating Top Pick vs National Average benchmark bars when deposit/term sliders move. |
| `mint-wash-fade` | `.rw-mint-fade` / `rwMintWashFade` | `320ms var(--ease-decel)` | Gentle `10px` editorial fade for mint-wash panels, drawers, and the `⌘K` rate lookup modal. |
| `badge-pick-pop` | `.rw-badge-pop` / `rwBadgePickPop` | `190ms var(--ease-spring)` | Crisp `0.92 → 1` scale pop highlighting the top-ranked institution ribbon after recalculation. |
| `filter-tab-snap` | `.rw-tab-snap` / `rwFilterTabSnap` | `170ms var(--ease-snappy)` | Instant subtle settle when switching between Savings, CDs, Mortgages, and Rewards tabs. |
| `skeleton-pulse` | `.rw-skeleton` / `rwSkeletonPulse` | `1.5s ease-in-out infinite` | Opacity-only (`0.45 ↔ 0.9`) pulse for rate-feed loading rows and live update dots (`.rw-live-dot`). |

---

## 4. Offscreen Pause, No-JS Safety & Reduced Motion

1. **Offscreen Pause**: Ambient rate-feed pulse dots and chart sweep indicators sit inside an `IntersectionObserver`-managed stage setting `data-offscreen="true"` when out of view, halting animations via `animation-play-state: paused !important;`.
2. **Immediate Above-the-Fold Visibility**: `<ScrollReveal />` inspects `getBoundingClientRect()` on mount so the hero banner and comparison header render visibly without waiting for scroll events.
3. **No-JS & Reduced Motion**: `tokens.css` preserves full opacity under `@media (scripting: none)` and disables all transitions and animations cleanly inside `@media (prefers-reduced-motion: reduce)`.
