"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { prefersReducedMotion } from "@/lib/use-scroll-frame";

/** Satu langkah = 0,7 dtk berputar (transisi di CSS) + 1,3 dtk diam, sama dengan timeline Figma. */
const AUTO_MS = 2000;
/** Jeda sebelum putar otomatis lanjut setelah digeser/diklik pengguna. */
const RESUME_MS = 6000;
/** Jarak kartu depan ke kartu sebelahnya, relatif terhadap lebar kartu: 860 × sin 30° / 400. */
const STEP_RATIO = 1.075;
/** Gerakan di bawah ini (px) dianggap klik, bukan geser. */
const DRAG_START = 6;
/** Geseran pendek sejauh ini (px) sudah cukup untuk pindah satu kartu. */
const FLICK = 40;

/** Jarak terpendek (dalam slot) dari posisi saat ini ke slot i. */
function offsetTo(i: number, step: number, total: number) {
  const diff = (((i - step) % total) + total) % total;
  return diff > total / 2 ? diff - total : diff;
}

type CoverRingProps = {
  /** 12 slot ring (lihat .cover-ring di components.css). */
  items: ReactNode[];
  /** Judul tiap kartu unik; urutannya berulang di sepanjang `items`. */
  labels: string[];
};

/**
 * Slider berbentuk ring 3D, 30° per kartu: geser/swipe, tombol panah, titik, atau klik kartu samping.
 * Berputar otomatis; berhenti saat kursor/fokus keyboard ada di slider, saat digeser, saat di luar layar,
 * dan saat prefers-reduced-motion.
 */
export function CoverRing({ items, labels }: CoverRingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const press = useRef<{ x: number; stepPx: number; dragged: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [{ step, auto }, setPosition] = useState({ step: 0, auto: true });
  /** Geseran yang sedang berlangsung, dalam satuan kartu; null = tidak digeser. */
  const [drag, setDrag] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);
  const dragging = drag !== null;
  const front = Math.round(step + (drag ?? 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || held || dragging || prefersReducedMotion()) return;
    const timer = setTimeout(() => setPosition((p) => ({ step: p.step + 1, auto: true })), auto ? AUTO_MS : RESUME_MS);
    return () => clearTimeout(timer);
  }, [step, auto, visible, held, dragging]);

  const move = (by: number) => setPosition((p) => ({ step: p.step + by, auto: false }));
  const goTo = (i: number, total: number) => setPosition((p) => ({ step: p.step + offsetTo(i, p.step, total), auto: false }));

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    suppressClick.current = false;
    if (!e.isPrimary || e.button !== 0) return;
    const card = e.currentTarget.firstElementChild as HTMLElement;
    press.current = { x: e.clientX, stepPx: card.offsetWidth * STEP_RATIO, dragged: false };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p || !e.isPrimary) return;
    const dx = e.clientX - p.x;
    if (!p.dragged) {
      if (Math.abs(dx) < DRAG_START) return;
      p.dragged = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDrag(-dx / p.stepPx);
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const p = press.current;
    press.current = null;
    if (!p?.dragged) return;
    suppressClick.current = true;
    const dx = e.clientX - p.x;
    const cards = Math.round(-dx / p.stepPx) || (Math.abs(dx) > FLICK ? -Math.sign(dx) : 0);
    setDrag(null);
    move(cards);
  };
  const onPointerCancel = () => {
    press.current = null;
    setDrag(null);
  };

  return (
    <div
      ref={ref}
      className="cover-slider"
      role="group"
      aria-roledescription="carousel"
      aria-label="Fitur lain GateNEST"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        setHeld(false);
        // tombol mouse dilepas di luar kartu sebelum sempat jadi geseran
        if (press.current && !press.current.dragged) press.current = null;
      }}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      <div
        className="cover-ring"
        data-observe
        data-dragging={dragging || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onDragStart={(e) => e.preventDefault()}
        onClickCapture={(e) => {
          if (!suppressClick.current) return;
          suppressClick.current = false;
          e.preventDefault();
          e.stopPropagation();
        }}
      >
        <div className="cover-ring__spin" style={{ "--step": step + (drag ?? 0) } as CSSProperties}>
          {items.map((item, i) => (
            <div
              key={i}
              className="cover-ring__slot"
              style={{ "--i": i } as CSSProperties}
              onFocus={(e) => e.target.matches(":focus-visible") && goTo(i, items.length)}
              onClickCapture={(e) => {
                if (offsetTo(i, step, items.length) === 0) return;
                e.preventDefault();
                e.stopPropagation();
                goTo(i, items.length);
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="cover-nav">
        <button type="button" className="cover-nav__btn cover-nav__btn--prev" aria-label="Kartu sebelumnya" onClick={() => move(-1)}>
          <Icon name="arrow-right-line" size={20} />
        </button>
        <div className="cover-nav__dots">
          {labels.map((label, i) => (
            <button
              key={label}
              type="button"
              className="cover-nav__dot"
              aria-label={label}
              aria-current={offsetTo(i, front, labels.length) === 0 || undefined}
              onClick={() => goTo(i, labels.length)}
            />
          ))}
        </div>
        <button type="button" className="cover-nav__btn" aria-label="Kartu berikutnya" onClick={() => move(1)}>
          <Icon name="arrow-right-line" size={20} />
        </button>
      </div>
    </div>
  );
}
