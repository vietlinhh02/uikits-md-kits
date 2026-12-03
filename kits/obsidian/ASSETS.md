# ASSETS.md — Obsidian Autonomous Visual & Icon Protocol

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hero / Product / Stage Render / Avatar** | Real local `<img>` from `public/media/` or `public/generated/`, or auto-invoke `image-generator` first | Empty gray boxes, CSS gradient rectangles pretending to be photos, `placeholder.com` |
| **OAuth / Partner / Platform logo (Google, Apple, GitHub)** | Crisp official multi-path `<svg>` mark or verified logo PNG | Single plain text characters (`"G"`, `"A"`, `"✳"`) or raw monochrome emojis |
| **UI controls (`14px`–`24px`)** | `@phosphor-icons/react` icons (`weight="regular"`) in `#8a8f98` / `#f7f8f8` | ASCII glyphs or unstyled unicode icons |
| **3-Pane App Shells & Command Panels** | Interactive React/CSS panels backed by real workspace imagery where needed | Unstyled static placeholder rectangles |

---

## 1. Visual Acquisition Hierarchy (Run in Order)
1. **Local Repo Assets**: Check `public/` and reuse existing icons/screenshots first.
2. **UI Chrome & Glyphs**: Use `@phosphor-icons/react` with `weight="regular"` in `#8a8f98` / `#f7f8f8` with status accents (`#f2c94c`, `#5e6ad2`, `#4cb782`).
3. **Pure CSS Surface Depth**: Render 3-pane mockups and moonlit hairlines cleanly in JSX/CSS instead of static fake PNGs.
4. **AI Artwork Generation**: When custom product stage renders or empty-state artwork are needed, invoke `image-gen` using the prompts below. Never insert external placeholder URLs.

## 2. Brand-Locked `image-gen` Prompts

### A. Spatial Hardware & Glass Frame (16:9)
> "Minimalist ultra-sharp 3D dark smoked-glass planes hovering over pure #08090a obsidian void, subtle 1px silver moonlit edge reflections (#f7f8f8), soft #5e6ad2 indigo focal glint on a single edge, Swiss industrial product render, zero text."

### B. Cycle Analytics Backdrop (4:3)
> "Isometric dark graphite (#0f1011) concentric dial rings with a sharp hairline silver and #828fff progress arc under low-key directional studio light, zero text labels."

### C. Sync Engine Constellation (16:9)
> "Dark obsidian (#08090a) architectural grid connected by razor-thin white and #5e6ad2 data filaments in orthogonal perspective, high-contrast minimalist aesthetic, no text."

### D. Inbox Zero / Empty State (1:1)
> "Single minimalist silver wireframe prism resting calmly on a flat #0f1011 obsidian grid with soft diffused rim light, zero text."
