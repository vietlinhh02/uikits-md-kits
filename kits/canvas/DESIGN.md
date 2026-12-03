# DESIGN.md — Canvas — Multiplayer Studio (v2.0.0)

## 1. Visual Thesis & Aesthetic Identity

Crisp #ffffff multiplayer design studio featuring staggered pastel artboards, a centered floating live-typing prompt card, #0d99ff/#a259ff/#14ae5c/#f24e1e live cursors, and a #1e1e1e dark editor mode.

---

## 2. Complete Color Token Matrix & Contrast Pairings

| Token | Value | Role | Approved Contrast Usage |
| :--- | :--- | :--- | :--- |
| `--bg` | `#ffffff` | Primary page & canvas background | Pair with `--ink` (`#111111`) |
| `--surface` | `#f5f5f5` | Elevated panel, sidebar, and card surface | Pair with `--ink` and `--muted` |
| `--ink` | `#111111` | Primary body copy, headlines, and active controls | High-contrast primary foreground |
| `--muted` | `#555555` | Secondary metadata, timestamps, captions | WCAG AA body/caption compliant |
| `--accent` | `#0d99ff` | Primary interactive focus, links, active states | Focus rings & primary buttons |
| `--highlight` | `#a259ff` | Secondary emphasis & data-viz series | Badges, highlights, secondary actions |
| `--danger` | `#f24e1e` | Validation errors, destructive buttons, alerts | Alert banners & error states |
| `--border` | `color-mix(in srgb, #111111 14%, transparent)` | Hairline dividers and card outlines | Structural separation |

> **Semantic Token Rule**: Always reference `var(--bg)`, `var(--surface)`, `var(--ink)`, `var(--muted)`, `var(--accent)`, and `var(--border)` so switching to `.dark` (`#1e1e1e` / `#252526` / `#ffffff`) works automatically.

---

## 3. Typography Scale & Tailwind Recipes

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `Inter` | `32px` → `48px` → `56px` | `600` | `text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.04]` |
| **Section H2** | `Inter` | `24px` → `36px` | `600` | `text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.12]` |
| **App Page H1** | `Inter` | `20px` → `24px` | `600` | `text-xl sm:text-2xl font-semibold tracking-tight` |
| **Card Title** | `Inter` | `14px` → `16px` | `600` | `text-sm sm:text-base font-semibold` |
| **Body Copy** | `Inter` | `14px` → `15px` | `400` | `text-sm leading-relaxed` |
| **KPI Metric** | `JetBrains Mono` | `24px` → `32px` | `600` | `font-mono text-2xl sm:text-3xl font-semibold tabular-nums` |
| **Micro Label** | `JetBrains Mono` | `10px` → `11px` | `500` | `font-mono text-[11px] uppercase tracking-wider` |

---

## 4. Surface Geometry & Elevation

- **Corner Radius**: Base `--radius: 0.75rem`. Keep buttons, inputs, and cards aligned to this radius discipline.
- **Hairline Borders**: Use `1px solid var(--border)` rather than heavy drop shadows on data cards; reserve elevated shadows for floating overlays (`CommandPalette`, popovers).
- **Spacing Rhythm**: Use `4px`/`8px` grid multiples (`gap-3`, `gap-4`, `p-4`, `p-6`).
