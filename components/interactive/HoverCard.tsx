"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/use-scroll-frame";

const PHOTOS = [
  { src: "/hero/seminar.jpg", label: "Seminar" },
  { src: "/hero/konser.jpg", label: "Konser" },
  { src: "/hero/workshop.jpg", label: "Workshop" },
  { src: "/hero/makrab.jpg", label: "Gathering" },
  { src: "/hero/checkin.jpg", label: "Check-in" },
];
const HALF = 110; // setengah ukuran kartu (220px)

/** Kartu foto yang mengikuti kursor di area copy hero (desktop). */
export function HoverCard() {
  const card = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = card.current;
    const area = el?.parentElement;
    if (!el || !area || prefersReducedMotion()) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

    let tx = 0, ty = 0, x = 0, y = 0, rot = 0;
    let lastX = 0, lastY = 0, travelled = 0;
    let active = false;
    let raf: number | null = null;
    const next = () => setIdx((i) => (i + 1) % PHOTOS.length);

    const local = (e: PointerEvent) => {
      const r = area.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    const loop = () => {
      const dx = tx - x;
      const dy = ty - y;
      x += dx * 0.18;
      y += dy * 0.18;
      rot += (Math.max(-14, Math.min(14, dx * 0.25)) - rot) * 0.15;
      el.style.transform = `translate3d(${(x - HALF).toFixed(1)}px, ${(y - HALF).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      raf = active || Math.abs(dx) + Math.abs(dy) > 0.4 || Math.abs(rot) > 0.05 ? requestAnimationFrame(loop) : null;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onEnter = (e: PointerEvent) => {
      if (!finePointer.matches || e.pointerType !== "mouse") return;
      [tx, ty] = local(e);
      x = tx;
      y = ty;
      rot = 0;
      next();
      active = true;
      travelled = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      setOn(true);
      kick();
    };
    const onMove = (e: PointerEvent) => {
      if (!active) return;
      [tx, ty] = local(e);
      travelled += Math.hypot(e.clientX - lastX, e.clientY - lastY);
      lastX = e.clientX;
      lastY = e.clientY;
      if (travelled > 180) {
        travelled = 0;
        next();
      }
      kick();
    };
    const onLeave = () => {
      active = false;
      setOn(false);
      kick();
    };

    area.addEventListener("pointerenter", onEnter);
    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      area.removeEventListener("pointerenter", onEnter);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={card} className={`hover-card${on ? " is-on" : ""}`} aria-hidden="true">
      <div className="hover-card__media">
        {PHOTOS.map((p, i) => (
          <Image key={p.src} src={p.src} alt="" width={480} height={480} loading="eager" className={i === idx ? "on" : undefined} />
        ))}
      </div>
      <span className="hover-card__tag">{PHOTOS[idx].label}</span>
    </div>
  );
}
