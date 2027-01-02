import Image from "next/image";
import Link from "next/link";
import { CurrentYear } from "@/components/interactive/CurrentYear";
import { Icon } from "@/components/ui/Icon";
import { INSTAGRAM_URL, LINKS } from "@/lib/links";
import { SHOW } from "@/lib/sections";

const COLUMNS = [
  {
    title: "Produk",
    links: [
      { href: "/#cara-kerja", label: "Cara kerja" },
      { href: "/#fitur", label: "Fitur" },
      ...(SHOW.events ? [{ href: "/#event", label: "Jelajahi event" }] : []),
    ],
  },
  {
    title: "Bantuan",
    links: [
      { href: LINKS.demo, label: "Request demo" },
      ...(SHOW.faq ? [{ href: "/faq", label: "FAQ" }] : []),
      ...(SHOW.contact ? [{ href: "/kontak", label: "Kontak" }] : []),
      ...(SHOW.legal
        ? [{ href: "/privasi", label: "Kebijakan privasi" }, { href: "/syarat", label: "Syarat & ketentuan" }]
        : []),
    ],
  },
  {
    title: "Sosial",
    links: [{ href: INSTAGRAM_URL, label: "Instagram" }],
  },
];

const divider = "border-t border-[rgba(242,242,242,0.16)]";
const linkClass =
  "font-serif text-[21px] leading-[1.05] opacity-85 transition-[opacity,color] duration-200 ease-[ease] hover:text-purple hover:opacity-100";

export function Footer() {
  return (
    <footer className="bg-ink pb-8 text-bg" data-theme="dark">
      <div className="container">
        <div className={`grid grid-cols-[1fr_repeat(3,220px)] gap-8 pt-14 ${divider} mq-960:grid-cols-3 mq-560:grid-cols-2`}>
          <div className="grid content-start justify-items-start gap-5 mq-960:col-span-full">
            <Link href="/#top" aria-label="GateNEST — ke beranda">
              <Image
                src="/logo-gatenest-white.svg"
                alt="GateNEST"
                width={136}
                height={96}
                className="h-24 w-auto mq-720:h-[72px]"
              />
            </Link>
            <p className="font-serif text-[26px] leading-[1.05] opacity-80">Event-mu, cukup satu link.</p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="mb-2.5 font-display text-[16px] font-black uppercase tracking-[-0.02em]">{col.title}</h3>
              <ul className="grid gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith("/") ? (
                      <Link href={l.href} className={linkClass}>{l.label}</Link>
                    ) : (
                      <a
                        href={l.href}
                        {...(l.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                        className={linkClass}
                      >
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className={`mt-16 flex flex-wrap items-center justify-between gap-4 pt-5 text-[12px] font-medium ${divider}`}>
          <span className="opacity-70">© <CurrentYear /> GateNEST</span>
          <a
            className="grid h-[34px] w-[34px] place-items-center bg-[rgba(242,242,242,0.16)] text-white hover:bg-blue"
            href="#top"
            aria-label="Kembali ke atas"
          >
            <Icon name="arrow-up-line" size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
