# EVALS.md — Silicon Automated & Visual Agent Evaluation Suite (v2.2.0)

Run all 6 assertions against any application or preview generated with `uikit-silicon`. Every assertion MUST pass before shipping.

---

## Eval 1 — Sharp `2px` Geometry & Anti-Vibecode Lint
- **Check**: Execute `npx uikits-md check silicon --dir .`.
- **Pass Criteria**: `0` errors across all `.tsx`, `.ts`, and `.css` files; zero occurrences of `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl`, `shadow-xl`, `from-indigo-500`, `from-purple-500`, or placeholder strings.

## Eval 2 — Dark-on-Lime AAA Contrast & Dual-Mode Token Integrity
- **Check**: Inspect every CTA, active tab, and verified badge rendered on `#76b900` (`var(--primary)` in dark mode) and `#4d7c0f` (`var(--primary)` in light mode); toggle `[data-theme="dark"]` ↔ `[data-theme="light"]`.
- **Pass Criteria**: Zero hardcoded `#hex` utilities in reusable templates; dark-mode lime fills strictly render `#0a0c0a` ink (`8.6:1` AAA); light-mode lime-olive fills strictly render `#ffffff` ink (`5.1:1` AA); no orphaned light cards in dark mode or vice versa.

## Eval 3 — Real Studio Hardware Media & Zero Clipart SVGs
- **Check**: Audit the hero `<img>` element and all inline `<svg>` nodes at runtime.
- **Pass Criteria**: Hero embeds `/media/silicon-hero-gpu.webp` with `fetchPriority="high"`, `complete === true && naturalWidth > 0`, locked aspect ratio (`CLS === 0`), and contrast-safe scrims; zero clipart `<svg>` polygons depicting GPUs or server racks.

## Eval 4 — Observable Cross-Screen Settings Propagation
- **Check**: In `Settings`, switch **Precision Mode** (`FP4` → `FP8`), toggle **Show TDP Watts** (`Off`), set **Default Driver Branch** (`Canary`), toggle **Light Theme**, and click **Save Changes**.
- **Pass Criteria**: Confirmation banner displays; `Benchmarks` immediately reflects `FP8` and hides TDP columns; `Drivers` initializes filtered to `Canary`; entire preview renders in light paper theme.

## Eval 5 — Keyboard Navigation, Nested Escape & Command Palette
- **Check**: Press `Tab` from document start, open `⌘K` Command Palette, navigate with `ArrowDown`/`Enter`, open `SiliconSelect` dropdown on `Drivers`, and press `Escape`.
- **Pass Criteria**: First Tab hits `Skip to content`; `SiliconSelect` closes on capture-phase `Escape` without closing an outer drawer; `⌘K` executes screen navigation and restores focus cleanly.

## Eval 6 — Motion Safety, Offscreen Pause & Responsive Zero-Overlap
- **Check**: Test at `390×844` mobile, `768×1024` drawer/tablet, and `1440×900` desktop; enable `prefers-reduced-motion: reduce`; scroll past the hero.
- **Pass Criteria**: `scrollWidth <= clientWidth` at all three viewports; zero overlapping header buttons in the 50% slide-over drawer; hero `data-offscreen="true"` pauses ambient `siLimeEdgeScan`; reduced-motion keeps every element at `opacity: 1` with no animated transforms.
