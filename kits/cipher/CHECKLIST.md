# CHECKLIST.md — Cipher — Developer API Craft Pre-Completion Gate (v2.1.0)

1. **Pure Black Canvas & Card Hairlines**: Verify stages anchor on `#000000`, `#141517` cards, and `#0a0a0c` code panes with `.cp-card-sheen` silver top borders.
2. **Token-Driven Light & Dark Parity**: Verify `<ApiConsoleShell />`, `<SdkEmailTester />`, and `<WebhookDeliveryTable />` switch cleanly under `[data-theme="light"]` without hardcoded black-only surfaces.
3. **Editorial Serif + Mono Scale**: Verify `Newsreader` headlines (`-0.05em` H2 tracking), `"ss01", "ss04", "ss05", "ss11"` body text, and `font-mono tabular-nums` latency/status figures.
4. **Interactive SDK & Webhook Views**: Confirm switching `Node`/`Go`/`cURL`, triggering `Send Test Email`, expanding JSON payloads, and clicking `Replay` work cleanly.
5. **Command Palette (`⌘K`) & Drawer A11y**: Verify `Cmd/Ctrl+K` opens search, `Esc` closes dialogs, and active nav items set `aria-current="page"`.
6. **Compositor-Only Motion**: Confirm `<ScrollReveal />` uses `.cp-reveal` (`cubic-bezier(0.16, 1, 0.3, 1)`, zero `blur()`) and respects `prefers-reduced-motion`.
7. **Complete App States**: Check Ready, Loading skeleton, Empty webhook list, and `#ff6465` Error alert with Retry.
8. **Brand-Safe Copy**: Confirm zero third-party email API trademarks (`example.com` and `cipher-sdk` only).

## Automated Verification Gate
- [ ] Run `npx uikits-md check cipher --dir .` and `tsc --noEmit` cleanly with zero errors.
