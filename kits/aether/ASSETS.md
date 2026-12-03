# ASSETS.md — Aether Orbital Canvas & Visual Protocol

## Mandatory Visual Enforcement Rule

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Hero Radial Particle Backdrop** | Procedural HTML5 `<canvas>` via `templates/OrbitalParticleCanvas.tsx` | Generic blurred purple CSS gradient blobs (`from-indigo-500 to-pink-500`) |
| **Editorial Research Card Artwork** | Real local `<img>` or clean atmospheric radial SVG/canvas compositions | Empty gray boxes, `placeholder.com`, `picsum.photos`, `"Image here"` |
| **UI & Workspace Icons (`14px`–`24px`)** | `@phosphor-icons/react` (`weight="regular"`) + `AetherMark` geometric SVG | Raw emoji or single-letter text fallbacks |
| **Agent Conversation / Terminal Previews** | Interactive DOM components (`AgentSurfaceSwitcher.tsx`) | Low-res blurry static screenshots inside interactive tabs |

---

## 1. Brand-Locked Visual Generation Prompts (When Raster Art Is Needed)

### A. Atmospheric Frontier Hero Render (16:9)
> "Ultra-clean luminous off-white (#f8f9fc) and crisp optical white (#ffffff) studio atmosphere illuminated by a subtle concentric wave of cobalt blue (#3279f9) and soft sky-blue (#8ab4f8) micro-particles forming an ascending arc, generous negative space, architectural clarity, zero text."

### B. Frontier Model Orb / Research Breakthrough Card (4:3)
> "Deep luminous cobalt blue (#1a73e8 to #3279f9) atmospheric gradient field with a soft frosted translucent glass halo ring suspended in center and fine micro-dot noise texture, calm Swiss science lab aesthetic, zero text."

### C. Multimodal Audio / Voice Breakthrough Icon Tile (1:1)
> "Soft ice-blue (#e8f0fe) frosted square tile with a glowing translucent cobalt (#3279f9) sculpted waveform prism floating in clean studio light, smooth soft shadows, zero text."
