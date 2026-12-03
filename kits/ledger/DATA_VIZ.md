# DATA_VIZ.md — Fintech Ledger Charts & Sparklines (v2.1.0)

- **Palette**: Colorblind-safe series `--chart-1` (`#635bff`), `--chart-2` (`#00d4ff`), `--chart-3` (`#00b894`), `--chart-4` (`#ff7a59`), `--chart-5` (`#ea2261`). Never use rainbow gradients.
- **Templates**: Use `templates/Sparkline.tsx` inside MRR, net volume, and settlement KPI cards, and pair with `registry/backbone/components/charts/*` for full area/bar charts.
- **States & A11y**: Every chart supports empty/loading/error states, descriptive `aria-label`, and a `<table className="sr-only">` fallback.
