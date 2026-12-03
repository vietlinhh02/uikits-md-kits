# Changelog

## [2.1.0] - 2026-12-03

### Added
- `templates/BlueprintGridHero.tsx`: 12-column / 4-column orthogonal `1px` blueprint grid hero with `+` corner crosshairs, `-45deg` diagonal hatched spacer band, and `-0.055em` display tracking.
- Empirical tokens in `tokens.css`: `--vc-blue: #0072f5`, `--vc-slate-muted: #4d4d4d`, `--vc-customers-bg: #ebebeb`, `.vc-blueprint-grid`, `.vc-hatched-band`, `--vc-ease-expo`, and `--vc-ease-snap`.

### Improved
- `templates/DeploymentShell.tsx` & `templates/DeployStatusPill.tsx`: Replaced hardcoded light-mode hexes (`#eaeaea`, `#171717`, `#fafafa`, `bg-white`) with CSS variables (`var(--border)`, `var(--foreground)`, `var(--surface)`, `var(--card)`) for full Dark Mode parity.

## [2.0.0] - 2026-12-03

### Added
- Machine-readable `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), and `tokens/figma-variables.json` (Light & Dark collections).
- Dark mode (`[data-theme="dark"], .dark`), `@media (forced-colors: active)`, `@media (scripting: none)` No-JS safe reveal, `--font-*`, `--duration-*`, `--chart-1..5`, and `--focus-ring` tokens in `tokens.css`.
- `templates/Sparkline.tsx` for edge latency & build duration KPI cards.
- Governance & quality specs: `README.md`, `LICENSE.md`, `NOTICE.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`.
- Updated `SKILL.md` frontmatter (`license`, `compatibility`, `metadata`) and `meta.json` v2.0.0.

### Fixed
- `templates/DeploymentShell.tsx`: Added skip-to-content link, `aria-current="page"`, `<main id="main-content">`, semantic CSS variable bindings, and neutral default `"northstar-labs"`.
- `templates/ScrollReveal.tsx`: Added `IntersectionObserver` availability fallback so content never remains hidden.

## [1.0.0] - 2026-11-15
- Initial Stark Monochrome UI Skill Pack.
