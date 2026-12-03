"use client";

export function Sparkline({ data, stroke = "currentColor" }: { data: number[]; stroke?: string }) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const pts = data.map((v, i) => {
    const x = (i / Math.max(data.length - 1, 1)) * 120;
    const y = 28 - ((v - min) / Math.max(max - min, 1)) * 24;
    return `${x},${y}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 120 32" className="h-8 w-28 overflow-visible" role="img" aria-label="Trend sparkline">
      <polyline fill="none" stroke={stroke} strokeWidth="1.75" points={pts} />
    </svg>
  );
}
