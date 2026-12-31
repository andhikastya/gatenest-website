import { CountUp } from "@/components/interactive/CountUp";

/* Angka & kutipan masih contoh */
const STATS = [
  { target: 1200, suffix: "+", label: "event" },
  { target: 85000, suffix: "+", label: "peserta" },
  { target: 99.9, decimals: 1, suffix: "%", label: "check-in berhasil" },
];

const QUOTES = [
  { text: "“Check-in 800 orang kelar 30 menit.”", name: "Nadia", org: "BEM FT" },
  { text: "“Nggak perlu rekap spreadsheet lagi.”", name: "Raka", org: "HIMA Informatika" },
  { text: "“Laporannya langsung bisa dikirim ke klien.”", name: "Andra", org: "EO" },
];

export function Proof() {
  return (
    <section className="section proof" aria-labelledby="proof-title">
      <div className="container center">
        <h2 className="display h-xl reveal" id="proof-title">Panitia<br /><em>udah buktiin.</em></h2>
      </div>

      <div className="container">
        <div className="reveal grid grid-cols-3 border-y-[1.5px] border-ink mq-720:grid-cols-1">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`grid justify-items-center gap-3.5 px-4 py-11 text-center ${
                i > 0 ? "border-l-[1.5px] border-ink mq-720:border-l-0 mq-720:border-t-[1.5px]" : ""
              }`}
            >
              <CountUp
                target={s.target}
                decimals={s.decimals}
                suffix={s.suffix}
                className={`font-display text-[length:clamp(52px,6.7vw,96px)] font-black leading-[0.86] tracking-[-0.03em] ${i === 1 ? "text-blue" : ""}`}
              />
              <span className="font-serif text-[length:clamp(22px,2.2vw,32px)] leading-none">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="quotes">
          {QUOTES.map((q) => (
            <figure key={q.name} className="quote reveal">
              <blockquote>{q.text}</blockquote>
              <figcaption>
                <span className="avatar" aria-hidden="true">{q.name[0]}</span>
                <span>{q.name}<small>{q.org}</small></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
