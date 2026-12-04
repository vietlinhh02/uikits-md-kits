# DESIGN.md — Tempo — Audio Studio Design System (v2.2.0)

## 1. Visual Thesis & Listening-Room Identity

**Tempo — Audio Studio** is an acoustic-first dark listening room and AI audio production system designed so UI chrome recedes into near-black velvet while cover art, live frequency spectra, and playback voltage carry focus.

- **Dark Mode (`:root`, `[data-theme="dark"]`, `.dark` — Default)**: Deep listening-room canvas (`#101012`) grounded inside a recessed `#09090b` rack frame, stepping upward through elevated studio decks (`#18181c`), raised popovers (`#1f1f25`), interactive hover states (`#24242b`), and active queue selection (`#2a2a32`). Text reads in crisp off-white (`#f5f5f7`) and calibrated neutral silver (`#a1a1aa`). Functional playback voltage arrives via `#1ed760` emerald—strictly reserved for play orbs, active equalizer bars, transport scrubbers, and primary pills, and ALWAYS paired with `#07140b` deep forest-obsidian ink (`9.82:1 AAA`).
- **Light Mode (`[data-theme="light"]`, `.light`)**: Engineered daylight mastering studio pairing `#f8f9fa` matte paper canvas with pure `#ffffff` elevated decks, `#ebeff2` hover highlights, `#111315` obsidian ink, `#525866` muted metadata, and calibrated `#128a3d` playback emerald (`#0f7533` hover & small-label emerald) so audio sessions remain legible in sunlit studios.
- **Tactile Pill-and-Deck Geometry**: Interactive triggers use pill geometry (`9999px`) and circular `50%` play orbs inspired by physical studio hardware, while album decks, stem mixers, and command palettes hold a consistent `0.75rem` (`12px`) corner radius with `1px` subtle top-rim catchlights (`inset 0 1px 0 rgba(255, 255, 255, 0.05)`) and dark atmospheric elevation shadows.
- **Compact High-Scan Typography**: `Plus Jakarta Sans` handles bold editorial release titles and compact studio navigation through clear weight contrast (`600`–`700` active labels vs `400` inactive metadata), while `JetBrains Mono` with `tabular-nums` locks timecodes, BPM, LUFS loudness, and bitrates into jitter-free columns.

---

## 2. Empirical Palette Matrix & WCAG 2.2 Contrast Verification

### Dark Mode Tokens (`:root`, `[data-theme="dark"]`, `.dark` — Default)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--tm-bg` | `#101012` | Primary listening-room canvas | `--foreground` `#f5f5f7` (**17.46:1 AAA**) |
| `--app-bg` | `--tm-app-bg` | `#09090b` | Recessed sidebar rack & deep backdrop | `--foreground` `#f5f5f7` (**18.50:1 AAA**) |
| `--surface` / `--card` | `--tm-surface` | `#18181c` | Elevated studio decks, album cards, queue container | `--foreground` `#f5f5f7` (**16.26:1 AAA**) |
| `--popover` / `--muted` | `--tm-surface-raised` | `#1f1f25` | Command dialog, meter bay, recessed chips | `--foreground` `#f5f5f7` (**14.90:1 AAA**) |
| `--secondary` | `--tm-surface-hover` | `#24242b` | Queue row & cover card hover state | `--foreground` `#f5f5f7` (**14.16:1 AAA**) |
| `--highlight` | `--tm-surface-active` | `#2a2a32` | Selected queue track & active pill toggle | `--foreground` `#f5f5f7` (**13.07:1 AAA**) |
| `--foreground` | `--tm-ink` | `#f5f5f7` | Track titles, release headings, active nav | On `#101012` (**17.46:1 AAA**), on `#18181c` (**16.26:1 AAA**) |
| `--muted-foreground` | `--tm-muted` | `#a1a1aa` | Artist names, BPM, LUFS, durations, inactive nav | On `#101012` (**7.42:1 AAA**), on `#18181c` (**6.91:1 AA**) |
| `--primary` / `--accent` | `--tm-emerald` | `#1ed760` | Play orb, primary CTA pill, active scrubber, focus ring | `--primary-foreground` `#07140b` (**9.82:1 AAA** — NEVER white ink); on `#101012` (**9.91:1 AAA**) |
| `--info` | `--tm-sky` | `#38bdf8` | Lossless stream badge, vocal stem bus, cloud sync | On `#18181c` (**8.26:1 AAA**) |
| `--warning` | `--tm-amber` | `#f59e0b` | Headroom peak alert, queued stem bounce | On `#18181c` (**8.24:1 AAA**) |
| `--destructive` | `--tm-coral` | `#f87171` | Clipping error, stream drop, destructive CTA | `--destructive-foreground` `#101012` (**6.87:1 AA**); on `#18181c` (**6.40:1 AA**) |
| `--favorite` | `--tm-rose` | `#fb7185` | Saved track heart & ambient album aura stop | On `#18181c` (**6.45:1 AA**) |
| `--chart-5` | `--tm-violet` | `#a78bfa` | AI stem synthesis channel & harmonic layer | On `#18181c` (**6.50:1 AA**) |
| `--border` | `--tm-border` | `rgba(245, 245, 247, 0.10)` | Structural `1px` hairline across decks & transport | Elevates to `--tm-border-strong` (`0.18`) on hover |

