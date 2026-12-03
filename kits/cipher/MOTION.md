# MOTION.md — Cipher — Developer API Craft Motion Primitives (v2.0.0)

## 1. Signature Motion: Metallic Sheen Sweep & API Stream

- **Primary Curve**: `cubic-bezier(0.22, 1, 0.36, 1)` (fast deceleration, zero overshoot).
- **Duration Budget**:
  - Micro-interactions (hover, toggle, badge): `150ms`–`200ms`
  - Overlay & Command Palette entrance: `220ms`
  - Scroll & Stagger Reveals: `420ms`–`520ms` with `65ms`–`75ms` stagger step

## 2. CSS Keyframes (`tokens.css`)

```css
@keyframes cpFadeRise {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes cpSweep {
  0% { transform: translateX(-100%); opacity: 0; }
  35% { opacity: 0.9; }
  100% { transform: translateX(100%); opacity: 0; }
}
```

## 3. Reduced Motion Mandate

Always wrap animations and `<ScrollReveal />` transitions in:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```
