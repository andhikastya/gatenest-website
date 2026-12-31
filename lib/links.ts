export type CtaKind = "signup" | "demo" | "events";

/** Ganti URL tujuan CTA di sini. Selama masih "#", tombolnya menampilkan "Coming soon" saat hover. */
export const LINKS: Record<CtaKind, string> = {
  signup: "#", // TODO: URL daftar / buat event
  demo: "#", // TODO: URL form request demo
  events: "#", // TODO: URL halaman semua event
};

export const INSTAGRAM_URL = "https://www.instagram.com/gatenest.id";
