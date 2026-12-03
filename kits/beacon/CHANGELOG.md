# Changelog

## [2.1.0] - 2026-12-03

### Added
- `templates/ProPricingGlass.tsx`: Free vs Pro (`$8` / `$16` AI toggle) frosted glass pricing comparison cards with specular top rim and `.rc-kbd` hotkey caps.
- Observed empirical tokens in `tokens.css`: `--rc-beam-conic`, `--rc-radial-top`, `--rc-specular`, `--rc-crimson-aura`, `--rc-ease-spring` (`cubic-bezier(0.34, 1.56, 0.64, 1)`), and `--rc-ease-expo`.

### Improved
- `templates/ExtensionCard.tsx`: Replaced dark-only hardcodes with CSS variables (`var(--card)`, `var(--border)`, `var(--foreground)`, `var(--muted-foreground)`) for full Light & Dark mode parity plus `tabular-nums` install counters.

## [2.0.0] - 2026-12-03

### Added
- Machine-readable `tokens/tokens.json` (W3C DTCG), `tokens/tailwind.css` (Tailwind v4 `@theme`), and `tokens/figma-variables.json` (Dark & Light collections).
- Light mode (`[data-theme="light"], .light`), `@media (forced-colors: active)`, `@media (scripting: none)` No-JS safe reveal, `--font-*`, `--duration-*`, `--chart-1..5`, and `--focus-ring` tokens in `tokens.css`.
- `templates/Sparkline.tsx` for extension install & command frequency KPI cards.
- Governance & quality specs: `README.md`, `LICENSE.md`, `NOTICE.md`, `ACCESSIBILITY.md`, `CONTENT.md`, `DATA_VIZ.md`, `EVALS.md`.
- Updated `SKILL.md` frontmatter (`license`, `compatibility`, `metadata`) and `meta.json` v2.0.0.

### Fixed
- `templates/ScrollReveal.tsx`: Added `IntersectionObserver` availability fallback so content never remains hidden.

## [1.0.0] - 2026-11-15
- Initial Glass Launcher UI Skill Pack.
