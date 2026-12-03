# DESIGN.md — Chrono — Scheduling & Booking (v2.1.0)

A four-page audit (`/`, `/features/app-store`, `/pricing`, `/customers`) observed `#ffffff` / `#f3f4f6` surfaces, `#fbfaf7` warm booking/story paper, `#242424` contrast bands on pricing, and a `prefers-color-scheme: dark` shift to `#0f0f0f`. Headline scale measured `80px` / `700` at 1440px (`42px` on 390px mobile, `72px` on app store, `56px` on pricing/customers); `Inter` serves as the open display substitute. Use original copy and artwork.

Crisp architectural scheduling interface pairing `#ffffff` / `#f3f4f6` surfaces and warm `#fbfaf7` booking backdrops with `700`-weight tight-tracked typography, `#242424` high-contrast pricing containers, `inset 0 1px 0 0 rgba(255,255,255,0.16)` button bevels, and 3-pane slot selection.

---

## 1. Complete Color Token Matrix & Light/Dark Pairings

| Token | Light Mode (Default) | Dark Mode (`.dark`) | Role & Approved Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#ffffff` | `#111111` | Primary marketing canvas & form base |
| `--surface` | `#f3f4f6` | `#1c1c1c` | Toolbars, footers, & panel headers |
| `--cr-surface-warm` | `#fbfaf7` | `#18181b` | 3-pane booking widget backdrop |
| `--cr-pricing-contrast` | `#242424` | `#141416` | High-contrast dark pricing showcase band |
| `--foreground` | `#242424` (`#111111` strong) | `#f5f5f5` | Bold headlines, calendar headers, slot labels (`15.2:1` AAA) |
| `--muted-foreground` | `#676b75` / `#5f6570` | `#a1a1aa` | Weekday columns, duration hints, unavailable labels |
| `--primary` / `--accent` | `#18181b` | `#f5f5f5` | Primary booking CTAs, selected date pill, focus rings |
| `--highlight` | `#22c55e` | `#22c55e` | `"Booked"` status dots, active schedule badges, sparklines |
| `--destructive` | `#ef4444` | `#f87171` | Conflict warnings, inline validation errors, clock second hand |
| `--border` | `rgba(36,36,36,0.12)` | `rgba(245,245,245,0.14)` | Split-pane vertical rules (`divide-x`) & card hairlines |

---

## 2. Structural Geometry & Radii Grammar

- **Empirically Observed Radii**:
  - Slot Pills & Primary Buttons: `8px`–`10px`
  - Booking Cards & Micro Widgets: `12px`–`14px`
  - Hero / Showcase Containers: `22px`–`28px`
  - Status & Toggle Switches: `9999px`
- **Button Top Bevel**: `box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.16)` over `#18181b` surfaces.

---

## 3. Typography Scale (`Inter` Bold Display + `JetBrains Mono`)

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Display H1** | `Inter` | `38px` → `64px` → `80px` | `700` | `text-4xl sm:text-[64px] font-bold tracking-[-0.03em] leading-[1.14]` |
| **App Store H1** | `Inter` | `32px` → `72px` | `700` | `text-3xl sm:text-6xl font-bold tracking-[-0.025em]` |
| **Section H2** | `Inter` | `28px` → `56px` | `700` | `text-3xl sm:text-[56px] font-bold tracking-[-0.02em] leading-[1.1]` |
| **Widget Title** | `Inter` | `18px` → `20px` | `700` | `text-lg font-bold tracking-tight` |
| **Body Prose** | `Inter` | `14px` → `16px` | `400` | `text-sm sm:text-base leading-relaxed` |
| **Time Slots & Clocks** | `JetBrains Mono` | `11px` → `13px` | `600` | `font-mono text-xs font-semibold tabular-nums` |

---

## 4. Card Archetypes & WCAG Contrast

- **3-Pane Booking Picker (`templates/BookingSlotPicker.tsx`)**: Event summary rail + monthly date grid + `12h`/`24h` interactive slot selector.
- **Working Hours Editor (`templates/AvailabilityScheduleEditor.tsx`)**: Per-day switch toggles, select ranges, timezone selector, and `"Copy Mon to M–F"`.
- **Contrast Verified**: `#242424` on `#ffffff` (**15.2:1 AAA**), `#ffffff` on `#18181b` (**17.7:1 AAA**).
