# Showcase — Masonry Gallery — Motion Specification (v2.2.0)

## 1. Motion Philosophy

Showcase treats motion as tactile editorial choreography: quiet at rest so artwork stays uninterrupted, and spring-responsive on intentional curation actions (liking a shot, switching discipline filters, inspecting a color palette). Every animation operates exclusively on GPU-composited `transform` and `opacity` properties.

---

## 2. Timing Curves & Duration Scale

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `150ms` | Hover scrim fade, swatch copy confirmation, filter pill press |
| `--duration-base` | `240ms` | Shot card lift, modal scale settle, talent drawer entrance |
| `--duration-slow` | `380ms` | Scroll-triggered gallery band entrance (`ScrollReveal`) |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | Silk deceleration for shot cards and inspector dialogs |
| `--ease-spring` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful elastic detent for heart appreciation bounces |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | Crisp scrim fades and active tab pill transitions |

---

## 3. Registered Motion Profiles (5 Primitives)

1. **`shot-card-lift` (`.sh-shot-lift` / `@keyframes shShotCardLift`)**:
   - Gentle `10px` upward settle with `0.985 -> 1` scale over `240ms var(--ease-out)` as masonry batches appear or re-sort.
   - Stagger cadence: `35ms` per card, capped at `210ms` total so grids remain snappy.
2. **`like-heart-bounce` (`.sh-heart-bounce` / `@keyframes shLikeHeartBounce`)**:
   - Tactile appreciation micro-spring (`1 -> 1.32 -> 0.9 -> 1`) over `320ms var(--ease-spring)` triggered whenever a user toggles Like on a shot card or inside `ShotInspectorModal`.
3. **`filter-pill-slide` (`.sh-pill-slide` / `@keyframes shFilterPillSlide`)**:
   - Horizontal `6px` crisp entry over `200ms var(--ease-snappy)` for active filter chips and discipline selection transitions.
4. **`overlay-scrim-fade` (`.sh-scrim-fade` / `@keyframes shOverlayScrimFade`)**:
   - Fast `180ms` opacity fade for hover action overlays (`Heart` / `Bookmark` / shot title) and modal backdrop scrims.
5. **`modal-scale-settle` (`.sh-modal-settle` / `@keyframes shModalScaleSettle`)**:
   - Subtle `10px` rise and `0.97 -> 1` scale over `240ms var(--ease-out)` when opening `ShotInspectorModal` or `CommandPalette`.

---

## 4. Scroll Reveal, Offscreen Pause & Reduced Motion

- **Mount-Safe Progressive Reveal**: `ScrollReveal.tsx` inspects `getBoundingClientRect().top < window.innerHeight - 24` immediately on mount so hero exhibition artwork and above-the-fold masonry rows are visible on frame 1 without waiting for scroll events.
- **No-JS Fallback**: `@media (scripting: none)` forces `.sh-reveal` to `opacity: 1; transform: none;` so server-rendered portfolios never render blank.
- **Offscreen Animation Pause**: Ambient visual loops (such as subtle curated swatch pulse or exhibition showcase rotation) attach an `IntersectionObserver` that sets `data-offscreen="true"` when scrolled out of view, pausing CSS animations via `[data-offscreen="true"] * { animation-play-state: paused !important; }`.
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` collapses all animation and transition durations to `0.01ms` while preserving instant state feedback (liked heart fill, active filter contrast, modal open/close).
