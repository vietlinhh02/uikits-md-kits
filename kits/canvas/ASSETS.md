# ASSETS.md — Canvas — Multiplayer Studio Icons & Media (v2.1.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Artboard Illustrations & Hero Thumbnails** | Real local `<img>` from `public/generated/` or live bounded DOM artboard compositions | Empty gray boxes, `placeholder.com`, `picsum.photos` |
| **Team OAuth Marks** | Official multi-path `<svg>` logos (`Google`, `GitHub`, `SSO`) | Single-letter placeholders |
| **Vector Tool Chrome (`14px`–`20px`)** | `@phosphor-icons/react` (`Cursor`, `FrameCorners`, `PenNib`, `Sliders`) | ASCII arrows/symbols |
| **Design Library Usage Charts** | `<Sparkline />` SVG + `tabular-nums` component counts | Static boxes |

---

## 1. Visual Asset Rules
1. **Live Interactive DOM Artboards**: Prefer real HTML/CSS/SVG UI miniature artboards (`16px` corners, `#0d99ff`/`#a259ff`/`#14ae5c`/`#f24e1e` palette chips) inside gallery grids instead of low-res screenshots.
2. **Multiplayer Avatars**: Use deterministic DiceBear SVG avatars for active collaborator pills.

## 2. Brand-Locked `image-gen` Prompts

### A. Floating Staggered UI Artboard Stack (16:9)
> "Five translucent frosted minimalist UI design frames floating gently above a crisp #ffffff studio plane lit by soft #4d49fc violet and #e4ff97 lime ambient mesh bounce light, ultra clean Swiss product design render, zero text."

### B. Vector Bezier Pen Craft Macro (4:3)
> "Minimalist matte white vector path spline with #0d99ff electric blue square anchor nodes and #a259ff violet tangent handles hovering over a crisp subtle grid canvas, studio lighting, zero text."

### C. Design Token Cube Prism (1:1)
> "Translucent glass square tile refracting #0d99ff blue, #a259ff purple, and #14ae5c emerald geometric planes inside a clean #1e1e1e dark studio frame, zero text."
