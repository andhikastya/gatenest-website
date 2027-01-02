import { Icon } from "@/components/ui/Icon";

type Chip = { label: string; mod?: string; star?: boolean };

const ROW_1: Chip[] = [
  { label: "Konser", mod: "chip-xl--serif" },
  { label: "Seminar" },
  { label: "Workshop", mod: "chip-xl--purple", star: true },
  { label: "Lomba", mod: "chip-xl--serif chip-xl--yellow" },
];
const ROW_2: Chip[] = [
  { label: "Konferensi", mod: "chip-xl--serif chip-xl--yellow" },
  { label: "Webinar", mod: "chip-xl--paper" },
  { label: "Bootcamp", mod: "chip-xl--serif" },
  { label: "Gathering kantor", mod: "chip-xl--purple", star: true },
];

/** Marquee: isi digandakan 4× (3 salinan aria-hidden) agar loop mulus sampai layar ±3500px. */
function Marquee({ chips, label, reverse }: { chips: Chip[]; label: string; reverse?: boolean }) {
  return (
    <div className={`marquee${reverse ? " marquee--reverse" : ""}`}>
      {[0, 1, 2, 3].map((copy) => (
        <ul
          key={copy}
          className="marquee__track"
          aria-label={copy === 0 ? label : undefined}
          aria-hidden={copy === 0 ? undefined : true}
        >
          {chips.map((c) => (
            <li key={c.label} className={`chip-xl${c.mod ? ` ${c.mod}` : ""}`}>
              {c.star && <Icon name="shining-fill" className="chip-star" />}
              {c.label}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

export function EventTypes() {
  return (
    <section className="banner" data-theme="dark" aria-labelledby="types-title">
      <div className="container center">
        <h2 className="display h-xl reveal" id="types-title">Seminar, festival,<br /><em>konser &amp; expo.</em></h2>
        <p className="kicker reveal">Event apa pun, kecil atau besar.</p>
      </div>
      <Marquee chips={ROW_1} label="Jenis event" />
      <Marquee chips={ROW_2} label="Jenis event lainnya" reverse />
    </section>
  );
}
