"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/use-scroll-frame";

const fmt = (n: number, d: number) =>
  n.toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d });

type CountUpProps = {
  target: number;
  decimals?: number;
  suffix?: string;
  className?: string;
};

/** Angka statistik yang menghitung naik saat terlihat. */
export function CountUp({ target, decimals = 0, suffix = "", className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(() => fmt(target, decimals) + suffix);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / 1600, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          setText(fmt(target * eased, decimals) + suffix);
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, decimals, suffix]);

  return (
    <span ref={ref} className={className}>
      {text}
    </span>
  );
}
