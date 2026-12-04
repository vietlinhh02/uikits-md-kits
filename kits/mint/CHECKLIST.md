# Mint — Developer Docs — Pre-Flight Verification Checklist (`v2.2.0`)

Verify every gate below before shipping any documentation portal, API reference, or developer console styled with `uikit-mint`:

## 1. Tokens & Dual-Mode Parity
- [ ] `tokens.css` and `tokens/tailwind.css` are imported immediately after `@import "tailwindcss";`.
- [ ] `Inter` (`--font-inter`) and `JetBrains Mono` (`--font-jetbrains-mono`) are loaded and `.mt-root` is applied to `<body>`.
- [ ] Zero hardcoded `#hex` colors appear in TSX components; all colors route through `var(--...)` semantic tokens.
- [ ] Switching `[data-theme="light"]` ↔ `[data-theme="dark"]` renders `#ffffff`/`#f8faf9`/`#0d9373` in Light and `#0b1110`/`#121c1a`/`#2dd4a8` in Dark cleanly.

## 2. Layout, Geometry & Typography
- [ ] 3-column portal geometry preserves collapsible left rail (`256px`), centered reading prose (`68ch–74ch`), and sticky TOC/playground rail (`288px–320px`).
- [ ] Left sidebar defaults closed on mobile (`< 1024px`) and preserves the current document when collapsed or expanded.
- [ ] Base corner radius is `0.5rem` (`8px`) on cards/code slabs and `0.375rem` (`6px`) on buttons/inputs; zero `rounded-3xl` or `shadow-2xl`.
- [ ] All endpoints, status codes, latencies, quotas, and line numbers apply `.mt-mono` (`tabular-nums`).

## 3. Interactive Controls & Motion
- [ ] `ApiPlaygroundPanel` interpolates edited path/query parameters into `cURL`/`TS`/`Python`/`Go` snippets and executes `Send Request` with `.mt-json-reveal`.
- [ ] Every code copy button displays `.mt-copy-pop` (`Copied`) and notifies an `aria-live="polite"` region.
- [ ] Settings controls (SDK language, base URL, theme, line numbers) visibly update target documentation screens.
- [ ] `prefers-reduced-motion: reduce`, `html.js-ready` + `@media (scripting: none)`, and `[data-offscreen="true"]` ambient pause are active and verified.

## 4. Accessibility & Brand Safety
- [ ] `<a href="#main-content">` skip link and `<main id="main-content">` exist on every page.
- [ ] `⌘K` opens `<CommandPalette />`, `ArrowUp`/`ArrowDown`/`Enter` navigate results, and nested `Escape` clears query before closing.
- [ ] All small emerald and sky labels use `var(--mt-emerald-deep)` (`5.30:1 AA`) and `var(--info)` (`5.93:1 AA`) in Light mode.
- [ ] Icons come exclusively from `@phosphor-icons/react`; zero third-party trademarks, external placeholder URLs, or bare text image stubs exist.
- [ ] `npx uikits-md check mint --dir .` returns `0` errors and `tsc --noEmit` exits cleanly with code `0`.
