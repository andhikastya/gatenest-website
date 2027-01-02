import { YEARLY_BADGE, type PeriodText } from "@/lib/pricing";

/** Toggle harga. Pilihannya dibaca CSS lewat :has() (lihat harga.css), jadi tidak butuh JavaScript. */
export function PeriodToggle() {
  return (
    <fieldset className="period reveal">
      <legend className="sr-only">Tampilkan harga</legend>
      <label>
        <input className="sr-only" type="radio" name="periode-harga" value="event" defaultChecked />
        Per Event
      </label>
      <label>
        <input className="sr-only" type="radio" name="periode-harga" value="tahunan" id="periode-tahunan" />
        Tahunan <span className="period__badge">{YEARLY_BADGE}</span>
      </label>
    </fieldset>
  );
}

export function Period({ text }: { text: PeriodText }) {
  if (typeof text === "string") return text;
  return (
    <>
      <span data-period="event">{text.event}</span>
      <span data-period="year">{text.year}</span>
    </>
  );
}
