# DESIGN.md — Blitz — Browser Game Portal Design System (v2.1.0)

Modern browser arcade portal combining a midnight OLED canvas (`#0f1117` / `#17191f` / `#1c2233`) with translucent glass tiles (`rgba(255,255,255,0.07)`), `285deg` directional cover gradients, `#c7ff5b` acid lime + `#6842ff` electric violet + `#00e5ff` cyan accents, `16px` squircle cards, and tactile 3D Play buttons.

---

## 1. Complete Color Token Matrix & Dark/Light Pairings

| Token | Dark Arcade (Default) | Light Mode (`[data-theme="light"]`) | Role & Approved Usage |
| :--- | :--- | :--- | :--- |
| `--background` | `#0f1117` | `#f8fafc` | Primary OLED slate-charcoal portal canvas |
| `--surface` / `--card` | `#17191f` | `#ffffff` | Collapsible category rail, lobby drawers, & tile footers |
| `--surface-2` | `#1c2233` | `#eef2ff` | Search bars, XP badges, & active sidebar items |
| `--foreground` | `#f8fafc` | `#0f172a` | High-legibility game titles & HUD headers (`17.6:1` AAA) |
| `--muted-foreground` | `#94a3b8` | `#475569` | Player counts, genre subtitles, & latency metadata |
| `--primary` / `--accent` | `#00e5ff` (`#0f1117` ink) | `#0284c7` (`#ffffff` ink) | Cyan 3D secondary triggers, active nav indicator, focus rings |
| `--highlight` | `#c7ff5b` (`#0f1a00` ink) | `#65a30d` (`#ffffff` ink) | Active filter pills, `READY` statuses, XP bar, ping dots |
| `--violet` | `#6842ff` (`#ffffff` ink) | `#6842ff` (`#ffffff` ink) | Signature 3D `PLAY INSTANTLY` / `READY UP` CTA fill |
| `--destructive` | `#ef4444` | `#dc2626` | Disconnect alerts, high ping (`> 120ms`), Action/.IO combat |
| `--border` | `rgba(248,250,252,0.1)` | `rgba(15,23,42,0.12)` | Subtle squircle outlines & lobby dividers |

---

## 2. Studio Gradients, Elevation & Radii Grammar

- **Empirically Audited `285deg` Cover Gradients**:
  - Racing Blue: `linear-gradient(285deg, #171d2e 20%, #154a6f 100%)`
  - Action Magenta: `linear-gradient(285deg, #171d2e 20%, #68294d 100%)`
  - Puzzle Teal: `linear-gradient(285deg, #171d2e 20%, #1f645c 100%)`
  - RPG Gold: `linear-gradient(285deg, #171d2e 20%, #58522c 100%)`
  - Arena Green: `linear-gradient(285deg, #171d2e 20%, #2e6136 100%)`
- **Deep Arcade Elevation**: `0 14px 40px rgba(0, 0, 0, 0.9)` (`--bz-shadow-deep`) & `0 10px 30px rgba(0, 0, 0, 0.7)` (`--bz-shadow-card`).
- **3D Tactile Button Depth**: `0 4px 0 #311b92` (violet) / `0 4px 0 #009eb3` (cyan), pressing `-3px` on `:active`.
- **Empirically Observed Radii**: `12px` 3D Play buttons · `16px` game squircles · `20px` modal sheets · `9999px` category & ping pills.

---

## 3. Typography Scale (`Space Grotesk` + `Inter` + `JetBrains Mono`)

| Role | Size (Mobile → Desktop) | Weight | Tracking | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Arcade Section H1** | `22px` → `30px` | `700` | `-0.02em` | Bold condensed display headers above carousels |
| **Game Tile Title** | `14px` → `16px` | `700` | `0em` | Bold scannable titles over dark cover gradients |
| **HUD Telemetry / Ping** | `10.5px` → `12px` | `700` | `0em` | Mandatory `font-mono tabular-nums` (`18ms`, `2,840`) |

---

## 4. Card Archetypes & WCAG Contrast

- **Game Discovery Grid (`templates/ArcadeGameTileGrid.tsx`)**: Genre filter pills, `285deg` squircle cards, live player tallies, and `PLAY INSTANTLY` 3D button.
- **Multiplayer Matchmaking Room (`templates/LobbyMatchmakingDrawer.tsx`)**: Room code copier, server ping pills, squad readiness roster, and 3D `READY UP` CTA.
- **Contrast Verified**: `#0f1a00` ink on `#c7ff5b` acid lime (**14.1:1 AAA**), `#ffffff` on `#6842ff` violet (**5.4:1 AA**).
