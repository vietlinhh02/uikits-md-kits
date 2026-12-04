# MOTION.md — Strata — Database Studio Motion Specification (v2.2.0)

**Mandate:** Every page, marketing showcase, and database studio built with `uikit-strata` MUST ship with crisp, GPU-composited motion wired on the first pass. Strata motion communicates **Postgres execution precision**—taut exponential settles, snappy role/operation toggles, directional CTA chevrons, and subtle emerald query-execution streams—never bouncy spring wobble or frame-dropping per-card `filter: blur()` transitions.

---

## 1. Timing & Easing Physics

| Motion Primitive | Duration / Token | Easing Function | Compositor Properties | Studio Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Control Snap** | `150ms`–`160ms` (`--duration-fast`) | `--ease-snap` (`cubic-bezier(0.24, 0, 0.22, 0.99)`) | `transform`, `opacity` | Primary CTA press (`scale(0.985)`), SQL role/op pills, border highlights |
| **Directional Chevron** | `200ms` | `--ease-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `transform: translateX(3px)` | `.st-arrow-cta` inline docs & branch navigation links |
| **Studio Switch & Overlay** | `260ms` (`--duration-base`) | `--ease-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`) | `transform`, `opacity` | Schema table tabs, `<CommandPalette />`, slide-over drawers, hover elevation |
| **Accordion Expansion** | `320ms` / `240ms` | `--ease-expo` | `grid-template-rows`, `opacity` | `.st-accordion-body[data-open="true"]` schema index details & FAQs |
| **Schema Card Rise** | `420ms` (`--duration-slow`) | `--ease-expo` / `--ease-bento` (`cubic-bezier(0.22, 1, 0.36, 1)`) | `transform: translate3d(0, 10px, 0)`, `opacity` | `.st-db-reveal` (`<ScrollReveal />`) & `@keyframes stFadeRise` bento grid entrances |
| **Query Execution Stream** | `1200ms` | `--ease-expo` infinite | `transform: translate3d(-100% -> 100%, 0, 0)`, `opacity` | `.st-query-sweep` (`@keyframes stSweep`) progress beam when `Run SQL` executes |
| **Emerald Beacon Pulse** | `2200ms` | `ease-in-out` infinite | `opacity` (`1` ↔ `0.45`), `transform: scale(1 -> 0.86)` | `.st-emerald-pulse` (`@keyframes stEmeraldPulse`) active Postgres replication dot |
| **Table Skeleton Shimmer** | `1600ms` | `ease-in-out` infinite | `opacity` (`0.42` ↔ `0.92`) | `.st-skeleton-shimmer` (`@keyframes stSkeletonPulse`) loading SQL table & KPI rows |

---

## 2. Mandatory Element-to-Motion Mapping

| UI Element | Required Motion Behavior | Implementation Primitive |
| :--- | :--- | :--- |
| **Hero Headline & Dot Banner** | Clean compositor rise (`10px -> 0`) on initial paint with `0ms`–`90ms` stagger | `.st-fade-rise` / `<ScrollReveal delayMs={0..90}>` |
| **Bento Architecture Grid** | Staggered sibling settles (`+55ms` per card index) + hairline hover highlight | `<ScrollReveal delayMs={idx * 55}>` + `.st-bento-card` |
| **Horizontal Card Rails** | Whole rail reveals together—never individual off-screen right cards | `<ScrollReveal>` wrapping outer `overflow-x-auto` track |
| **SQL Query Execution Bar** | Luminous emerald sweep across `2px` progress rail during active query execution | `.st-query-sweep` inside `overflow-hidden` track (`SqlSchemaExplorer.tsx`) |
| **Live Cluster / Replica Status** | Subtle breathing emerald beacon dot indicating active Postgres WAL stream | `.st-emerald-pulse` on `6px–8px` `rounded-full bg-[var(--highlight)]` dot |
| **Primary CTAs & RLS Pills** | Taut `160ms` opacity/press feedback (`scale(0.985)`) with zero overshoot | `.st-btn-primary` + `--ease-snap` |
| **Docs & Schema Links** | Crisp `3px` horizontal chevron nudge on hover | `.st-arrow-cta` wrapping `@phosphor-icons/react` `ArrowRight` / `CaretRight` |
| **Collapsible Schema / FAQ Rows** | Smooth height & opacity unfold without DOM mount jump | `.st-accordion-body[data-open="true"]` |
| **Command Palette & Drawers** | Frosted backdrop (`var(--backdrop)`) + crisp `Esc` dismissal + focus restore | `<CommandPalette />` / `<DatabaseStudioShell />` |
| **Loading Data Tables** | Compositor-only opacity pulse matching final row height & column widths | `.st-skeleton-shimmer` inside `.st-bento-card` |

---

## 3. Technical Contracts & Edge-Case Guards

### A. Bulletproof `ScrollReveal` Contract (`templates/ScrollReveal.tsx`)
1. **No-JS & SSR Visibility Guarantee**: `tokens.css` gates hidden reveal state strictly behind `html.js-ready .st-db-reveal`, and `@media (scripting: none)` explicitly enforces `opacity: 1; transform: none;`. Content is never trapped invisible if JavaScript fails or runs slowly.
2. **Immediate Mount Viewport Check**: Immediately inside `useEffect`, check `el.getBoundingClientRect().top < window.innerHeight - 24`. If already visible or above the fold (including hash-anchor jumps and mid-page refreshes), reveal synchronously (`setVisible(true)`).
3. **Observer Fallback & Trigger-Once Disconnect**: If `typeof IntersectionObserver === "undefined"`, reveal immediately. Otherwise observe with `{ threshold: 0.08, rootMargin: "0px 0px -24px 0px" }` and call `io.disconnect()` as soon as `entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight`.
4. **Horizontal-Track Outer-Wrapper Rule**: NEVER wrap individual cards inside an `overflow-x-auto` container with `<ScrollReveal>`. Off-screen right cards fail vertical intersection checks and remain stuck at `opacity: 0`. Always wrap the **outer horizontal scroll container** instead.

### B. Offscreen Ambient Animation Pause (`[data-offscreen="true"]`)
To protect laptop battery life and keep long studio logs responsive, attach an `IntersectionObserver` to any section hosting continuous ambient loops (`.st-query-sweep`, `.st-emerald-pulse`, `.st-skeleton-shimmer`) and toggle `data-offscreen="true"` when the section exits the viewport. `tokens.css` automatically sets `animation-play-state: paused` on all matching ambient selectors inside `[data-offscreen="true"]`.

### C. Compositor-Only Discipline (Zero Blur Lag)
Never animate `filter: blur()`, `box-shadow`, `height`, or `width` during scroll reveals or SQL table transitions. Every `@keyframes` primitive in `tokens.css` (`stFadeRise`, `stSweep`, `stEmeraldPulse`, `stSkeletonPulse`) restricts mutations strictly to GPU-composited `transform` and `opacity`.

---

## 4. Accessibility (`prefers-reduced-motion: reduce`)

Both `tokens.css` and React hooks enforce reduced motion automatically:
- **CSS (`tokens.css`)**: `@media (prefers-reduced-motion: reduce)` forces `opacity: 1; transform: none; transition: none; animation: none;` across `.st-db-reveal`, `.st-bento-card`, `.st-btn-primary`, `.st-arrow-cta svg`, `.st-accordion-body`, `.st-fade-rise`, `.st-query-sweep`, `.st-emerald-pulse`, and `.st-skeleton-shimmer`.
- **React Hooks (`ScrollReveal.tsx`)**: Reads `window.matchMedia("(prefers-reduced-motion: reduce)").matches` on mount and immediately renders `visible = true` with zero delay or observer overhead.
