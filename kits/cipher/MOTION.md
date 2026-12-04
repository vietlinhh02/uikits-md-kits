# MOTION.md — Cipher Motion Choreography Specification (v2.2.0)

**Mandate:** Every landing stage, SDK playground, and developer console built with `uikit-cipher` MUST ship with deterministic, compositor-only motion wired on the very first pass. Cipher motion feels like precision machined instrumentation—crisp exponential deceleration, taut panel snaps, subtle metallic hairline sweeps, and restrained live telemetry pulses—never elastic bounce or frame-dropping `filter: blur()` reveal thrash.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Micro-Interaction** | `150ms` (`--duration-fast`) | `var(--ease-expo)` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `opacity`, `transform` | Button hover/press (`scale(0.985)`), SDK tab switch, copy confirmation |
| **Chevron CTA Slide** | `200ms` | `var(--ease-expo)` | `transform: translate3d(3px, 0, 0)` | `.cp-arrow-cta` directional icon nudge on hover |
| **Panel & Drawer Snap** | `260ms` (`--duration-base`) | `var(--ease-panel)` (`cubic-bezier(0.32, 0.72, 0, 1)`) | `grid-template-rows`, `transform`, `opacity` | Collapsible webhook JSON payloads (`.cp-accordion-body`), mobile drawer, `⌘K` palette |
| **Bento Grid Settle** | `360ms` | `var(--ease-bento)` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `transform: translate3d`, `opacity` | Multi-card feature & KPI grid staggered reveals |
| **Stream Scroll Reveal** | `440ms` (`--duration-slow`) | `var(--ease-expo)` | `transform: translate3d(0, 10px, 0)`, `opacity` | Below-the-fold editorial headlines, SDK cards, and console tables (`.cp-reveal`) |
| **Metallic Sheen Sweep** | `3200ms` | `var(--ease-expo) infinite` | `transform: translate3d(-100% -> 100%)`, `opacity` | `@keyframes cpSweep` subtle specular reflection across `.cp-sheen-sweep` highlights |
| **Live Telemetry Heartbeat** | `2200ms` | `ease-in-out infinite` | `opacity`, `transform: scale` | `@keyframes cpTelemetryPulse` on `.cp-live-dot` DKIM/stream live status indicators |
| **Skeleton Shimmer** | `1600ms` | `ease-in-out infinite` | `opacity` (`0.38` ↔ `0.85`) | `@keyframes cpSkeletonPulse` on `.cp-skeleton` async loading rows |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive |
| :--- | :--- | :--- |
| **Hero Editorial Serif H1 & CTA** | Immediate above-the-fold rise settle (`cpFadeRise`, zero observer stall) | `animation: cpFadeRise 440ms var(--ease-expo)` or `<ScrollReveal delayMs={0}>` |
| **Primary & Arrow CTAs** | Subtle press compress (`0.985`) + `3px` right chevron glide | `.cp-btn-primary` + `.cp-arrow-cta` |
| **Featured Metallic API Cards** | Top-edge silver hairline bezel + optional ambient sheen sweep | `.cp-card-sheen` + `.cp-sheen-sweep` (paused offscreen) |
| **Below-the-Fold Sections & Grids** | Staggered `45ms`–`80ms` compositor-only rise reveals | `<ScrollReveal delayMs={idx * 60}>` |
| **Horizontal Scroll Tracks** | Entire rail reveals cohesively—never individual off-screen right cards | `<ScrollReveal>` wrapping the outer `overflow-x-auto` track |
| **SDK Language Switcher & Copy** | Instant `150ms` tab state transition + `1.6s` `"Copied"` confirmation | `templates/SdkEmailTester.tsx` |
| **Webhook Payload Inspection** | Smooth `260ms` panel-snap disclosure without abrupt layout jump | `.cp-accordion-body[data-open="true"]` inside `templates/WebhookDeliveryTable.tsx` |
| **Mobile Drawer & `⌘K` Palette** | Crisp `var(--backdrop)` fade + focus-trapped panel mount + `Esc` close | `templates/ApiConsoleShell.tsx` & `templates/CommandPalette.tsx` |
| **Live DKIM / Stream Indicator** | Gentle `2.2s` scale/opacity heartbeat dot paused when offscreen | `.cp-live-dot` + `[data-offscreen="true"]` |
| **Async Table / Metric Skeletons** | Smooth `1.6s` compositor-only opacity pulse matching final geometry | `.cp-skeleton` + `[data-offscreen="true"]` |

