# DATA_VIZ.md — Warm Alabaster Charts & Sparklines (v2.1.0)

- **Palette**: Colorblind-safe series `--chart-1` (`#d97757`), `--chart-2` (`#6a9bcc`), `--chart-3` (`#788c5d`), `--chart-4` (`#b45309`), `--chart-5` (`#b3402a`). Never use neon or rainbow gradients.
- **Templates**: Use `templates/Sparkline.tsx` inside evaluation and usage cards, and pair with `registry/backbone/components/charts/*` for full area/bar charts.
- **States & A11y**: Every chart supports empty/loading/error states, descriptive `aria-label`, and a `<table className="sr-only">` fallback.
