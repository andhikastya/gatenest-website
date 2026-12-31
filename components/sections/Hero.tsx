import type { CSSProperties } from "react";
import { Float } from "@/components/interactive/Float";
import { HoverCard } from "@/components/interactive/HoverCard";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Qr } from "@/components/ui/Qr";

/** Delay masuk (ms) setelah intro selesai. */
const d = (ms: number) => ({ "--d": ms }) as CSSProperties;

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__copy">
        <HoverCard />

        <p className="kicker" data-intro style={d(0)}>
          Untuk panitia kampus<br />&amp; event organizer
        </p>
        <h1 className="display h-xxl hero__title" id="hero-title">
          <span className="line"><span style={d(60)}>Event-mu, cukup</span></span>
          <span className="line"><span style={d(150)}>satu <em>link.</em></span></span>
        </h1>
        <p className="lead hero__lead" data-intro style={d(320)}>
          Bikin halaman event, terima pendaftaran, dan scan tiket di pintu masuk. Semua dari satu tempat.
        </p>
        <div className="btn-row" data-intro style={d(400)}>
          <Button cta="signup">Buat event gratis</Button>
          <Button variant="paper" cta="demo">Request demo</Button>
        </div>
        <p className="micro" data-intro style={d(470)}>
          Gratis untuk event kampus <span className="dot" /> Siap dalam 5 menit
        </p>
      </div>

      <div className="hero__stage">
        <div
          className="stage"
          role="img"
          aria-label="Mockup HP: halaman event Tech Talk 2026 di GateNEST, lengkap dengan tiket QR dan notifikasi WhatsApp"
        >
          <Float variant="ticket" delay="620ms" speed={0.06}>
            <div className="grid w-[214px] gap-2.5 bg-paper px-3.5 pb-4 pt-3.5 text-left shadow-card">
              <div className="flex justify-between text-[11px] font-semibold uppercase">
                <span className="text-blue">E-tiket</span>
                <span>#TT-0248</span>
              </div>
              <Qr seed={7} />
              <div className="grid gap-0.5 border-t-dashed pt-3">
                <strong className="text-[15px] tracking-[-0.02em]">Nadia Putri</strong>
                <span className="text-[11px] text-muted">Tech Talk 2026 · Sab, 12 Des</span>
              </div>
            </div>
          </Float>

          <PhoneMockup />

          <Float variant="notif" delay="720ms" speed={-0.05}>
            <div className="grid w-[292px] gap-1 rounded-[22px] bg-paper px-4 py-3.5 text-left shadow-card">
              <div className="flex items-center gap-2 text-[11px] text-muted">
                <i className="h-[18px] w-[18px] rounded-[5px] bg-green" />
                WhatsApp · baru saja
              </div>
              <strong className="text-[14px]">GateNEST</strong>
              <p className="text-[13px] leading-[1.4]">
                Halo Nadia! Tiket Tech Talk 2026 kamu sudah siap. Tunjukkan QR ini di pintu masuk, ya.
              </p>
            </div>
          </Float>

          <Float variant="check" delay="900ms" speed={0.04}>
            <div className="inline-flex items-center gap-2.5 bg-yellow py-3 pl-3 pr-4 text-[14px] font-semibold shadow-card">
              <b className="grid h-7 w-7 place-items-center rounded-[50%] bg-green text-white">
                <Icon name="check" size={14} />
              </b>
              Check-in berhasil{" "}
              <small className="bg-ink px-1.5 py-1 text-[10px] font-semibold uppercase text-white">Offline</small>
            </div>
          </Float>
        </div>
      </div>
    </section>
  );
}

function PhoneMockup() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="absolute left-1/2 top-[18px] z-3 h-6 w-[88px] -translate-x-1/2 rounded-xl bg-ink" />
      <div className="relative h-full w-full overflow-hidden rounded-[37px] bg-paper text-left mq-720:rounded-[33px]">
        <span className="absolute left-3.5 top-[50px] z-2 inline-flex items-center gap-1.5 rounded-[99px] bg-[rgba(255,255,255,0.92)] py-1.5 pl-2.5 pr-3 text-[11px] font-semibold text-ink mq-720:top-[42px]">
          <Icon name="link" size={12} />
          gatenest/techtalk26
        </span>
        <div className="relative flex h-[270px] items-end overflow-hidden bg-blue p-[18px] text-white mq-720:h-[210px]">
          <i className="absolute left-[150px] top-10 h-[170px] w-[170px] rounded-[50%] bg-yellow mq-720:left-[120px] mq-720:top-[30px] mq-720:h-[140px] mq-720:w-[140px]" />
          <Icon
            name="star"
            viewBox="0 0 24 24"
            className="absolute left-[196px] top-[100px] z-1 w-[46px] text-purple mq-720:left-[160px] mq-720:top-20"
          />
          <span className="relative z-1 font-display text-[55px] font-black uppercase leading-[0.92] tracking-[-0.02em] mq-720:text-[44px]">
            Tech<br />Talk <em className="font-serif text-[1.06em] font-normal not-italic">’26</em>
          </span>
        </div>
        <div className="grid gap-2.5 px-[18px] py-4">
          <p className="text-[11px] font-bold uppercase text-blue">HIMA Informatika</p>
          <p className="text-[19px] font-bold leading-[1.2] tracking-[-0.02em]">Tech Talk 2026: AI buat Mahasiswa</p>
          <ul className="grid gap-2 text-[12px] font-medium text-muted">
            <li className="flex items-center gap-2"><Icon name="cal" size={14} />Sab, 12 Des · 13.00 WIB</li>
            <li className="flex items-center gap-2"><Icon name="pin" size={14} />Aula Barat, Bandung</li>
          </ul>
          <div className="flex items-center gap-2 text-[12px] font-semibold">
            <span className="avatars"><i>N</i><i>R</i><i>A</i></span>248 orang ikut
          </div>
          <span className="mt-0.5 flex items-center justify-center rounded-xl bg-ink p-[13px] text-[13px] font-semibold text-white">
            Daftar sekarang · Gratis
          </span>
        </div>
      </div>
    </div>
  );
}
