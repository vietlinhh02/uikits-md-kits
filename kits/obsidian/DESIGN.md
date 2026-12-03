# DESIGN.md — Obsidian Precision Workspace (v2.1.0)

Machined dark-first design grammar grounded in multi-page audits of obsidian-grade engineering workspaces: 4-step luminance ladder, `1px inset` hairline borders, `#d0d6e0` silver-chrome secondary typography, hairline-divided pricing columns, and monochrome editorial cards. The pricing page was observed at 1440px with a 48px / 510-weight heading, 16px body text and a 72px header; these are route-specific observations, not global fixed values.

## 1. Color Matrix & Surface Ladder

| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--ln-bg` | `#08090a` | Foundational obsidian page canvas |
| `--ln-surface-1` | `#0f1011` | Workspace sidebar rail, inspector rail, feature cards |
| `--ln-surface-2` | `#141516` | Hover rows, dropdown containers, secondary buttons |
| `--ln-surface-3` | `#191a1b` | Active selected list item, inline code chips, inputs |
| `--ln-surface-4` | `#222326` | Keycap badges (`⌘K`, `ESC`), pressed button states |
| `--ln-surface-pill` | `#2e2e32` | Secondary dark pill CTAs (`Contact sales`) |
| `--ln-ink` | `#f7f8f8` | Luminous primary headings & titles |
| `--ln-silver` | `#d0d6e0` | Metallic silver secondary display ink & gradient stops |
| `--ln-muted` | `#8a8f98` | Metadata, nav links, timestamps, activity text |
| `--ln-faint` | `#62666d` | Inline placeholders, section sublabels |
| `--ln-accent` | `#5e6ad2` | Workspace primary CTA (`New issue`), billing toggle & active focus ring |
| `--ln-highlight` | `#828fff` | Interactive link highlights (`Revert`), hover indicators |
| `--ln-amber` | `#f2994a` | In-progress / high-priority status ring |
| `--ln-green` | `#4cb782` | SLA healthy / completed metric indicator |
| `--ln-red` | `#eb5757` | Urgent priority & error state border tint |
| `--ln-border` | `rgba(255, 255, 255, 0.08)` | Moonlit `1px` structural hairline |
| `--ln-inset-hairline` | `inset 0 0 0 1px rgba(255, 255, 255, 0.05)` | Inner crisp card rim |

---

## 2. Typography Scale & OpenType Rules

- **Sans Family**: `"Inter Variable", Inter, -apple-system, BlinkMacSystemFont, sans-serif` (`font-feature-settings: "cv01" 1, "ss03" 1;`)
- **Mono Family**: `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace`

| Role | Size | Weight | Tracking | Line Height |
| :--- | :--- | :--- | :--- | :--- |
| Hero Display (`h1`) | `clamp(38px, 5vw, 64px)` | `510` | `-0.022em` (`-1.408px` @ 64px) | `1.06` |
| Section Display (`h2`) | `clamp(28px, 3.2vw, 48px)` | `510` | `-0.022em` (`-1.056px` @ 48px) | `1.12` |
| App Header / Card Title | `14px`–`16px` | `510` | `-0.015em` | `1.35` |
| Dense Table Row | `13px` | `500` | `0em` | `1.4` |
| Issue Keys & Shortcut Badges | `11px`–`12px` | `500` (`tabular-nums`) | `0.02em` | `1.2` |

---

## 3. Marketing Subpage Archetypes

1. **Hero & Embedded 3-Pane Window (`/`)**: Left-aligned headline and supporting text above a wide embedded workspace, on a clean `#08090a` void with subtle `radial-gradient(50% 50% at 50% 0%, rgba(255,255,255,0.04), transparent)` stage sheen, white `Sign up` pill (`#f7f8f8` on `#08090a`), and `1px` bordered `#0f1011` workspace window.
2. **Vertical Hairline-Divided Pricing (`templates/PricingColumns.tsx`)**: 4-column `divide-x` layout (four sample tiers, with prices chosen for the project) with `#5e6ad2` `Billed yearly` pill toggle and highlighted tier white CTA pill + `#2e2e32` secondary pill.
3. **Monochrome / Solid-Stage Customer Editorial Grid (`templates/CustomerEditorialGrid.tsx`)**: Category filter tabs (`Featured`, `SaaS`, `AI`, `Fintech`, `Enterprise`) over 3-column `16:9` cards with centered geometric brand marks and `.ln-arrow-cta` chevron motion.

---

## 4. WCAG Contrast Pairs

| Pair | Ratio | Standard |
| :--- | :--- | :--- |
| `#f7f8f8` on `#08090a` | **18.9:1** | WCAG AAA |
| `#d0d6e0` on `#08090a` | **13.6:1** | WCAG AAA |
| `#8a8f98` on `#0f1011` | **5.8:1** | WCAG AA |
| `#08090a` on `#f7f8f8` (`Sign up`) | **18.9:1** | WCAG AAA |
| `#ffffff` on `#5e6ad2` (`New issue`) | **4.7:1** | WCAG AA |
