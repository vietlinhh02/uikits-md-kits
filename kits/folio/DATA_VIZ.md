# DATA_VIZ.md — Folio — Block Workspace Metrics & Rollups (v2.1.0)

- **Series Palette**: `--chart-1` (`#2383e2`), `--chart-2` (`#1f4d3a`), `--chart-3` (`#d9730d`), `--chart-4` (`#9065b0`), `--chart-5` (`#eb5757`) with Light/Dark overrides in `tokens.css`.
- **Templates**: Use `templates/Sparkline.tsx` for doc edit velocity KPIs and `templates/DatabaseRollupView.tsx` for property counts, sums, and progress rollups.
- **States & A11y**: Every chart container supports Ready/Loading/Empty/Error views, sets `role="img"` + `aria-label`, and maintains strict `tabular-nums`.
