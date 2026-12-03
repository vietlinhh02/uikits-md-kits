# MOTION.md — Beacon Launcher Motion System

Beacon motion feels like a **precision macOS utility**: zero sluggish drift, `150ms–200ms` tactile snap.

---

## 1. Timing & Easing Tokens

- **Snap Curve**: `--rc-ease: cubic-bezier(0.2, 0.9, 0.3, 1)`
- **Keyboard Selection Glide**: `150ms` instant row highlight shift (`rgba(255,255,255,0) -> rgba(255,255,255,0.12)`).
- **Launcher Pop-In**: `200ms` (`opacity: 0 -> 1`, `scale: 0.985 -> 1`).
- **Scroll Reveal**: `540ms` clean fade-up for below-the-fold marketing/extension grids.

---

## 2. Choreography Rules

1. **Zero Input Lag on Filter**: Typing in the launcher search bar updates results synchronously on every keystroke while inspector preview panels cross-fade smoothly (`140ms`).
2. **Keycap Press Feedback**: `.rc-kbd` and action buttons depress crisply (`translateY(1px) scale(0.98)`) on click/shortcut trigger.
3. **Extension Install Micro-Feedback**: Clicking `Install` transitions the button cleanly to subtle emerald-mint `Installed` without layout shifting card widths.
4. **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` turns off scale transforms and sets all `.rc-reveal` elements visible immediately.
