# Ratewise — Finance Compare Pre-Flight Verification Checklist (`CHECKLIST.md`)

Run through every gate below before shipping a surface built with `uikit-ratewise`:

## 1. Token & Theme Integrity
- [ ] `tokens.css` and `tokens/tailwind.css` imported at app root; `Space Grotesk`, `Inter`, and `JetBrains Mono` loaded via `next/font/google`.
- [ ] Editorial Light default (`#ffffff` / `#eef6f2` / `#102820` / `#0c6b48`) and Spruce Dark companion (`#0b1411` / `#13221d` / `#edf7f2` / `#34d399` with `#0b1411` ink) pass WCAG 2.2 AA everywhere.
- [ ] Zero hardcoded `#hex` values inside reusable TSX templates; all colors bound to semantic CSS variables.
- [ ] Inline citation links use `--rw-link-blue` (`#0b5cad` / `#60a5fa`) while primary actions and star ratings use `--primary`.

## 2. Hero Card, Typography & Geometry
- [ ] Spruce hero band frames a crisp layered-hairline Rate Selector Hero Card with category switcher, live deposit/loan slider, and collision-free benchmark SVG with opaque `rx="4"` pill badges.
- [ ] Every APY, APR, deposit, minimum balance, and monthly payment uses `.rw-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] Filled buttons stay crisp at `4px` (`0.25rem`); cards use hairline borders rather than heavy shadows; zero `rounded-2xl`, `rounded-3xl`, `shadow-2xl`, or `blur-3xl`.

## 3. Interaction, Accessibility & Motion
- [ ] Skip link targets `#main-content`; mobile drawer defaults closed and restores focus on `Escape`.
- [ ] Custom keyboard Select intercepts `Escape` in capture phase before parent modals or drawers.
- [ ] Global `⌘K` Rate Lookup Palette supports `ArrowUp`/`ArrowDown`, `Enter`, and two-step nested `Escape`.
- [ ] Settings (`Show effective APR breakdown`, `Default deposit`, `Default topic filter`, `Theme mode`) visibly update target screens on Save.
- [ ] Offscreen ambient pulses pause via `[data-offscreen="true"]` and freeze under `prefers-reduced-motion: reduce`.

## 4. Automated Commands
```bash
npx uikits-md check ratewise --dir .
./node_modules/.bin/tsc --noEmit
```
