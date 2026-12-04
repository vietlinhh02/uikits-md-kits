# CHECKLIST.md — Synthesizer (`uikit-synthesizer` v2.2.0)

Pre-flight verification gate before shipping any `Synthesizer — AI Voice Lab` surface:

- [ ] **Typography Loaded**: `Instrument Serif` (`400` only), `Plus Jakarta Sans` (`400–700`), and `JetBrains Mono` (`400–600`) loaded and bound via `--font-display`, `--font-sans`, `--font-mono`.
- [ ] **Dual-Mode Tokens Active**: Both default Dark (`#0c0c0e` / `#16161a` / `#f5f5f7` / `#38bdf8`) and Light companion (`#fafaf9` / `#ffffff` / `#101014` / `#0369a1`) render cleanly with zero hardcoded `#hex` inside reusable TSX templates.
- [ ] **Specular Hero Deck Present**: Flagship Hero Deck includes specular top hairline (`inset 0 1px 0 rgba(255, 255, 255, 0.14)`), voice sample tabs, live prompt textarea, Play/Pause pill, and procedural `<canvas>` waveform.
- [ ] **Contrast Verified**: Inverted ivory pill uses `#0c0c0e` ink (`18.63:1 AAA`); `#38bdf8` sky pills use `#0c0c0e` ink (`9.75:1 AAA`); Light mode sky uses `#0369a1` with `#ffffff` ink (`5.93:1 AA`).
- [ ] **Motion & Reduced Motion**: All 5 registered primitives active; offscreen canvas loops pause via `IntersectionObserver`; `prefers-reduced-motion: reduce` freezes waveforms into crisp static bars.
- [ ] **Keyboard & Overlays**: Skip link works, `Cmd/Ctrl+K` palette handles nested `Escape`, custom Select dropdown closes on capture-phase `Escape` without dismissing parent drawers.
- [ ] **Tabular Telemetry**: Every sample rate, latency ms, timecode, and character count uses `.sy-mono` (`tabular-nums`) and `.toLocaleString("en-US")`.
- [ ] **Brand-Safety & Lint**: `npx uikits-md check synthesizer --dir .` exits `0` with `0` errors and `0` warnings; zero third-party trademarks or external placeholder media URLs remain.