### Light Mode Tokens (`[data-theme="light"]`, `.light`)

| Semantic Token | Brand Alias | Hex / RGBA | Role | Verified WCAG 2.2 Pairing |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `--tm-bg` | `#f8f9fa` | Daylight acoustic studio canvas | `--foreground` `#111315` (**17.66:1 AAA**) |
| `--app-bg` | `--tm-app-bg` | `#f1f3f5` | Daylight sidebar rail & recessed console | `--foreground` `#111315` (**16.72:1 AAA**) |
| `--surface` / `--card` | `--tm-surface` | `#ffffff` | Elevated cards, queue table, dialogs | `--foreground` `#111315` (**18.62:1 AAA**) |
| `--secondary` | `--tm-surface-hover` | `#ebeff2` | Daylight row & card hover tint | `--foreground` `#111315` (**16.10:1 AAA**) |
| `--highlight` | `--tm-surface-active` | `#e2e7ec` | Daylight selected track row & active tab | `--foreground` `#111315` (**14.80:1 AAA**) |
| `--foreground` | `--tm-ink` | `#111315` | Primary daylight titles & active labels | On `#f8f9fa` (**17.66:1 AAA**), on `#ffffff` (**18.62:1 AAA**) |
| `--muted-foreground` | `--tm-muted` | `#525866` | Artist metadata, BPM, LUFS, durations | On `#f8f9fa` (**6.76:1 AA**), on `#ffffff` (**7.13:1 AAA**) |
| `--primary` / `--accent` | `--tm-emerald` | `#128a3d` | Primary play orbs, bold pill CTAs, scrubber fill | `--primary-foreground` `#ffffff` (**4.44:1** bold/icon UI, hovering `#0f7533` **5.81:1 AA**) |
| `--success` | `--tm-emerald-hover` | `#0f7533` | Small live/synced status text & check badges | On `#ffffff` (**5.81:1 AA**), on `#f8f9fa` (**5.51:1 AA**) |
| `--info` | `--tm-sky` | `#0369a1` | Lossless badge & vocal channel text | On `#ffffff` (**5.93:1 AA**) |
| `--warning` | `--tm-amber` | `#b45309` | Headroom peak & pending stem status | On `#ffffff` (**5.02:1 AA**) |
| `--destructive` | `--tm-coral` | `#dc2626` | Clipping error & destructive confirmation | `--destructive-foreground` `#ffffff` (**4.83:1 AA**) |
| `--chart-5` | `--tm-violet` | `#6d28d9` | AI synthesis channel & stem split marker | On `#ffffff` (**7.10:1 AAA**) |
| `--border` | `--tm-border` | `rgba(17, 19, 21, 0.11)` | Subtle daylight hairline | Crisp deck boundary without heavy gray boxes |

