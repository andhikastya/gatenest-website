import { BuilderMock } from "@/components/interactive/BuilderMock";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Qr } from "@/components/ui/Qr";

const bubble = "max-w-[82%] rounded-xl px-[11px] py-[9px] text-[12px] leading-[1.4]";

function ChatMock() {
  return (
    <div className="mock absolute inset-0 flex flex-col gap-2 bg-chat px-3 pb-3.5">
      <div className="-mx-3 mb-1 flex items-center gap-2.5 bg-white px-3.5 py-3 text-[13px] font-bold">
        <i className="grid h-[30px] w-[30px] flex-none place-items-center rounded-[50%] bg-blue font-display text-[13px] font-black not-italic text-white">
          G
        </i>
        <div>
          GateNEST<small className="block text-[10px] font-medium text-green">akun bisnis resmi</small>
        </div>
      </div>
      <div className={`${bubble} bg-white`}>
        Halo Raka! Pendaftaran kamu untuk <b>Expo Kampus 2026</b> berhasil.
      </div>
      <div className={`${bubble} grid w-[150px] gap-1.5 bg-white`}>
        <Qr seed={3} />
        <span className="text-[10px] font-bold uppercase text-muted">Tiket · #EK-0117</span>
      </div>
      <div className={`${bubble} self-end bg-[rgba(61,167,85,0.22)]`}>Mantap, makasih!</div>
    </div>
  );
}

function ScanMock() {
  return (
    <div className="mock absolute inset-0 grid grid-rows-[auto_1fr_auto] gap-3.5 bg-ink p-3.5 text-white">
      <div className="flex items-center justify-between text-[11px] font-semibold">
        <span className="inline-flex items-center gap-1.5 rounded-[99px] bg-yellow px-2.5 py-1 text-ink before:h-1.5 before:w-1.5 before:rounded-[50%] before:bg-ink before:content-['']">
          Mode offline
        </span>
        <span>Pintu A</span>
      </div>
      <div className="scan-frame relative grid place-items-center">
        <Qr seed={11} className="w-[150px]" />
        <i className="scan-line" />
      </div>
      <div className="flex items-center justify-between rounded-[10px] bg-green px-3 py-2.5 text-[13px] font-bold">
        <span className="inline-flex items-center gap-1"><Icon name="check-line" size={18} />Check-in berhasil</span>
        <small className="text-[11px] font-medium">517 / 642 hadir</small>
      </div>
    </div>
  );
}

const STEPS = [
  { tone: "blue", no: "01", media: <BuilderMock />, title: "Bikin halaman event", text: "Isi detail, pilih tampilan, publikasikan." },
  { tone: "purple", no: "02", media: <ChatMock />, title: "Peserta daftar", text: "Kirim link. Tiket QR langsung masuk WhatsApp." },
  { tone: "orange", no: "03", media: <ScanMock />, title: "Scan di pintu masuk", text: "Sinyal hilang? Check-in tetap jalan." },
];

export function HowItWorks() {
  return (
    <section className="section how" id="cara-kerja" aria-labelledby="how-title">
      <div className="container center">
        <p className="kicker reveal">Semua yang panitia dan peserta<br />butuhkan, di satu tempat.</p>
        <h2 className="display h-xl reveal" id="how-title">Satu link.<br /><em>Semua beres.</em></h2>
      </div>

      <ol className="steps">
        {STEPS.map((s) => (
          <li key={s.no} className={`step step--${s.tone} reveal`}>
            <span className="step__no">{s.no}</span>
            <div className="step__media">{s.media}</div>
            <div className="step__body">
              <h3 className="display">{s.title}</h3>
              <p>{s.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="how__cta reveal">
        <Button cta="signup">Buat event gratis</Button>
      </div>
    </section>
  );
}
