# ASSETS.md — Relay — AI Chatbot & Support Icons & Media (v2.1.0)

## Mandatory Image Enforcement Rule (Non-Negotiable)

| UI Slot Type | Required Output (MUST) | Forbidden Fallback (BANNED) |
| :--- | :--- | :--- |
| **Customer & Support Agent Avatars** | Deterministic DiceBear SVGs (`https://api.dicebear.com/9.x/notionists/svg?seed=...`) | Blank gray circles or single initial letters |
| **AI Copilot Illustration Cards** | Real local `<img>` from `public/generated/` or crisp vector dialogue scenes | `placeholder.com`, `picsum.photos` |
| **Inbox & Bot Controls (`14px`–`24px`)** | `@phosphor-icons/react` (`Robot`, `ChatCircleDots`, `PaperPlaneTilt`, `BookOpen`) | Raw ASCII glyphs |
| **SLA & Deflection Sparklines** | `<Sparkline />` SVG + `tabular-nums` stat tiles | Unlabelled lines |

---

## 1. Visual Asset Rules
1. **Airy Sky & White Studio Lighting**: Editorial product scenes float over clean `#ffffff` / `.rl-sky-backdrop` (`#89ccf7 -> #c6e9fd`) with soft cobalt highlights (`#0d66e9`).
2. **Avatars**: Match each ticket contact (`Beth`, `Jane`, `Marcus`) with distinct seeded DiceBear avatars.

## 2. Brand-Locked `image-gen` Prompts

### A. Translucent Blue Chat Pill Sculpture (16:9)
> "Minimalist frosted glass speech bubble sculptures in #ffffff crystal and #0d66e9 electric cobalt blue hovering softly over an airy sky dot-grid backdrop, gentle studio rim lighting, zero text."

### B. Grounding Knowledge Base Isometric Cards (4:3)
> "Clean overlapping crisp #ffffff documentation sheets bound by thin #d9dbe6 slate hairlines and glowing #0d66e9 blue citation nodes floating on soft #f0f7ff background, Swiss editorial UI style, zero text."

### C. Omnichannel Routing Emblem (1:1)
> "Sleek ceramic white hexagon token enclosing a minimalist geometric cobalt #0d66e9 bot antenna node and emerald #22c55e status pin on #fcfcfd paper, zero text."
