# ASSETS.md — Folio — Block Workspace Icons & Media (v2.1.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Editorial Spot Illustration / Feature Graphic** | Real local `<img>` from `public/generated/` or multi-layered vector scene | Empty gray boxes, `placeholder.com`, `picsum.photos`, raw text gradients |
| **Partner / OAuth Mark (Google, Apple, SSO)** | Clean multi-path inline `<svg>` | Single text letter (`"G"`) or emoji placeholders |
| **UI Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`FileText`, `Table`, `Sparkle`, `CheckSquare`, `Kanban`) | Raw ASCII glyphs (`▾`, `›`, `→`, `●`) |
| **Database & Workspace Charts** | `<Sparkline />` SVG + `tabular-nums` rollup tables | Unlabeled static shapes |

---

## 1. Visual Asset Acquisition Rules
1. **Default UI Icons**: Use `@phosphor-icons/react` exclusively (`weight="regular"` for actions, `weight="fill"` for badges and active stars/sparkles).
2. **Avatars**: Use clean deterministic DiceBear SVG URLs (`https://api.dicebear.com/9.x/notionists/svg?seed=...`) for collaborator presence pills.
3. **Contextual Illustrations**: Keep editorial graphics monochrome ink (`#191918`) with warm pastel spot washes (`#f2f9ff`, `#fff5ed`, `#fbebf4`) on crisp `#ffffff` paper.

## 2. Brand-Locked `image-gen` Prompts

### A. Warm Paper Block Workspace Scene (16:9)
> "Minimalist editorial ink-line desk diagram showing connected document blocks, subtle #2383e2 blue highlight cards, and #fff5ed warm paper sticky tags floating above a crisp #ffffff studio surface, tactile stationery precision, zero text."

### B. Knowledge Graph Semantic Network (4:3)
> "Clean architectural lattice of translucent white #f6f5f4 rounded page cards linked by fine charcoal ink connectors and soft #f2f9ff pastel nodes on pure white background, Swiss editorial minimalism, zero text labels."

### C. Collaborative Team Cursors Abstract (16:9)
> "Overhead isometric layered sheet paper compositions in #ffffff, #f6f5f4 warm stone, and subtle #fbebf4 blush pink highlight ribbons with whisper soft shadows, crisp studio light, zero text."
