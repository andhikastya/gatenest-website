"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import type { LegalPoint, LegalSection } from "@/lib/legal";
import { useScrollFrame } from "@/lib/use-scroll-frame";

/** Jarak dari atas layar; bagian dianggap sedang dibaca setelah judulnya melewati garis ini. */
const READ_LINE = 160;
/** Bagian paling bawah tidak bisa naik sampai READ_LINE, jadi diberi jatah scroll sendiri menjelang akhir halaman. */
const TAIL_STEP = 60;

function Point({ point }: { point: LegalPoint }) {
  if (typeof point === "string") return point;
  const { label, text, href } = point;
  return (
    <span>
      <b>{label}:</b>{" "}
      {href ? <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}>{text}</a> : text}
    </span>
  );
}

type LegalBodyProps = { intro: string; sections: LegalSection[]; children: ReactNode };

/** Daftar isi yang menempel + isi bernomor. Bagian yang sedang dibaca ditandai biru di keduanya. */
export function LegalBody({ intro, sections, children }: LegalBodyProps) {
  const content = useRef<HTMLDivElement>(null);
  const toc = useRef<HTMLElement>(null);
  const clicked = useRef(false);
  const [active, setActive] = useState(sections[0].id);
  const [tocOpen, setTocOpen] = useState(false); // hanya berpengaruh di HP & tablet

  useScrollFrame(() => {
    const els = [...(content.current?.querySelectorAll("section") ?? [])];
    // clicked: pilihan dari daftar isi bertahan sampai pengunjung menggulung sendiri
    if (clicked.current || !els[0]?.getClientRects().length) return;
    const end = document.documentElement.scrollHeight - window.innerHeight;
    const read = els.filter((el, i) => {
      const start = el.getBoundingClientRect().top + window.scrollY - READ_LINE;
      return window.scrollY + 2 >= Math.min(start, end - (els.length - 1 - i) * TAIL_STEP);
    });
    setActive((read.at(-1) ?? els[0]).id);
  });

  useEffect(() => {
    const release = () => { clicked.current = false; };
    const events = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    events.forEach((name) => window.addEventListener(name, release, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, release));
  }, []);

  // Daftar isi yang lebih tinggi dari layar ikut bergeser supaya pilihan aktif tetap terlihat
  useEffect(() => {
    const box = toc.current;
    const link = box?.querySelector<HTMLElement>("[aria-current]");
    if (!box || !link || box.scrollHeight <= box.clientHeight) return;
    box.scrollTo({ top: link.offsetTop - (box.clientHeight - link.offsetHeight) / 2 });
  }, [active]);

  return (
    <div className="legal__body">
      <nav className={`legal__toc${tocOpen ? " is-open" : ""}`} aria-label="Daftar isi" ref={toc}>
        <h2>Daftar isi</h2>
        <button type="button" aria-expanded={tocOpen} onClick={() => setTocOpen((open) => !open)}>
          Daftar isi
          <Icon name={tocOpen ? "subtract-line" : "add-line"} size={22} />
        </button>
        <ol>
          {sections.map(({ id, title }, i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={id === active ? "true" : undefined}
                onClick={() => { clicked.current = true; setActive(id); }}
              >
                <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                {title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="legal__content" ref={content}>
        <p className="legal__intro">{intro}</p>
        {sections.map(({ id, title, body }, i) => (
          <section key={id} id={id} aria-labelledby={`${id}-judul`} data-active={id === active || undefined}>
            <h2 id={`${id}-judul`}>
              <span aria-hidden="true">{i + 1}</span>
              {title}
            </h2>
            {body.map((block, n) =>
              typeof block === "string" ? (
                <p key={n}>{block}</p>
              ) : (
                <ul key={n}>{block.map((point, k) => <li key={k}><Point point={point} /></li>)}</ul>
              ),
            )}
          </section>
        ))}
        {children}
      </div>
    </div>
  );
}
