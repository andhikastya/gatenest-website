import { CtaLink, Roll } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PageBadge } from "@/components/ui/PageBadge";
import { CONTACT_EMAIL, OFFICE_HOURS } from "@/lib/contact";
import { TopicLink } from "./TopicLink";

/** Tiga kartu kanal: WhatsApp, email, kemitraan. */
export function ContactChannels() {
  return (
    <section className="contact-hero container" aria-labelledby="contact-title">
      <PageBadge>Kontak</PageBadge>
      <h1 className="display h-xl reveal" id="contact-title">
        Ada yang bisa <em>kami bantu?</em>
      </h1>

      <ul className="channels reveal">
        <li className="channel channel--wa">
          <span className="channel__icon"><Icon name="whatsapp-fill" size={30} /></span>
          <h2>WhatsApp</h2>
          <p>Balasan dalam 1 jam kerja.</p>
          <CtaLink cta="whatsapp" className="channel__link">
            <Roll cta="whatsapp" text="Chat sekarang" />
            <Icon name="arrow-right-line" size={16} />
          </CtaLink>
        </li>
        <li className="channel channel--email">
          <span className="channel__icon"><Icon name="at-line" size={22} /></span>
          <h2>Email</h2>
          <p>{CONTACT_EMAIL}</p>
          <a className="channel__link" href={`mailto:${CONTACT_EMAIL}`}>
            Kirim email
            <Icon name="arrow-right-line" size={16} />
          </a>
        </li>
        <li className="channel channel--partner">
          <span className="channel__icon"><Icon name="shining-fill" size={20} /></span>
          <h2>Kemitraan &amp; Media</h2>
          <p>Untuk sponsor, kampus, event organizer, promotor dan media.</p>
          <TopicLink topic="Kemitraan" className="channel__link">
            Ajukan kerja sama
            <Icon name="arrow-right-line" size={16} />
          </TopicLink>
        </li>
      </ul>

      <p className="contact-hours reveal">Jam operasional: {OFFICE_HOURS}</p>
    </section>
  );
}
