import Link from "next/link";
import { RevealObserver } from "@/components/interactive/RevealObserver";
import { Icon } from "@/components/ui/Icon";
import { LEGAL_EMAIL, PRIVACY, TERMS, type LegalDoc } from "@/lib/legal";
import { LegalBody } from "./LegalBody";

/** Satu template untuk Kebijakan Privasi dan Syarat & Ketentuan. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <>
      <main className="page legal container">
        <div className="legal__head reveal">
          <nav className="legal__switch" aria-label="Dokumen legal">
            {[PRIVACY, TERMS].map(({ href, label }) => (
              <Link key={href} href={href} aria-current={href === doc.href ? "page" : undefined}>{label}</Link>
            ))}
          </nav>
          <h1 className="display h-xl legal__title">{doc.title[0]} <em>{doc.title[1]}</em></h1>
          <p className="legal__updated">Terakhir diperbarui: {doc.updated}</p>
        </div>

        <LegalBody intro={doc.intro} sections={doc.sections}>
          <div className="legal__contact">
            <div>
              <h2>{doc.contactTitle}</h2>
              <p>{LEGAL_EMAIL}</p>
            </div>
            <a className="legal__btn" href={`mailto:${LEGAL_EMAIL}`}>
              Kirim email <Icon name="arrow-right-line" size={18} />
            </a>
          </div>
        </LegalBody>
      </main>
      <RevealObserver />
    </>
  );
}
