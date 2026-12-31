"use client";

import { useState } from "react";

const SWATCHES = [
  { bg: "#ffaa00", fg: "#0d1a2d", label: "Oranye" },
  { bg: "#285df0", fg: "#ffffff", label: "Biru" },
  { bg: "#a088f9", fg: "#0d1a2d", label: "Ungu" },
  { bg: "#0d1a2d", fg: "#ffffff", label: "Navy" },
];

const field = "grid gap-[5px] rounded-[10px] bg-white px-[11px] py-[9px]";
const fieldLabel = "text-[10px] font-semibold uppercase text-muted";

/** Mock builder halaman event (langkah 01): warna cover bisa diganti. */
export function BuilderMock() {
  const [active, setActive] = useState(0);
  const theme = SWATCHES[active];

  return (
    <div className="mock absolute inset-0 grid content-start gap-2.5 bg-bg p-3.5">
      <div className="flex gap-[5px]">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2 w-2 rounded-[50%] bg-line" />
        ))}
      </div>
      <div
        className="relative flex h-[104px] items-end overflow-hidden rounded-xl px-3 py-2.5 font-display text-[30px] font-black uppercase leading-[0.9] tracking-[-0.02em] transition-[background,color] duration-400 ease-[ease] after:absolute after:left-[240px] after:top-[-24px] after:h-[90px] after:w-[90px] after:rounded-[50%] after:bg-[rgba(255,255,255,0.3)] after:content-['']"
        style={{ background: theme.bg, color: theme.fg }}
      >
        Expo<br />Kampus 2026
      </div>
      <div className={field}>
        <label className={fieldLabel}>Nama event</label>
        <div className="text-[13px] font-medium">Expo Kampus 2026</div>
      </div>
      <div className={field}>
        <label className={fieldLabel}>Pilih tampilan</label>
        <div className="flex gap-2.5" role="group" aria-label="Warna tema contoh">
          {SWATCHES.map((s, i) => (
            <button
              key={s.bg}
              type="button"
              aria-label={s.label}
              onClick={() => setActive(i)}
              className={`h-[22px] w-[22px] rounded-[50%] outline-2 outline-offset-2 ${i === active ? "outline-ink" : "outline-transparent"}`}
              style={{ background: s.bg }}
            />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-[11px] font-bold text-green before:h-[7px] before:w-[7px] before:rounded-[50%] before:bg-current before:content-['']">
          Siap tayang
        </span>
        <span className="mk-btn bg-blue">Publikasikan</span>
      </div>
    </div>
  );
}
