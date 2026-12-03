# MOTION.md — Canopy Motion Choreography Specification (v1.1.0)

**Mandate:** Every page and component built with `uikit-canopy` MUST ship with motion wired out of the box. Motion is structural, deterministic, and accessible—never decorative clutter.

---

## 1. Timing & Easing Physics

| Motion Class | Duration | Easing Function | Purpose |
| :--- | :--- | :--- | :--- |
| **Reveal In** | `780ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Below-the-fold blur-in + Y-settle (`14px -> 0`) |
| **Accordion / Collapse** | `360ms` / `280ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | CSS `grid-template-rows: 0fr -> 1fr` + opacity fade |
| **Typewriter Cadence** | `24ms` / char | Linear timer | Section H2 reveal with emerald block cursor |
| **Chromatic Glitch Snap** | `180ms` / `240ms` | `step-end` | `h2glitch` (after typing) & `heroGlitch` (initial hero load) |
| **Dashed Contour Flow** | `727ms` | `linear infinite` | CTA perspective frame & giant footer SVG wordmark (`wm0`–`wm4`) |
| **Press / Micro-Feedback** | `120ms` | `ease-out` | Button / step item `active:scale-[0.985]` |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation |
| :--- | :--- | :--- |
| **Hero Stacked H1** | Chromatic glitch entry on mount (`120ms` & `240ms` stagger) | `.hero-line-enter` class on each line span |
| **Hero Foreground Copy** | Subtle scroll-linked upward parallax & gentle fade (`0..480px`) | `requestAnimationFrame` `translate3d(0, -y * 0.14px, 0)` |
| **Floating Ask / Cmd Bar** | Hidden at hero top (`scrollY <= 420`), slides/fades in below fold | `opacity-0 translate-y-2 pointer-events-none` -> `opacity-100 translate-y-0` |
| **Major Section `<h2>`** | Zero-CLS typewriter typing + emerald cursor + `.h2-glitch` finish | `<TypewriterHeading lines={[...]} />` |
| **Eyebrow Chips & Paragraphs** | Blur-in vertical settle on scroll (`blur(10px)` -> `0`) | `<ScrollReveal delayMs={0..100}>` |
| **Bento / Feature / Trust Grids** | Staggered sibling blur-in reveals (`+45ms` to `+80ms` per card) | `<ScrollReveal delayMs={idx * 75}>` |
| **Horizontal Carousels** | Whole outer track reveals together (never per off-screen card) | `<ScrollReveal>` around the `overflow-x-auto` track |
| **Multi-Step Walkthrough** | Sticky desktop scroll track (`220vh`) driving step + 3D canvas | `HowItWorks` normalized scroll `p` (`0..1`) + `WireframeCanvas` |
| **FAQs / Expandables** | Smooth height & opacity transition without layout jump | `.accordion-body[data-open="true"]` |
| **Modals / Command Palettes** | Backdrop blur + crisp focus trap + `Esc` dismissal | `bg-[#062314]/50 backdrop-blur-sm` |

---

## 3. Technical Contracts & Edge-Case Guards

### A. `ScrollReveal` Contract (No Stuck Invisible Elements)
1. **Mount check**: Immediately on mount, inspect `el.getBoundingClientRect().top < window.innerHeight - 24`. If already inside or above the viewport (e.g., user jumped via `#hash` link or reloaded mid-page), reveal immediately!
2. **IntersectionObserver**: Observe with `{ rootMargin: "0px 0px -48px 0px", threshold: 0.12 }` and disconnect once `shown = true` (trigger-once).
3. **Horizontal overflow rule**: NEVER wrap individual cards inside an `overflow-x-auto` container with `<ScrollReveal>`, because cards positioned past the right viewport edge won't intersect on vertical scroll and would remain stuck at `opacity: 0`. Always wrap the **parent scroll track**.

### B. Zero-CLS `TypewriterHeading` Contract
To guarantee `Cumulative Layout Shift === 0`:
1. Render the complete `lines` inside a `<span className="invisible select-none block" aria-hidden="true">` in normal document flow so the exact height and line wraps are reserved before typing begins.
2. Render the actively typed substring inside `<span className="absolute inset-0 block">` on top, appending a `bg-[#118d4f]` block cursor while `charCount < totalLen`, and applying `.h2-glitch` when complete.

### C. Sticky Scroll-Driven Step Track (`HowItWorks`)
- Desktop (`>= 1024px`): Outer `<section>` height `lg:h-[220vh]`; inner stage `lg:sticky lg:top-20 lg:min-h-[calc(100svh-80px)]`.
- Scroll listener throttled via `requestAnimationFrame`:
  - `p = clamp(0, 1, -rect.top / (rect.height - window.innerHeight))`
  - `activeIndex = p < 0.34 ? 0 : p < 0.68 ? 1 : 2`
- Clicking a step item on desktop smoothly scrolls `window.scrollTo` to `secTop + scrollable * targetProgress` (`0.08`, `0.50`, `0.88`) so click navigation and scroll progression stay synchronized.
- Mobile (`< 1024px`): Collapses to normal flow (`h-auto`) where tapping any step toggles it immediately.

### D. `WireframeCanvas` 60fps 3D Dashed Mesh
- Use `templates/WireframeCanvas.tsx` with `devicePixelRatio` capped at `2` (`Math.min(window.devicePixelRatio || 1, 2)`).
- Supports 6 geometric topologies (`"prism"`, `"hyperboloid"`, `"torus"`, `"sphere"`, `"helix"`, `"saddle"`).
- Always clean up `cancelAnimationFrame(raf)` on unmount.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)
Both CSS and React hooks MUST check reduced motion:
- CSS forces `.scroll-reveal { opacity: 1; filter: none; transform: none; transition: none; }` and sets `animation: none` on glitch and dashed contour classes.
- `ScrollReveal` and `TypewriterHeading` check `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately jump to `shown = true` / `charCount = totalLen`.
