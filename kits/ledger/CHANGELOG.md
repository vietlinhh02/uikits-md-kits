# Changelog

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
