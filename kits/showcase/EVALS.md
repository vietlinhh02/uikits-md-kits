# Showcase — Masonry Gallery — Evaluation Assertions (v2.2.0)

Automated and visual checks an agent or reviewer MUST verify before shipping any Showcase surface:

1. **Pure White Chrome & Glossy Black Primary Pills**:
   - Default Light canvas renders `#ffffff`, filter rail `#f8f7f4`, primary action pills `#0d0c22` with `#ffffff` ink (`19.5:1`), and rose-crimson `#d92b6b` restricted to search submit, active hearts/saves, and focal accents.
2. **Dark Exhibition Mode Contrast Parity**:
   - Toggling `[data-theme="dark"]` shifts canvas to `#0d0d12`, surfaces to `#171720`, ink to `#f5f5f9` (`17.8:1`), and dark rose `#f472b6` paired with `#0d0d12` dark ink (`7.89:1 AAA`).
3. **Hero Studio Media & Zero Clipart SVGs**:
   - Hero centerpiece embeds verified local `.webp` studio artwork (`fetchPriority="high"`, locked `4:3` aspect ratio, `CLS === 0`, contrast-safe author capsule). Zero primitive cartoon `<svg>` polygons representing physical objects.
4. **Interactive Shot Inspector & 5-Swatch Copy**:
   - Clicking any shot opens `role="dialog" aria-modal="true"` showing full media, working Like bounce + Save state, and 5 clickable hex swatches announcing clipboard copy (or clean fallback notice).
5. **Keyboard & Nested Escape Fidelity**:
   - `Cmd/Ctrl+K` opens Command Palette; custom `ShowcaseSelect` navigates via `ArrowUp`/`ArrowDown`/`Home`/`End`/`Enter`; pressing `Escape` while a dropdown is open closes ONLY the dropdown without dismissing parent modals/drawers.
6. **Zero Overflow & Drawer Header Integrity**:
   - Verified `0px` horizontal overflow and `0` overlapping or clipped header buttons across `390px`, `720px`, `900px`, `960px`, `1080px`, and `1280px` container widths, plus `npx uikits-md check showcase` passing with `0` errors.
