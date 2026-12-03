"use client";
export function Sparkline({ data, stroke = "currentColor" }: { data: number[]; stroke?: string }) {
  return <svg viewBox="0 0 120 32" className="h-8 w-28" role="img" aria-label="Trend sparkline"><polyline fill="none" stroke={stroke} strokeWidth="1.75" points={data.map((v, i) => `${i * 20},${30 - v}`).join(" ")} /></svg>;
}
