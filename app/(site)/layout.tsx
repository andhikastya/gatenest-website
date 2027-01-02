import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { IconSprite } from "@/components/ui/Icon";

/** Kerangka semua halaman: header + menu mobile, isi halaman, footer. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <IconSprite />
      <Header />
      {children}
      <Footer />
    </>
  );
}
