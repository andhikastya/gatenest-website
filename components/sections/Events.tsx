import Image from "next/image";
import { EventStrip } from "@/components/interactive/EventStrip";
import { Button } from "@/components/ui/Button";

type EventItem = { photo: string; tag: string; name: string; meta: string };

/* Data event masih contoh kurasi; yang pertama tampil di tengah. */
const EVENTS: EventItem[] = [
  { photo: "/events/seminar.jpg", tag: "Seminar", name: "Tech Talk 2026", meta: "Sab, 12 Des · Bandung" },
  { photo: "/events/konser.jpg", tag: "Konser", name: "Festival Musik Kampus", meta: "Sab, 9 Jan · Yogyakarta" },
  { photo: "/events/bootcamp.jpg", tag: "Bootcamp", name: "Bootcamp UI/UX Pemula", meta: "Min, 13 Des · Jakarta" },
  { photo: "/events/makrab.jpg", tag: "Gathering", name: "Gathering Komunitas 2026", meta: "Sab, 19 Des · Bandung" },
  { photo: "/events/webinar.jpg", tag: "Webinar", name: "Seminar Karier 101", meta: "Kam, 17 Des · Malang" },
];

/** `copy`: salinan pengisi strip; tetap bisa diklik, tapi disembunyikan dari screen reader & Tab. */
function EventCard({ event, copy }: { event: EventItem; copy?: boolean }) {
  return (
    <article className="event-card" aria-hidden={copy || undefined}>
      <a href="#" tabIndex={copy ? -1 : undefined}>
        <Image src={event.photo} alt="" width={636} height={880} draggable={false} />
        <span className="event-card__tag">{event.tag}</span>
        <div className="event-card__info">
          <h3>{event.name}</h3>
          <p>{event.meta}</p>
        </div>
      </a>
    </article>
  );
}

export function Events() {
  return (
    <section className="section events" id="event" aria-labelledby="events-title">
      <div className="container center">
        <p className="kicker reveal">Lihat event yang lagi<br />buka pendaftaran.</p>
        <h2 className="display h-xl reveal" id="events-title">Event seru<br /><em>di sekitarmu.</em></h2>
      </div>

      <EventStrip
        cards={EVENTS.map((event) => ({
          card: <EventCard event={event} />,
          copy: <EventCard event={event} copy />,
        }))}
      />

      <div className="container btn-row justify-center">
        <Button cta="events">Lihat semua event</Button>
      </div>
    </section>
  );
}
