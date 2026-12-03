# CHECKLIST.md — Pre-Completion Anti-Vibecode Gate (v1.1.0)

Run every verification check below before declaring any `uikit-canopy` build complete.

---

## 1. Visual Tokens & Structural Grammar (`DESIGN.md`)
- [ ] `Geist` (`--font-sans`) and `Geist_Mono` (`--font-mono`) loaded via `next/font/google` and attached to `<html>`.
- [ ] Zero off-brand colors: backgrounds `#ffffff` / `#fafbf9` / `#f6fbf8`, primary ink `#062314`, emerald `#118d4f`, mint `#1be480` / `#4dea9c`, witness `#b3402a`.
- [ ] Sharp `0px`–`2px` corners everywhere on cards, buttons, inputs, tables, and modals (no `rounded-xl` / `rounded-2xl`).
- [ ] Dashed grid borders (`rgba(6,35,20,0.16)`) and L-shaped corner brackets (`corner-brackets-green` / `corner-brackets-ink`) frame focal elements.
- [ ] All numbers, KPIs, IDs, dates, and eyebrow chips use `font-mono tabular-nums`.

## 2. Automatic Motion (`MOTION.md`)
- [ ] Hero H1 lines animate in via `.hero-line-enter` and subtle `requestAnimationFrame` scroll parallax works smoothly.
- [ ] Every below-the-fold card/section wraps in `<ScrollReveal>` with staggered `delayMs`, and **zero** elements remain stuck at `opacity: 0` or `blur(10px)` after scrolling top-to-bottom.
- [ ] Horizontal scroll tracks wrap the outer track (never individual off-screen right cards).
- [ ] Major section `<h2>` headings use zero-CLS `<TypewriterHeading>` or `.h2-glitch`.
- [ ] Expandable sections/FAQs use CSS `.accordion-body[data-open="true"]`.
- [ ] `@media (prefers-reduced-motion: reduce)` verified in CSS and JS hooks.

## 3. Full App UI & Interactive States (`APP_PATTERNS.md`)
- [ ] App views (sidebars, topbar, KPI cards, tables, forms, modals, auth, settings) match the Forest Technical visual grammar.
- [ ] Interactive controls verified: dropdowns, table filters, search, copy buttons (with `"Copied"` confirmation), modals (`Esc` + backdrop close), and form validation (`#b3402a` error text).
- [ ] Styled **Loading Skeleton**, **Empty State**, **Error Banner**, and **Toast** states exist for async/data views.

## 4. Mandatory Media, Logo & Responsiveness Gate (`ASSETS.md`)
- [ ] Every visual slot expecting photography/artwork renders a real `<img>` with `complete === true && naturalWidth > 0`, explicit dimensions/aspect ratio, and `loading="lazy" decoding="async"` for below-the-fold images (with zero 404 `/assets/*` requests).
- [ ] Zero OAuth/brand buttons use plain text characters (`"G"`, raw `"A"`, `"✳"`) instead of official multi-path SVG/image marks.
- [ ] Zero CSS gradient rectangles masquerade as missing product photos or hero artwork.
- [ ] Tested on desktop (`1440×900`) and mobile (`390×844`) with zero horizontal overflow (`scrollWidth <= innerWidth`).
- [ ] `npm run build` exits `0` with zero TypeScript, ESLint, or runtime console errors.

---

## 5. Brand-Safety, License & Accessibility Gate (v2.0.0)
- [ ] `<body>` and surface containers use semantic CSS variables (`bg-[var(--background)]`, `text-[var(--foreground)]`, `bg-[var(--surface)]`) so `[data-theme="dark"]` / `.dark` switches cleanly.
- [ ] Every page (including standalone Landing pages) renders a keyboard-first `<a href="#main-content">` skip link.
- [ ] Zero third-party trademarks or borrowed product copy in final deployed UI (`NOTICE.md`).
- [ ] Mobile drawer & modals implement `role="dialog"`, `aria-modal="true"`, `Esc` close, focus trap, and focus restore.
- [ ] `TypewriterHeading` uses `<span className="sr-only">` (no `aria-label` on bare `<span>`).
- [ ] `NodeGraph` / `Sparkline` include keyboard focus and `sr-only` table fallbacks (`DATA_VIZ.md`).
- [ ] `tsc --noEmit` exits `0`.

## 6. Automated Playwright Verification Snippet

Run this check against your production server before handoff:
```python
# Assert 0 broken images, 0 stuck scroll-reveal elements, 0 console/page errors
assert page.evaluate("""() => {
  const broken = Array.from(document.querySelectorAll('img')).filter(i => !i.complete || i.naturalWidth === 0);
  const stuck = Array.from(document.querySelectorAll('.scroll-reveal')).filter(el => getComputedStyle(el).opacity === '0');
  return broken.length === 0 && stuck.length === 0;
}""")
```

## Automated Anti-Vibecode Gate
- [ ] Run `npx uikits-md check canopy --dir .` and resolve all errors before marking the task complete.
