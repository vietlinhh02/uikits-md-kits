# ASSETS.md — Ledger Fintech Visual & Illustration Protocol

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Product Photo / Hero Visual / Globe / Avatar** | Real local `<img>` from `public/media/` or `public/generated/`, or auto-invoke `image-generator` first | Empty gray boxes, CSS gradient rectangles pretending to be photos, `placeholder.com` |
| **OAuth / Wallet / Partner logo (Google, Apple, Link)** | Crisp official multi-path `<svg>` mark or verified logo PNG | Single plain text characters (`"G"`, `"L"`, `"A"`) or raw monochrome emojis |
| **UI controls (`14px`–`24px`)** | `@phosphor-icons/react` icons (`weight="regular"`) in `#0a2540` / `#635bff` | ASCII glyphs or unstyled unicode icons |
| **Charts & Financial Bento Cards** | Crisp interactive SVG/React charts (`tabular-nums`) or verified renders | Blank placeholder rectangles |

---

## 1. Asset Acquisition Priority
1. **UI Icons**: Crisp `@phosphor-icons/react` (`weight="regular"`) in `#0a2540` or `#635bff` framed inside `#f6f9fc` pills.
2. **Hero Silk Ribbons**: Build fluid orange-magenta-blurple-cyan gradients cleanly in CSS (`templates/MeshHeroBackdrop.tsx`) with subtle white feather masks under typography.
3. **Interactive Bento Devices & Charts**: Build checkout previews and usage bar graphs in native React/SVG so figures stay crisp and interactive (`tabular-nums`).
4. **Custom Brand Renders (`image-gen`)**: Use the prompts below when editorial fintech graphics are required.

## 2. Brand-Locked `image-gen` Prompts

### A. Global Payment Network Globe (16:9)
> "Minimalist deep navy (#0a2540) translucent glass globe with luminous cyan (#00d4ff) and blurple (#635bff) arc trajectories hovering above a clean #ffffff studio plane, soft purple-navy twilight shadow, Swiss fintech editorial render, zero text."

### B. Multi-Currency Billing Modules (4:3)
> "Isometric layered translucent acrylic cards in crisp white and #f6f9fc slate refracting #635bff violet and #ff7a59 warm amber edge light on clean white canvas, studio lighting, zero text labels."

### C. Fraud Radar Lattice (16:9)
> "Clean architectural mesh of #0a2540 navy nodes connected by glowing #00d66f emerald and #635bff blurple verification vectors on light #f6f9fc surface, zero text."
