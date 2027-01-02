"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Button, CtaLink, Roll } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { prefersReducedMotion } from "@/lib/use-scroll-frame";

/** Samakan dengan durasi transisi .drawer di components.css. */
const SLIDE_MS = 400;

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
  items: { href: string; label: string }[];
  pathname: string;
};

/** Menu mobile: panel yang masuk dari kanan. <dialog> mengurus fokus, tombol Esc, dan mengunci halaman di belakangnya. */
export function MobileMenu({ open, onClose, items, pathname }: MobileMenuProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    document.body.classList.toggle("menu-open", open);

    if (open) {
      if (!el.open) el.showModal();
      el.getBoundingClientRect(); // posisi awal harus terhitung dulu supaya transisinya jalan
      el.classList.add("is-open");
      return;
    }
    if (!el.open) return;
    el.classList.remove("is-open");
    const timer = setTimeout(() => el.close(), prefersReducedMotion() ? 0 : SLIDE_MS);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => () => document.body.classList.remove("menu-open"), []);

  return (
    <dialog
      ref={ref}
      className="drawer"
      id="mobile-menu"
      aria-label="Menu"
      onCancel={(e) => {
        e.preventDefault(); // Esc: tutup lewat state supaya ikut bergeser keluar
        onClose();
      }}
      onClose={onClose}
      onClick={(e) => {
        const target = e.target as HTMLElement;
        if (target === e.currentTarget || target.closest("a")) onClose();
      }}
    >
      <div className="drawer__panel">
        <button className="drawer__close" type="button" aria-label="Tutup menu" onClick={onClose}>
          <Icon name="close-line" size={28} />
        </button>

        <Link className="drawer__logo" href="/#top" aria-label="GateNEST — ke beranda">
          <Image src="/logo-gatenest-primary.svg" alt="GateNEST" width={76} height={54} />
        </Link>

        <nav className="drawer__nav" aria-label="Navigasi mobile">
          {items.map((n) => (
            <Link key={n.href} href={n.href} aria-current={n.href === pathname ? "page" : undefined}>{n.label}</Link>
          ))}
          <CtaLink cta="demo" className="drawer__link">
            <Roll cta="demo" text="Request demo" />
          </CtaLink>
        </nav>

        <div className="drawer__cta">
          <Button cta="signup">Buat event gratis</Button>
        </div>
      </div>
    </dialog>
  );
}
