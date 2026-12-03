# ASSETS.md — Canopy Autonomous Media & Asset Protocol (v1.1.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hero / Product / Editorial / Avatar visual** | Real local `<img>` from `public/media/` or `public/generated/`, or auto-invoke `image-generator` first | Empty gray boxes, CSS gradient rectangles pretending to be photos, `placeholder.com` |
| **OAuth / Partner / Platform logo (Google, Apple, GitHub)** | Crisp official multi-path `<svg>` mark or verified logo PNG | Single plain text characters (`"G"`, `"A"`, `"✳"`) or raw monochrome emojis |
| **UI controls (`12px`–`24px`)** | `@phosphor-icons/react` icons (`weight="regular"`) in palette tokens | ASCII glyphs (`->`, `x`) or unstyled unicode icons |
| **Technical wireframes / data curves** | Procedural `<canvas>` (`WireframeCanvas.tsx`), crisp inline SVGs, or verified captures | Blank bordered placeholder divs |

---

## 1. 5-Tier Asset Resolution Decision Tree

1. **Check Local Workspace Assets (`public/`)**: Always inspect `public/assets/`, `public/logos/`, `public/images/`, and `public/generated/` first to reuse existing verified assets.
2. **UI Icons (`12px`–`24px`)**: Use `@phosphor-icons/react` exclusively with `weight="regular"` in `#062314`, `#118d4f`, `#b3402a`, or `white` (on dark `#062314` surfaces).
3. **Technical Topologies, Diagrams & Feature Spot Illustrations**:
   - Use procedural HTML5 `<canvas>` 3D dashed wireframes via `templates/WireframeCanvas.tsx` (`prism`, `hyperboloid`, `torus`, `sphere`, `helix`, `saddle`).
   - Or author crisp inline SVGs using `stroke="#062314"` / `stroke="#118d4f"` and `strokeDasharray="3 3"`.
4. **Partner / Light-on-Dark Logo Correction**:
   - Monochrome dark SVGs inside `#062314` dark bands (like footer social icons): apply `brightness-0 invert`.
   - White-on-transparent PNGs placed on `#ffffff` cards: apply `invert` so they render crisp `#000000`/`#062314`.
   - White SVG badges meant for light table headers (like `col-canopy.svg`): place inside a `rounded-[5px] bg-[#118d4f] p-1.5` badge container.
5. **Bespoke Raster Illustrations (Blog Covers, Product Visuals, Avatars, OG Cards)**:
   - Whenever a section requires raster imagery that does not exist in `public/`, **automatically invoke your image-generation skill/subagent** (`image-generator` or image-gen MCP tool) using the **Canopy Brand-Locked Prompt Templates** below.
   - Save generated PNG/WebP files inside `public/generated/<slug>.png` and verify `complete === true && naturalWidth > 0`.

---

## 2. Six Ready-to-Use Image-Generation Prompt Templates

Always preserve this shared style anchor and strictly prohibit purple/pink cyber-slop, watermarks, or garbled text:

> **Shared Style Anchor**: `Minimalist Swiss Forest Technical graphic design. Strictly constrained palette: crisp pure white (#ffffff) or deep forest green (#062314) background with emerald (#118d4f) and luminous mint (#4dea9c) highlights. Fine editorial film grain, razor-sharp geometric edges, generous negative space, no purple, no neon pink, no watermarks, no illegible gibberish text.`

### Template 1 — Blog / Changelog Cover (`16:9` → `public/generated/blog-<slug>.png`)
```text
Editorial technical cover illustration of {TOPIC_VISUAL}, ascending stepped halftone dot matrix and dashed emerald connection vectors over a deep forest green (#062314) matte background with luminous mint (#4dea9c) gradient glow. Clean Swiss modernist layout, high contrast, no text overlays.
```

### Template 2 — Empty State Spot Illustration (`1:1` → `public/generated/empty-<name>.png`)
```text
Minimalist isometric technical illustration of {EMPTY_CONCEPT} drawn with crisp dark forest (#062314) and emerald (#118d4f) dashed wireframe lines on a pure white (#ffffff) studio background. Subtle mint (#4dea9c) focal node accent, flat architectural aesthetic, generous white margin.
```

### Template 3 — Dashboard / Feature Spotlight (`4:3` → `public/generated/feature-<name>.png`)
```text
Clean isometric diagram of {SYSTEM_CONCEPT} showing modular white architectural blocks connected by fine dashed emerald (#118d4f) signal paths over an off-white (#f6fbf8) canvas with subtle mint (#4dea9c) highlights. Precision engineering diagram aesthetic, no clutter.
```

### Template 4 — Hero Atmospheric Backdrop (`16:9` → `public/generated/hero-bg.png`)
```text
Abstract atmospheric gradient mesh transitioning smoothly from pure white at the top edge through luminous mint (#4dea9c) into deep forest emerald (#062314) at the bottom, overlaid with ultra-subtle fine analog noise grain and faint technical coordinate ticks. Calm, luminous, high-craft backdrop.
```

### Template 5 — Team / Agent Avatar Emblem (`1:1` → `public/generated/avatar-<name>.png`)
```text
Minimalist geometric brand emblem depicting {EMBLEM_MOTIF} in deep forest ink (#062314) and emerald (#118d4f) on a clean pale mint (#f6fbf8) square studio backdrop. Crisp Bauhaus-inspired vector-like silhouette, centered composition.
```

### Template 6 — OpenGraph Social Card (`1200x630` → `public/generated/og-card.png`)
```text
Clean architectural social preview graphic with deep forest green (#062314) left surface and luminous mint (#4dea9c) halftone geometric node graph sweeping across the right half. High contrast, zero baked-in small text, Swiss Forest Technical aesthetic.
```

---

## 3. Noise Texture Fallback
If `/assets/noise.webp` is not locally present in a new project, use the zero-asset inline SVG fractalNoise overlay defined in `tokens.css` (`.hero-grain-fallback`)—never leave an unreferenced `/assets/noise.webp` returning HTTP 404.

## 4. Image Performance & Core Web Vitals
- **Above-the-fold hero images**: Set `fetchPriority="high"` and explicit `width` / `height` (or aspect-ratio container).
- **Below-the-fold images**: Always set `loading="lazy"` and `decoding="async"` alongside explicit `width` / `height` (or aspect-ratio container) to prevent CLS.
