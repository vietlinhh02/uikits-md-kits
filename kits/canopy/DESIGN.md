# DESIGN.md — Canopy Forest Technical System (v1.1.0)

## 1. Visual Thesis & Aesthetic Identity

**Canopy — Forest Technical** fuses **Swiss architectural documentation grids** with **lush, grainy emerald-mint atmospheric focal bands**.
- Light workspaces stay pure stark white (`#ffffff`) or cool paper (`#fafbf9`) structured by `1px dashed` hairlines (`rgba(6, 35, 20, 0.16)`) and razor-sharp `0–2px` corners.
- Focal moments anchor onto deep forest ink (`#062314`), emerald accents (`#118d4f`), and luminous mint highlight washes (`rgba(27, 228, 128, 0.25)`).
- Every numeric metric, table ID, eyebrow chip, and section heading uses `Geist Mono` (`tabular-nums`) for immediate engineering scanability.

---

## 2. Complete Color Token Matrix & Contrast Pairings

| Token | Hex / RGBA | Role | Approved Foreground / Contrast |
| :--- | :--- | :--- | :--- |
| `--page` | `#ffffff` | Primary marketing & card canvas | `#062314` (16.7:1 AAA), `#062314/70` (7.1:1 AA) |
| `--app-bg` | `#fafbf9` | App shell workspace canvas behind white cards | `#062314` (16.2:1 AAA) |
| `--surface` | `#f6fbf8` | Mint-tinted feature/table/KPI highlight surface | `#062314`, `#118d4f` |
| `--ink` | `#062314` | Primary text, primary solid CTAs, dark footer/hero line blocks | `#ffffff` (16.7:1 AAA), `#4dea9c` (10.4:1 AAA) |
| `--ink-75` | `rgba(6, 35, 20, 0.75)` | Primary body paragraphs & table descriptions | On `#ffffff` / `#fafbf9` |
| `--ink-40` | `rgba(6, 35, 20, 0.55)` | Captions, metadata, secondary labels, muted placeholders | On `#ffffff` / `#f6fbf8` (passes AA for body/labels) |
| `--ink-20` | `rgba(6, 35, 20, 0.20)` | Input borders & active hover outlines | Decorative / borders only |
| `--ink-10` | `rgba(6, 35, 20, 0.12)` | Dashed horizontal dividers & table row separators | Decorative / dividers only |
| `--ink-05` | `rgba(6, 35, 20, 0.05)` | Ghost buttons, eyebrow chips, inline `<code>` surface | `#062314` |
| `--green` | `#118d4f` | Brand emerald: corner brackets, active links, `PROVED` badges, primary progress bars | `#ffffff` (4.52:1 AA) |
| `--lime` | `#1be480` | High-energy highlight wash (`rgba(27, 228, 128, 0.22)` behind active H2/cards) | `#062314` text ONLY (never white text on `#1be480`) |
| `--highlight` | `#4dea9c` | Hero gradient mid-stop & bright mint accents on `#062314` dark bands | `#062314` text on `#4dea9c`, or `#4dea9c` text on `#062314` |
| `--accent-hi` | `#0d4327` | Hover background for solid `#062314` buttons | `#ffffff` |
| `--witness` | `#b3402a` | Destructive actions, form validation errors, blast-radius alerts | `#ffffff` solid OR `#b3402a` text on `rgba(179,64,42,0.10)` |
| `--amber` | `#b45309` | Non-blocking warning notices & pending sync indicators | `#b45309` on `rgba(180,83,9,0.10)` |
| `--yc` | `#fb651e` | Y Combinator brand accent only | Never reuse as generic app accent |

> **Semantic Token Rule (Light + Dark Mode)**: Always bind `<body>`, page shells, and surface cards to semantic CSS variables (`bg-[var(--background)]`, `text-[var(--foreground)]`, `bg-[var(--surface)]`, `border-[var(--border)]`) rather than hardcoded `bg-[#ffffff]` or `bg-white`. This ensures toggling `.dark` or `data-theme="dark"` switches cleanly to Forest Technical Dark (`#062314` / `#f0fdf4` / `#4dea9c`).

---

## 3. Full Typography Scale & Tailwind Recipes

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Line Height | Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `Geist Mono` | `26px` → `38px` → `46px` | `450` | `-0.02em` / `1.3` | `font-mono text-[26px] sm:text-[38px] lg:text-[46px] font-[450] tracking-[-0.02em] leading-[1.3]` |
| **Section H2** | `Geist Mono` | `30px` → `42px` | `520` | `-0.025em` / `1.2` | `font-mono text-[30px] sm:text-[42px] font-medium tracking-tight leading-[1.2] text-[#062314]` |
| **App Page H1** | `Geist Mono` | `22px` → `28px` | `520` | `-0.02em` / `1.25` | `font-mono text-[22px] sm:text-[28px] font-medium tracking-tight text-[#062314]` |
| **Card / Panel H3** | `Geist` | `16px` → `19px` | `500` | `-0.01em` / `1.35` | `text-[17px] font-medium leading-snug text-[#062314]` |
| **Eyebrow Chip** | `Geist Mono` | `11px` → `12px` | `500` | `0em` / `1.3` | `inline-block bg-[#062314]/[0.05] px-2.5 py-1 font-mono text-xs text-[#062314]/70` |
| **Body Lead** | `Geist` | `15px` → `16px` | `400` | `0em` / `1.65` | `text-[15.5px] leading-relaxed text-[#062314]/75` |
| **Body Compact** | `Geist` | `13.5px` → `14.5px` | `400` | `0em` / `1.55` | `text-[14px] leading-relaxed text-[#062314]/65` |
| **KPI Metric** | `Geist Mono` | `24px` → `34px` | `500` | `-0.04em` / `1.15` | `font-mono text-[28px] sm:text-[32px] font-medium tabular-nums tracking-tight text-[#062314]` |
| **Table Cell / ID** | `Geist Mono` | `12px` | `450` | `0em` / `1.4` | `font-mono text-xs tabular-nums text-[#062314]` |
| **Micro Uppercase** | `Geist Mono` | `10px` → `11px` | `500` | `+0.10em` / `1.2` | `font-mono text-[10.5px] uppercase tracking-[0.10em] text-[#062314]/55` |

