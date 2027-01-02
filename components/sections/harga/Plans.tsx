import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { PLANS, type Plan } from "@/lib/pricing";
import { Period } from "./Period";

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <li className={`plan plan--${plan.tone} reveal`}>
      {plan.badge && (
        <p className="sticker sticker--tag sticker--yellow sticker--outlined plan__badge">{plan.badge}</p>
      )}
      <div>
        <h2 className="font-display text-[30px] uppercase leading-[47px] tracking-normal">{plan.name}</h2>
        <p className="plan__soft mt-1 font-serif text-[24px] leading-[31px] tracking-normal">{plan.target}</p>
      </div>
      <div>
        <p className="plan__price"><Period text={plan.price} /></p>
        <p className="plan__soft mt-1 text-[15px] font-semibold leading-[18px] tracking-normal"><Period text={plan.note} /></p>
      </div>
      <ul className="plan__features">
        {plan.features.map((f) => (
          <li key={f}>
            <span className="tick"><Icon name="check-line" size={18} /></span>
            {f}
          </li>
        ))}
      </ul>
      <div className="plan__cta">
        <Button variant={plan.cta.variant} cta={plan.cta.kind}>{plan.cta.label}</Button>
      </div>
    </li>
  );
}

export function Plans() {
  return (
    <section className="container pb-[140px] pt-10 mq-720:pb-24" aria-label="Pilihan paket">
      <ul className="plans">
        {PLANS.map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </ul>
    </section>
  );
}
