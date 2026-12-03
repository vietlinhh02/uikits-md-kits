# ASSETS.md — Kiosk — Commerce Platform Icons & Media (v2.1.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Product Merch & Studio Checkout Cards** | Real local `<img>` from `public/generated/` or live interactive checkout DOM | Empty gray boxes, `placeholder.com`, `picsum.photos` |
| **Wallet & Payment Logos** | Multi-path official `<svg>` icons (`Google`, `Apple`, cards) | Single plain characters |
| **Merchant Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`Storefront`, `Package`, `Truck`, `CreditCard`, `Tag`) | Raw ASCII glyphs |
| **GMV & Conversion Sparklines** | `<Sparkline />` SVG + `tabular-nums` stat tiles | Static shapes |

---

## 1. Visual Asset Rules
1. **Obsidian Studio Mood**: Merchandise photos and hardware POS terminals sit in moody `#02090a`/`#061a1c` environments lit with subtle `#5fd5b6` mint rim reflections.
2. **Checkout Clarity**: Light checkout previews sit on pure `#ffffff` cards with crisp hairline borders.

## 2. Brand-Locked `image-gen` Prompts

### A. Matte Black POS Payment Terminal (16:9)
> "Minimalist matte obsidian hardware payment terminal displaying crisp geometric mint #5fd5b6 checkmark resting on deep #061a1c slate counter with soft emerald ambient light, high-craft studio product shot, zero text."

### B. Sculpted Espresso Leather Tote Bag (4:3)
> "Architectural minimal dark espresso leather tote bag photographed against #f4f4f5 soft neutral studio paper, clean soft natural shadow, editorial commerce lookbook style, zero text."

### C. Global Fulfillment Hologram Prism (1:1)
> "Minimalist dark glass prism cube illuminating crisp #95bf47 lime and #5fd5b6 mint parcel routing arcs on deep #02090a pitch background, studio macro photography, zero text."
