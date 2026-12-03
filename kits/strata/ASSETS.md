# ASSETS.md — Strata — Database Studio Icons & Media (v2.1.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Database Vector / Edge Architecture Visual** | Real local `<img>` from `public/generated/` or crisp SVG topology diagram | Empty gray boxes, `placeholder.com`, `picsum.photos` |
| **OAuth & CLI Provider Marks** | Official multi-path `<svg>` logos (`BrandIcons.tsx`) | Single-letter placeholders |
| **Studio Icons (`14px`–`24px`)** | `@phosphor-icons/react` (`Database`, `ShieldCheck`, `TerminalWindow`, `Function`) | Raw ASCII glyphs |
| **Query & Pool Metrics** | `<Sparkline />` SVG + `tabular-nums` stat tiles | Unlabeled shapes |

---

## 1. Visual Asset Rules
1. **Default Icons**: Use `@phosphor-icons/react` (`weight="regular"` / `weight="fill"`).
2. **Surface Integration**: Dark isometric hardware/node renders sit on `#121212` / `#1c1c1c` with `#3ecf8e` emerald light connectors; light architecture diagrams use `#fcfcfc` + subtle dot-grids.

## 2. Brand-Locked `image-gen` Prompts

### A. Distributed Postgres Branching Tree (16:9)
> "Minimalist isometric obsidian dark glass database blocks (#1c1c1c) connected by luminous #3ecf8e emerald data replication lines on a deep #121212 matte background, architectural precision, zero text."

### B. Edge Worker Cold-Start Node Lattice (4:3)
> "Clean technical architectural diagram of translucent emerald #3ecf8e and slate #525252 geometric prisms hovering above a crisp #fcfcfc light grid surface, soft ambient occlusion, zero text."

### C. Row Level Security Vault Shield (1:1)
> "Machined dark carbon hexagonal shield with an inner glowing #3ecf8e emerald keyway resting inside an inset hairline #1c1c1c recess, Swiss devtools style, zero text."
