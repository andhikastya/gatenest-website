import { LEGAL_EMAIL } from "@/lib/legal";

export const CONTACT_EMAIL = LEGAL_EMAIL;

/** Panjang maksimum isian; dipakai form dan pemeriksaan di server (app/api/kontak/route.ts). */
export const LIMITS = { nama: 100, email: 200, pesan: 1500 };

/** Isian tersembunyi untuk menjebak bot; orang tidak melihatnya, jadi harus kosong. */
export const TRAP_FIELD = "situs_anda";

export const TOPICS = ["Pertanyaan umum", "Bantuan teknis", "Kemitraan", "Minta demo"] as const;
export type Topic = (typeof TOPICS)[number];

/** Id pembungkus form dan dropdown topik; dipakai TopicLink untuk menuju form dengan topik terpilih. */
export const FORM_ID = "kirim-pesan";
export const TOPIC_ID = "contact-topik";

export const OFFICE_HOURS = "Senin–Jumat, 09.00–17.00 WIB";

export const ADDRESS =
  "JL. AHMAD YANI NO.53, Desa/Kelurahan Sawojajar, Kec. Kedungkandang, Kota Malang, Provinsi Jawa Timur, Kode\u00a0Pos:\u00a065118";

/**
 * Google Maps belum mengenal "Ahmad Yani No.53" di Sawojajar (pinnya jatuh di Kec. Blimbing), jadi peta
 * menunjukkan kelurahannya dulu. Kalau titik kantor sudah ada, ganti dengan nama tempat atau "lat,lng"-nya.
 */
const MAP_QUERY = encodeURIComponent("Kelurahan Sawojajar, Kedungkandang, Malang");
export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&hl=id&z=14&output=embed`;

export type ContactMessage = { nama: string; email: string; topik: string; pesan: string };

export const messageText = (m: ContactMessage) => `${m.pesan}\n\n${m.nama}\n${m.email}`;

export const messageSubject = (m: ContactMessage) => `[${m.topik}] Pesan dari ${m.nama}`;

export const mailtoUrl = (m: ContactMessage) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(messageSubject(m))}` +
  `&body=${encodeURIComponent(messageText(m).replace(/\r?\n/g, "\r\n"))}`;
