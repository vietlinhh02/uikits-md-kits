export function HotkeyChord({ keys }: { keys: string[] }) {
  return (
    <span className="inline-flex items-center gap-1">
      {keys.map((k, idx) => (
        <kbd
          key={`${k}-${idx}`}
          className="inline-flex min-w-[22px] h-[22px] items-center justify-center rounded-[5px] border border-white/15 bg-white/[0.08] px-1.5 font-mono text-[10.5px] text-zinc-200 shadow-[inset_0_-1px_0_rgba(0,0,0,0.45)]"
        >
          {k}
        </kbd>
      ))}
    </span>
  );
}
