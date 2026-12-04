# Payflow — Design System Specification (v2.2.0)

Payflow is a monochrome-first global digital payments design system combining **poster-scale display confidence** with **warm editorial cream surfaces, orbital pill geometry, and crisp full-bleed color moments**.

---

## 1. Visual Theme & Editorial Atmosphere

1. **Warm Editorial Cream Canvas (`#faf7f2`)**: Replaces cold sterile white with a warm paper-stone canvas so pure `#ffffff` orbital cards and floating header pills lift naturally without harsh box shadows.
2. **Colossal Weight-800 Display Voice**: `Plus Jakarta Sans` weight `800` set tight (`-0.035em` tracking, `1.02` line-height) commands the viewport like international payment signage, while `500`–`600` handles comfortable reading and UI copy underneath.
3. **Monochrome Capsule Actions**: Primary CTAs are jet-black capsules (`.pf-btn-pill`, `#111111` with warm `#faf7f2` text at `17.67:1 AAA`); secondary CTAs flip strictly to white capsules bordered by an emphatic `2px` black ring (`.pf-btn-ring`).
4. **Vermilion-Amber Orbital Trajectory Motif**: Warm vermilion-amber (`#ea580c` / `#c2410c`) traces thin curved orbital paths between payment nodes, highlights active wallet indicators, and marks eyebrows with a crisp `6px` dot — never flooding action buttons with noisy gradients.
5. **Hard-Cut Full-Bleed Color Moments**: Sections transition cleanly from warm cream (`#faf7f2`) to warm sand (`#f2ede4`) to deep obsidian black (`#111111`) vitrine and footer slabs.

---

## 2. Color System & WCAG 2.2 AA/AAA Contrast Matrix

### Light Mode (Default — `:root, [data-theme="light"], .light`)

| Role | Token | Hex | Paired Against | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Warm Cream Canvas | `--background` / `--pf-bg` | `#faf7f2` | `--foreground` (`#111111`) | `17.67:1` | AAA |
| Pure White Orbital Card | `--surface` / `--card` | `#ffffff` | `--foreground` (`#111111`) | `18.88:1` | AAA |
| Primary Jet Ink | `--foreground` / `--pf-ink` | `#111111` | `#faf7f2` / `#ffffff` | `17.67:1` / `18.88:1` | AAA |
| Secondary Charcoal Ink | `--pf-ink-secondary` | `#3d3935` | `#faf7f2` | `10.71:1` | AAA |
| Muted Editorial Ink | `--muted-foreground` | `#59534d` | `#faf7f2` | `7.10:1` | AAA |
| Jet Capsule Primary CTA | `--primary` / `--pf-primary` | `#111111` | `#ffffff` / `#faf7f2` | `18.88:1` / `17.67:1` | AAA |
| Orbital Vermilion Highlight | `--highlight` / `--pf-highlight` | `#ea580c` | `#111111` (`--highlight-foreground`) | `5.30:1` | AA |
| Signal Burnt-Orange Link/Text | `--pf-signal-text` | `#c2410c` | `#faf7f2` / `#ffffff` | `4.85:1` / `5.18:1` | AA |
| Micro Amber-Gold Chip | `--pf-badge-gold` | `#fbbf24` | `#111111` (`--pf-badge-gold-ink`) | `11.31:1` | AAA |
| Settled Payment Emerald | `--success` / `--pf-success` | `#047857` | `#faf7f2` | `5.13:1` | AA |
| Declined / Error Crimson | `--destructive` / `--pf-crimson` | `#be123c` | `#faf7f2` | `5.88:1` | AA |

### Dark Mode Companion (`[data-theme="dark"], .dark`)

| Role | Token | Hex | Paired Against | Contrast Ratio | WCAG Tier |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Espresso-Black Canvas | `--background` / `--pf-bg` | `#121110` | `--foreground` (`#faf7f2`) | `17.65:1` | AAA |
| Dark Orbital Card | `--surface` / `--card` | `#1d1b19` | `--foreground` (`#faf7f2`) | `16.07:1` | AAA |
| Dark Muted Ink | `--muted-foreground` | `#a8a29e` | `#1d1b19` | `6.81:1` | AA |
| Dark Amber Primary CTA | `--primary` | `#f59e0b` | `#121110` (`--primary-foreground`) | `8.78:1` | AAA |
| Dark Signal Orange Link | `--pf-signal-text` | `#fb923c` | `#1d1b19` | `7.59:1` | AAA |
| Dark Settled Emerald | `--success` | `#34d399` | `#1d1b19` | `8.93:1` | AAA |
| Dark Error Rose | `--destructive` | `#fb7185` | `#1d1b19` | `6.38:1` | AA |

> **Accessibility Guardrail**: Never place white text directly over `#ea580c` (`< 4.5:1`) or over dark-mode `#f59e0b`. Pair `#ea580c` and `#f59e0b` fills with `#111111` / `#121110` ink (`5.30:1 AA` / `8.78:1 AAA`), and use `--pf-signal-text` (`#c2410c` light / `#fb923c` dark) for colored text on surfaces.

