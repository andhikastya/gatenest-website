import type { ComponentType, CSSProperties } from "react";
import { CoverRing } from "@/components/interactive/CoverRing";
import { ToggleGroup } from "@/components/interactive/ToggleGroup";
import { Icon } from "@/components/ui/Icon";
import { LINKS } from "@/lib/links";

const BARS = [18, 26, 22, 38, 44, 41, 58, 64, 72, 88, 96, 80];
const dashHead = "flex items-center justify-between text-[14px] font-bold";
const bigNum = "font-display font-black tracking-[-0.02em]";

function DashboardMock() {
  return (
    <>
      <div className={dashHead}><span>Tech Talk 2026</span><span className="live">Live</span></div>
      <div className="grid grid-cols-3 gap-2.5">
        {[["642", "Terdaftar"], ["518", "Hadir"], ["81%", "Kehadiran"]].map(([n, l]) => (
          <div key={l} className="grid gap-0.5 rounded-xl bg-bg p-3">
            <b className={`${bigNum} text-[30px] leading-none`}>{n}</b>
            <small className="text-[11px] text-muted">{l}</small>
          </div>
        ))}
      </div>
      <div className="dash-bars">
        {BARS.map((h, i) => (
          <i key={i} style={{ "--h": `${h}%` } as CSSProperties} />
        ))}
      </div>
      <div className="dash-legend"><span>Pendaftar per hari</span><span>Minggu ini</span></div>
    </>
  );
}

function CertificateMock() {
  return (
    <>
      <div className="relative grid gap-1.5 border-2 border-ink bg-bg p-[26px] text-center">
        <small className="text-[11px] font-bold uppercase tracking-[0.24em] text-blue">Sertifikat</small>
        <span className="font-display text-[33px] font-black uppercase leading-[0.92] tracking-[-0.02em]">Peserta</span>
        <p className="text-[11px] text-muted">Diberikan kepada</p>
        <strong className="font-serif text-[38px] font-normal leading-none">Nadia Putri</strong>
        <p className="text-[11px] text-muted">atas partisipasinya di Tech Talk 2026</p>
        <span className="absolute right-[-9px] top-[-23px] grid h-[66px] w-[66px] rotate-12 place-content-center justify-items-center rounded-[50%] bg-purple font-display text-[11px] font-black uppercase leading-[0.92]">
          Sah
          <Icon name="check-line" size={20} />
        </span>
      </div>
      <div className="flex items-center justify-between text-[14px] font-bold">
        <span>Dikirim otomatis · 18.02 WIB</span>
        <span className="text-[12px] text-green">518 terkirim</span>
      </div>
    </>
  );
}

const PAY_METHODS = [
  ["QRIS", "Scan dari aplikasi bank mana pun"],
  ["Transfer bank", "Virtual account"],
  ["E-wallet", "Bayar langsung dari dompet digital"],
];

function PaymentMock({ copy }: { copy: boolean }) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <div>
          <strong className="text-[15px]">Festival Musik Kampus</strong>
          <span className="block text-[11px] text-muted">Presale 1 · 1 tiket</span>
        </div>
        <b className={`${bigNum} text-[26px]`}>Rp75.000</b>
      </div>
      <ToggleGroup
        className="pay-methods"
        role="group"
        aria-label="Contoh metode bayar"
        items={PAY_METHODS.map(([name, desc]) => (
          <span key={name}>{name}<small>{desc}</small></span>
        ))}
        on="on"
        tabIndex={copy ? -1 : undefined}
      />
      <div className="rounded-xl bg-ink p-3.5 text-center text-[13px] font-semibold text-white">Bayar Rp75.000</div>
    </>
  );
}

const EO_EVENTS = [
  { color: "var(--color-blue)", name: "Konferensi Nasional", meta: "Jakarta · 3 hari", count: "3.200" },
  { color: "var(--color-purple)", name: "Gathering Kantor", meta: "Bali · 2 hari", count: "860" },
  { color: "var(--color-orange)", name: "Bootcamp Data", meta: "Online · 6 minggu", count: "412" },
];

