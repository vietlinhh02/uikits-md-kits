# ASSETS.md — Arcade — Creator Commerce Icons & Media (v2.1.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Digital Product Thumbnails & Mascots** | Real local `<img>` from `public/generated/` or crisp neo-brutalist color-blocked SVG illustrations | Empty gray boxes, `placeholder.com`, `picsum.photos` |
| **Payment & Auth Provider Marks** | Multi-path official `<svg>` icons (`Google`, `GitHub`, cards) | Plain single text characters |
| **UI Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`ShoppingBag`, `Star`, `CurrencyDollar`, `Bank`) | Raw ASCII glyphs |
| **Sales & Earnings Sparklines** | `<Sparkline />` SVG + `tabular-nums` ledger tables | Static boxes |

---

## 1. Visual Asset Rules
1. **Color-Blocked Comic Tactility**: Product illustrations pair thick `2px` black ink outlines with solid flat fills (`#ff90e8`, `#ffc900`, `#f1f333`, `#23a094`) over `#f4f4f0` paper.
2. **Creator Avatars**: Deterministic DiceBear SVGs on bright solid fills.

## 2. Brand-Locked `image-gen` Prompts

### A. Bold Creator Coin Stack Illustration (1:1)
> "Minimalist risograph editorial illustration of chunky 3D matte coins and a glossy #ff90e8 pink floppy disk overlapping a #ffc900 yellow burst with bold #000000 ink outlines on #f4f4f0 warm paper, zero text."

### B. Digital Product Box Isometric Trio (16:9)
> "Isometric graphic art of colorful flat-shaded digital software boxes in #ff90e8 bubblegum pink, #f1f333 acid neon yellow, and #23a094 teal with hard 2px black outlines and crisp offset shadows on pure white, zero text."

### C. Indie Studio Envelope Seal (4:3)
> "Pop-art flat vector print of an open cream paper parcel releasing sparkles and #ffc900 stars with bold black contour ink lines on #ffffff paper, zero text."
