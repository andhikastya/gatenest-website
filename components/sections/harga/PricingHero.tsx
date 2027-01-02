import { PageBadge } from "@/components/ui/PageBadge";
import { PeriodToggle } from "./Period";

export function PricingHero() {
  return (
    <section className="pricing-hero" aria-labelledby="pricing-title">
      <div className="sticker sticker--round sticker--purple sticker--outlined pricing-hero__round" aria-hidden="true">
        <span>Mulai dari<b>Rp0</b></span>
      </div>
      <div className="sticker sticker--tag sticker--yellow sticker--outlined pricing-hero__tag" aria-hidden="true">
        Bayar saat<br />butuh
      </div>

      <div className="container grid justify-items-center gap-7 text-center">
        <PageBadge>Harga</PageBadge>
        <h1 className="display h-xl reveal" id="pricing-title">
          Harga yang<br />tumbuh bersama<br /><em>event-mu.</em>
        </h1>
        <p className="reveal text-[17px] font-medium text-muted mq-720:max-w-[19em]">
          Mulai gratis. Bayar hanya saat butuh kapasitas dan fitur lebih.
        </p>
        <PeriodToggle />
      </div>
    </section>
  );
}
