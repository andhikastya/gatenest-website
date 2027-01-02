import Link from "next/link";
import type { ReactNode } from "react";
import { LINKS, type CtaKind } from "@/lib/links";
import { Icon } from "./Icon";

/** CTA dianggap belum siap selama URL-nya di lib/links.ts masih "#". */
const isComingSoon = (cta: CtaKind) => LINKS[cta] === "#";

/** Label yang "menggulung" saat hover: jadi "Coming soon", atau teks yang sama kalau URL sudah ada. */
export function Roll({ cta, text }: { cta: CtaKind; text: string }) {
  return (
    <span className="roll">
      <span data-text={isComingSoon(cta) ? "Coming soon" : text}>{text}</span>
    </span>
  );
}

/** Link ke tujuan CTA; selama belum siap, tombol biasa supaya klik/tap tidak melompat ke atas halaman. */
export function CtaLink({ cta, className, children }: { cta: CtaKind; className: string; children: ReactNode }) {
  const href = LINKS[cta];
  if (isComingSoon(cta)) return <button type="button" className={className}>{children}</button>;
  return href.startsWith("/") ? (
    <Link className={className} href={href}>{children}</Link>
  ) : (
    <a className={className} href={href}>{children}</a>
  );
}

type ButtonProps = {
  /** Type=Primary | Secondary | Purple | Ink di Figma */
  variant?: "blue" | "paper" | "purple" | "ink";
  cta: CtaKind;
  children: string;
  iconSize?: number;
};

export function Button({ variant = "blue", cta, children, iconSize = 20 }: ButtonProps) {
  return (
    <CtaLink cta={cta} className={`btn btn--${variant}`}>
      <span className="btn__icon">
        <Icon name="arrow-right-line" size={iconSize} />
      </span>
      <span className="btn__label"><Roll cta={cta} text={children} /></span>
    </CtaLink>
  );
}

/** Tombol kirim form dengan tampilan yang sama. */
export function SubmitButton({ children, disabled }: { children: string; disabled?: boolean }) {
  return (
    <button type="submit" className="btn btn--blue" disabled={disabled}>
      <span className="btn__icon">
        <Icon name="arrow-right-line" size={20} />
      </span>
      <span className="btn__label">
        <span className="roll"><span data-text={children}>{children}</span></span>
      </span>
    </button>
  );
}
