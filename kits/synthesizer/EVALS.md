# EVALS.md — Synthesizer (`uikit-synthesizer` v2.2.0)

Run these 6 automated and visual verification assertions whenever building or modifying a `uikit-synthesizer` application:

1. **Pack Schema & Token Integrity**:
   - Confirm all 27 UTF-8 files listed in `meta.json` exist 1:1 on disk with zero binary entries in `meta.json` `files`.
   - Parse `meta.json`, `lint.json`, `tokens/tokens.json` (`>= 55` leaf `$value` tokens), and `tokens/figma-variables.json` (`schemaVersion: "1.0.0"`, `modes: ["Light", "Dark"]`, `>= 18` variables).
2. **CLI Anti-Vibecode Gate**:
   - Run `npx uikits-md check synthesizer --dir .` and verify `0` errors and `0` warnings (no `rounded-2xl`/`rounded-3xl`, no purple/pink vibecode gradients, no placeholder media patterns, `@phosphor-icons/react` verified).
3. **Dual-Mode WCAG 2.2 AA/AAA Contrast**:
   - Inspect both Dark Cinematic Obsidian (`#0c0c0e` / `#16161a` / `#f5f5f7` pill with `#0c0c0e` ink; `#38bdf8` fill with `#0c0c0e` ink) and Warm Studio Paper Light (`#fafaf9` / `#ffffff` / `#101014` pill with `#ffffff` ink; `#0369a1` with `#ffffff` ink). Verify every text/UI pair achieves `>= 4.5:1`.
4. **Procedural Waveform Canvas Lifecycle**:
   - Confirm `<WaveformSynthesisCanvas />` scales cleanly to `window.devicePixelRatio`, animates smoothly while playing and visible, pauses `requestAnimationFrame` when scrolled offscreen (`[data-offscreen="true"]`), and renders crisp static harmonic bars under `prefers-reduced-motion: reduce`.
5. **End-to-End Voice Lab → Generations → Settings Workflow**:
   - Adjust `Stability`, `Clarity`, and `Pace` sliders in Voice Lab, click `Generate Speech`, and verify the new render appears in `Generations` with matching persona, script, and calculated latency.
   - Change `Sample rate` (`44.1 kHz` ↔ `48 kHz`), `Show waveform canvas`, and `Light studio mode` in `Settings`, save, and verify observable updates across `Home`, `Voice Lab`, and `Generations`.
6. **Responsive Drawer & Keyboard Audit (`390px`, `768px`, `1440px`)**:
   - Verify `0px` horizontal overflow and zero overlapping header controls across `390px`, `768px`, `1024px`, and `1440px`.
   - Test `Tab` skip link, `Cmd/Ctrl+K` palette with nested `Escape`, and capture-phase `Escape` inside custom Language Select dropdown.
