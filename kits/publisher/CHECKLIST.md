# CHECKLIST.md — Publisher — Independent Press

Pre-flight verification gate before shipping any release or live preview using `uikit-publisher` v2.2.0.

## Tokens & Dual Mode
- [ ] `tokens.css` and `tokens/tailwind.css` are imported in root stylesheet order.
- [ ] Switching `[data-theme="dark"]` / `.dark` updates every background, card, border, button, and badge cleanly without hardcoded hex leaks.
- [ ] `Inter` and `JetBrains Mono` fonts load cleanly with `tabular-nums` applied to every revenue figure, count, open rate, and subscriber ID.

## Visual Craft & Alternating Rhythm
- [ ] Marketing overview alternates `#ffffff`, `#f3f5f8` slate, and `#15171a` obsidian bands cleanly.
- [ ] Primary everyday actions use crisp `6px` (`0.375rem`) buttons; closing high-contrast dark-band CTA uses `#30cf43` with `#15171a` dark ink (`9.0:1` AAA).
- [ ] Hero Telemetry Card uses specular top hairline lighting and collision-free SVG milestone pills (`rx="4"`).
- [ ] Zero cartoon clipart SVGs for physical subjects; zero external placeholder media URLs.

## Motion & Accessibility
- [ ] Skip link `<a href="#main-content">Skip to content</a>` is first in tab order.
- [ ] `Cmd/Ctrl+K` Command Palette, `PublisherSelect`, and Slide-Over Member Drawer enforce nested `Escape` and restore focus on close.
- [ ] `@media (prefers-reduced-motion: reduce)` freezes pulses and disables reveals/slides while preserving full visibility.
- [ ] Ambient animations pause automatically when `[data-offscreen="true"]`.

## Responsive & Verification
- [ ] Header and layouts render cleanly with zero horizontal overflow or overlapping controls at `390px`, `768px`, `960px`, and `1440px`.
- [ ] Settings draft save/reset visibly propagates to `Issues` and `Members` target screens.
- [ ] `uikits-md check publisher`, `tsc --noEmit`, and brand-safety scan all pass with `0` errors.
