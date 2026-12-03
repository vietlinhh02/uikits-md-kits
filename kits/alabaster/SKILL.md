---
name: uikit-alabaster
description: Implements warm editorial AI workspaces, split Chat + Live Artifact apps, long-form reading surfaces, onboarding auth cards, data-viz, and quiet enterprise tooling using the Alabaster Warm Editorial design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 5 TSX templates including Sparkline, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "alabaster"
  version: "2.1.0"
  category: "ai-editorial"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/alabaster-hero.webp"
---

# uikit-alabaster — Master Execution Protocol (v2.1.0)

You are building UI with the **Alabaster — Warm Editorial** UI Skill Pack (`tokens/` + `templates/` + governance/eval specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**CALM PAPER MANDATE:**
Build distraction-free, human-centric interfaces anchored on warm alabaster paper (`#faf9f5`), parchment surfaces (`#f0eee6`), charcoal typography (`#141413`), Editorial Serif headlines, muted terracotta action accents (`#d97757`), and interactive Split Chat + Live Artifact views **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / Product Landing** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/EditorialCallout.tsx`, `templates/ResearchSplitEditorial.tsx` |
| **AI Chat + Live Artifact App** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/ChatArtifactShell.tsx`, `templates/PromptComposer.tsx` |
| **Auth / Workspace Onboarding** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `tokens.css` | `templates/EditorialCallout.tsx` |
| **Docs, Forms & Preferences** | `DESIGN.md`, `APP_PATTERNS.md` (§4–§5), `tokens.css` | `templates/EditorialCallout.tsx`, `templates/PromptComposer.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md` | All verification items checked before output |

---

## 2. Bootstrap Procedure (Step 0)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Newsreader` or `Lora` (`--font-serif` editorial display), `Inter` (`--font-sans`), and `JetBrains_Mono` (`--font-mono`) via `next/font/google` (graceful Georgia fallback included in `tokens.css`).
2. **Import `tokens.css`**:
   Copy warm alabaster CSS variables, `.cl-display`, `.cl-paper-card`, `.cl-parchment`, and `.cl-reveal` into `src/app/globals.css`.
3. **Install Starter Primitives**:
   Copy `templates/ScrollReveal.tsx`, `templates/ChatArtifactShell.tsx`, `templates/PromptComposer.tsx`, and `templates/EditorialCallout.tsx` into `src/components/uikit-alabaster/`.

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Warm Paper Ground `#faf9f5`**: Never leave stark pure-white `#ffffff` as the outer page background; reserve crisp `#ffffff` for inner elevated cards, composer inputs, and onboarding modals.
2. **Serif Display + Clean Sans Pairing**: Render display H1/H2 (`clamp(34px, 4.6vw, 56px)`, regular `400`–`500`) in serif alongside legible sans body (`14px`–`16px`, line-height `1.65`).
3. **Charcoal & Terracotta Balance**: On marketing landing heroes (`example.com`), use solid charcoal `#141413` for primary onboarding buttons (`Try Alabaster`, `Continue with email`); inside active workspaces, use warm terracotta `#d97757` for Send triggers, `New chat`, and brand focal highlights.
4. **Split Chat + Live Artifact Architecture**: Pair collapsible `#f0eee6` chat history rail, `<= 68ch` conversational thread, bottom rounded-[18px] `PromptComposer`, and toggleable white right-hand Live Artifact viewer (`v1/v2` + Copy).
5. **50/50 Editorial Auth Split**: Mirror live `example.com` landing onboarding with left centered serif headline + rounded-[18px] white auth box paired beside a warm editorial visual/notes composition on the right.
6. **Soft Stone Borders & Organic Radii**: Connect components cleanly via `1px solid #dedcd1` hairline borders and comfortable `10px`–`18px` radii rather than sharp boxy dark-mode edges.
7. **Calm Non-Jarring Feedback**: Use muted slate blue (`#6a9bcc`), sage olive (`#788c5d`), and warm terracotta (`#d97757`) callout banners via `EditorialCallout.tsx`.
8. **Keyboard Composer Shortcuts**: Submit on `Enter`, insert newline on `Shift+Enter`, close artifact panel on `Escape`, and highlight focus smoothly with terracotta halos.
9. **Gentle Compositor Motion (Zero Blur Lag)**: Apply `480ms cubic-bezier(0.165, 0.84, 0.44, 1)` settle reveals (`ScrollReveal.tsx`, no `blur()`), `.cl-arrow-cta` chevron slides (`220ms cubic-bezier(0.25, 1, 0.5, 1)`), and smooth artifact drawer transitions.
10. **Complete App State Parity**: Include styled shimmer skeletons (`#e8e5db`), calm Empty thread cards, and gentle inline validation messages.
11. **Mandatory Real Image & Brand SVG Rule**: Whenever a UI slot expects an editorial photograph, hero visual, avatar, illustration, or OAuth/brand logo (Google, Apple, GitHub), you MUST supply a real verified image (`<img>` pointing to `public/media/` or `public/generated/`) or an official multi-path SVG mark. If the required raster image does not exist yet in `public/`, you MUST invoke your image-generation tool (`image-generator` / `generate_image`) automatically and save it before finishing — NEVER leave text-only fallbacks or blank boxes.
12. **Zero Mobile Overflow**: Collapse sidebar and artifact panels gracefully at `390x844` and pass `CHECKLIST.md`.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Cold pure-black `#000000` neon dark backgrounds, cyberpunk glows, or high-saturation warning reds/greens.
- **BANNED**: Edge-to-edge full-screen unreadable prose (`> 72ch` width).
- **BANNED**: Using fake CSS gradient boxes, empty gray `"Image here"` blocks, stock URLs (`placeholder.com`, `picsum.photos`), or raw text letters (`"G"`, `"A"`, `"✳"`) in place of real images or official OAuth/brand SVG logos.
- **BANNED**: Unstyled browser popups (`alert()`) or sharp harsh shadow boxes.
