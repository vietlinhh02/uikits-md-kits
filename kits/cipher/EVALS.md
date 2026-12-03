# EVALS.md — Cipher — Developer API Craft Acceptance Suite (v2.1.0)

1. **Dark & Light Parity**: Render `<ApiConsoleShell>`, `<SdkEmailTester>`, and `<WebhookDeliveryTable>` and verify Dark (`#000000`/`#141517`) and `[data-theme="light"]` (`#fafafa`/`#ffffff`) switch with crisp contrast.
2. **SDK Execution**: Switch `Node.js` / `Go` / `cURL` tabs, edit recipient, trigger `Send Test Email`, and confirm HTTP `200 OK` JSON response & latency update.
3. **Webhook Inspection**: Filter `Errors`, expand payload row, trigger `Replay`, and verify HTTP status flips cleanly to `200`.
4. **Keyboard & Accessibility**: Test `Esc` on mobile drawer `role="dialog"` and `<CommandPalette>`, plus `aria-current="page"` on active console links.
5. **CLI Gate**: `npx uikits-md check cipher --dir .` exits `0` with `0` errors.

Pass threshold: **>= 90 / 100** with zero linter or TypeScript errors.
