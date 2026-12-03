# DESIGN.md — Folio — Block Workspace (v2.1.0)

A five-page marketing audit observed a centered `80px` / `500` headline at 1440px and `40px` at 390px, followed by an expansive embedded document view. The source homepage did not automatically change theme during dark-mode emulation; the dark workspace tokens below are a kit adaptation. Use original copy and artwork.

Warm editorial collaborative workspace fusing `#ffffff` document canvases, `#f6f5f4` / `#f7f6f3` teamspace rails, contextual pastel block washes (`#f2f9ff`, `#fff5ed`, `#fbebf4`), `"lnum", "ss01"` display typography, and whisper-light card elevation.

---

## 1. Complete Color Token Matrix & Light/Dark Pairings

| Token | Light Mode | Dark Mode (`.dark`) | Role & Approved Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#ffffff` | `#191918` | Primary document canvas & reading backdrop |
| `--surface` | `#f6f5f4` | `#20201f` | Sidebar rails, callout fills, toolbars, & rollup headers |
| `--fl-surface-warm` | `#f7f6f3` | `#242423` | Announcement strip & workspace secondary cards (`#f9f9f8` alt surface) |
| `--foreground` | `#191918` | `#f4f4f2` | Primary headings, block prose, and active icons (`17.6:1` AAA) |
| `--muted-foreground` | `#6f6e69` | `#a6a5a0` | Breadcrumbs, timestamps, table headers, subtle metadata |
| `--accent` / `--primary` | `#2383e2` (`#0075de` CTA) | `#4493f8` | Focus rings & pills (`#2383e2`); primary blue CTAs (`#0075de`, `4.64:1` AA) |
| `--highlight` | `#1f4d3a` | `#34d399` | Completed badges, done column accents, verified checkmarks |
| `--destructive` | `#eb5757` | `#f87171` | Inline validation messages, destructive buttons, error banners |
| `--fl-tint-blue` | `#f2f9ff` (`#e6f3fe` soft) | `#132132` | AI summary callouts & In-Progress relational tags |
| `--fl-tint-amber` | `#fff5ed` | `#261c12` | Spec tags, quick tips, & secondary highlight chips |
| `--fl-tint-pink` | `#fbebf4` | `#281520` | Blocked status pills & release notice callouts |
| `--border` | `rgba(0,0,0,0.1)` (`#dfdcd9`) | `rgba(244,244,242,0.13)` | Hairline dividers, table rules, and card outlines |

---

## 2. Subpage & Surface Contrast Modes

| Surface | Canvas Hex | Primary CTA Fill | Radii Grammar |
| :--- | :--- | :--- | :--- |
| **Marketing Hero (`/` )** | `#ffffff` + `.fl-feather-mask` | `#000000` (Light) / `#ffffff` (Dark) | `6px` CTA buttons · `9999px` prompt pill · `24px` showcase frame |
| **AI Workspace (`/product/ai`)** | `#ffffff` + `--fl-tint-blue` | `#2383e2` | `8px` prompt box · `12px` card · `9999px` suggestion pills |
| **Pricing & Enterprise** | `#f6f5f4` cards | `#000000` / `#2383e2` recommended | `12px`–`16px` tier columns with hairline dividers |
| **App Workspace & DB** | `#ffffff` + `#f6f5f4` aside | `#2383e2` | `6px` block rows · `8px` database board columns |

---

## 3. Typography Scale & OpenType Rules

- **Sans Stack**: `Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (`font-feature-settings: "lnum" 1, "locl" 0, "ss01" 1`)
- **Mono Stack**: `JetBrains Mono, ui-monospace, SFMono-Regular, monospace`

| Role | Size (Mobile → Desktop) | Weight | Tracking & Leading | Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `40px` → `64px` → `80px` | `500` | `-0.02em` / `1.0` (`80px/80px`) | `text-4xl sm:text-6xl font-medium tracking-tight leading-none` |
| **AI Section H2** | `28px` → `54px` | `500` | `-0.02em` / `1.04` (`54px/56px`) | `text-3xl sm:text-5xl font-medium tracking-tight leading-[1.04]` |
| **Feature / Doc H2** | `24px` → `40px` | `700` | `-0.02em` / `1.20` (`40px/48px`) | `text-2xl sm:text-4xl font-bold tracking-tight leading-[1.2]` |
| **Pricing / Card H2** | `24px` → `32px` | `700` | `-0.015em` / `1.25` (`32px/40px`) | `text-xl sm:text-3xl font-bold tracking-tight leading-[1.25]` |
| **Page Title H1** | `20px` → `24px` | `700` | `-0.015em` / `1.2` | `text-xl sm:text-2xl font-bold tracking-tight` |
| **Body Block Copy** | `15px` → `16px` | `400` | `0em` / `1.5` | `text-sm sm:text-base leading-relaxed` |
| **KPI / Rollup Sum** | `18px` → `28px` | `600` | `-0.01em` / `1.1` | `font-mono text-xl sm:text-2xl font-semibold tabular-nums` |
| **Database Micro Label** | `10.5px` → `11px` | `500` | `+0.04em` / `1.3` | `font-mono text-[11px] uppercase tracking-wider` |

---

## 4. Card Archetypes, Elevation & Accessibility

1. **Block Slash Editor (`templates/BlockSlashEditor.tsx`)**: Supports inline callout blocks (`--fl-tint-blue`), toggleable checklists, code blocks, and `/` typeahead slash popover.
2. **Relational Database View (`templates/DatabaseRollupView.tsx`)**: Table ↔ Board switcher sharing identical underlying row state, status badges, and bottom `COUNT` / `SUM` rollup footer.
3. **Whisper Elevation**: Resting cards use `--fl-shadow-card` (`0 0.7px 1.46px rgba(0, 0, 0, 0.016), 0 3px 9px rgba(0, 0, 0, 0.03)`); popovers and `CommandPalette` use `--fl-shadow-popover`.
4. **WCAG Contrast Verified**: `#191918` on `#ffffff` (**17.6:1 AAA**), `#191918` on `#f6f5f4` (**16.1:1 AAA**), `#ffffff` on `#2383e2` (**3.9:1 Large / UI AA** — darken hover to `#1b6ec2` `4.8:1 AA` for small text buttons).
