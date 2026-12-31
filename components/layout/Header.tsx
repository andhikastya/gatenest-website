"use client";

import Image from "next/image";
import { useState } from "react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { CtaLink, Roll } from "@/components/ui/Button";
import { LINKS } from "@/lib/links";
import { SHOW } from "@/lib/sections";
import { useScrollFrame } from "@/lib/use-scroll-frame";

const NAV = [
  { href: "#cara-kerja", label: "Cara kerja" },
  { href: "#fitur", label: "Fitur" },
  ...(SHOW.events ? [{ href: "#event", label: "Jelajahi event" }] : []),
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [onDark, setOnDark] = useState(false);

  // Logo putih saat header berada di atas section gelap
  useScrollFrame(() => {
    const probe = 40;
    const dark = [...document.querySelectorAll('[data-theme="dark"]')].some((s) => {
      const r = s.getBoundingClientRect();
      return r.top <= probe && r.bottom >= probe;
    });
    setOnDark(dark);
  });

  return (
    <>
      <header className={`header${onDark ? " is-dark" : ""}`} id="header">
        <a className="logo" href="#top" aria-label="GateNEST — kembali ke atas">
          <Image className="logo__primary" src="/logo-gatenest-primary.svg" alt="GateNEST" width={76} height={54} loading="eager" />
          <Image className="logo__white" src="/logo-gatenest-white.svg" alt="" width={77} height={54} loading="eager" />
        </a>

        <nav className="nav" aria-label="Navigasi utama">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
          <a href={LINKS.demo}>Request demo</a>
        </nav>

        <CtaLink cta="signup" className="header__cta">
          <i aria-hidden="true" />
          <Roll cta="signup" text="Coba gratis" />
        </CtaLink>

        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-haspopup="dialog"
          aria-label="Buka menu"
          onClick={() => setOpen(true)}
        >
          <i />
          <i />
        </button>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} items={NAV} />
    </>
  );
}
