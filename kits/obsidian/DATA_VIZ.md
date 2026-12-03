# DATA_VIZ.md — Obsidian Precision Charts & Sparklines (v2.1.0)

- **Palette**: Colorblind-safe series `--chart-1` (`#5e6ad2`), `--chart-2` (`#26b5ce`), `--chart-3` (`#4cb782`), `--chart-4` (`#f2994a`), `--chart-5` (`#eb5757`). Never use rainbow gradients.
- **Templates**: Use `templates/Sparkline.tsx` inside cycle velocity and triage KPI cards, and pair with `registry/backbone/components/charts/*` for full area/bar charts.
- **States & A11y**: Every chart supports empty/loading/error states, descriptive `aria-label`, and a `<table className="sr-only">` fallback.