---

## 3. Technical Contracts & Edge-Case Guards

### A. Bulletproof `ScrollReveal` Contract (Zero Stuck Invisible Elements)
Implemented in `templates/ScrollReveal.tsx` paired with `tokens.css`:
1. **No-JS & Pre-Hydration Visibility**: `tokens.css` hides `.cp-reveal` ONLY under `html.js-ready .cp-reveal`, and `@media (scripting: none)` explicitly forces `opacity: 1; transform: none;`. Content never vanishes when JavaScript or observers are unavailable.
2. **Immediate Mount Viewport Check**: Immediately inside `useEffect`, check `el.getBoundingClientRect().top < window.innerHeight - 24`. Any element already inside or above the viewport on load, reload, or anchor jump sets `visible = true` synchronously without waiting for a scroll event.
3. **IntersectionObserver Fallback & Trigger-Once Disconnect**: If `typeof IntersectionObserver === "undefined"`, reveal immediately. Otherwise observe with `{ rootMargin: "0px 0px -24px 0px", threshold: 0.08 }`, reveal when `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight`, and call `io.disconnect()` immediately after revealing.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside a horizontally scrollable `overflow-x-auto` container in `<ScrollReveal>`—cards positioned past the right viewport edge will not intersect during vertical scroll and would remain stuck at `opacity: 0`. Always wrap the **outer horizontal track container**.

### B. Offscreen Ambient Pause Contract (`[data-offscreen="true"]`)
Continuous GPU animations waste battery and frame budget when scrolled out of view:
- Attach a lightweight `IntersectionObserver` to any section containing `.cp-sheen-sweep`, `.cp-live-dot`, or `.cp-skeleton` elements and toggle `data-offscreen="true"` when `!entry.isIntersecting`.
- `tokens.css` automatically applies `animation-play-state: paused` to all ambient animations inside `[data-offscreen="true"]`, resuming seamlessly when the section re-enters the viewport.

### C. Cipher Signature Metallic Sheen & Panel Snap Mechanics
- **No Blur Reveal Thrash**: Never animate `filter: blur()` on `.cp-reveal` cards over pure `#000000` backgrounds; combine `opacity` + `translate3d(0, 10px, 0)` with `--ease-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`) for crisp 60fps settling.
- **Webhook Disclosure Snap**: `WebhookDeliveryTable.tsx` animates raw JSON payload drawers using `.cp-accordion-body[data-open="true"]` (`grid-template-rows: 0fr -> 1fr` over `260ms var(--ease-panel)`) while rotating its `<CaretRight />` icon `90deg` so row expansion feels mechanical and immediate.
- **Zero-CLS Status Telemetry**: Status readouts (`200 OK · id=cph_9x41k (38ms)`) render inside fixed-height footer strips with `font-mono tabular-nums` so repeated test dispatches never jitter neighboring columns.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both CSS and React hooks MUST enforce reduced motion automatically:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1; transform: none; transition: none; animation: none;` across `.cp-reveal`, `.cp-btn-primary`, `.cp-arrow-cta`, `.cp-accordion-body`, `.cp-sheen-sweep::after`, `.cp-live-dot`, and `.cp-skeleton`.
- **React (`templates/ScrollReveal.tsx`)**: Evaluates `window.matchMedia("(prefers-reduced-motion: reduce)").matches` inside `useEffect` and immediately sets `visible = true` without attaching an `IntersectionObserver` or delaying visibility.
