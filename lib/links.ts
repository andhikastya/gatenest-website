export type CtaKind = "signup" | "demo" | "sales" | "contact" | "whatsapp" | "events";

/** Ganti URL tujuan CTA di sini. Selama masih "#", tombolnya menampilkan "Coming soon" saat hover. */
export const LINKS: Record<CtaKind, string> = {
  signup: "#", // TODO: URL daftar / buat event
  demo: "#", // TODO: URL form request demo
  sales: "#", // TODO: URL / WhatsApp tim sales
  contact: "/kontak",
  whatsapp: "#", // TODO: https://wa.me/62… (nomor WhatsApp tim)
  events: "#", // TODO: URL halaman semua event
};

export const INSTAGRAM_URL = "https://www.instagram.com/gatenest.id";
