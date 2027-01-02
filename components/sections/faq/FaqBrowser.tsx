"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { FaqList } from "@/components/ui/FaqList";
import { Icon } from "@/components/ui/Icon";
import { PageBadge } from "@/components/ui/PageBadge";
import { FAQ, FIRST_CATEGORY, searchFaq } from "@/lib/faq";

/** Hero + daftar pertanyaan. Mencari mencakup semua kategori; memilih kategori mengosongkan pencarian. */
export function FaqBrowser({ children }: { children: ReactNode }) {
  const input = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState(FIRST_CATEGORY);
  const [query, setQuery] = useState("");

  const results = searchFaq(query);
  const groups = results ?? FAQ.filter(({ title }) => title === category);
  const count = groups.reduce((sum, { items }) => sum + items.length, 0);

  // Tombol "/" langsung ke kolom cari, kecuali sedang mengetik atau ada dialog terbuka
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable], dialog")) return;
      e.preventDefault();
      input.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const clear = () => {
    setQuery("");
    input.current?.focus();
  };

  return (
    <>
      <section className="faq-hero" aria-labelledby="faq-title">
        <div className="container grid justify-items-center gap-7 text-center">
          <PageBadge>FAQ</PageBadge>
          <h1 className="display h-xl reveal" id="faq-title">
            Pertanyaan <br className="hidden mq-720:inline" />yang<br /><em>sering diajukan</em>
          </h1>

          <form className="faq-search reveal" role="search" onSubmit={(e) => { e.preventDefault(); input.current?.blur(); }}>
            <Icon name="search-line" size={22} />
            <input
              ref={input}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Escape") setQuery(""); }}
              placeholder="Cari pertanyaan…"
              aria-label="Cari pertanyaan"
              aria-keyshortcuts="/"
              enterKeyHint="search"
              autoComplete="off"
            />
            {query ? (
              <button className="faq-search__clear" type="button" aria-label="Hapus pencarian" onClick={clear}>
                <Icon name="close-line" size={18} />
              </button>
            ) : (
              <kbd aria-hidden="true">/</kbd>
            )}
          </form>

          <div className="faq-tabs reveal" role="group" aria-label="Kategori pertanyaan">
            {FAQ.map(({ title }) => (
              <button
                key={title}
                type="button"
                aria-pressed={!results && title === category}
                onClick={() => { setCategory(title); setQuery(""); }}
              >
                {title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="faq-body container" aria-label="Daftar pertanyaan">
        <p className="sr-only" role="status">{results && `${count} pertanyaan ditemukan`}</p>

        {/* key kategori: pindah kategori memulai accordion dari awal (pertanyaan pertama terbuka) */}
        <div className="reveal grid gap-14">
          {groups.map(({ title, items }) => (
            <div key={`${title}-${results ? "cari" : "kategori"}`}>
              <div className="mb-5 flex flex-wrap items-center gap-x-3 mq-720:mb-2">
                <h2 className="faq-body__title">{title}</h2>
                <span className="rounded-[99px] bg-yellow px-2.5 py-1 text-[12px] font-bold leading-[15px] tracking-normal">
                  {items.length} pertanyaan
                </span>
              </div>
              <FaqList items={items} name="faq-halaman" openFirst={!results} spaced />
            </div>
          ))}

          {count === 0 && (
            <div className="py-10 text-center">
              <h2 className="faq-body__title">Belum ketemu</h2>
              <p className="text-[17px] font-medium text-muted">
                Belum ada jawaban untuk “{query.trim()}”. Coba kata lain atau pilih kategori di atas.
              </p>
            </div>
          )}
        </div>

        {children}
      </section>
    </>
  );
}
