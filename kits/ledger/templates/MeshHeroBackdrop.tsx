export function MeshHeroBackdrop({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden ${className}`.trim()}
    >
      <div
        className="st-mesh-hero h-full w-full origin-top-left"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 62%, 0 92%)" }}
      />
    </div>
  );
}
