# Changelog

## [2.1.0] - 2026-12-03

### Added
- `templates/BentoFlowCard.tsx`: Live DOM marketplace flow card with concentric radar rings, animated `.st-dash-flow` SVG connector, and `tabular-nums` rows.
- `templates/SplitPricingCards.tsx`: Split Light (`Standard`) vs Deep Navy (`#0a2540` / `#0f3459` `Custom`) pricing cards with 13-band `.st-shutter-bar` and `.st-arrow-cta` chevron slide.
- Architectural 4-column dashed grid tokens/utilities (`.st-grid-frame`, `.st-dashed-v`, `.st-dashed-b`, `--st-border-dashed`), `--st-card-accent-bar`, `--st-shadow-elevated`, and extracted easing curves (`--ease-snap`, `--ease-bento`, `--ease-expo`, `--ease-accordion`).

### Improved
- `templates/MeshHeroBackdrop.tsx`: Upgraded from static CSS `clip-path` polygon to animated HTML5 `<canvas>` silk-ribbon backdrop (`variant="home" | "payments" | "billing" | "connect"`) with `IntersectionObserver` pause, edge feather mask, and reduced-motion static fallback.
- `templates/LedgerAppShell.tsx`: Replaced hardcoded light hexes with CSS variables (`var(--card)`, `var(--surface)`, `var(--border)`, `var(--foreground)`) for full Dark Mode parity and replaced bare square badge with `@phosphor-icons/react` `Vault` icon.
- `tokens.css`: Removed blurry `blur(8px)` from `.st-reveal` in favor of crisp compositor-only `480ms` translate + opacity settle.

## [2.0.0] - 2026-12-03

### Added
- Machine-readable `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), and `tokens/figma-variables.json` (Light & Dark collections).
- Dark mode (`[data-theme="dark"], .dark`), `@media (forced-colors: active)`, `@media (scripting: none)` No-JS safe reveal, `--font-*`, `--duration-*`, `--chart-1..5`, and `--focus-ring` tokens in `tokens.css`.
- `templates/Sparkline.tsx` for net volume and MRR KPI cards.
- Governance & quality specs: `README.md`, `LICENSE.md`, `NOTICE.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`.
- Updated `SKILL.md` frontmatter (`license`, `compatibility`, `metadata`) and `meta.json` v2.0.0.

### Fixed
- `templates/LedgerAppShell.tsx`: Added skip-to-content link, `aria-current="page"`, mobile drawer `role="dialog"` + `aria-modal="true"` + `Esc` close + focus restore, `<main id="main-content">`, and neutral default `"Meridian Treasury"`.
- `templates/ScrollReveal.tsx`: Added `IntersectionObserver` availability fallback so content never remains hidden.

## [1.0.0] - 2026-11-15
- Initial Fintech Ledger UI Skill Pack.
