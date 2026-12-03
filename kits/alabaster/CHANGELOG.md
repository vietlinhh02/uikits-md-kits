# Changelog

## [2.1.0] - 2026-12-03

### Added
- `templates/ResearchSplitEditorial.tsx`: Warm oat `#f5f4ed` 50/50 editorial spotlight paired with a `1px` hairline publication index and `tabular-nums` dates.
- Added `--cl-oat` (`#f5f4ed`), `--cl-focus-halo`, and `.cl-arrow-cta` chevron micro-slide tokens.

### Improved
- `templates/ChatArtifactShell.tsx`: Replaced hardcoded light-mode hexes (`#d97757`, `#dedcd1`, `bg-white`, `#faf9f5`) with CSS variables (`var(--card)`, `var(--surface)`, `var(--border)`, `var(--accent)`, `var(--foreground)`) for full Dark Mode parity.
- `tokens.css`: Removed `blur(6px)` lag from `.cl-reveal`, replacing with crisp `480ms cubic-bezier(0.165, 0.84, 0.44, 1)` compositor-only settle.

## [2.0.0] - 2026-12-03

### Added
- Machine-readable `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), and `tokens/figma-variables.json` (Light & Dark collections).
- Dark mode (`[data-theme="dark"], .dark`), `@media (forced-colors: active)`, `@media (scripting: none)` No-JS safe reveal, `--font-*`, `--duration-*`, `--chart-1..5`, and `--focus-ring` tokens in `tokens.css`.
- `templates/Sparkline.tsx` for evaluation score & token usage KPI cards.
- Governance & quality specs: `README.md`, `LICENSE.md`, `NOTICE.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`.
- Updated `SKILL.md` frontmatter (`license`, `compatibility`, `metadata`) and `meta.json` v2.0.0.

### Fixed
- `templates/ChatArtifactShell.tsx`: Added skip-to-content link, `<main id="main-content">`, `aria-expanded` on artifact toggle, and semantic CSS variable bindings.
- `templates/ScrollReveal.tsx`: Added `IntersectionObserver` availability fallback so content never remains hidden.

## [1.0.0] - 2026-11-15
- Initial Warm Alabaster UI Skill Pack.
