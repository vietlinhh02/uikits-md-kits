# EVALS.md — Canvas — Multiplayer Studio Acceptance Suite (v2.1.0)

1. **Light & Dark Studio Parity**: Toggle Light (`#ffffff`/`#fafafa` + `--cv-mesh-ambient`) and `.dark` (`#1e1e1e`/`#252526`) across `<StudioCanvasShell>`, `<MultiplayerStage>`, and `<TokenInspectorPanel>`.
2. **Canvas Interaction**: Switch tools, select layers, and update corner radius on `<MultiplayerStage>`.
3. **Token Inspector**: Switch Auto-Layout Row/Column, adjust gap & radius sliders, and click fill swatches inside `<TokenInspectorPanel>`.
4. **Accessibility**: Verify `Esc` closes mobile `role="dialog"` drawer and `<CommandPalette>`, and active nav items include `aria-current="page"`.
5. **CLI Gate**: `npx uikits-md check canvas --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with zero linter or TypeScript errors.
