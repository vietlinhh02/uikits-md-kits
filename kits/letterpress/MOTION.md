# MOTION.md — Letterpress Editorial Choreography & Physics (v2.2.0)

Letterpress motion feels like **felt-tip ink drying across cotton paper and freshly set sheets settling onto a wooden desk**. Every animation is crisp, unhurried, and strictly compositor-friendly (`transform`, `opacity`, and lightweight SVG `stroke-dashoffset`).

---

## 1. Timing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--ease-ink` | `cubic-bezier(0.22, 1, 0.36, 1)` | Signature stroke tracing, drawer entries, command palette reveal |
| `--ease-paper` | `cubic-bezier(0.16, 0.84, 0.44, 1)` | Letter sheet scroll settles, pastel check-in fades, modal lifts |
| `--ease-marker` | `cubic-bezier(0.25, 0.9, 0.35, 1)` | Left-to-right yellow highlighter wash sweeps |
| `--duration-fast` | `150ms` | Hover border darkening, focus rings, button press detents |
| `--duration-base` | `280ms` | Sheet settle, custom select listbox open, toast entrance |
| `--duration-reveal` | `460ms` | Scroll-triggered letter sections & pastel bands |
| `--duration-marker` | `620ms` | Marker highlighter underline/fill draw across highlighted phrases |
| `--duration-signature` | `1100ms` | Handwritten calligraphic signature SVG stroke trace |

---

## 2. Five Signature Motion Profiles

1. **`marker-highlight-draw` (`lpMarkerSweep`)**:
   - Animates a pseudo-element or span underlay from `transform: scaleX(0)` (`transform-origin: left center`) to `scaleX(1)` over `620ms var(--ease-marker)`.
   - Never animates `width` or `background-size` if avoidable; prefer GPU `scaleX` so layout never reflows.
2. **`page-card-settle` (`lpPageSettle`)**:
   - Letter sheets and dialogs settle upward by `10px` (`translateY(10px) scale(0.992)` → `translateY(0) scale(1)`) over `280ms var(--ease-paper)`.
3. **`signature-stroke-trace` (`lpSignatureTrace`)**:
   - Inline SVG `<path>` with `stroke-dasharray: 320` transitions `stroke-dashoffset: 320` → `0` over `1100ms var(--ease-ink)`.
   - Provides a Replay button in editorial demos and renders immediately completed (`stroke-dashoffset: 0`) under `prefers-reduced-motion: reduce`.
4. **`pastel-band-fade` (`lpPastelFade`)**:
   - Staggered team check-in notes enter at `55ms` increments (capped at `220ms` total stagger so lower cards never feel sluggish).
5. **`note-drawer-slide` (`lpDrawerSlide`)**:
   - Slide-over note readers, archive drawers, and mobile navigation panels enter from `translateX(14px)` with `opacity: 0 → 1` over `240ms var(--ease-ink)`.

---

## 3. Stagger Matrix

| Surface | Step Delay | Max Cap | Notes |
| :--- | :--- | :--- | :--- |
| Hero headline + edition bar | `0ms` | `0ms` | Immediate above-the-fold visibility on first paint |
| Pastel check-in cards | `55ms` | `220ms` | Never wrap horizontal overflow tracks per-card |
| Archive rows | `35ms` | `140ms` | Crisp vertical list scan |
| Pricing tiers | `60ms` | `180ms` | Calm entrance for two-to-three plans |

---

## 4. Non-Negotiable Motion Safety Guarantees

- **No-JS & Observer-Safe Visibility**: `.lp-reveal` defaults to `opacity: 1; transform: none;`. Elements only start hidden when a root or ancestor sets `.js-ready`, and `ScrollReveal.tsx` immediately marks elements visible on mount when above the fold or if `IntersectionObserver` is unavailable.
- **Offscreen Animation Pausing**: Observe ambient elements (`.lp-pulse-dot`, replayable `.lp-signature-path`) with `IntersectionObserver` and toggle `data-offscreen="true"` when outside the viewport so `animation-play-state: paused` eliminates background CPU wakeups.
- **Reduced Motion Compliance (`@media (prefers-reduced-motion: reduce)`)**:
  - Disables every CSS keyframe animation and scroll reveal transition.
  - Locks `.lp-signature-path` to `stroke-dashoffset: 0` and `.lp-mark` to full fill immediately so meaning is preserved without motion.
- **Zero Blur Lag**: Never animate CSS `filter: blur()` during scroll reveals; stick exclusively to `opacity`, `transform`, and vector stroke offsets.
