# MOTION.md — Folio — Block Workspace Motion Primitives (v2.1.0)

Every interactive transition stays strictly GPU-composited (`transform`, `opacity`) so editing, slash filtering, and table scrolling stay locked at 60fps without `filter: blur()` paints.

---

## 1. Signature Motion Curves & Timing Budgets

| Primitive | Curve (`cubic-bezier`) | Duration | Usage |
| :--- | :--- | :--- | :--- |
| **Slash Pop-In (`--ease-spring`)** | `cubic-bezier(0.175, 0.885, 0.32, 1.275)` | `180ms` | `/` slash command menu, database status pills, AI suggestion chips |
| **Brain / Card Pop (`--ease-pop`)** | `cubic-bezier(0.3, 1.6, 0.5, 1)` | `220ms` | Quick-action sparkle feedback and toast badges |
| **Snappy Hover (`--ease-snappy`)** | `cubic-bezier(0.2, 0.8, 0.2, 1)` | `150ms`–`200ms` | `.fl-arrow-cta` `+3px` chevron slide & toolbar tab transitions |
| **Sidebar / Drawer (`--ease-drawer`)** | `cubic-bezier(0.76, 0, 0.24, 1)` | `260ms` | Collapsible workspace sidebar & mobile drawer entrance |
| **Hero Entrance (`--ease-out`)** | `cubic-bezier(0.22, 1, 0.36, 1)` | `540ms` | Hero stage & embedded document frame entrance |
| **Hero Caret Blink** | `steps(2, start)` / `linear` | `900ms` infinite | Live editor caret indicator (paused when `[data-offscreen="true"]`) |
| **Block Scroll Reveal (`--ease-out`)** | `cubic-bezier(0.22, 1, 0.36, 1)` | `420ms` | `<ScrollReveal delayMs={65 * index}>` vertical settle |

---

## 2. CSS Keyframes (`tokens.css`)

```css
@keyframes flPopIn {
  0% {
    opacity: 0;
    transform: translateY(6px) scale(0.97);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes flShimmer {
  0% { transform: translateX(-100%); opacity: 0; }
  35% { opacity: 0.85; }
  100% { transform: translateX(100%); opacity: 0; }
}
```

---

## 3. Reduced Motion & No-JS Fallback

Always preserve `@media (prefers-reduced-motion: reduce)` and `@media (scripting: none)` rules in `tokens.css`:
- `ScrollReveal.tsx` checks `window.matchMedia("(prefers-reduced-motion: reduce)").matches` and immediately marks blocks visible (`opacity: 1; transform: none`).
- Never gate critical reading content behind infinite opacity `0` states if `IntersectionObserver` is unavailable.
