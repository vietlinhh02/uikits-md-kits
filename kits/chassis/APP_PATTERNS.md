# APP_PATTERNS.md — Chassis — Industrial Hardware Application Patterns (v2.1.0)

## 1. Hardware Grid Shell (`templates/HardwareGridShell.tsx`)
- Token-driven Light (`#d3d4d7`/`#e5e5e5`) ↔ Dark (`#111111`/`#1c1c1a`) parity via semantic CSS variables.
- Active tabs expose `aria-current="page"`; mobile drawer uses `role="dialog"`, `aria-modal="true"`, and `Esc` close.

## 2. Rotary Encoder Console (`templates/HardwareKnobGrid.tsx`)
- Top OLED pitch-black bay (`#000000`) shows transport Play/Pause status, active parameter name, and live BPM stepper.
- Four embossed channel strips render live SVG rotation angles (`-135deg` to `+135deg`), `+`/`-` detents, and `MUTE`/`ON` toggle buttons.

## 3. 16-Step Sequencer Matrix (`templates/SequencerStepMatrix.tsx`)
- Horizontal 16-beat pattern grid (`KICK`, `SNARE`, `SYNTH`) with `aria-pressed` state, safety-orange illuminated step detents, quarter-beat shading, and `RANDOM`/`CLEAR` rack controls.

## 4. Command Palette (`⌘K`) & Complete App States
- `<CommandPalette />` binds `⌘K`/`Ctrl+K` with `Esc` close.
- Every hardware console implements **Ready** (`<Sparkline />` + encoders), **Loading** (`animate-pulse` rack), **Empty** (`"Rack bay empty"` + `Mount Module`), and **Error** (`#d92d20` DSP Overload alert + `Reset`).
