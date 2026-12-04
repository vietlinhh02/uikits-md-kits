---
name: uikit-meridian
description: Implements stark dark industrial intelligence platforms, supply-chain ontology graphs, real-time OLAP query consoles, incident response tables, command palettes, auth flows, settings screens, and telemetry visualizations using the Meridian — Enterprise Ops design system (W3C DTCG tokens, Tailwind v4 @theme, tokens/figma-variables.json, dual Dark/Light mode, 7 CSS-variable-first TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
version: "2.2.0"
metadata:
  id: "meridian"
  version: "2.2.0"
  category: "enterprise-data"
  status: "stable"
  author: "uikits.tech"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/meridian-hero.webp"
---

# uikit-meridian — Master Execution Protocol (v2.2.0)

You are building mission-critical operational interfaces with the **Meridian — Enterprise Ops** UI Skill Pack (`tokens/` + `templates/` + `lint.json` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) whenever an application requires extended form controls or multi-route application shells beyond the 7 Meridian templates.

**ANTI-VIBECODE MANDATE:**
Never treat this pack as loose aesthetic inspiration. Apply every carbon surface step, `2px` sharp corner rule, `IBM Plex Mono` decimal eyebrow, dual-mode CSS custom property, motion primitive, keyboard contract, accessibility landmark, and real-media rule **automatically on the very first pass**. The user must NEVER have to follow up with *"tighten the corners"*, *"add animations"*, *"fix light mode"*, *"bind keyboard controls"*, or *"replace placeholder blocks"*.

---

## 1. Task-Based Read Routing

Always load `DESIGN.md`, `tokens.css`, and `lint.json` first, then read the exact companion specifications and drop-in templates for the target surface:

| User Task / Surface | Required Specification Files | Drop-In Templates (`templates/*.tsx`) |
| :--- | :--- | :--- |
| **Enterprise Landing / Platform Briefing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/OntologyGraphPanel.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Operations Console / NOC Dashboard** | `DESIGN.md`, `APP_PATTERNS.md`, `DATA_VIZ.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/OperationsShell.tsx`, `templates/OntologyGraphPanel.tsx`, `templates/TelemetryIncidentTable.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx` |
| **Incident Triage & OLAP Telemetry Queue** | `DESIGN.md`, `APP_PATTERNS.md` (§3–§4), `DATA_VIZ.md`, `CONTENT.md`, `tokens.css` | `templates/TelemetryIncidentTable.tsx`, `templates/StatusBadge.tsx`, `templates/Sparkline.tsx`, `templates/CommandPalette.tsx` |
| **Supply-Chain & Ontology Topology Explorer** | `DESIGN.md`, `DATA_VIZ.md`, `MOTION.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/OntologyGraphPanel.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Auth (`/login`, `/sso`, `/mfa`)** | `DESIGN.md`, `APP_PATTERNS.md` (§8), `ASSETS.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `tokens.css` | `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx` |
| **Forms, Rules Engine & Settings** | `DESIGN.md`, `APP_PATTERNS.md` (§5, §9–§10), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/OperationsShell.tsx`, `templates/StatusBadge.tsx` |
| **Docs, SQL Reference & API Spec** | `DESIGN.md`, `APP_PATTERNS.md` (§6), `CONTENT.md`, `ACCESSIBILITY.md`, `tokens.css` | `templates/OperationsShell.tsx`, `templates/ScrollReveal.tsx`, `templates/CommandPalette.tsx` |
| **Token Export / Design-System Handoff** | `DESIGN.md`, `tokens.css`, `tokens/tokens.json`, `tokens/tailwind.css`, `tokens/figma-variables.json`, `lint.json` | All 7 templates verified against semantic CSS variables |
| **Any UI Task (Mandatory Final Gate)** | `CHECKLIST.md`, `EVALS.md`, `NOTICE.md`, `lint.json` | Run `npx uikits-md check meridian --dir .` + `tsc --noEmit` |

---

## 2. Bootstrap Procedure (Step 0 Before Authoring UI)

Complete all four setup steps before writing feature components:

1. **Load Fonts in `src/app/layout.tsx`**:
   Load `Inter` (`--font-inter`) and `IBM_Plex_Mono` (`--font-ibm-plex-mono`, weights `400`, `500`, `600`) via `next/font/google`, attach both CSS variable classes to `<html>`, default to `data-theme="dark"` (unless the user specifies daylight light mode), and apply `.mr-root bg-[var(--background)] text-[var(--foreground)] font-sans antialiased` to `<body>`.
2. **Import `tokens.css` and `tokens/tailwind.css`**:
   Place `tokens.css` and `tokens/tailwind.css` immediately after `@import "tailwindcss";` in `src/app/globals.css`. Confirm both dark-default (`:root, [data-theme="dark"], .dark`) and daylight (`[data-theme="light"], .light`) scopes remain intact.
3. **Install All 7 Starter Templates**:
   Verify `OperationsShell.tsx`, `OntologyGraphPanel.tsx`, `TelemetryIncidentTable.tsx`, `CommandPalette.tsx`, `StatusBadge.tsx`, `ScrollReveal.tsx`, and `Sparkline.tsx` exist in `src/components/uikit-meridian/` (`npx uikits-md@latest add meridian --platform all --out .` scaffolds them automatically).
4. **Verify Dependencies & Scope**:
   - Install `@phosphor-icons/react` (strictly enforced by `lint.json`).
   - Built for React 18+/19+, Next.js 14+/16+ App Router, Tailwind CSS v4, and TypeScript 5+.

---

## 3. First-Pass Mandatory Execution Rules (12 Contracts)

Apply all 12 engineering contracts automatically on the first pass:

1. **Precision `2px` Sharp Geometry**:
   Use `0px` (`rounded-none`) for flush grid seams and `0.125rem` (`2px`, `rounded-[var(--radius)]` / `rounded-[var(--radius-btn)]`) across cards, panels, buttons, inputs, incident rows, and badges. Floating overlays cap strictly at `0.25rem` (`4px`, `rounded-[var(--radius-overlay)]`). Only `6px`–`8px` status beacon dots may use `rounded-full`.
2. **100% Semantic CSS Variables (Dual Dark/Light Parity)**:
   Bind every color surface, ink, border, badge, and chart to CSS custom properties (`bg-[var(--background)]`, `bg-[var(--app-bg)]`, `bg-[var(--surface)]`, `bg-[var(--card)]`, `text-[var(--foreground)]`, `text-[var(--muted-foreground)]`, `bg-[var(--primary)]`, `text-[var(--primary-foreground)]`, `text-[var(--highlight)]`, `border-[var(--border)]`, `text-[var(--destructive)]`). Never hardcode `#hex` values in JSX templates.
3. **Carbon Stepped Elevation + `1px` Structural Hairlines**:
   Separate instruments through stepped carbon contrast (`#0b0d10` ground → `#13171d` panel → `#1a2029` elevated well) and crisp `1px solid var(--border)` (`rgba(238, 242, 246, 0.12)`) structural hairlines instead of heavy drop shadows. Reserve `.mr-corner-ticks` for primary focus modules (ontology graph, live incident inspector, command dialog).
4. **Rationed Signal Amber & Accessible Contrast**:
   Reserve Signal Amber (`#f5b700` dark / `#b45309` light) strictly for primary action buttons, high-priority KPI readouts, active operational focus markers, and featured controls. Always pair `#f5b700` backgrounds with `#0b0d10` carbon ink (`10.80:1` AAA) in dark mode and `#b45309` with `#ffffff` (`5.02:1` AA) in light mode. Never render white text over `#f5b700`.
5. **Decimal-Indexed `IBM Plex Mono` Eyebrows & `tabular-nums`**:
   Prefix major page sections and operational panels with decimal indices (`/0.1 TELEMETRY`, `/0.2 ONTOLOGY`, `/0.3 INCIDENT QUEUE`) in `.mr-eyebrow` (`IBM Plex Mono`, `11px`, uppercase, `+0.12em` tracking). Apply `font-mono tabular-nums` to every latency readout, throughput metric, timestamp, SLA percentage, and incident ID.
6. **Mandatory Motion Choreography (`MOTION.md`)**:
   Implement compositor-only `.mr-scan-stage` telemetry scan sweep, `.mr-node-pulse` active topology beacons, `.mr-panel-snap` modal/panel entrance, `.mr-beacon-blink` active SEV-1/SEV-2 beacons, `.mr-drawer-slide` console drawer entrance, and `<ScrollReveal>` below-the-fold reveals (`45ms`–`70ms` grid stagger). Wrap horizontal `overflow-x-auto` containers outside the track so off-screen siblings never stall at `opacity: 0`.
7. **Reduced-Motion, No-JS & Offscreen Pause**:
   Respect `@media (prefers-reduced-motion: reduce)`, `@media (scripting: none)`, and `window.matchMedia` in hooks. Pause ambient animations (`mrScanLine`, `mrNodePulse`, `mrBeaconBlink`, `mrSkeletonPulse`) whenever containers carry `data-offscreen="true"`.
8. **Full Keyboard & Nested Escape Control**:
   Render `<a href="#main-content">` skip link as the first focusable element on every route. Bind `Cmd/Ctrl+K` to `<CommandPalette>` (`ArrowUp`/`ArrowDown`/`Enter`/`Escape`), support Arrow navigation across `<OntologyGraphPanel>` nodes, trap focus inside mobile drawers, restore focus to trigger buttons on close, and stop propagation on nested `Escape` so only the topmost layer dismisses.
9. **Interactive State & Observable Settings Propagation**:
   Connect search queries, severity filters (`ALL`, `SEV-1`, `SEV-2`, `SEV-3`, `NOMINAL`), column sorting, incident acknowledgment toggles, ontology node inspection, zoom controls, and clipboard copy feedback (`"Copied"` for `1.8s`). Ensure saved Settings (theme polarity, alert threshold, compact density, telemetry polling cadence) visibly update target console views.
10. **Four-State Application Parity**:
    Ship every async or query-backed panel with styled **Loading Skeletons** (`.mr-skeleton` matching final row/card geometry), **Empty States** (bordered grid panel + clear-filter CTA), **Error Banners** (`var(--destructive)` hairline + `Retry` button), and **Toast Notifications** (`role="status"`).
11. **Zero-Placeholder Media & Icon Discipline**:
    Import icons exclusively from `@phosphor-icons/react` (`aria-hidden="true"` on decorative glyphs). Render real verified local assets (`/media/meridian-*.webp` or `/generated/meridian-*.webp`) with explicit dimensions or crisp procedural SVG telemetry visuals—never placeholder domains or bare empty boxes.
12. **Responsive & CLI Verification Gate**:
    Verify zero horizontal overflow at `390×844` and `1440×900`, confirm `CHECKLIST.md` + `EVALS.md`, and pass `npx uikits-md check meridian --dir .` + `tsc --noEmit` with `0` errors before handoff.

---

## 4. Blueprint Recipes (Quick Reference)

- **Hero / Mission Briefing**: `/0.1` `IBM Plex Mono` eyebrow → `Inter` `64px` (`-0.04em` tracking) headline → Signal Amber primary CTA (`#f5b700` / `#0b0d10`) + hairline secondary CTA → embedded live `<OntologyGraphPanel>` or OLAP SQL readout panel framed in `.mr-telemetry-grid`.
- **Operations Console**: `<OperationsShell>` collapsible carbon sidebar + sticky top telemetry bar + `⌘K` search button + KPI metric strip with `<Sparkline>` + split `<OntologyGraphPanel>` and `<TelemetryIncidentTable>`.
- **Closing Split Polarity Band**: Rigid `50/50` zero-gap split (`rounded-none`), pairing carbon `#13171d` ("Deploy Operations Node →") beside Signal Amber `#f5b700` (`#0b0d10` ink, "Request Security Briefing →").

---

## 5. Explicitly Banned Anti-Patterns

- **BANNED**: Soft consumer radii (`rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`) on any card, button, input, table, or overlay.
- **BANNED**: Heavy floating drop shadows (`shadow-xl`, `shadow-2xl`) or generic vibecode purple/indigo gradients (`from-indigo-500`, `from-purple-600`, `to-pink-500`).
- **BANNED**: Generic Tailwind neutral dark surfaces (`bg-slate-900`, `bg-zinc-950`)—always use Meridian carbon variables (`--background` `#0b0d10`, `--surface` `#13171d`).
- **BANNED**: White text on `#f5b700` Signal Amber (fails WCAG AA); always use `--primary-foreground` (`#0b0d10` in dark mode, `#ffffff` on `#b45309` in light mode).
- **BANNED**: Third-party trademarks, borrowed product names, stock placeholder photo URLs, bare empty media boxes, or unstyled browser `alert()` / `confirm()` dialogs.
- **BANNED**: Non-tabular numeric columns, missing `prefers-reduced-motion` guards, or scroll-reveal nodes left stuck at `opacity: 0`.
## Hero Card & Visual Craft Mandate

- **Zero Clipart SVGs for Real-World Subjects**: Never draw buildings, interiors, fashion garments, hardware devices, vehicles, food, people, or cinema frames using flat `<svg>` polygons or outline clipart. Physical subjects MUST use verified local `.webp` studio photography or 3D renders (`fetchPriority="high"` on Hero LCP, locked `aspect-ratio` for `CLS === 0`, calibrated gradient scrims for WCAG AA/AAA text legibility, zero baked-in text or logos).
- **High-Craft Technical Hero Cards & Precision SVGs**: When rendering data visualizations, topology graphs, waveforms, or telemetry inside a Hero Card, enforce subtle specular top-edge hairlines (`inset 0 1px 0 rgba(255,255,255,0.14)` on dark cards), labeled coordinate grids, `font-variant-numeric: tabular-nums`, and opaque rounded label pills (`rx="4"`) so SVG labels NEVER collide with edges or neighboring text. Never leave the visual half of a Hero Card empty with faint rings or mock loading spinners.

## Card, Diagram & Data Table Craft Standard

- **DOM-First Product Visuals (Zero Slide-Style Circle Diagrams)**: Never depict workflows, pipelines, or architecture with numbered `01 → 02 → 03` `<circle>` SVGs, wavy dashed connectors, and repeated step boxes underneath. Render real miniaturized software UI in HTML/DOM: a crisp object/endpoint header, a focal `tabular-nums` figure with split metadata, a clickable proportional execution waterfall or timeline bar, and a flush hairline telemetry/signal matrix below with zero nested card-in-card clutter.
- **Unified Metric Rails Over Identical Floating Boxes**: Prefer a single hairline-divided KPI rail flush to the workspace container over 4 disconnected floating rounded cards. Lead with one focal `tabular-nums` value, an inline semantic delta (no redundant pill chrome), and a compact composition bar or sparkline grounded in real row data.
- **Dense, Interactive Data Tables**: Operational lists (>6 items) must ship a toolbar (instant search, faceted filters, and a `compact`/`comfortable` density toggle), sortable headers (`aria-sort`), multi-row selection with a custom `color-scheme`-safe checkbox and contextual bulk-action bar, multi-layer cells (primary label + mono ID + sub-meta), inline micro-meters for numeric scores, right-aligned `tabular-nums` values, hover-revealed quick actions, and `@container`-responsive column collapse with zero duplicate mobile status badges on desktop.
- **Visual Critique Gate**: Inspect rendered cards and tables at desktop (`1440px`), split-pane (`700px`), and mobile (`390px`) to verify zero clipped text, zero duplicate badges, zero dark-mode native checkbox bleed on light surfaces, and `0px` horizontal overflow.