---

## 3. Typography Scale & Copy-Paste Recipes

Load `Plus Jakarta Sans` (`--font-sans`, `--font-display`) and `JetBrains Mono` (`--font-mono`) via `next/font/google`.

| Role | Font Family | Size (Mobile → Desktop) | Weight | Tracking / Leading | Copy-Paste Tailwind Recipe |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Release H1** | `Plus Jakarta Sans` | `36px` (`2.25rem`) → `56px` (`3.5rem`) → `68px` (`4.25rem`) | `700` | `-0.03em` / `1.04` | `font-sans text-[36px] sm:text-[52px] lg:text-[68px] font-bold tracking-[-0.03em] leading-[1.04] text-[var(--foreground)]` |
| **Section H2** | `Plus Jakarta Sans` | `24px` (`1.5rem`) → `34px` (`2.125rem`) | `700` | `-0.025em` / `1.16` | `font-sans text-[24px] sm:text-[34px] font-bold tracking-[-0.025em] leading-[1.16] text-[var(--foreground)]` |
| **Studio Deck H3** | `Plus Jakarta Sans` | `18px` (`1.125rem`) → `22px` (`1.375rem`) | `600` | `-0.015em` / `1.28` | `font-sans text-[18px] sm:text-[22px] font-semibold tracking-[-0.015em] leading-[1.28] text-[var(--foreground)]` |
| **Track / Card Title** | `Plus Jakarta Sans` | `14px` (`0.875rem`) → `16px` (`1rem`) | `600` | `-0.01em` / `1.35` | `font-sans text-[14px] sm:text-[15px] font-semibold tracking-[-0.01em] leading-[1.35] text-[var(--foreground)]` |
| **Body Lead** | `Plus Jakarta Sans` | `15px` (`0.9375rem`) → `17px` (`1.0625rem`) | `400` | `0em` / `1.55` | `text-[15px] sm:text-[17px] leading-[1.55] text-[var(--tm-ink-secondary)]` |
| **Queue Metadata** | `Plus Jakarta Sans` | `12px` (`0.75rem`) → `13px` (`0.8125rem`) | `400` | `0em` / `1.45` | `text-[12.5px] leading-[1.45] text-[var(--muted-foreground)]` |
| **Pill Button Label** | `Plus Jakarta Sans` | `12px` (`0.75rem`) → `13px` (`0.8125rem`) | `700` | `+0.04em` / `1.0` | `text-[12.5px] font-bold tracking-[0.04em] leading-none` |
| **KPI / LUFS Readout** | `JetBrains Mono` | `24px` (`1.5rem`) → `30px` (`1.875rem`) | `600` | `-0.025em` / `1.12` | `font-mono text-[24px] sm:text-[30px] font-semibold tabular-nums tracking-[-0.025em] text-[var(--foreground)]` |
| **Timecode / BPM** | `JetBrains Mono` | `11px` (`0.6875rem`) → `12px` (`0.75rem`) | `500` | `0em` / `1.35` | `font-mono text-[11.5px] font-medium tabular-nums text-[var(--muted-foreground)]` |
| **Channel Eyebrow** | `JetBrains Mono` | `10px` (`0.625rem`) → `11px` (`0.6875rem`) | `600` | `+0.09em` / `1.2` | `font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em]` |

---

## 4. Surface, Border, Radius & Shadow Grammar

### Spacing & Container Cadence
- **Base Grid Unit**: `4px` (`0.25rem`) with an `8px` (`0.5rem`) console spacing cadence.
- **Marketing Container**: `max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8` with `80px` (`5rem`) vertical section silence.
- **Listening-Room Shell**: Fixed `240px` left library sidebar (`hidden lg:flex`), fluid main listening deck (`max-w-[1440px]`), and sticky `72px` bottom transport bar (`z-30`).

