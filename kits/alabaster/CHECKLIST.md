# CHECKLIST.md — Alabaster Warm Editorial Quality Gate

1. **Warm Paper Canvas**: Confirm page ground uses `#faf9f5` warm alabaster and surfaces use `#f0eee6` parchment (never stark cold blue/black slabs).
2. **Editorial Serif + Sans Pairing**: Verify hero titles render in editorial serif paired cleanly with readable `<= 68ch` sans body text.
3. **Interactive Chat + Artifact Flow**: Test submitting a new prompt inside `PromptComposer`, toggling the right-hand Artifact drawer open/closed, and copying Artifact content.
4. **Onboarding Auth & Task States**: Verify 50/50 auth layout, `EditorialCallout` variants, Loading shimmer skeletons, and Empty prompt starters work interactively.
5. **Mandatory Media & Logo Verification Gate**: Verify every visual slot expecting photography/artwork renders a real `<img>` (`complete === true && naturalWidth > 0`), zero OAuth/brand buttons use plain text characters (`"G"`, raw `"A"`, `"✳"`), and zero CSS gradient rectangles masquerade as missing editorial photography.
6. **Zero Stuck Reveals & Zero Mobile Overflow**: Scroll full page (`0 -> bottom`) confirming `0` stuck `.cl-reveal` elements and `0px` horizontal overflow at `390x844`.

## Automated Anti-Vibecode Gate
- [ ] Run `npx uikits-md check alabaster --dir .` and resolve all errors before marking the task complete.
