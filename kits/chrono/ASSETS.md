# ASSETS.md — Chrono — Scheduling & Booking Icons & Media (v2.0.0)

## 1. Mandatory Icon Library: `@phosphor-icons/react`
- **All UI icons (`12px`–`24px`)** MUST use `@phosphor-icons/react` (`weight="regular"` or `weight="bold"`).
- **Never** use raw ASCII characters (`▾`, `›`, `→`, `●`, `×`) or legacy `lucide-react` imports.

## 2. Brand Wordmarks, Avatars & Hero Micro-Illustrations
- Product wordmarks in headers render as clean typographic text without boxed single-letter badges.
- User & team avatars use **DiceBear** (`https://api.dicebear.com/9.x/notionists/svg?seed=<name>`) instead of plain initials circles.
- Inline hero slots use bespoke SVG dials/illustrations or real raster media rather than generic icons.

## 3. Media Hygiene
- Never use `placeholder.com`, `via.placeholder`, `picsum.photos`, or empty `"Image here"` blocks.
- Store generated raster previews in `public/previews/chrono-hero.webp` (`1280×800`).
