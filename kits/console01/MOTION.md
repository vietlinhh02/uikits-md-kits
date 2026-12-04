# MOTION.md — Console01 — Y2K Chrome Web (v2.2.0)

## 1. Motion Personality

Console01 motion mimics **precision turn-of-the-millennium console hardware**: crisp mechanical button detents (`110ms`), decisive amber LED indicator ticks, steady PCB circuit signal pulses, and firm cartridge-slot insertion slides. Zero floaty inertia or muddy blurs.

---

## 2. Easing Curves & Duration Scale

| Token | Value | Use Case |
| :--- | :--- | :--- |
| `--duration-fast` | `110ms` | Mechanical bevel detent (`translateY(1px)`), hover switch highlight |
| `--duration-base` | `210ms` | Cartridge slot slide-in, drawer open, tab focus transition |
| `--duration-slow` | `340ms` | Progressive deck reveals and memory meter transitions |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` | Crisp hardware deceleration for slots and modals |
| `--ease-snappy` | `cubic-bezier(0.4, 0, 0.2, 1)` | State toggles and bevel border shifts |
| `--ease-detent` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | Tactile physical push-switch click compression |

---

## 3. Registered Motion Profile (5 Primitives)

| Primitive | Keyframe / Mechanism | Duration & Curve | Target Element |
| :--- | :--- | :--- | :--- |
| `bevel-press-detent` | `c1-bevel-press-detent` + `:active` shadow invert | `110ms var(--ease-detent)` | Primary amber switches and chrome toolbar buttons |
| `amber-led-blink` | `c1-amber-led-blink` (`opacity 1 -> 0.42`) | `1.8s steps(2, end) infinite` | Active console power & saved-slot amber LED indicator |
| `circuit-trace-flow` | `c1-circuit-trace-flow` (`stroke-dashoffset: 36 -> 0`) | `2.4s ease-in-out infinite` | PCB hero telemetry traces (paused offscreen) |
| `cartridge-slot-slide` | `c1-cartridge-slot-slide` (`translateY(10px) -> 0`) | `210ms var(--ease-out)` | Active cartridge inspector swap & strategy drawer |
| `marquee-pixel-scroll` | `c1-marquee-pixel-scroll` (`translateX(0) -> -50%`) | `24s steps(120, end) infinite` | Optional compact ticker ribbon (paused offscreen) |

---

## 4. Stagger, Offscreen Pause & Reduced Motion

1. **Above-the-Fold Hero Unblocked**: Never hide the Hero headline or Circuit HUD behind an observer delay; immediate paint guarantees fast LCP.
2. **Offscreen Animation Pause**: Every container running `c1-led-pulse`, `c1-circuit-flow`, or `c1-marquee-track` binds an `IntersectionObserver` writing `data-offscreen="true"` when outside the viewport so `[data-offscreen="true"] * { animation-play-state: paused !important; }` stops idle GPU/CPU work.
3. **No-JS Visibility**: `.c1-reveal` stays `opacity: 1; transform: none;` unless `.js-ready` is set on `<html>`, backed by `@media (scripting: none)`.
4. **Reduced Motion (`@media (prefers-reduced-motion: reduce)`)**: Freezes LED blinks, circuit dash motion, marquee scrolls, and detent shifts cleanly while keeping LEDs lit and panels visible.
