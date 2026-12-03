---
name: uikit-cipher
description: Implements cohesive landing pages, developer API consoles, interactive SDK testers, signed webhook delivery tables, command palettes, auth flows, and data-viz using the Cipher — Developer API Craft design system (W3C DTCG tokens, Tailwind v4 @theme, Figma variables, Light & Dark modes, 7 TSX templates with @phosphor-icons/react, and governance/eval specs).
license: MIT
compatibility: "React 18+/19+, Next.js 14+/16+, Tailwind CSS v4, TypeScript 5+"
metadata:
  id: "cipher"
  version: "2.1.0"
  category: "devtools-api"
  status: "stable"
  author: "uikits-md"
  backbone: "uikit-backbone"
  iconLibrary: "@phosphor-icons/react"
  preview: "/previews/cipher-hero.webp"
---

# uikit-cipher — Master Execution Protocol (v2.1.0)

You are building UI with the **Cipher — Developer API Craft** UI Skill Pack (`tokens/` + `templates/` + empirical subpage specs). Pair with `registry/backbone/` (`uikit-backbone`) for full 27-component and 6-page-recipe coverage.

**ANTI-VIBECODE MANDATE:**
Apply the pitch-black obsidian canvas (`#000000` -> `#141517` -> `#0a0a0c`), cyan-ice washes (`rgba(214,235,253,0.19)`), silver top-border hairlines (`.cp-card-sheen`), `Newsreader` high-contrast editorial serif headlines (`-0.05em` H2 tracking) paired with `"ss01", "ss04", "ss05", "ss11"` OpenType styling, interactive SDK testers (`SdkEmailTester.tsx`), webhook delivery streams (`WebhookDeliveryTable.tsx`), and full Dark/Light CSS variable parity **automatically on the very first pass**.

---

## 1. Task-Based Read Routing

Always read `DESIGN.md` and `tokens.css` first, then load the exact companion specs and templates for the surface you are building:

| User Task | Required Spec Files | Drop-In Templates to Copy / Use |
| :--- | :--- | :--- |
| **Marketing / API Stage** | `DESIGN.md`, `MOTION.md`, `ASSETS.md`, `tokens.css` | `templates/ScrollReveal.tsx`, `templates/SdkEmailTester.tsx`, `templates/StatusBadge.tsx` |
| **Developer Console & Webhooks** | `DESIGN.md`, `APP_PATTERNS.md`, `MOTION.md`, `tokens.css` | `templates/ApiConsoleShell.tsx`, `templates/WebhookDeliveryTable.tsx`, `templates/CommandPalette.tsx` |
| **Telemetry & Delivery Metrics** | `DESIGN.md`, `DATA_VIZ.md`, `APP_PATTERNS.md`, `tokens.css` | `templates/Sparkline.tsx`, `templates/StatusBadge.tsx` |
| **Command Palette / Search** | `DESIGN.md`, `APP_PATTERNS.md` (§3), `MOTION.md`, `tokens.css` | `templates/CommandPalette.tsx` |
| **Auth / API Key Vault** | `DESIGN.md`, `APP_PATTERNS.md` (§4), `ASSETS.md`, `tokens.css` | `templates/StatusBadge.tsx` |
| **Any UI Task (Final Gate)** | `CHECKLIST.md`, `EVALS.md` | All 7 templates & checks verified before finishing |

---

## 2. Bootstrap Procedure (Step 0 Before Writing Components)

1. **Wire Fonts in `src/app/layout.tsx`**:
   Load `Inter`, `Newsreader` (display serif), and `JetBrains_Mono` via `next/font/google`, attaching `.cp-root` (`"ss01", "ss04", "ss05", "ss11"`) to `<body>`.
2. **Import `tokens.css` & `tokens/tailwind.css`**:
   Load CSS variables, `.cp-card-sheen`, `.cp-pill-ice`, `.cp-arrow-cta`, and compositor-only `.cp-reveal` into `src/app/globals.css`.
