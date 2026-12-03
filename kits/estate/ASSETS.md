# ASSETS.md — Estate — Real Estate & Property Icons & Media (v2.1.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Listing Photos & Neighborhood Cards** | Real local `<img>` from `public/generated/` or architectural gradient swatches | Empty gray boxes, `placeholder.com`, `picsum.photos` |
| **Agent & Buyer Avatars** | Deterministic DiceBear SVGs (`https://api.dicebear.com/9.x/notionists/svg?seed=...`) | Single plain text characters |
| **Portal Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`HouseLine`, `Buildings`, `MapPin`, `Bed`, `Bathtub`, `Heart`, `Calculator`) | Raw ASCII glyphs |
| **Market Appreciation Sparklines** | `<Sparkline />` SVG + `tabular-nums` price readouts | Unlabeled static shapes |

---

## 1. Visual Asset Rules
1. **Warm Daylight Interior Art Direction**: Property thumbnails blend `#1e2340` slate evening twilight exteriors with crisp modern timber & glass interiors.
2. **Icons**: `@phosphor-icons/react` (`weight="fill"` for active coral hearts `#ff385c` and mint highlights `#00deb6`).

## 2. Brand-Locked `image-gen` Prompts

### A. Modern Architectural Timber & Glass Home at Dusk (16:9)
> "Architectural photography of a contemporary timber and glass townhouse during warm blue twilight hour matching #1e2340 deep slate sky and soft interior golden window light, crisp minimalist courtyard, zero text."

### B. Riverfront High-Ceiling Studio Interior (4:3)
> "Bright sunlit riverfront glass terrace apartment interior with oak parquet floors, clean minimalist cream sofa, and panoramic balcony railing over serene harbor water, magazine real-estate shot, zero text."

### C. Minimalist House Keychain & Neighborhood Pin Token (1:1)
> "Matte dark slate #1e2340 brass keychain resting beside a glowing #00deb6 mint architectural house pin over soft #f7f7f7 alabaster stone surface, studio macro, zero text."