---

## 4. Layout, Grids & Layering Scale

- **Marketing Container**: `mx-auto max-w-[1156px] px-5 lg:px-8`
- **App / Header Container**: `mx-auto max-w-[1440px] px-5 lg:px-8`
- **Section Vertical Rhythm**: `py-20 lg:py-28` on white sections, separated by `<div className="mx-auto max-w-[1156px] px-5 lg:px-8"><div className="dashed-border-t" /></div>`.
- **Asymmetric Bento Top Grid (`.fgrid`)**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-[356px_1fr_1fr] lg:grid-rows-[340px_150px] gap-3` where card 1 spans 2 rows (`md:row-span-2`) and card 4 spans 2 columns (`md:col-span-2`).
- **Bento Bottom 3-Up Row (`.fgrid3`)**: `grid-cols-1 lg:grid-cols-3 lg:auto-rows-[340px] gap-3 mt-3`.
- **5×2 Logo Grid with `+` Crosshair Intersections**: `grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-dashed border-[#062314]/15`, each cell `border-r border-b border-dashed border-[#062314]/15` with `<span className="absolute -bottom-[7px] -right-[4px] font-mono text-[10px] text-[#118d4f]/50">+</span>`.
- **Z-Index Scale**:
  - `z-0` / `z-[1]`: Hero blurred gradient & noise/scanline canvas
  - `z-10`: Section foreground content
  - `z-30`: Sticky/fixed top navigation bar (`h-20`)
  - `z-40`: Announcement strip & floating bottom Ask AI bar
  - `z-50`: Modal dialogs, command palettes & toast notifications

---

## 5. Copy-Paste Component Primitive Recipes

### Buttons (All use `rounded-[2px]` or sharp `0px`)
- **Primary Ink**: `inline-flex items-center gap-2 rounded-[2px] bg-[#062314] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#0d4327] active:scale-[0.985] transition-all cursor-pointer`
- **Hero White**: `inline-flex items-center gap-2 rounded-[2px] bg-white px-5 py-2.5 text-[14.5px] font-medium text-[#062314] shadow-sm hover:bg-[#eef4f0] transition-colors cursor-pointer`
- **Hero Frosted Ghost**: `inline-flex items-center gap-2 rounded-[2px] bg-white/25 px-5 py-2.5 text-[14.5px] font-medium text-white backdrop-blur-sm hover:bg-white/35 transition-colors cursor-pointer`
- **Light Ghost**: `rounded-[2px] bg-[#062314]/[0.06] px-4 py-2 text-sm font-medium text-[#062314] hover:bg-[#062314]/[0.11] transition-colors cursor-pointer`
- **Dashed Outline**: `dashed-box bg-white px-4 py-2 text-sm font-medium text-[#062314] hover:border-[#118d4f] hover:text-[#118d4f] transition-colors cursor-pointer`
- **Destructive Witness**: `rounded-[2px] bg-[#b3402a] px-4 py-2 text-sm font-medium text-white hover:bg-[#963422] transition-colors cursor-pointer`

### Signature Surface Framing
- **Dashed Card**: `dashed-box bg-white p-6`
- **Elevated Active Panel**: `corner-brackets-green bg-[#1be480]/[0.06] p-6`
- **Wireframe Stage**: `corner-brackets-ink bg-white p-4`
- **Inline Code Chip**: `bg-[#062314]/[0.05] px-1.5 py-0.5 font-mono text-[12.5px] text-[#062314]`
- **Dark Code / Terminal Block**: `bg-[#062314] p-4 font-mono text-xs leading-relaxed text-white/90`

---

## 6. Hard Anti-Vibecode Guardrails

- **NEVER** use `rounded-lg`, `rounded-xl`, `rounded-2xl`, or `rounded-full` on rectangular cards, buttons, or inputs (only status indicator dots `h-2 w-2 rounded-full` may be circular).
- **NEVER** use heavy drop shadows (`shadow-lg`, `shadow-xl`) on static page cards; elevation is communicated via **dashed borders**, **mint surface tints**, and **L-shaped corner brackets**. (Reserve `shadow-2xl` strictly for overlays/modals/command palettes.)
- **NEVER** place white text over `#1be480` or `#4dea9c`; always pair mint highlights with `#062314` ink.
- **NEVER** omit monospace alignment (`font-mono tabular-nums`) on numbers, counts, IDs, dates, or KPI figures.
