import type { Ref } from "react";
import { QR_SIZE, qrCells } from "@/lib/qr";

const finder = (x: number, y: number) => (
  <>
    <path d={`M${x} ${y}h7v7h-7z`} />
    <path d={`M${x + 1} ${y + 1}h5v5h-5z`} fill="#fff" />
    <path d={`M${x + 2} ${y + 2}h3v3h-3z`} />
  </>
);

type QrProps = {
  seed: number;
  /** Lebar QR (default mengisi kontainer). */
  className?: string;
  svgClassName?: string;
  ref?: Ref<HTMLDivElement>;
};

/** QR dekoratif. Deterministik, jadi aman dirender di server. */
export function Qr({ seed, className = "w-full", svgClassName = "", ref }: QrProps) {
  const n = QR_SIZE;
  return (
    <div ref={ref} className={`aspect-square text-ink ${className}`}>
      <svg
        viewBox={`-1 -1 ${n + 2} ${n + 2}`}
        shapeRendering="crispEdges"
        aria-hidden="true"
        className={`h-full w-full ${svgClassName}`}
      >
        <rect x="-1" y="-1" width={n + 2} height={n + 2} fill="#fff" />
        <g fill="currentColor">
          <path d={qrCells(seed)} />
          {finder(0, 0)}
          {finder(n - 7, 0)}
          {finder(0, n - 7)}
        </g>
      </svg>
    </div>
  );
}
