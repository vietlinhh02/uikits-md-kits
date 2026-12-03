# DESIGN.md — Cipher — Developer API Craft (v2.0.0)

## 1. Visual Thesis & Aesthetic Identity

Pitch-black (#000000) developer infrastructure canvas pairing giant Newsreader editorial serif headlines with diagonal metallic silver sheen, frosted dark-pill CTAs, and multi-language SDK consoles.

---

## 2. Complete Color Token Matrix & Contrast Pairings

| Token | Value | Role | Approved Contrast Usage |
| :--- | :--- | :--- | :--- |
| `--bg` | `#000000` | Primary page & canvas background | Pair with `--ink` (`#f0f0f0`) |
| `--surface` | `#0a0a0c` | Elevated panel, sidebar, and card surface | Pair with `--ink` and `--muted` |
| `--ink` | `#f0f0f0` | Primary body copy, headlines, and active controls | High-contrast primary foreground |
| `--muted` | `#a1a1aa` | Secondary metadata, timestamps, captions | WCAG AA body/caption compliant |
| `--accent` | `#38bdf8` | Primary interactive focus, links, active states | Focus rings & primary buttons |
| `--highlight` | `#ffffff` | Secondary emphasis & data-viz series | Badges, highlights, secondary actions |
| `--danger` | `#ef4444` | Validation errors, destructive buttons, alerts | Alert banners & error states |
| `--border` | `color-mix(in srgb, #f0f0f0 14%, transparent)` | Hairline dividers and card outlines | Structural separation |

> **Semantic Token Rule**: Always reference `var(--bg)`, `var(--surface)`, `var(--ink)`, `var(--muted)`, `var(--accent)`, and `var(--border)` so switching to `.dark` (`#000000` / `#0a0a0c` / `#f0f0f0`) works automatically.

---

## 3. Typography Scale & Tailwind Recipes

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `Newsreader` | `32px` → `48px` → `56px` | `600` | `text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.04]` |
| **Section H2** | `Newsreader` | `24px` → `36px` | `600` | `text-2xl sm:text-4xl font-semibold tracking-tight leading-[1.12]` |
| **App Page H1** | `Inter` | `20px` → `24px` | `600` | `text-xl sm:text-2xl font-semibold tracking-tight` |
| **Card Title** | `Inter` | `14px` → `16px` | `600` | `text-sm sm:text-base font-semibold` |
| **Body Copy** | `Inter` | `14px` → `15px` | `400` | `text-sm leading-relaxed` |
| **KPI Metric** | `JetBrains Mono` | `24px` → `32px` | `600` | `font-mono text-2xl sm:text-3xl font-semibold tabular-nums` |
| **Micro Label** | `JetBrains Mono` | `10px` → `11px` | `500` | `font-mono text-[11px] uppercase tracking-wider` |

---

## 4. Surface Geometry & Elevation

- **Corner Radius**: Base `--radius: 0.5rem`. Keep buttons, inputs, and cards aligned to this radius discipline.
- **Hairline Borders**: Use `1px solid var(--border)` rather than heavy drop shadows on data cards; reserve elevated shadows for floating overlays (`CommandPalette`, popovers).
- **Spacing Rhythm**: Use `4px`/`8px` grid multiples (`gap-3`, `gap-4`, `p-4`, `p-6`).
