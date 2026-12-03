# ASSETS.md — Beacon Optical Beam & Glass Visual Protocol

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Diagonal Crimson Beams / Desktop Wallpaper / Avatars** | Real local `<img>` from `public/media/` or `public/generated/`, or auto-invoke `image-generator` first | Empty gray boxes, blurry rainbow CSS blobs pretending to be stippled optical rays, `placeholder.com` |
| **Platform / OAuth Marks (Apple, Google, GitHub)** | Crisp official multi-path `<svg>` mark or verified logo PNG; use clean typography (`Beacon`) for brand headers | Single plain text characters (`"G"`, `"A"`) or raw emoji substitutes |
| **UI controls (`14px`–`24px`)** | `@phosphor-icons/react` icons (`weight="regular"`) in `#ffffff` / `#a1a1aa` / `#ff6363` | ASCII glyphs or unstyled unicode icons |
| **Keycaps & Inspector Panels** | Native `.rc-kbd` / `.rc-glass` components | Static non-interactive screenshots inside active apps |

---

## 1. Visual Acquisition Hierarchy
1. Check `public/media/` and `public/generated/` first (e.g., `/media/raycast-crimson-beams.webp`).
2. Use typographic brand headers (`Beacon`) and official OAuth icons (`AppleIcon`, `GoogleIcon`, `GitHubIcon`) across Pro login cards.
3. For missing wallpapers, store banners, or spot illustrations, invoke `image-generator` automatically with the templates below.

---

## 2. Brand-Locked `image-gen` Prompts

### A. Diagonal Crimson Beam Hero Wallpaper (16:9)
> "Ultra-dark pitch obsidian (#07080a) minimalist abstract wallpaper slashed diagonally by 3 sharp luminous crimson-coral (#ff6363 to #e51937) optical light shafts with stippled film grain and crisp dark edges with cool blue rim glints, centered dark negative space, zero text."

### B. Frosted Extension Store Icon Pack (1:1)
> "Dark obsidian (#111215) matte squircle app icon featuring a minimal geometric metallic coral (#ff6363) command prism illuminated from above with specular rim light, macOS Sequoia icon craft, zero text."

### C. Empty Search / Launcher Backdrop (16:9)
> "Minimalist dark obsidian (#07080a) blurred horizon lit by a whisper-thin crimson (#ff6363) horizontal light slit under fine analog grain, calm macOS utility aesthetic, zero text."