### Radius Scale (`geometry: "rounded"`)
- **Queue Rows, Inputs & Stem Chips (`--radius-btn`)**: `0.5rem` (`8px`).
- **Studio Decks, Album Cards & Modals (`--radius`)**: `0.75rem` (`12px`).
- **Featured Release Stages & Waveform Bays**: `1rem` (`16px`).
- **Primary Buttons, Search Pills, Filter Chips & Play Orbs (`--radius-pill`)**: `9999px` (or `50%` circular play orbs).

### Shadow & Ambient Glow Formulas
| Level | Token | Dark Value | Light Value | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Deck Card** | `--tm-shadow-card` | `0 8px 24px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.05)` | `0 2px 10px rgba(17, 19, 21, 0.06), 0 1px 2px rgba(17, 19, 21, 0.04)` | Album cards, mixing panels, telemetry tiles |
| **Floating Dialog** | `--tm-shadow-dialog` | `0 16px 48px rgba(0, 0, 0, 0.64), inset 0 1px 0 rgba(255, 255, 255, 0.08)` | `0 16px 40px rgba(17, 19, 21, 0.14), 0 2px 8px rgba(17, 19, 21, 0.06)` | `⌘K` command palette, popovers, mobile drawers |
| **Play Orb Lift** | `--tm-shadow-orb` | `0 8px 24px rgba(30, 215, 96, 0.28)` | `0 8px 20px rgba(18, 138, 61, 0.22)` | Circular primary play/pause orbs |
| **Album Aura** | `--tm-glow-album` | `radial-gradient(70% 60% at 22% 18%, rgba(251, 113, 133, 0.14) 0%, rgba(30, 215, 96, 0.08) 46%, rgba(16, 16, 18, 0) 100%)` | Low-opacity daylight studio bloom | Behind featured release hero & active waveform header only |

---

## 5. Card Archetypes

1. **Album / Release Deck Card (`.tm-cover-card`)**: `12px` radius, `16px` padding, `1:1` square cover artwork frame (`8px` inner radius) with a bottom-right floating `44px` circular `.tm-play-orb` that springs up on hover/focus, bold single-line track title (`15px`), and muted artist/stem subtitle (`12.5px`).
2. **Waveform Stage Deck (`.tm-deck`)**: Recessed `--tm-surface-raised` canvas container holding live `<AudioWaveformCanvas />`, channel mode toggle pills (`Master`, `Vocals`, `Drums`, `Bass`), mono sample-rate readout (`48 kHz · 24-bit`), and transport play trigger.
3. **Track Queue List Panel**: Full-width table inside a `--surface` deck with search pill, genre/stem filter chips, active playing row wash (`var(--highlight)`), inline `.tm-eq-bar` triad, favorite heart button, and `tabular-nums` BPM / LUFS / duration cells.
4. **Audio Telemetry Metric Tile (`<AudioMetricCard />`)**: Compact `12px` card pairing uppercase mono eyebrow (`INTEGRATED LUFS`), bold mono metric (`-14.0 dB`), delta chip (`+0.2 dB`), and optional inline `<Sparkline />`.

---

## 6. Do & Don't Guardrails

### Do
- Keep listening-room chrome achromatic (`#101012`–`#2a2a32`) so cover artwork and frequency bars carry visual focus.
- Pair `#1ed760` strictly with `#07140b` (`--primary-foreground`) in dark mode for `9.82:1 AAA` legibility.
- Format all durations, BPM, sample rates, bit depths, and LUFS values in `JetBrains Mono` with `tabular-nums`.
- Use pill geometry (`9999px`) on buttons, search inputs, and filter chips, and `50%` circles on play orbs.

### Don't
- Never place white text over `#1ed760` emerald or flood entire page backgrounds with neon green.
- Never hardcode `#hex` values or dark-only utility classes (`bg-slate-900`, `text-white`) in TSX templates.
- Never use `rounded-3xl` bubbles, purple/indigo/fuchsia gradients, or square sharp-cornered play buttons.
- Never let a `<canvas>` equalizer keep animating when scrolled offscreen or when `prefers-reduced-motion: reduce` is active.
