import { Icon } from "@/components/ui/Icon";
import { COMPARE, PLANS, type CompareValue } from "@/lib/pricing";
import { Period } from "./Period";

function Value({ value }: { value: CompareValue }) {
  if (value === true) {
    return (
      <span className="tick">
        <Icon name="check-line" size={18} />
        <span className="sr-only">Ya</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <>
        <Icon name="subtract-line" size={22} className="text-line" />
        <span className="sr-only">Tidak</span>
      </>
    );
  }
  if (value === "∞") {
    return (
      <>
        <Icon name="infinity-line" size={28} />
        <span className="sr-only">Tak terbatas</span>
      </>
    );
  }
  return <span className="font-display text-[18px] tracking-normal">{value}</span>;
}

function Tip({ id, label, text }: { id: string; label: string; text: string }) {
  return (
    <span className="tip">
      {label}
      <button type="button" className="tip__btn" aria-label={`Penjelasan ${label}`} aria-describedby={id}>
        <Icon name="information-line" size={20} />
      </button>
      <span className="tip__box" role="tooltip" id={id}>{text}</span>
    </span>
  );
}

/** role="…" ditulis eksplisit karena tabelnya disusun dengan CSS grid (peran bawaan <table> bisa hilang). */
export function Compare() {
  return (
    <section className="bg-paper py-[140px] mq-720:py-24" aria-labelledby="compare-title">
      <div className="container">
        <h2 className="display h-l compare-title reveal" id="compare-title">Bandingkan <em>semua fitur</em></h2>

        <table className="compare" role="table" aria-labelledby="compare-title">
          <thead role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col">Fitur</th>
              {PLANS.map((plan) => (
                <th key={plan.name} role="columnheader" scope="col">
                  <span className="compare__plan">{plan.name}</span>
                  <small><Period text={plan.tablePrice} /></small>
                </th>
              ))}
            </tr>
          </thead>
          {COMPARE.map((group) => (
            <tbody key={group.title} role="rowgroup">
              <tr role="row">
                <th role="rowheader" scope="rowgroup" colSpan={4} className="compare__group">{group.title}</th>
              </tr>
              {group.rows.map((row) => (
                <tr key={row.label} role="row" className="compare__row">
                  <th role="rowheader" scope="row">
                    {row.tip ? <Tip id={`tip-${row.label.toLowerCase().replaceAll(" ", "-")}`} label={row.label} text={row.tip} /> : row.label}
                  </th>
                  {row.values.map((value, i) => (
                    <td key={PLANS[i].name} role="cell"><Value value={value} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </section>
  );
}
