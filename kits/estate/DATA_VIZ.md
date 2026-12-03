# DATA_VIZ.md — Estate — Real Estate & Property Analytics (v2.1.0)

- **Series Palette**: `--chart-1` (`#00deb6` mint), `--chart-2` (`#ff385c` coral/tax), `--chart-3` (`#1e2340` navy principal), `--chart-4` (`#f59e0b`), `--chart-5` (`#da1249`).
- **Templates**: Pair `templates/Sparkline.tsx` for neighborhood valuation trends with `templates/MortgageCalculatorCard.tsx` for P&I vs Tax+HOA stacked breakdowns.
- **States & A11y**: Every chart sets `role="img"` + `aria-label` and maintains strict `tabular-nums`.
