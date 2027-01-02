import { Button } from "@/components/ui/Button";
import { StickerRing } from "@/components/ui/StickerRing";

export function EnterpriseCta() {
  return (
    <section className="cta cta--enterprise" data-theme="dark" aria-labelledby="enterprise-title">
      <div className="cta__sticker cta__sticker--ring" aria-hidden="true">
        <StickerRing id="ring-enterprise" tone="yellow" text="Nggak pakai ribet ✱ Nggak pakai ribet ✱ " />
      </div>
      <div className="sticker sticker--tag sticker--orange cta__reply" aria-hidden="true">
        Balasan<br />1×24 jam
      </div>

      <div className="container center">
        <h2 className="display h-xxl reveal" id="enterprise-title">
          Butuh paket<br />khusus untuk<br /><em>banyak event?</em>
        </h2>
        <p className="reveal mb-8 text-[17px] font-medium text-[rgba(242,242,242,0.75)]">
          Ceritakan kebutuhanmu, kami siapkan penawaran dalam 1×24 jam kerja.
        </p>
        <div className="btn-row reveal">
          <Button variant="purple" cta="demo">Request demo</Button>
          <Button variant="paper" cta="sales">Hubungi sales</Button>
        </div>
        <p className="reveal mt-8 text-[13px] font-medium leading-[1.3]">Untuk EO, korporat, dan kampus dengan banyak event</p>
      </div>
    </section>
  );
}
