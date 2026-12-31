"use client";

import { useState, type ReactNode } from "react";

type ToggleGroupProps = {
  items: ReactNode[];
  defaultIndex?: number;
  className?: string;
  /** Kelas tombol: selalu, saat aktif, saat tidak aktif. */
  base?: string;
  on?: string;
  off?: string;
  role?: string;
  /** Isi -1 untuk salinan dekoratif yang tidak boleh kena fokus keyboard. */
  tabIndex?: number;
  "aria-label"?: string;
};

/** Grup pilihan tunggal untuk mock UI interaktif. */
export function ToggleGroup({ items, defaultIndex = 0, className, base = "", on = "", off = "", tabIndex, ...rest }: ToggleGroupProps) {
  const [active, setActive] = useState(defaultIndex);
  return (
    <div className={className} {...rest}>
      {items.map((item, i) => (
        <button key={i} type="button" tabIndex={tabIndex} className={[base, i === active ? on : off].filter(Boolean).join(" ") || undefined} onClick={() => setActive(i)}>
          {item}
        </button>
      ))}
    </div>
  );
}
