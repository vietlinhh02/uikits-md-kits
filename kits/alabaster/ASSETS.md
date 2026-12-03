# ASSETS.md — Alabaster Editorial Ink & Paper Visual Protocol

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Editorial Hero / Studio Photo / Illustration / Avatar** | Real local `<img>` from `public/media/` or `public/generated/`, or auto-invoke `image-generator` first | Empty gray boxes, CSS gradient rectangles pretending to be photos, `placeholder.com` |
| **OAuth / Platform logo (Google, Apple, GitHub)** | Crisp official multi-path `<svg>` mark or verified logo PNG | Single plain text characters (`"G"`, `"A"`, `"✳"`) or raw monochrome emojis |
| **UI controls (`14px`–`24px`)** | `@phosphor-icons/react` icons (`weight="regular"`) in `#141413` / `#d97757` | ASCII glyphs or unstyled unicode icons |
| **Artifact previews & document illustrations** | Interactive HTML/SVG artifacts or real generated paper spot illustrations | Blank placeholder containers |

---

## 1. Visual Hierarchy
1. **UI Chrome & Icons**: Use `@phosphor-icons/react` (`weight="regular"`) in `#141413` charcoal and `#5e5d59` muted stone, accented sparingly with `#d97757` terracotta.
2. **Organic Line Art**: Use crisp warm ink flourishes or muted watercolor-toned surface cards (`#f0eee6`) for empty states and floating task tiles.
3. **Editorial Photography / Gouache Renders (`image-gen`)**: Generate warm, tactile compositions grounded in `#faf9f5` paper tones—zero cold neon or sterile white studio cutouts.

## 2. Brand-Locked `image-gen` Prompts

### A. Editorial Hero Studio Composition (4:5 or 16:9)
> "Warm analog editorial photograph of an architect or writer working quietly beside pinned paper notes, fountain pens, and research books in soft overcast studio daylight, muted sage (#7d867e), warm cream (#faf9f5), and subtle terracotta (#d97757) accents, natural film grain, zero text overlay."

### B. Mid-Century Ink & Gouache Spot Illustration (1:1)
> "Minimalist hand-inked botanical prism and open notebook line drawing in warm charcoal ink (#141413) with soft dusty blue (#6a9bcc) and terracotta (#d97757) gouache wash on textured #f0eee6 parchment paper, zero text."

### C. Quiet Empty Thread Illustration (1:1)
> "Fine-line minimalist ink sketch of layered paper folios and a calm geometric horizon on warm alabaster paper (#faf9f5), subtle #d97757 focal dot, zero text."
