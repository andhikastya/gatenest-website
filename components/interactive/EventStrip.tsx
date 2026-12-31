"use client";

import { useEffect, useRef, type CSSProperties, type FocusEvent, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/use-scroll-frame";

/** Timeline Figma: 5 kartu (75°) dalam 20 dtk, linear, lalu berulang tanpa sambungan. */
const LOOP_MS = 20000;
const STEP_DEG = 15;
/** Kartu tambahan di kiri/kanan supaya layar lebar tetap terisi selama satu putaran. */
const SIDE = 4;

type EventStripProps = {
  /** Kartu unik; mulai dari yang tampil di tengah. `copy` = salinan pengisi strip. */
  cards: { card: ReactNode; copy: ReactNode }[];
};

/**
 * Strip kartu melengkung ke dalam yang berjalan terus ke kiri. Berhenti saat kursor/fokus keyboard
 * ada di kartu; diam saat prefers-reduced-motion. Fokus ke kartu membawanya ke tengah.
 */
export function EventStrip({ cards }: EventStripProps) {
  const arc = useRef<HTMLDivElement>(null);
  const anim = useRef<Animation | null>(null);
  const total = cards.length;
  const loopDeg = total * STEP_DEG;

  useEffect(() => {
    const el = arc.current;
    if (!el) return;
    const frame = (deg: number) => ({ transform: `translateZ(var(--z)) rotateY(${deg}deg)` });
    const a = el.animate([frame(0), frame(loopDeg)], { duration: LOOP_MS, iterations: Infinity });
    if (prefersReducedMotion()) a.pause();
    anim.current = a;
    return () => a.cancel();
  }, [loopDeg]);

  const resume = () => {
    if (!prefersReducedMotion()) anim.current?.play();
  };
  const onFocus = (e: FocusEvent, slot: number) => {
    if (!anim.current || !e.target.matches(":focus-visible")) return;
    anim.current.pause();
    anim.current.currentTime = (LOOP_MS / total) * slot;
  };

  return (
    <div
      className="event-strip"
      onPointerOver={(e) => e.pointerType === "mouse" && anim.current?.pause()}
      onPointerLeave={(e) => e.pointerType === "mouse" && resume()}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && resume()}
    >
      <div ref={arc} className="event-strip__arc">
        {Array.from({ length: total + 2 * SIDE + 1 }, (_, n) => {
          const slot = n - SIDE;
          const item = cards[((slot % total) + total) % total];
          return (
            <div
              key={slot}
              className="event-strip__slot"
              style={{ "--i": slot } as CSSProperties}
              onFocus={(e) => onFocus(e, slot)}
            >
              {slot >= 0 && slot < total ? item.card : item.copy}
            </div>
          );
        })}
      </div>
    </div>
  );
}
