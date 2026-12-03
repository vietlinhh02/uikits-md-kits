# DESIGN.md — Arcade — Creator Commerce (v2.0.0)

## 1. Visual Thesis & Aesthetic Identity

Neo-brutalist creator storefront on #f4f4f0 warm paper with crisp 1px/2px black borders, #ff90e8 bubblegum pink, #ffc900 amber badges, and hard offset shadows.

---

## 2. Complete Color Token Matrix & Contrast Pairings

| Token | Value | Role | Approved Contrast Usage |
| :--- | :--- | :--- | :--- |
| `--bg` | `#f4f4f0` | Primary page & canvas background | Pair with `--ink` (`#000000`) |
| `--surface` | `#ffffff` | Elevated panel, sidebar, and card surface | Pair with `--ink` and `--muted` |
| `--ink` | `#000000` | Primary body copy, headlines, and active controls | High-contrast primary foreground |
| `--muted` | `#4a4a47` | Secondary metadata, timestamps, captions | WCAG AA body/caption compliant |
| `--accent` | `#ff90e8` | Primary interactive focus, links, active states | Focus rings & primary buttons |
| `--highlight` | `#ffc900` | Secondary emphasis & data-viz series | Badges, highlights, secondary actions |
| `--danger` | `#dc2626` | Validation errors, destructive buttons, alerts | Alert banners & error states |
| `--border` | `color-mix(in srgb, #000000 14%, transparent)` | Hairline dividers and card outlines | Structural separation |

> **Semantic Token Rule**: Always reference `var(--bg)`, `var(--surface)`, `var(--ink)`, `var(--muted)`, `var(--accent)`, and `var(--border)` so switching to `.dark` (`#141413` / `#1f1f1d` / `#f4f4f0`) works automatically.

---

## 3. Typography Scale & Tailwind Recipes

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `Inter` | `32px` → `48px` → `56px` | `600` | `text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.04]` |
| **Section H2** | `Inter` | `24px` → `36px` | `600` | `text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.12]` |
| **App Page H1** | `Inter` | `20px` → `24px` | `600` | `text-xl sm:text-2xl font-semibold tracking-tight` |
| **Card Title** | `Inter` | `14px` → `16px` | `600` | `text-sm sm:text-base font-semibold` |
| **Body Copy** | `Inter` | `14px` → `15px` | `400` | `text-sm leading-relaxed` |
| **KPI Metric** | `Space Mono` | `24px` → `32px` | `600` | `font-mono text-2xl sm:text-3xl font-semibold tabular-nums` |
| **Micro Label** | `Space Mono` | `10px` → `11px` | `500` | `font-mono text-[11px] uppercase tracking-wider` |

---

## 4. Surface Geometry & Elevation

- **Corner Radius**: Base `--radius: 0.25rem`. Keep buttons, inputs, and cards aligned to this radius discipline.
- **Hairline Borders**: Use `1px solid var(--border)` rather than heavy drop shadows on data cards; reserve elevated shadows for floating overlays (`CommandPalette`, popovers).
- **Spacing Rhythm**: Use `4px`/`8px` grid multiples (`gap-3`, `gap-4`, `p-4`, `p-6`).
