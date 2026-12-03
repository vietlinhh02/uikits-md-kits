# ASSETS.md — Monolith Monochrome Architectural Visual Protocol

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **3D Hero Prism / Architecture Render / Avatar** | Real local `<img>` from `public/media/` or `public/generated/`, or auto-invoke `image-generator` first | Empty gray boxes, CSS triangles pretending to be 3D studio renders, `placeholder.com` |
| **OAuth / Partner Marks (GitHub, Neutral Partners)** | Crisp official multi-path `<svg>` mark or verified logo PNG | Single plain text characters (`"G"`, `"M"`) or raw monochrome emojis |
| **UI controls (`14px`–`24px`)** | `@phosphor-icons/react` icons (`weight="regular"`) in `#171717` / `#666666` | ASCII glyphs (`->`, `*`) or unstyled unicode icons |
| **Network Latency Maps & Log Streams** | Interactive SVG/React grids or verified product captures | Unstyled static placeholder boxes |

---

## 1. Visual Acquisition Hierarchy
1. Check `public/media/` and `public/generated/` first (e.g., `/media/vercel-prism-grid.webp`).
2. Use crisp typographic wordmarks (`Monolith`) for brand headers, and `GitHubIcon` / `GoogleIcon` strictly for OAuth provider controls.
3. For missing studio renders or editorial illustrations, invoke `image-generator` immediately using the brand-locked prompts below.

---

## 2. Brand-Locked `image-gen` Prompts

### A. Floating Black Prism Centerpiece (16:9)
> "Minimalist 16:9 neutral monochrome studio 3D render of a razor-sharp matte obsidian pure-black triangular pyramid prism hovering above a stark off-white (#fafafa) architectural surface with a subtle soft ambient shadow beneath, generous white negative space, fine architectural grain, zero text."

### B. Global Edge Compute Topology (16:9)
> "Stark black (#171717) and off-white (#fafafa) minimalist isometric architectural globe mesh with razor-thin #0070f3 blue and #50e3c2 cyan edge signal lines connecting clean wireframe cubes, Swiss industrial graphic design, zero text."

### C. Empty Deployments Stage (1:1)
> "Minimalist monochrome line-art isometric server rack outline in sharp #171717 hairline strokes on pure #ffffff studio canvas, single subtle #0070f3 indicator dot, generous whitespace, zero text."
