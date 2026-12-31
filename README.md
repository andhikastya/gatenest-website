# GateNEST — Homepage (Next.js + Tailwind)

Port dari halaman statis `Gatenest/index.html` ke Next.js (App Router) + Tailwind CSS v4.
Tampilan dijaga identik dengan versi HTML (diverifikasi dengan pixel diff di 1440/1080/960/720/390 px).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Struktur

```
app/
  layout.tsx            font (next/font), metadata, skrip penanda .js
  page.tsx              susunan section
  globals.css           token @theme, custom variant breakpoint, import layer
  styles/base.css       reset asli (pengganti preflight Tailwind)
  styles/components.css aturan yang bergantung pada cascade/state global
components/
  layout/               Intro (portal gerbang), Header + menu mobile, Footer
  sections/             Hero, HowItWorks, EventTypes, Features, MoreFeatures, Events, Proof, ClosingCta
  interactive/          client component: HoverCard, Float (parallax), LiveQr, CountUp, ToggleGroup, ...
  ui/                   Button, Icon/IconSprite, Qr, StickerRing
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
