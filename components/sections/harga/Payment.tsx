import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

const METHODS = [
  ["QRIS", "var(--color-ink)"],
  ["Transfer bank", "var(--color-blue)"],
  ["E-wallet", "var(--color-green)"],
  ["Kartu debit", "var(--color-orange)"],
];

function MethodsVisual() {
  return (
    <ul className="flex min-h-[100px] flex-wrap content-start gap-2">
      {METHODS.map(([name, color]) => (
        <li key={name} className="flex h-[37px] items-center gap-2 rounded-xl bg-bg pl-3 pr-3.5 text-[14px] font-semibold tracking-normal">
          <i className="h-3.5 w-3.5 rounded-[4px]" style={{ background: color }} />
          {name}
        </li>
      ))}
    </ul>
  );
}

function InvoiceVisual() {
  const row = "flex items-baseline justify-between gap-3 text-[12px] leading-[15px]";
  return (
    <div className="invoice grid gap-2 rounded-[14px] bg-paper px-[18px] py-4 tracking-normal text-ink" aria-hidden="true">
      <div className="flex items-start justify-between gap-3">
        <b className="font-display text-[16px] leading-[25px]">INVOICE</b>
        <span className="text-[11px] font-semibold leading-[13px] text-muted">#INV-2026-0412</span>
      </div>
      <div className={row}><span className="font-medium text-muted">Paket Pro · 1 event</span><b className="font-semibold">Rp249.000</b></div>
      <div className={row}><span className="font-medium text-muted">PPN 11%</span><b className="font-semibold">Rp27.390</b></div>
      <span className="justify-self-start rounded-[99px] bg-[rgba(61,167,85,0.14)] px-2.5 py-1 text-[11px] font-semibold leading-[13px] text-green">
        Lunas · faktur terlampir
      </span>
    </div>
  );
}

function CampusVisual() {
  return (
    <div className="campus" aria-hidden="true">
      <div className="sticker sticker--round sticker--yellow campus__sticker"><span>Kuota<b>+ Gratis</b></span></div>
      <span className="campus__chip"><Icon name="check-line" size={16} className="text-green" />Organisasi terverifikasi</span>
    </div>
  );
}

const CARDS: { tone: string; eyebrow: string; title: string; text: string; visual: ReactNode }[] = [
  {
    tone: "paper",
    eyebrow: "Pembayaran",
    title: "Metode pembayaran",
    text: "Bayar via QRIS, transfer bank, atau e-wallet.",
    visual: <MethodsVisual />,
  },
  {
    tone: "yellow",
    eyebrow: "Invoice",
    title: "Invoice & faktur pajak",
    text: "Invoice dan faktur pajak tersedia untuk pembayaran atas nama perusahaan.",
    visual: <InvoiceVisual />,
  },
  {
    tone: "purple",
    eyebrow: "Program Kampus",
    title: "Program Kampus",
    text: "Kuota tambahan gratis untuk organisasi kampus yang terverifikasi.",
    visual: <CampusVisual />,
  },
];

export function Payment() {
  return (
    <section className="container py-[140px] mq-720:py-24" aria-labelledby="payment-title">
      <h2 className="display h-l reveal text-center" id="payment-title">Bayar mudah, <em>administrasi beres.</em></h2>
      <div className="pay-cards">
        {CARDS.map((card) => (
          <article key={card.title} className={`pay-card pay-card--${card.tone} reveal`}>
            {card.visual}
            <p className="pay-card__eyebrow">{card.eyebrow}</p>
            <h3 className="font-display text-[28px] uppercase leading-[0.95] tracking-normal">{card.title}</h3>
            <p className="pay-card__text">{card.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