function EoMock() {
  return (
    <>
      <div className={dashHead}><span>Semua event</span><span className="mk-badge">4 aktif</span></div>
      <div className="grid gap-3.5">
        {EO_EVENTS.map((e) => (
          <div key={e.name} className="grid grid-cols-[10px_1fr_auto] items-center gap-3 rounded-xl bg-bg px-3.5 py-3">
            <i className="h-2.5 w-2.5 rounded-[50%]" style={{ background: e.color }} />
            <span>
              <strong className="block text-[13px] font-semibold">{e.name}</strong>
              <small className="text-[11px] text-muted">{e.meta}</small>
            </span>
            <b className={`${bigNum} text-[23px]`}>{e.count}</b>
          </div>
        ))}
      </div>
      <div className="eo-team flex items-center gap-2.5 text-[12px] font-semibold">
        <span className="avatars"><i>G</i><i>N</i><i>E</i></span>Didampingi tim GateNEST
      </div>
    </>
  );
}

type Card = {
  tone: string;
  title: string;
  text: string;
  link: { label: string; href: string };
  Media: ComponentType<{ copy: boolean }>;
  interactive?: boolean;
  /** Disembunyikan sementara dari slider; hapus untuk menampilkan lagi. */
  hidden?: boolean;
};

const ALL_CARDS: Card[] = [
  { tone: "yellow", title: "Pantau pendaftar real-time", text: "Lihat siapa yang daftar dan hadir, kapan saja.", link: { label: "Pelajari", href: "#" }, Media: DashboardMock },
  { tone: "blue", title: "E-sertifikat otomatis", text: "Terkirim ke peserta begitu event selesai.", link: { label: "Pelajari", href: "#" }, Media: CertificateMock },
  { tone: "purple", title: "Jual tiket berbayar", text: "Bayar pakai QRIS, transfer, atau e-wallet.", link: { label: "Pelajari", href: "#" }, Media: PaymentMock, interactive: true, hidden: true },
  { tone: "red", title: "Untuk EO & promotor", text: "Ribuan peserta, multi-event, didampingi tim kami.", link: { label: "Request demo", href: LINKS.demo }, Media: EoMock },
];

const CARDS = ALL_CARDS.filter((card) => !card.hidden);

/** Kartu diulang sampai ring 12 slot (30° per slot) penuh; jumlah kartu harus habis membagi 12. */
const RING = Array.from({ length: 12 }, (_, i) => CARDS[i % CARDS.length]);

/** `copy`: salinan pengisi ring; tetap bisa diklik, tapi disembunyikan dari screen reader & Tab. */
function Cover({ card, no, copy }: { card: Card; no: number; copy: boolean }) {
  const { tone, title, text, link, Media, interactive } = card;
  return (
    <article className={`cover cover--${tone}`} aria-hidden={copy || undefined}>
      <div className="cover__media" aria-hidden={interactive ? undefined : true}>
        <div className="cover__mock mock"><Media copy={copy} /></div>
      </div>
      <div className="cover__copy">
        <span className="cover__no">{String(no).padStart(2, "0")} —</span>
        <div className="cover__bottom">
          <h3 className="display">{title}</h3>
          <p>{text}</p>
          <a className="link-arrow" href={link.href} tabIndex={copy ? -1 : undefined}>
            {link.label} <Icon name="arrow-right-line" size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}

export function MoreFeatures() {
  return (
    <section className="section more" id="lebih" data-theme="dark" aria-labelledby="more-title">
      <div className="container center">
        <p className="kicker reveal">Dari promosi sampai laporan,<br />semuanya ada.</p>
        <h2 className="display h-xl reveal" id="more-title">Lebih dari sekadar<br /><em>form pendaftaran.</em></h2>
      </div>

      <CoverRing
        labels={CARDS.map((card) => card.title)}
        items={RING.map((card, i) => (
          <Cover key={i} card={card} no={(i % CARDS.length) + 1} copy={i >= CARDS.length} />
        ))}
      />
    </section>
  );
}
