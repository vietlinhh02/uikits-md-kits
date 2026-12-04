# Neobank — Metal Banking Pre-Flight Verification Checklist (`CHECKLIST.md`)

Run through every gate below before shipping a surface built with `uikit-neobank`:

## 1. Token & Theme Integrity
- [ ] `tokens.css` and `tokens/tailwind.css` imported at app root; `Plus Jakarta Sans` and `JetBrains Mono` loaded via `next/font/google`.
- [ ] Dark default (`#0b0d12` / `#151923`) and Light companion (`#f5f7fa` / `#ffffff`) render cleanly with zero contrast regressions.
- [ ] Zero hardcoded `#hex` values inside reusable TSX templates; all colors bound to semantic CSS variables.
- [ ] Primary pill CTAs use `#2563eb` (Dark `5.17:1 AA`) or `#1d4ed8` (Light `6.70:1 AA+`) with `#ffffff` ink, or inverted `.nb-btn-contrast` pills.

## 2. Hero Card, Typography & Geometry
- [ ] Hero Card displays specular top hairline (`inset 0 1px 0 rgba(255,255,255,0.14)`), interactive brushed-metal card + Freeze switch, and live USD/EUR/GBP/JPY FX converter.
- [ ] Every balance, FX quote, IBAN, and spread uses `.nb-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] SVG rate curves include labeled horizontal gridlines and opaque `rx="4"` pill callouts with zero colliding labels.
- [ ] Zero `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or `blur-3xl` classes; pills (`9999px`) reserved for buttons, tabs, and badges.

## 3. Interaction, Accessibility & Motion
- [ ] Skip link targets `#main-content`; mobile drawer defaults closed and restores focus on `Escape`.
- [ ] Custom keyboard Select intercepts `Escape` in capture phase before parent modals or drawers.
- [ ] Global `⌘K` Command Palette supports `ArrowUp`/`ArrowDown`, `Enter`, and two-step nested `Escape`.
- [ ] Settings (`Home currency`, `Show interbank spread`, `Theme mode`, `Default Transfers currency`) visibly update target screens on Save.
- [ ] Offscreen repeating animations (`nb-metal-sheen`, `nb-live-dot`) pause via `[data-offscreen="true"]` and freeze under `prefers-reduced-motion: reduce`.

## 4. Automated Commands
```bash
npx uikits-md check neobank --dir .
./node_modules/.bin/tsc --noEmit
```
