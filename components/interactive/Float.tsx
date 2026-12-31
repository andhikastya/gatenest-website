"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { prefersReducedMotion, useScrollFrame } from "@/lib/use-scroll-frame";

type FloatProps = {
  variant: "ticket" | "notif" | "check";
  /** Kecepatan parallax relatif terhadap scroll. */
  speed: number;
  /** Delay pop-in setelah intro, mis. "620ms". */
  delay: string;
  children: ReactNode;
};

/** Elemen melayang di hero dengan parallax ringan (desktop). */
export function Float({ variant, speed, delay, children }: FloatProps) {
  const ref = useRef<HTMLDivElement>(null);

  useScrollFrame(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (window.innerWidth <= 720) {
      el.style.translate = ""; // mobile: posisi diatur CSS, tanpa parallax
      return;
    }
    const r = el.getBoundingClientRect();
    const offset = (r.top + r.height / 2 - window.innerHeight / 2) * speed;
    el.style.translate = `0 ${offset.toFixed(1)}px`;
  });

  return (
    <div ref={ref} className={`float float--${variant}`} style={{ "--pd": delay } as CSSProperties} aria-hidden="true">
      {children}
    </div>
  );
}
