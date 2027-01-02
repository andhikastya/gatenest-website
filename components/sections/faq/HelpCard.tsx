import { Button } from "@/components/ui/Button";

export function HelpCard() {
  return (
    <div className="help-card reveal">
      <div>
        <h2 className="help-card__title">Masih butuh bantuan?</h2>
        <p className="mt-1.5 font-serif text-[24px] leading-[1.3] tracking-normal opacity-80">Tim kami siap membantu.</p>
      </div>
      <Button variant="purple" cta="contact">Hubungi kami</Button>
    </div>
  );
}
