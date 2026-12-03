# MOTION.md — Alabaster Calm Paper Choreography

Motion in the Warm Alabaster system feels unhurried, quiet, and readable—supporting long-form thought without visual noise.

## 1. Timing & Curves

| Interaction | Duration | Curve | Effect |
| :--- | :--- | :--- | :--- |
| Calm Paper Reveal | `480ms` | `cubic-bezier(0.165, 0.84, 0.44, 1)` | Opacity and `translateY(10px)` -> sharp settle without blur via `templates/ScrollReveal.tsx` |
| Artifact Drawer Toggle | `260ms` | `ease` | Smooth width/opacity reveal of split right artifact view |
| Composer Focus Halo | `160ms` | `ease` | Border shifts `#dedcd1` -> `#d97757` with `3px` terracotta glow |
| Tactile Button Press | `120ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Gentle `scale(0.97)` feedback |

## 2. Reduced Motion Policy

Honor `@media (prefers-reduced-motion: reduce)` by clearing blur and slide transforms across `.cl-reveal` and `.ui-btn` so content stays calm and instant.
