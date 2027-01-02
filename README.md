# GateNEST — Website (Next.js + Tailwind)

Port dari halaman statis `Gatenest/index.html` ke Next.js (App Router) + Tailwind CSS v4.
Halaman: `/` (beranda), `/harga`, `/faq`, `/kontak`, `/privasi`, dan `/syarat`. Tampilan beranda dijaga identik dengan versi HTML (diverifikasi dengan pixel diff di 1440/1080/960/720/390 px).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Struktur

```
app/
  layout.tsx            font (next/font), metadata, skrip penanda .js
  (site)/layout.tsx     kerangka semua halaman: header, footer, sprite ikon
  (site)/page.tsx       susunan section beranda
  (site)/harga/page.tsx susunan section halaman harga
  (site)/faq/page.tsx   halaman FAQ: pencarian, kategori, kartu bantuan
  (site)/kontak/page.tsx halaman kontak: kartu kanal, form pesan, peta + alamat
  (site)/privasi, syarat  dua dokumen legal dengan satu template (LegalPage)
  api/kontak/route.ts   penerima form kontak, diteruskan ke email lewat SMTP
  globals.css           token @theme, custom variant breakpoint, import layer
  styles/base.css       reset asli (pengganti preflight Tailwind)
  styles/components.css aturan yang bergantung pada cascade/state global
  styles/halaman.css    dipakai bersama semua halaman selain beranda (font judul, accordion FAQ)
  styles/harga.css      aturan khusus halaman harga
  styles/faq.css        aturan khusus halaman FAQ
  styles/legal.css      aturan khusus halaman privasi & syarat
  styles/kontak.css     aturan khusus halaman kontak
components/
  layout/               Intro (portal gerbang), Header + menu mobile, Footer
  sections/             Hero, HowItWorks, EventTypes, Features, MoreFeatures, Events, Proof, ClosingCta
  sections/harga/       PricingHero, Plans, Compare, Payment, PricingFaq, EnterpriseCta
  sections/faq/         FaqBrowser (cari + kategori), HelpCard
  sections/kontak/      ContactChannels, ContactForm, OfficeLocation, TopicLink
  sections/legal/       LegalPage, LegalBody (daftar isi menempel + isi bernomor)
  interactive/          client component: HoverCard, Float (parallax), LiveQr, CountUp, ToggleGroup, ...
  ui/                   Button, FaqList, Icon/IconSprite, PageBadge, Qr, StickerRing
lib/                    links CTA, saklar show/hide section, generator QR dekoratif, hook scroll
public/                 logo, foto hero, foto event
```

## Catatan styling

- **Preflight Tailwind tidak dipakai.** Reset asli ada di `styles/base.css`, jadi default elemen sama persis.
- **Breakpoint:** pakai `mq-1360:`, `mq-1080:`, `mq-960:`, `mq-720:`, `mq-560:` (`max-width` inklusif,
  sama seperti CSS asli). Jangan pakai `max-md:` dkk. karena memakai `<`, jadi beda 1px di batasnya.
- **`hover:`** di-override tanpa `@media (hover: hover)`, mengikuti CSS asli.
- Elemen yang berdiri sendiri ditulis dengan utility. Yang bergantung pada state global (`.js`,
  `.intro-done`, `.is-in`), nth-child, sticky, atau pseudo-element yang rumit ada di `components.css`.
- URL tujuan CTA diatur di `lib/links.ts`.
- Harga, kuota, tabel fitur, dan FAQ halaman harga diatur di `lib/pricing.ts` (angkanya masih contoh dari desain).
- Pertanyaan halaman FAQ diatur di `lib/faq.ts`; isinya dari dokumen FAQ tim.
- Alamat, jam operasional, topik, dan peta halaman kontak diatur di `lib/contact.ts`.
- Form kontak dikirim ke email tim lewat SMTP oleh `app/api/kontak/route.ts`. Salin `.env.example` menjadi `.env.local` dan isi
  `SMTP_PASS`; di Vercel isi variabel yang sama. Selama belum diisi, form membuka aplikasi email pengunjung.
- Ikon dari [Remix Icon](https://remixicon.com), daftarnya di `components/ui/Icon.tsx`.
- Teks legal diatur di `lib/legal.ts`, isinya dari dokumen tim (29 Des 2026).
