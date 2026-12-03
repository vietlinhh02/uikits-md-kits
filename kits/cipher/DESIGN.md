# DESIGN.md — Cipher — Developer API Craft (v2.1.0)

A five-page live audit observed a left-aligned editorial serif hero on a pure `#000000` canvas with a dimensional matte cube visual on the right: `96px` / `400` display at `1440px` and `64px` at `390px`, paired with `#141517` pricing cards and `rgba(24,25,28,0.88)` overlay surfaces. Dark-mode emulation (`prefers-color-scheme: dark`) confirmed a dark-first default (`#000000` background, `#f0f0f0` ink) without automatic light/dark shift; Cipher adds explicit `[data-theme="light"]` parity on top. The fonts below (`Newsreader`, `Inter`, `JetBrains Mono`) are open substitutes.

Pitch-black (`#000000`) developer infrastructure design system pairing monumental `Newsreader` serif headlines (`-0.05em` H2 tracking) and `"ss01", "ss04", "ss05", "ss11"` UI typography with `#141517` cards, `.cp-card-sheen` silver top hairlines, cyan-ice washes (`rgba(214,235,253,0.19)`), and interactive API consoles.

---

## 1. Complete Color Token Matrix & Contrast Pairings

| Token | Dark Mode (Default) | Light Mode (`[data-theme="light"]`) | Role & Approved Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#000000` | `#fafafa` | Primary hero & console backdrop |
| `--surface` / `--card` | `#141517` | `#ffffff` | Pricing tiers, API tester containers, & Bento cards |
| `--cp-surface-deep` | `#0a0a0c` | `#f4f4f5` | Inset SDK code panes & JSON payload drawers |
| `--cp-surface-glass` | `rgba(24,25,28,0.88)` | `rgba(255,255,255,0.92)` | Customer cards & frosted floating controls |
| `--foreground` | `#f0f0f0` | `#09090b` | Primary prose, serif headlines, active icons (`18.5:1` AAA) |
| `--secondary-foreground` | `#ebeced` | `#18181b` | Highlighted code headings & secondary titles |
| `--muted-foreground` | `#a1a4a5` | `#52525b` | Captions, HTTP metadata, table labels |
| `--accent` / `--primary` | `#38bdf8` | `#0284c7` | Primary SDK triggers, active tabs, focus rings |
| `--destructive` | `#ff6465` (`rgba(255,100,101,0.92)`) | `#dc2626` | 4xx/5xx HTTP status badges, bounce logs, validation errors |
| `--border` | `rgba(240,240,240,0.12)` | `rgba(9,9,11,0.12)` | Hairline borders & code dividers |

---

## 2. Gradient & Sheen Architecture

1. **Silver Top Hairline (`--cp-silver-hairline`)**:
   `linear-gradient(90deg, rgba(56,189,248,0) 0%, rgba(232,232,232,0.2) 33%, rgba(143,143,143,0.67) 64%, rgba(236,72,153,0) 99%)`
2. **Diagonal Card Metallic Sheen (`--cp-sheen-diagonal`)**:
   `linear-gradient(104deg, rgba(253,253,253,0.05) 5%, rgba(240,240,228,0.1) 100%)`
3. **Cyan-Ice Wash (`--cp-cyan-wash`)**:
   `linear-gradient(rgba(214,235,253,0.19) 0%, rgba(211,237,248,0.114) 100%)`

---

## 3. Typography Scale & OpenType Features

- **Display Serif**: `Newsreader, Georgia, serif`
- **Sans Stack**: `Inter, ui-sans-serif, system-ui, sans-serif` (`font-feature-settings: "ss01" 1, "ss04" 1, "ss05" 1, "ss11" 1`)
- **Code Mono**: `JetBrains Mono, ui-monospace, monospace`

| Role | Size (Mobile → Desktop) | Weight | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `40px` → `76px` → `96px` | `400` | `-0.96px` (`-0.01em`) | `Newsreader` editorial contrast over pure `#000000` |
| **Feature Section H2** | `28px` → `56px` | `400` | `-2.8px` (`-0.05em`) | Tight tracking anchored cleanly above SDK cards |
| **Console H1** | `20px` → `24px` | `600` | `-0.02em` | Pairs with `#38bdf8` action trigger |
| **SDK / JSON Block** | `12px` → `13px` | `400` | `0em` | `#0a0a0c` inset surface (`var(--cp-surface-deep)`) |
| **HTTP Status & Latency** | `11px` | `600` | `0em` | Mandatory `font-mono tabular-nums` |

---

## 4. Card Archetypes & WCAG Verification

- **SDK Tester Card (`templates/SdkEmailTester.tsx`)**: Multi-language code switcher (`Node`, `Go`, `cURL`), live request payload editor, and instant `200 OK` latency simulator.
- **Webhook Stream (`templates/WebhookDeliveryTable.tsx`)**: Filterable `All` / `2xx` / `Errors` table with collapsible JSON inspection drawers and one-click `Replay`.
- **Contrast Ratios**: `#f0f0f0` on `#000000` (**18.5:1 AAA**), `#f0f0f0` on `#141517` (**16.2:1 AAA**), `#05131d` dark ink on `#38bdf8` primary CTA (**8.9:1 AAA**).
