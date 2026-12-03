# Changelog

## [2.1.0] - 2026-12-03

### Added
- `templates/PricingColumns.tsx`: 4-column hairline-divided pricing table with interactive `#5e6ad2` `Billed yearly` pill toggle and `tabular-nums` alignment.
- `templates/CustomerEditorialGrid.tsx`: Filterable 3-column `16:9` monochrome/accent case-study grid with `.ln-arrow-cta` chevron motion.
- Observed empirical tokens (`--ln-silver`, `--ln-surface-pill`, `--ln-inset-hairline`, `--ln-shadow-tight`, `--ln-radial-stage`, `--ease-snap`, `--ease-expo`) and `.ln-silver-text` / `.ln-stage-glow` / `.ln-arrow-cta` utilities.

### Improved
- `templates/WorkspaceShell.tsx` & `templates/CommandPalette.tsx`: Replaced hardcoded dark-only hexes with CSS variables (`var(--card)`, `var(--surface)`, `var(--popover)`, `var(--muted)`, `var(--border)`, `var(--foreground)`) for full Light & Dark mode parity, and upgraded the workspace badge to `@phosphor-icons/react` `Cube`.
- `tokens.css`: Removed sluggish `blur(8px)` from `.ln-reveal` in favor of crisp compositor-only `420ms` translate + opacity settle.

## [2.0.0] - 2026-12-03

### Added
- Machine-readable `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), and `tokens/figma-variables.json` (Dark & Light collections).
- Light mode (`[data-theme="light"], .light`), `@media (forced-colors: active)`, `@media (scripting: none)` No-JS safe reveal, `--font-*`, `--duration-*`, `--chart-1..5`, and `--focus-ring` tokens in `tokens.css`.
- `templates/Sparkline.tsx` for cycle velocity & latency KPI cards.
- Governance & quality specs: `README.md`, `LICENSE.md`, `NOTICE.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`.
- Updated `SKILL.md` frontmatter (`license`, `compatibility`, `metadata`) and `meta.json` v2.0.0.

### Fixed
- `templates/WorkspaceShell.tsx`: Added skip-to-content link, `aria-current="page"`, mobile drawer `role="dialog"` + `aria-modal="true"` + `Esc` close + focus restore, `<main id="main-content">`, and neutral default `"Northstar Core"`.
- `templates/ScrollReveal.tsx`: Added `IntersectionObserver` availability fallback so content never remains hidden.

## [1.0.0] - 2026-11-15
- Initial Obsidian Precision UI Skill Pack.
