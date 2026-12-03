# ASSETS.md — Blitz — Browser Game Portal Icons & Media (v2.1.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Game Cover Key Art (`16:9` / Squircle)** | Real local `<img>` from `/previews/blitz/` or bespoke stylized WebP renders | Empty gray boxes, `placeholder.com`, `picsum.photos` |
| **Genre & HUD Icons (`14px`–`24px`)** | `@phosphor-icons/react` (`GameController`, `Trophy`, `UsersThree`, `Fire`, `Play`) | Raw ASCII glyphs |
| **Telemetry & Concurrent Players** | `<Sparkline />` SVG + `tabular-nums` lobby counts | Unlabelled lines |

---

## 1. Visual Asset Rules
1. **High-Saturation Pop on `#0f1117`**: Key art uses dynamic diagonal composition, crisp neon rim lights (`#00e5ff`, `#c7ff5b`, `#6842ff`), and zero cluttering baked-in title text inside images when overlay captions exist.
2. **Default Icons**: Use `@phosphor-icons/react` (`weight="fill"` on live badges, play icons, and HUD indicators).

## 2. Brand-Locked `image-gen` Prompts

### A. Neon Drift Racer Key Art (16:9)
> "Stylized low-poly arcade futuristic hypercar drifting along a midnight #0f1117 cyber circuit under #00e5ff electric cyan and #c7ff5b lime speed light trails, dynamic motion angle, vibrant arcade key art, zero text."

### B. Isometric Hexa Arena Fortress (4:3)
> "Bold stylized 3D game key art of a glowing floating hexagonal arena fortress lit by #6842ff ultraviolet shields and #f43f5e magenta energy cores against deep midnight space, crisp game thumbnail style, zero text."

### C. Neon Holographic Gamepad Emblem (1:1)
> "Tactile glossy obsidian mechanical arcade controller icon glowing with #c7ff5b lime trigger buttons and #00e5ff cyan D-pad edge lighting centered on #17191f dark backdrop, zero text."