---

## 3. Typography Scale

| Register | Family | Size | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Colossal Hero Display | `Plus Jakarta Sans` | `clamp(2.5rem, 5.4vw, 4.25rem)` | `800` | `1.00` | `-0.038em` | Flagship hero statements and obsidian band posters |
| Section Display (H2) | `Plus Jakarta Sans` | `clamp(1.75rem, 3vw, 2.5rem)` | `800` | `1.08` | `-0.03em` | Major section heads (`Split bills in seconds`, `Merchant Fees`) |
| Card Title (H3) | `Plus Jakarta Sans` | `1.25rem` (`20px`) | `700` | `1.22` | `-0.02em` | Orbital wallet cards, send widget titles, tier headings |
| Body Lead | `Plus Jakarta Sans` | `1.0625rem` (`17px`) | `500` | `1.50` | `-0.005em` | Hero explanatory lead copy |
| Body Default | `Plus Jakarta Sans` | `0.9375rem` (`15px`) | `400`–`500` | `1.52` | `0` | Receipts, fee schedules, onboarding explanations |
| Capsule CTA Label | `Plus Jakarta Sans` | `0.875rem` (`14px`) | `700` | `1.15` | `-0.01em` | Solid jet and `2px`-ring capsule pills |
| Eyebrow (Dot + Caps) | `Plus Jakarta Sans` | `0.75rem` (`12px`) | `700` | `1.2` | `0.06em` | Uppercase section eyebrows paired with a `6px` orbital dot |
| Monetary & Split Mono | `JetBrains Mono` | `0.8125rem–2.25rem` | `500`–`600` | `1.15` | `-0.01em` | All currency amounts, per-person splits, instant fee percentages (`tabular-nums`) |

---

## 4. Orbital Geometry, Spacing & Elevation

- **Border Radius Scale**:
  - `6px` (`--radius-xs`): Compact form inputs, `Instant` / `New` gold micro-badges.
  - `10px` (`--radius-sm`): Inner receipt rows and sub-panels.
  - `16px` (`--radius` / `--radius-md`): Signature Payflow orbital cards, card wallet tiles, and merchant pricing sheets.
  - `24px` (`--radius-lg`): Stadium showcase frames and modal dialogs.
  - `9999px` (`--radius-pill`): Floating nav pill, primary jet capsule buttons, `2px`-ring outline pills, segmented toggles, and circular satellite micro-CTAs.
- **Atmospheric Cushioning Elevation**:
  - **Level 0**: Flat cream, sand, or obsidian bands (`box-shadow: none`).
  - **Level 1**: Floating header pill (`0 4px 20px rgba(17, 17, 17, 0.05)`).
  - **Level 2**: Orbital hero & wallet cards (`0 12px 32px rgba(17, 17, 17, 0.06)`).
  - **Level 3**: Receipt inspector drawer and `⌘K` palette (`var(--pf-shadow-drawer)`).

---

## 5. Hero Card & Visual Centerpiece Architecture

Payflow's Hero Centerpiece is an **Interactive Orbital Card Wallet Fan & Instant Send Preview** sitting beside the colossal weight-800 hero headline:

- **Fanned Interactive Card Deck**: 3 selectable virtual payment cards (`Obsidian Debit •••• 7742`, `Cream Travel Card •••• 2901`, `Signal Rewards •••• 6180`) with active card elevation, instant tap-to-freeze control, and live spending balance display.
- **Precision Orbital Routing SVG**: Curved `#ea580c` trajectory arcs linking `New York`, `London`, and `Tokyo` liquidity hubs with opaque rounded node pills (`<rect rx="4" fill="var(--card)" stroke="var(--border)" />`) and tabular latency/FX figures (`0.4s · 0% FX`) — guaranteeing zero text-on-arc collisions.
- **Quick Peer-to-Peer Preview Bar**: Live instant send amount pill letting visitors preview a zero-fee transfer before jumping into the full `Send & Split` workspace.

---

## 6. Do / Don't

- **DO** ground Light mode on warm cream (`#faf7f2`), elevating white (`#ffffff`) orbital cards softly above it.
- **DO** set hero headlines in `Plus Jakarta Sans 800` with tight `-0.035em` tracking.
- **DO** keep primary action fills monochrome jet-black capsules (Light) or high-contrast amber/ivory capsules (Dark) paired with `2px` outlined twin pills.
- **DON'T** tint primary action buttons with multi-stop neon gradients or arbitrary mid-tone blues.
- **DON'T** use raw `#ea580c` for small body links on cream; always use `--pf-signal-text` (`#c2410c`) for WCAG AA contrast.
- **DON'T** draw physical people, hands, smartphones, or merchant shops with cartoon `<svg>` polygons.
