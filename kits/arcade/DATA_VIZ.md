# DATA_VIZ.md — Arcade — Creator Commerce Earnings Charts (v2.1.0)

- **Series Palette**: `--chart-1` (`#ff90e8`), `--chart-2` (`#ffc900`), `--chart-3` (`#23a094`), `--chart-4` (`#f1f333`), `--chart-5` (`#dc341e`).
- **Templates**: Pair `templates/Sparkline.tsx` for weekly sales velocity with `templates/CreatorPayoutLedger.tsx` for itemized gross vs. net earnings.
- **States & A11y**: Every chart defines `role="img"` + `aria-label` and maintains strict `tabular-nums`.
