import type { FaqItem } from "@/lib/faq";
import { Icon } from "./Icon";

type FaqListProps = {
  items: FaqItem[];
  /** Grup accordion: membuka satu pertanyaan menutup yang lain dengan `name` sama. Jangan dipakai di dua halaman. */
  name: string;
  openFirst?: boolean;
  /** Jarak antar pertanyaan, tanpa garis paling atas. */
  spaced?: boolean;
};

/** Alamat email di dalam jawaban otomatis jadi link. */
function Answer({ text }: { text: string }) {
  return text
    .split(/([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/)
    .map((part, i) => (i % 2 ? <a key={i} href={`mailto:${part}`}>{part}</a> : part));
}

export function FaqList({ items, name, openFirst = true, spaced = false }: FaqListProps) {
  return (
    <div className={`faq${spaced ? " faq--spaced" : ""}`}>
      {items.map(({ q, a }, i) => (
        <details key={q} name={name} open={openFirst && i === 0}>
          <summary>
            {q}
            <i><Icon name="add-line" size={24} /><Icon name="subtract-line" size={24} /></i>
          </summary>
          <p><Answer text={a} /></p>
        </details>
      ))}
    </div>
  );
}
