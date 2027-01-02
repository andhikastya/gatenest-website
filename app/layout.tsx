import type { Metadata, Viewport } from "next";
import { Bowlby_One, Inter, Instrument_Serif, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  weight: "900",
  subsets: ["latin"],
});

// Font display revisi Figma; dipakai halaman selain beranda dan section .banner, .more, .events di beranda
const bowlby = Bowlby_One({
  variable: "--font-bowlby",
  weight: "400",
  subsets: ["latin"],
  preload: false,
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GateNEST — Event-mu, cukup satu link.",
  description:
    "Bikin halaman event, terima pendaftaran, dan scan tiket di pintu masuk. Semua dari satu tempat. Gratis untuk event kampus.",
  icons: { icon: { url: "/logo-gatenest-primary.svg", type: "image/svg+xml" } },
};

export const viewport: Viewport = {
  themeColor: "#f2f2f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${schibsted.variable} ${bowlby.variable} ${instrument.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Tandai JS aktif sebelum paint: state awal animasi intro & reveal bergantung pada .js.
            Intro gerbang hanya untuk kunjungan yang mulai dari beranda. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(c){c.add('js');if(location.pathname!=='/')c.add('intro-done','intro-skip')})(document.documentElement.classList)",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
