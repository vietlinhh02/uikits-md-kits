# ASSETS.md — Chrono — Scheduling & Booking Icons & Media (v2.1.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Inline Hero Widget Micro-Graphics** | Crisp custom inline `<svg>` clock dial + DiceBear avatar cluster | Empty placeholder frames or pixelated raster clip-art |
| **Calendar Sync & Auth Logos** | Multi-path official `<svg>` icons (`GoogleIcon`, `GitHubIcon`) | Plain text letters (`"G"`) |
| **UI Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`CalendarCheck`, `Clock`, `VideoCamera`, `Globe`) | Raw ASCII glyphs |
| **Booking Throughput Charts** | `<Sparkline />` SVG + `tabular-nums` weekly counts | Static unlabelled boxes |

---

## 1. Visual Asset Rules
1. **Avatars**: Use deterministic DiceBear SVGs (`https://api.dicebear.com/9.x/notionists/svg?seed=...`) in overlapping avatar chips.
2. **Product Surface Palette**: Light aluminum paper (`#fbfaf7`), monochrome ink `#242424`, and emerald `#22c55e` booking indicators.

## 2. Brand-Locked `image-gen` Prompts

### A. Tactile Analog Timepiece Hero Pill (4:3)
> "Minimalist Dieter Rams inspired anodized silver desk dial clock with subtle warm cream #fbfaf7 face and single #ef4444 crimson second hand resting on crisp white tabletop, clean shadow, zero text."

### B. Distributed Timezone Arc Diagram (16:9)
> "Minimalist crisp white architectural map arc with sleek matte #18181b monochrome pins and subtle #22c55e emerald connection dots showing global calendar synchronization, zero text labels."

### C. Glass Conference Pill Cluster (1:1)
> "Clean frosted white tactile squircle pills with subtle 1px silver hairlines and #22c55e confirmation dot floating on #f3f4f6 neutral surface, zero text."
