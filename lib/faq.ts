export type FaqItem = { q: string; a: string };
export type FaqCategory = { title: string; items: FaqItem[] };

/** Kategori yang terbuka saat halaman /faq pertama dibuka. */
export const FIRST_CATEGORY = "Check-in";

/** Isi halaman /faq, dari dokumen "FAQ GateNEST.pdf" (29 Des 2026). Alamat email otomatis jadi link. */
export const FAQ: FaqCategory[] = [
  {
    title: "Umum",
    items: [
      {
        q: "Apa itu GateNEST?",
        a: "GateNEST adalah platform untuk membuat event, mendaftarkan peserta, menerbitkan tiket, dan melakukan check-in.",
      },
      {
        q: "Siapa saja yang bisa menggunakan GateNEST?",
        a: "Ada dua peran. Panitia membuat akun untuk menyelenggarakan event dan mendapatkan laporan hasil event secara detail. Peserta mendaftar atau memperoleh tiket untuk event tertentu.",
      },
      {
        q: "Apakah peserta perlu membuat akun?",
        a: "Tidak perlu. Peserta cukup mengisi formulir pendaftaran.",
      },
      {
        q: "Siapa yang bertanggung jawab atas penyelenggaraan event?",
        a: "Panitia bertanggung jawab penuh atas penyelenggaraan event, termasuk perizinan, keselamatan, dan layanan kepada peserta. GateNEST adalah penyedia platform dan tidak bertanggung jawab atas kualitas atau pembatalan event.",
      },
    ],
  },
  {
    title: "Registrasi",
    items: [
      {
        q: "Bagaimana cara mendaftar event?",
        a: "Buka halaman event dan ikuti langkah pendaftaran yang ditampilkan. Panduan lengkap akan segera ditambahkan.",
      },
      {
        q: "Data apa saja yang diminta saat mendaftar?",
        a: "Nama, alamat email, nomor WhatsApp, dan jawaban atas pertanyaan dalam formulir pendaftaran.",
      },
      {
        q: "Bagaimana saya menerima tiket?",
        a: "Tiket dikirim melalui email. Tiket juga dikirim melalui WhatsApp jika panitia memilih opsi tersebut.",
      },
      {
        q: "Apakah data saya bisa diubah setelah mendaftar?",
        a: "Bisa. Peserta dapat mengubah data pendaftaran melalui link yang ada di email.",
      },
      {
        q: "Apa yang terjadi jika kuota sudah penuh?",
        a: "Button pembelian tiket tidak bisa diklik (disable) atau berubah warna.",
      },
    ],
  },
  {
    title: "Check-in",
    items: [
      {
        q: "Bagaimana mencegah tiket di-screenshot dan dipakai orang lain?",
        a: "Kode QR di tiket berubah secara berkala dan hanya bisa di-scan sekali, sehingga tangkapan layar tidak bisa dipakai untuk masuk. Kode QR juga tidak boleh dibagikan kepada orang lain. Panitia dapat menetapkan aturan lain untuk event tertentu.",
      },
      {
        q: "Apakah tiket bisa dipindahtangankan ke orang lain?",
        a: "Tidak bisa, kecuali panitia menyediakan mekanisme pengalihan. Tiket hanya berlaku untuk satu peserta dan satu kali masuk.",
      },
      {
        q: "Bagaimana check-in bekerja tanpa internet?",
        a: "Panduan check-in tanpa internet tersedia di halaman ini. Panduan ini khusus untuk panitia yang sudah mendapatkan akses.",
      },
      {
        q: "Berapa petugas scan yang bisa aktif bersamaan?",
        a: "Tidak ada batas jumlah petugas scan yang aktif bersamaan.",
      },
      {
        q: "Bagaimana jika peserta lupa membawa tiket?",
        a: "Peserta tetap bisa masuk dengan menunjukkan email konfirmasi, atau dengan menyebutkan nama dan nomor WhatsApp yang didaftarkan. Petugas kemudian mencari data peserta di aplikasi check-in.",
      },
      {
        q: "Apa yang harus dilakukan jika QR atau E-ticket tidak terbaca?",
        a: "Tunjukkan email konfirmasi, atau sebutkan nama dan nomor WhatsApp yang didaftarkan. Petugas kemudian mencari data peserta.",
      },
    ],
  },
  {
    title: "Keamanan & Data",
    items: [
      {
        q: "Data apa saja yang dikumpulkan GateNEST?",
        a: "Data akun panitia (nama, email, nama organisasi), data peserta (nama, email, nomor WhatsApp, jawaban formulir), data check-in (waktu, gate, identitas petugas yang memindai), data e-sertifikat, dan data teknis (jenis perangkat, alamat IP, log akses).",
      },
      {
        q: "Apakah data saya dijual?",
        a: "Tidak. GateNEST tidak menjual data pribadi kepada pihak mana pun.",
      },
      {
        q: "Siapa yang bisa melihat data saya?",
        a: "Data peserta hanya dibagikan kepada penyelenggara event yang Anda daftarkan. GateNEST juga dapat melibatkan penyedia layanan pihak ketiga, seperti hosting dan layanan email, yang hanya memproses data atas instruksi kami.",
      },
      {
        q: "Bagaimana data saya dilindungi?",
        a: "Data dikirim melalui koneksi terenkripsi, dan akses dibatasi hanya untuk personel yang berkepentingan.",
      },
      {
        q: "Berapa lama data saya disimpan?",
        a: "Data disimpan selama akun aktif atau selama diperlukan untuk tujuan event. Setelah itu, data dihapus atau dianonimkan dalam jangka waktu 12 bulan setelah event berakhir.",
      },
      {
        q: "Bagaimana cara meminta data saya dihapus atau diperbaiki?",
        a: "Kirim permintaan ke ohayo@mulaidaripagi.com. Permintaan akan diproses paling lambat 3×24 jam kerja. Penghapusan tertentu dapat ditunda jika masih diperlukan untuk kewajiban hukum atau catatan transaksi.",
      },
      {
        q: "Apakah GateNEST boleh digunakan anak di bawah 18 tahun?",
        a: "GateNEST tidak ditujukan untuk anak di bawah 18 tahun tanpa pengawasan orang tua atau wali.",
      },
      {
        q: "Bagaimana cara melaporkan penyalahgunaan akun?",
        a: "Segera beri tahu kami melalui kontak yang tersedia.",
      },
    ],
  },
  {
    title: "Akun",
    items: [
      {
        q: "Bagaimana cara menghapus akun?",
        a: "Hapus akun melalui pengaturan, atau hubungi kami.",
      },
      {
        q: "Bagaimana jika lupa kata sandi?",
        a: "Gunakan fitur atur ulang kata sandi di halaman login.",
      },
      {
        q: "Bagaimana jika akun digunakan orang lain tanpa izin?",
        a: "Segera beri tahu kami. Kamu juga wajib menjaga kerahasiaan kata sandi.",
      },
    ],
  },
  {
    title: "Pembatalan & Refund",
    items: [
      {
        q: "Bagaimana jika saya membatalkan pendaftaran?",
        a: "Saat ini tiket GateNEST gratis, sehingga belum ada pengembalian dana yang perlu diproses. Jika panitia mengizinkan pembatalan, batas waktunya ditentukan panitia dan ditampilkan di halaman event. Pembatalan ditutup 7 hari sebelum event dimulai.",
      },
    ],
  },
];

/** Huruf kecil tanpa tanda baca, supaya "checkin", "check-in", dan "Check in" dianggap sama. */
const normalize = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, "");

/**
 * Cari di semua kategori; semua kata harus ada di pertanyaan, jawaban, atau nama kategorinya.
 * null = belum ada kata yang dicari.
 */
export function searchFaq(query: string): FaqCategory[] | null {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return null;
  return FAQ.map(({ title, items }) => ({
    title,
    items: items.filter(({ q, a }) => {
      const text = normalize(`${title} ${q} ${a}`);
      return words.every((word) => text.includes(word));
    }),
  })).filter(({ items }) => items.length > 0);
}
