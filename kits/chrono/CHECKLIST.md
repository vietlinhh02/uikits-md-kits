# CHECKLIST.md — Chrono — Scheduling & Booking Pre-Completion Gate (v2.1.0)

1. **Bold Tight Display Hierarchy**: Verify `700`-weight tight-tracked headings (`-0.02em` to `-0.03em`) paired with crisp `#ffffff`/`#f3f4f6`/`#fbfaf7` surfaces.
2. **Token-Driven Light & Dark Parity**: Confirm `<BookingCalendarShell />`, `<BookingSlotPicker />`, and `<AvailabilityScheduleEditor />` bind cleanly to semantic CSS variables across Light and `.dark` (`#111111`/`#1c1c1c`).
3. **Interactive 3-Pane Slot Picker & Weekly Hours**: Test selecting dates/slots, toggling `12h`/`24h`, toggling weekday switches, and running `"Copy Mon to M–F"`.
4. **Strict `tabular-nums` Timestamps**: Verify all clock digits, booking times, durations (`30m`), and buffer pills (`15m`) align vertically.
5. **Command Palette (`⌘K`) & Drawer A11y**: Verify `Cmd/Ctrl+K` opens search, `Esc` closes dialogs, and active links carry `aria-current="page"`.
6. **Compositor-Only Motion**: Confirm `<ScrollReveal />` uses `.cr-reveal` (`cubic-bezier(0.16, 1, 0.3, 1)`, zero `blur()`) and honors `prefers-reduced-motion`.
7. **Complete 4-State Views**: Verify Loading skeleton, Empty date fallback, and `#ef4444` Error alert with Retry.
8. **Brand-Safe Copy**: Confirm `Chrono`, `Elena Rostova`, and `chrono.example.com` exclusively.

## Automated Verification Gate
- [ ] Run `npx uikits-md check chrono --dir .` and `tsc --noEmit` cleanly with zero errors.
