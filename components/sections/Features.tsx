import type { CSSProperties, ReactNode } from "react";
import { LiveQr } from "@/components/interactive/LiveQr";
import { ToggleGroup } from "@/components/interactive/ToggleGroup";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

function Chip({ on, children }: { on?: boolean; children: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[99px] border-[1.5px] border-solid bg-white px-[11px] py-[7px] text-[12px] font-semibold ${
        on ? "border-ink" : "border-line"
      }`}
    >
      {on && <Icon name="check-line" size={15} />}
      {children}
    </span>
  );
}

function BlastMock() {
  return (
    <div className="mock">
      <div className="mk-head"><span>Pesan baru</span><span className="mk-badge">248 peserta</span></div>
      <div className="flex flex-wrap gap-1.5">
        <Chip on>WhatsApp</Chip>
        <Chip on>Email</Chip>
        <Chip>Hanya yang belum hadir</Chip>
      </div>
      <div className="rounded-xl border-[1.5px] border-line bg-white p-3 text-[13px] leading-[1.45]">
        Halo <code className="font-bold text-blue [font-family:inherit]">{"{nama}"}</code>! Venue Tech Talk pindah ke{" "}
        <b>Aula Barat</b>. Open gate jam 12.30, jangan lupa bawa tiket QR-nya ya.
      </div>
      <div className="flex items-center gap-3">
        <span className="blast-progress grid flex-1 gap-[5px] text-[10px] font-semibold text-muted">
          Mengirim… 186/248<i />
        </span>
        <span className="mk-btn">Kirim sekarang</span>
      </div>
    </div>
  );
}

const ffLabel = "text-[10px] font-bold uppercase text-muted";
const ffInput = "rounded-[10px] border-[1.5px] border-line bg-white px-3 py-2.5 text-[13px]";
const ffButton = {
  base: "rounded-[10px] border-[1.5px] px-[11px] py-[7px] text-[12px] font-semibold transition-[background,color,border-color] duration-200 ease-[ease]",
  on: "border-ink bg-ink text-white",
  off: "border-line bg-white",
};

function FormMock() {
  return (
    <div className="mock">
      <div className="mk-head"><span>Form pendaftaran</span><span className="mk-badge mk-badge--soft">Custom</span></div>
      <div className="grid gap-1.5"><label className={ffLabel}>NIM</label><div className={ffInput}>1301 2200 47</div></div>
      <div className="grid gap-1.5">
        <label className={ffLabel}>Ukuran kaos</label>
        <ToggleGroup
          className="flex flex-wrap gap-1.5"
          items={["S", "M", "L", "XL"]}
          defaultIndex={1}
          {...ffButton}
          base={`${ffButton.base} min-w-[38px]`}
        />
      </div>
      <div className="grid gap-1.5">
        <label className={ffLabel}>Pilihan sesi</label>
        <ToggleGroup
          className="flex flex-wrap gap-1.5"
          items={["Pagi · 09.00", "Siang · 13.00"]}
          {...ffButton}
        />
      </div>
      <div className="grid gap-1.5"><label className={ffLabel}>Alergi makanan</label><div className={ffInput}>Kacang</div></div>
    </div>
  );
}

function QrMock() {
  return (
    <div className="mock justify-items-center">
      <div className="mk-head justify-self-stretch"><span>Festival Musik Kampus</span><span className="mk-badge">VIP</span></div>
      <LiveQr initialSeed={21} />
      <p className="text-center text-[11px] text-muted">QR baru tiap 3 detik · cuma bisa di-scan sekali</p>
      <div className="flex items-baseline justify-between justify-self-stretch border-t-dashed pt-2.5">
        <strong className="text-[14px]">Andra Wijaya</strong>
        <span className="text-[11px] text-muted">#FMK-0091</span>
      </div>
    </div>
  );
}

type FeatureProps = {
  accent: string;
  flip?: boolean;
  mock: ReactNode;
  caption: string;
  sticker: ReactNode;
  kicker: string;
  title: ReactNode;
  lead: string;
};

function Feature({ accent, flip, mock, caption, sticker, kicker, title, lead }: FeatureProps) {
  return (
    <article className={`feature${flip ? " feature--flip" : ""} reveal`} style={{ "--accent": accent } as CSSProperties}>
      <div className="feature__media">
        <div className="polaroid">
          {mock}
          <span className="polaroid__cap">{caption}</span>
        </div>
        {sticker}
      </div>
      <div className="feature__copy">
        <div>
          <p className="kicker">{kicker}</p>
          <h3 className="display h-l">{title}</h3>
        </div>
        <p className="lead">{lead}</p>
        <Button cta="signup">Coba sekarang</Button>
      </div>
    </article>
  );
}

export function Features() {
  return (
    <section className="section features" id="fitur" aria-label="Fitur unggulan">
      <div className="container">
        <Feature
          accent="var(--color-blue)"
          mock={<BlastMock />}
          caption="H-1 sebelum acara"
          sticker={<div className="sticker sticker--round sticker--purple" aria-hidden="true"><span>Terkirim<b>248/248</b></span></div>}
          kicker="Blast WhatsApp & email"
          title={<>Kabari semua peserta <em>sekaligus.</em></>}
          lead="Satu pesan, terkirim ke WhatsApp dan email setiap peserta."
        />
        <Feature
          flip
          accent="var(--color-purple)"
          mock={<FormMock />}
          caption="Sesuaikan pertanyaanmu"
          sticker={<div className="sticker sticker--tag sticker--yellow" aria-hidden="true">+ Tambah<br />pertanyaan</div>}
          kicker="Form pendaftaran custom"
          title={<>Tanya apa aja <em>waktu daftar.</em></>}
          lead="NIM, ukuran kaos, pilihan sesi, sampai alergi makanan."
        />
        <Feature
          accent="var(--color-orange)"
          mock={<QrMock />}
          caption="Screenshot? Percuma."
          sticker={<div className="sticker sticker--round sticker--blue" aria-hidden="true"><span>Anti<b>palsu</b></span></div>}
          kicker="Tiket QR dinamis"
          title={<>Tiket nggak bisa <em>dipalsuin.</em></>}
          lead="QR berubah otomatis dan cuma bisa di-scan sekali."
        />
      </div>
    </section>
  );
}
