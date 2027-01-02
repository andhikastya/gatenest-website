import { FaqList } from "@/components/ui/FaqList";
import { PRICING_FAQ } from "@/lib/pricing";

export function PricingFaq() {
  return (
    <section
      className="container grid grid-cols-[440fr_792fr] gap-20 pb-[150px] pt-[120px] mq-1080:gap-12 mq-960:grid-cols-1 mq-720:gap-9 mq-720:pb-24 mq-720:pt-0"
      aria-labelledby="pricing-faq-title"
    >
      <h2 className="display h-l reveal" id="pricing-faq-title">Pertanyaan seputar <em className="block">harga</em></h2>
      <div className="reveal">
        <FaqList items={PRICING_FAQ} name="faq-harga" />
      </div>
    </section>
  );
}
