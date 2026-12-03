# DESIGN.md — Strata — Database Studio (v2.1.0)

Postgres-first cloud database studio design system pairing crisp `#fcfcfc` / `#f4f5f4` surfaces (`#121212` / `#1c1c1c` dark studio) with `#168053` / `#3ecf8e` emerald accents, `inset 0 0 0 1px` panel hairlines, `.st-dot-banner` announcement strips, and `Manrope` display headings.

---

## 1. Complete Color Token Matrix & Light/Dark Pairings

| Token | Light Mode (Default) | Dark Mode (`.dark`) | Role & Approved Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#fcfcfc` | `#121212` | Primary page & studio canvas background |
| `--surface` | `#f4f5f4` | `#1c1c1c` | Toolbars, announcement headers, & elevated panels |
| `--card` | `#ffffff` | `#171717` | 3-column bento architecture cards & RLS panels |
| `--st-db-surface-tint` | `#f8faf9` | `#17241e` | SQL schema badges & soft emerald wash cells |
| `--foreground` | `#171717` | `#ededed` | Primary headlines, copy, and table cells (`17.4:1` AAA) |
| `--muted-foreground` | `#525252` | `#a1a1aa` | Column types, subtitles, query timing labels |
| `--primary` / `--accent` | `#168053` | `#3ecf8e` | Primary CTAs (`Start your project`), SQL run buttons, focus rings |
| `--highlight` | `#3ecf8e` | `#3ecf8e` | Emerald sparkline fill, syntax highlights, live dot badges |
| `--destructive` | `#dc2626` | `#f87171` | SQL syntax error callouts, destructive drop warnings |
| `--border` | `rgba(23,23,23,0.12)` | `rgba(255,255,255,0.12)` | Hairline borders & grid separators |

---

## 2. Structural Geometry & Radii Grammar

- **Empirically Observed Radii**:
  - Action Buttons & Inputs: `6px`–`8px` (`--radius: 0.5rem`)
  - Schema Cards & Policy Builders: `10.67px` (`rounded-[10.67px]`)
  - Hero Bento Containers: `15px`–`16px`
  - Command Pills & Announcement Badges: `21.33px` / `9999px`
- **Inset Hairline Rings (`--st-inset-hairline`)**:
  - Light: `inset 0 0 0 1px rgba(23, 23, 23, 0.08)`
  - Dark Studio: `inset 0 0 0 1px rgba(255, 255, 255, 0.12)`

---

## 3. Typography Scale (`Manrope` + `Inter` + `JetBrains Mono`)

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- |
| **Hero H1 (`/` )** | `Manrope` | `32px` → `46px` | `500` | `font-display text-3xl sm:text-[46px] font-medium tracking-[-0.03em] leading-[1.08]` |
| **Feature / Pricing H1** | `Manrope` | `26px` → `34px` | `500` | `font-display text-2xl sm:text-[34px] font-medium tracking-[-0.025em] leading-[1.12]` |
| **Bento Module H2** | `Inter` | `15px` → `16px` | `600` | `text-sm sm:text-base font-semibold` |
| **Body Copy** | `Inter` | `14px` → `16px` | `400` | `text-sm sm:text-base leading-relaxed` |
| **SQL / Schema / DDL** | `JetBrains Mono` | `12px` → `13px` | `400` | `font-mono text-xs leading-relaxed tabular-nums` |
| **Row Counts & Timing** | `JetBrains Mono` | `11px` → `24px` | `600` | `font-mono font-semibold tabular-nums` |

---

## 4. Card Archetypes & WCAG Contrast

- **SQL Schema Explorer (`templates/SqlSchemaExplorer.tsx`)**: Table sidebar, PK/type column spec table, and interactive live query preview.
- **RLS Policy Matrix (`templates/RlsPolicyMatrix.tsx`)**: Role & operation matrix generating valid Postgres `CREATE POLICY` DDL inside a `#121212` terminal card.
- **Contrast Verified**: `#171717` on `#fcfcfc` (**17.4:1 AAA**), `#ffffff` on `#168053` (**5.0:1 AA**), `#091811` on `#3ecf8e` (**9.6:1 AAA**).
