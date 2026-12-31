import { Button } from "@/components/ui/Button";
import { StickerRing } from "@/components/ui/StickerRing";

export function ClosingCta() {
  return (
    <section className="cta" id="mulai" data-theme="dark" aria-labelledby="cta-title">
      <div className="cta__sticker cta__sticker--ring" aria-hidden="true">
        <StickerRing id="ring-cta" tone="yellow" text="Nggak pakai ribet ✱ Nggak pakai ribet ✱ " />
      </div>

      <div className="container center">
        <h2 className="display h-xxl reveal" id="cta-title">Yuk, bikin event<br /><em>berikutnya.</em></h2>
        <div className="btn-row reveal">
          <Button variant="purple" cta="signup">Buat event gratis</Button>
          <Button variant="paper" cta="demo">Request demo</Button>
        </div>
      </div>
    </section>
  );
}
