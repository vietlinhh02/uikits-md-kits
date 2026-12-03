# DATA_VIZ.md — Stark Monochrome Charts & Sparklines (v2.1.0)

- **Palette**: Colorblind-safe series `--chart-1` (`#171717`), `--chart-2` (`#0070f3`), `--chart-3` (`#50e3c2`), `--chart-4` (`#f5a623`), `--chart-5` (`#ee0000`). Never use rainbow gradients.
- **Templates**: Use `templates/Sparkline.tsx` inside deployment & edge latency KPI cards, and pair with `registry/backbone/components/charts/*` for full area/bar charts.
- **States & A11y**: Every chart supports empty/loading/error states, descriptive `aria-label`, and a `<table className="sr-only">` fallback.
