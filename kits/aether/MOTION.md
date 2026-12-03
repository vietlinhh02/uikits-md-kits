# MOTION.md — Aether Weightless Motion Choreography

Aether motion feels **buoyant, optical, and calm**: fast tactile pill snaps (`160ms`), spring-settled chips (`320ms`), smooth expo editorial lifts (`260ms–480ms`), and an ambient `IntersectionObserver`-guarded `<canvas>` particle wave.

---

## 1. Empirical Timing & Easing Curves

- **DLS Micro-Interaction Curve**: `--ae-ease-dls: cubic-bezier(0.2, 0.8, 0.2, 1)` (`160ms` pill hover & button press).
- **Chip Spring Settle**: `--ae-ease-spring: cubic-bezier(0.34, 1.36, 0.64, 1)` (`320ms` surface badge & active chip entrance).
- **Editorial Expo Entrance**: `--ae-ease-expo: cubic-bezier(0.16, 1, 0.3, 1)` (`480ms` scroll reveal & image zoom).
- **Standard State Toggle**: `--ae-ease-standard: cubic-bezier(0.4, 0, 0.2, 1)` (`240ms` tab indicator & border transition).

---

## 2. Choreography Rules

1. **Orbital Particle Field (`OrbitalParticleCanvas.tsx`)**:
   - Renders radial wave rings of capsule/dot particles on HTML5 `<canvas>` with gentle harmonic drift and subtle pointer repulsion.
   - Automatically pauses `requestAnimationFrame` when scrolled out of view via `IntersectionObserver` and renders a single calm static frame under `prefers-reduced-motion: reduce`.
2. **Surface Switcher Glide**: Switching between `Desktop App`, `CLI`, `IDE Extensions`, and `SDK` animates the bottom active bar cleanly while cross-fading the embedded workspace preview (`ae-chip-in`).
3. **Editorial Card Media Scale**: Hovering a `24px` bento card scales internal media gently (`scale(1.03)`) over `480ms` `cubic-bezier(0.16, 1, 0.3, 1)` and nudges trailing chevron icons `translateX(3px)`.
4. **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1`, removes translate/scale animations, and locks `<OrbitalParticleCanvas />` to a clean static orbital constellation.
