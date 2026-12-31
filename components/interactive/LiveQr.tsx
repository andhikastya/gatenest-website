"use client";

import { useEffect, useRef, useState } from "react";
import { Qr } from "@/components/ui/Qr";
import { prefersReducedMotion } from "@/lib/use-scroll-frame";

/** QR dinamis (fitur 3): berganti tiap 3 detik selama terlihat. */
export function LiveQr({ initialSeed = 21 }: { initialSeed?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [seed, setSeed] = useState(initialSeed);
  const [swap, setSwap] = useState(false);
  const [cycle, setCycle] = useState(0); // remount timer bar = restart animasi
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: ReturnType<typeof setInterval> | null = null;
    const swaps: ReturnType<typeof setTimeout>[] = [];
    const tick = () => {
      setSwap(true);
      swaps.push(
        setTimeout(() => {
          setSeed((s) => s + 1);
          setSwap(false);
        }, 220),
      );
      setCycle((c) => c + 1);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !timer && !prefersReducedMotion()) {
        setRunning(true);
        timer = setInterval(tick, 3000);
      } else if (!entry.isIntersecting && timer) {
        clearInterval(timer);
        timer = null;
      }
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
      swaps.forEach(clearTimeout);
    };
  }, []);

  return (
    <>
      <Qr
        ref={ref}
        seed={seed}
        className="w-[220px]"
        svgClassName={`transition-opacity duration-250 ease-[ease] ${swap ? "opacity-15" : ""}`}
      />
      <div className="h-[5px] justify-self-stretch overflow-hidden rounded-[3px] bg-line">
        <i
          key={cycle}
          className={`block h-full origin-left bg-blue ${running ? "animate-[countdown_3s_linear_forwards]" : ""}`}
        />
      </div>
    </>
  );
}