3. **Install Starter Primitives**:
   Copy `templates/ApiConsoleShell.tsx`, `templates/SdkEmailTester.tsx`, `templates/WebhookDeliveryTable.tsx`, `templates/CommandPalette.tsx`, `templates/StatusBadge.tsx`, `templates/ScrollReveal.tsx`, and `templates/Sparkline.tsx` into `src/components/uikit-cipher/`.
4. **Dependencies & Default Icons**:
   - Peer dependencies: `react`, `react-dom`, `@phosphor-icons/react` (`npm install @phosphor-icons/react`).
   - Always use `@phosphor-icons/react` (`weight="regular"` / `weight="bold"`) for all UI icons.

---

## 3. The 12-Point Automatic First-Pass Contract

1. **Luminance & Glass Hierarchy**: Anchor hero stages on `#000000`, elevated cards/pricing tiers on `#141517`, inset code panes on `#0a0a0c`, and customer overlays on `rgba(24,25,28,0.88)`.
2. **Silver Hairline & Cyan-Ice Accents**: Apply `--cp-silver-hairline` top bevels on key feature cards and `--cp-cyan-wash` (`rgba(214,235,253,0.19)`) on status pills, keeping `#38bdf8` strictly for primary developer CTAs.
3. **Editorial Serif + Mono Scale**: Render Hero H1 at `clamp(40px, 6vw, 96px)` weight `400` (`-0.96px`), H2 at `56px` (`-0.05em`), and all HTTP statuses/latencies/IDs in `font-mono tabular-nums`.
4. **Token-Driven Light & Dark Parity**: Shared templates MUST reference `var(--background)`, `var(--surface)`, `var(--card)`, `var(--border)`, `var(--foreground)`, and `var(--accent)` so `[data-theme="light"]` (`#fafafa`/`#ffffff`/`#0284c7`) renders cleanly without dark leaks.
5. **Interactive Multi-Language SDK Tester (`SdkEmailTester.tsx`)**: Support switching `Node.js`, `Go`, and `cURL`, live payload preview, copy feedback, and interactive test-send state with latency readout.
6. **Signed Webhook Delivery Table (`WebhookDeliveryTable.tsx`)**: Support `All` / `2xx` / `Errors` filtering, expandable JSON payloads, HTTP status tags (`#34d399` / `#ff6465`), and one-click `Replay` state update.
7. **Keyboard Command Palette (`⌘K`) & Drawer A11y**: Wire `Cmd+K` / `Ctrl+K` to open `<CommandPalette />`; give mobile navigation `role="dialog"`, `aria-modal="true"`, and `Esc` close.
8. **Compositor-Only Expo & Panel Motion**: Apply `cubic-bezier(0.16, 1, 0.3, 1)` expo ease and `cubic-bezier(0.32, 0.72, 0, 1)` panel snap respecting `prefers-reduced-motion`.
9. **Complete App States**: Implement Ready, Loading Skeleton, Empty Queue with action, and `#ff6465` Error Banner with `Retry` on every API view.
10. **Strict Phosphor Icons**: Never use ASCII glyphs (`>`, `•`, `✓`) for controls; use `@phosphor-icons/react` exclusively.
11. **Brand-Safe API Samples**: Use `cipher-sdk`, `api.example.com`, `cph_live_99a1...`, and `dev@example.com` exclusively.
12. **Pre-Flight Check**: Run `npx uikits-md check cipher --dir .` and `tsc --noEmit` before finishing.

---

## 4. Explicitly Forbidden Anti-Patterns

- **BANNED**: Hardcoding dark-only hexes inside shared components that claim `[data-theme="light"]` parity without `var(--...)` semantic mappings.
- **BANNED**: Multi-color rainbow glowing borders around code blocks; keep hairlines monochromatic silver/cyan (`.cp-card-sheen`).
- **BANNED**: `rounded-3xl` (blocked by `lint.json`) or sluggish `filter: blur()` scroll reveals.
- **BANNED**: Copying third-party SDK package names or trademarks into sample snippets—use `cipher-sdk` and `example.com`.
