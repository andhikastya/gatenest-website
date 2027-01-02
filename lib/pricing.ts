import type { CtaKind } from "@/lib/links";

/**
 * Isi halaman /harga. Harga, kuota, dan pembagian fitur masih CONTOH dari file desain;
 * sesuaikan di sini setelah ada keputusan bisnis.
 */

/** Teks yang berubah mengikuti toggle "Per Event / Tahunan"; string biasa = sama di keduanya. */
export type PeriodText = string | { event: string; year: string };

/** Potongan harga langganan tahunan, tampil di badge toggle. */
export const YEARLY_BADGE = "Hemat 20%";

export type Plan = {
  name: string;
  target: string;
  price: PeriodText;
  note: PeriodText;
  /** Teks kecil di bawah nama paket pada tabel perbandingan. */
  tablePrice: PeriodText;
  features: string[];
  cta: { kind: CtaKind; label: string; variant: "ink" | "paper" | "purple" };
  tone: "paper" | "blue" | "ink";
  badge?: string;
};

export const PLANS: Plan[] = [
  {
    name: "Gratis",
    target: "Untuk event kampus",
    price: "Rp0",
    note: "selamanya",
    tablePrice: "Rp0",
    features: ["Sampai 300 peserta/event", "1 event aktif", "Check-in offline"],
    cta: { kind: "signup", label: "Coba gratis", variant: "ink" },
    tone: "paper",
  },
  {
    name: "Pro",
    target: "Untuk event besar",
    // Tahunan belum ada di desain: 249.000 dikurangi 20% = 199.200
    price: { event: "Rp249rb", year: "Rp199rb" },
    note: { event: "per event", year: "per event, ditagih tahunan" },
    tablePrice: { event: "Rp249rb/event", year: "Rp199rb/event" },
    features: ["Sampai 2.000 peserta", "Custom domain", "E-sertifikat", "Laporan lengkap"],
    cta: { kind: "signup", label: "Mulai Pro", variant: "paper" },
    tone: "blue",
    badge: "Paling populer",
  },
  {
    name: "Enterprise",
    target: "Untuk EO & korporat",
    price: "Custom",
    note: "sesuai kebutuhan",
    tablePrice: "Custom",
    features: ["Peserta tak terbatas", "Multi-event & sub-akun", "SLA & account manager"],
    cta: { kind: "demo", label: "Request demo", variant: "purple" },
    tone: "ink",
  },
];

/** true = centang, false = strip, "∞" = tak terbatas, selain itu ditulis apa adanya. */
export type CompareValue = boolean | string;

export type CompareGroup = {
  title: string;
  /** Urutan `values` sama dengan urutan PLANS. */
  rows: { label: string; tip?: string; values: [CompareValue, CompareValue, CompareValue] }[];
};

export const COMPARE: CompareGroup[] = [
  {
    title: "Landing page",
    rows: [
      { label: "Template event", values: [true, true, true] },
      { label: "Custom domain", values: [false, true, true] },
      { label: "Hapus branding GateNEST", values: [false, false, true] },
    ],
  },
  {
    title: "Registrasi",
    rows: [
      { label: "Peserta per event", values: ["300", "2.000", "∞"] },
      { label: "Form custom", values: [true, true, true] },
      { label: "Tiket berbayar", values: [false, true, true] },
    ],
  },
  {
    title: "Check-in",
    rows: [
      {
        label: "Mode offline",
        tip: "Mode offline: scanner tetap berfungsi tanpa internet dan tersinkron otomatis.",
        values: [true, true, true],
      },
      { label: "Petugas scan", values: ["2", "10", "∞"] },
      { label: "Multi-gate & sub-akun", values: [false, false, true] },
    ],
  },
  {
    title: "Laporan",
    rows: [
      { label: "Dashboard real-time", values: [true, true, true] },
      { label: "Ekspor data", values: [false, true, true] },
      { label: "E-sertifikat", values: [false, true, true] },
    ],
  },
  {
    title: "Dukungan",
    rows: [
      { label: "Bantuan email", values: [true, true, true] },
      { label: "Chat prioritas", values: [false, true, true] },
      { label: "SLA & account manager", values: [false, false, true] },
    ],
  },
];

export const PRICING_FAQ = [
  {
    q: "Apakah ada biaya per tiket untuk event berbayar?",
    a: "Ada biaya layanan kecil per tiket terjual, dipotong otomatis saat pencairan dana. Event gratis tidak dikenai biaya per tiket.",
  },
  {
    q: "Bisa upgrade di tengah event berjalan?",
    a: "Bisa. Upgrade langsung aktif tanpa mengganggu pendaftaran, dan kamu hanya membayar selisih harganya.",
  },
  {
    q: "Bagaimana kebijakan refund?",
    a: "Refund penuh dalam 7 hari setelah pembayaran selama event belum berjalan. Hubungi tim support untuk prosesnya.",
  },
  {
    q: "Apa yang terjadi jika peserta melebihi kuota?",
    a: "Pendaftaran otomatis ditutup saat kuota penuh. Kamu bisa upgrade paket atau mengaktifkan daftar tunggu.",
  },
];
