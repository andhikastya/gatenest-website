import { INSTAGRAM_URL } from "@/lib/links";

/** Poin biasa, atau poin dengan label tebal di depannya. */
export type LegalPoint = string | { label: string; text: string; href?: string };

export type LegalSection = {
  /** Dipakai sebagai id elemen, jadi harus beda di kedua dokumen. */
  id: string;
  title: string;
  /** Isi berurutan: teks = paragraf, array = daftar poin. */
  body: (string | LegalPoint[])[];
};

export type LegalDoc = {
  href: "/privasi" | "/syarat";
  label: string;
  /** Kata pertama font tebal, sisanya serif. */
  title: [string, string];
  updated: string;
  intro: string;
  /** Nomor bagian mengikuti urutan di sini. */
  sections: LegalSection[];
  contactTitle: string;
};

/** Email yang tampil di kartu kuning dan bagian "Hubungi kami" kedua dokumen. */
export const LEGAL_EMAIL = "ohayo@mulaidaripagi.com";

const CONTACT: LegalPoint[] = [
  { label: "Email", text: LEGAL_EMAIL, href: `mailto:${LEGAL_EMAIL}` },
  { label: "Instagram", text: "gatenest.id", href: INSTAGRAM_URL },
  {
    label: "Alamat",
    text: "PT Mulai Dari Pagi, Jl. Ahmad Yani No. 53, Kelurahan Sawojajar, Kecamatan Kedungkandang, Kota Malang, Jawa Timur.",
  },
];

/** Dari dokumen "Kebijakan Privasi GateNEST (PDF)", 29 Des 2026. */
export const PRIVACY: LegalDoc = {
  href: "/privasi",
  label: "Kebijakan Privasi",
  title: ["Kebijakan", "Privasi"],
  updated: "29 Desember 2026",
  intro:
    "Kebijakan ini menjelaskan bagaimana GateNEST (“kami”) mengumpulkan, menggunakan, membagikan, dan melindungi data pribadi panitia penyelenggara maupun peserta event, sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).",
  sections: [
    {
      id: "privasi-data-dikumpulkan",
      title: "Data yang kami kumpulkan",
      body: [
        "Kami mengumpulkan data yang Anda berikan saat membuat akun atau mendaftar event, serta data teknis yang tercatat secara otomatis saat kamu menggunakan layanan.",
        [
          { label: "Data akun panitia", text: "nama, alamat email, dan nama organisasi." },
          { label: "Data peserta", text: "nama, alamat email, nomor WhatsApp, dan jawaban atas pertanyaan dalam form pendaftaran." },
          { label: "Data check-in", text: "waktu check-in, gate yang digunakan, dan identitas petugas yang memindai tiket." },
          { label: "Data teknis", text: "jenis perangkat, alamat IP, dan log akses yang diperlukan untuk menjaga keamanan dan stabilitas layanan." },
        ],
      ],
    },
    {
      id: "privasi-penggunaan-data",
      title: "Cara kami menggunakan data",
      body: [
        "Data dipakai untuk menjalankan layanan, yaitu:",
        [
          "menerbitkan tiket dan kode QR;",
          "mengirim konfirmasi pendaftaran dan informasi terkait event;",
          "memproses check-in;",
          "menyusun laporan kehadiran dan pendaftaran untuk penyelenggara, serta menerbitkan e-sertifikat dan tautan verifikasinya;",
          "menjaga keamanan akun dan mencegah penyalahgunaan layanan;",
          "mengirim email dan pesan WhatsApp massal (blast) kepada peserta terdaftar terkait event, misalnya pengumuman, perubahan jadwal, atau informasi lokasi.",
        ],
        "Kami tidak menjual data pribadi kepada pihak mana pun.",
        "Pesan promosi hanya dikirim kepada peserta yang telah memberikan persetujuan, dan peserta dapat berhenti menerimanya kapan saja.",
      ],
    },
    {
      id: "privasi-dasar-pemrosesan",
      title: "Dasar pemrosesan",
      body: [
        "Kami memproses data pribadi berdasarkan persetujuan yang Anda berikan saat mendaftar, kebutuhan untuk melaksanakan layanan yang Anda minta, dan kewajiban hukum yang berlaku.",
      ],
    },
    {
      id: "privasi-berbagi-data",
      title: "Berbagi data dengan penyelenggara",
      body: [
        "Data peserta hanya dibagikan kepada penyelenggara event yang Anda daftarkan. Penyelenggara bertanggung jawab menggunakan data tersebut sesuai tujuan event dan wajib mematuhi ketentuan UU PDP.",
        "Kami juga dapat melibatkan penyedia layanan pihak ketiga, misalnya hosting, layanan email, dan layanan pengiriman pesan, untuk membantu menjalankan GateNEST. Penyedia tersebut hanya memproses data atas instruksi kami dan terikat kewajiban kerahasiaan. Kami membagikan data kepada pihak berwenang hanya jika diwajibkan oleh hukum.",
      ],
    },
    {
      id: "privasi-penyimpanan",
      title: "Penyimpanan dan keamanan",
      body: [
        [
          "Data disimpan selama akun aktif atau selama diperlukan untuk tujuan event, kemudian dihapus atau dianonimkan dalam jangka waktu berikut: data peserta dan check-in selama 12 bulan setelah event berakhir, data akun panitia selama 30 hari setelah akun dihapus, log teknis selama 90 hari, dan catatan transaksi sesuai ketentuan perpajakan (paling lama 10 tahun).",
          "Data dikirim melalui koneksi terenkripsi, dan akses ke data dibatasi hanya untuk personel yang berkepentingan.",
          "Jika terjadi kebocoran data pribadi, kami memberitahukan Anda dan otoritas terkait sesuai ketentuan UU PDP.",
        ],
      ],
    },
    {
      id: "privasi-hak-anda",
      title: "Hak Anda",
      body: [
        "Sebagai subjek data pribadi, Anda berhak untuk:",
        [
          "mengakses dan memperoleh salinan data pribadimu;",
          "memperbaiki data yang tidak akurat;",
          "meminta penghapusan data pribadimu;",
          "menarik persetujuan yang telah diberikan;",
          "mengajukan keberatan atas pemrosesan tertentu;",
          "meminta data dalam format yang dapat dibaca mesin, sejauh didukung oleh layanan.",
        ],
        "Permintaan dapat diajukan melalui email privasi kami dan akan diproses paling lambat 3×24 jam kerja. Penghapusan data tertentu dapat tidak dilakukan jika masih diperlukan untuk kewajiban hukum atau catatan transaksi.",
      ],
    },
    {
      // Di PDF bagian ini bernomor 8; nomor 7 tidak ada di dokumennya
      id: "privasi-anak",
      title: "Anak di bawah umur",
      body: [
        "GateNEST tidak ditujukan untuk anak di bawah 18 tahun tanpa pengawasan orang tua atau wali. Jika kami mengetahui data anak dikumpulkan tanpa persetujuan yang sah, kami akan menghapusnya.",
      ],
    },
    {
      id: "privasi-perubahan",
      title: "Perubahan kebijakan",
      body: [
        "Kami dapat memperbarui kebijakan ini dari waktu ke waktu. Perubahan material akan diumumkan melalui layanan atau email sebelum berlaku. Tanggal pembaruan terakhir selalu tercantum di bagian atas halaman ini.",
      ],
    },
    {
      id: "privasi-hubungi-kami",
      title: "Hubungi kami",
      body: ["Untuk pertanyaan seputar kebijakan ini atau pelindungan data pribadi, hubungi:", CONTACT],
    },
  ],
  contactTitle: "Pertanyaan soal privasi?",
};

/** Dari dokumen "Syarat dan Ketentuan GateNEST (PDF)", 29 Des 2026. */
export const TERMS: LegalDoc = {
  href: "/syarat",
  label: "Syarat & Ketentuan",
  title: ["Syarat", "& Ketentuan"],
  updated: "29 Desember 2026",
  intro:
    "Dokumen ini mengatur penggunaan layanan GateNEST, platform untuk membuat event, mendaftarkan peserta, menerbitkan tiket, e-sertifikat, dan melakukan check-in. Dengan membuat akun atau menggunakan layanan kami, Anda menyatakan telah membaca dan menyetujui syarat ini. Jika tidak setuju, mohon jangan menggunakan layanan kami.",
  sections: [
    {
      id: "syarat-definisi",
      title: "Definisi",
      body: [
        [
          { label: "GateNEST / kami", text: "PT Mulai Dari Pagi, selaku penyedia platform GateNEST." },
          { label: "Panitia", text: "pengguna yang membuat akun untuk menyelenggarakan event." },
          { label: "Peserta", text: "orang yang mendaftar atau memperoleh tiket untuk suatu event." },
          { label: "Event", text: "kegiatan yang dibuat dan dikelola oleh panitia melalui GateNEST." },
          { label: "Tiket", text: "bukti pendaftaran atau akses ke event, termasuk kode QR." },
        ],
      ],
    },
    {
      id: "syarat-akun",
      title: "Akun",
      body: [
        [
          "Anda wajib memberikan informasi yang benar, lengkap, dan terbaru saat mendaftar.",
          "Anda bertanggung jawab menjaga kerahasiaan kata sandi dan seluruh aktivitas yang terjadi di akun Anda.",
          "Kamu wajib segera memberitahu kami jika mengetahui adanya penggunaan akun yang tidak sah.",
          "Satu orang hanya boleh memiliki satu akun, kecuali disepakati lain secara tertulis.",
        ],
      ],
    },
    {
      id: "syarat-layanan",
      title: "Layanan GateNEST",
      body: [
        "GateNEST menyediakan fitur pembuatan event, formulir pendaftaran, penerbitan tiket, notifikasi, email blast dan WhatsApp blast, check-in, dan e-sertifikat. Kami berusaha menjaga layanan tetap tersedia dan aman, tetapi tidak menjamin layanan bebas gangguan. Kami dapat melakukan pemeliharaan, pembaruan, atau perubahan fitur dengan pemberitahuan yang wajar. E-sertifikat diterbitkan atas nama panitia penyelenggara dan dapat diverifikasi keasliannya melalui tautan yang tercantum pada sertifikat.",
      ],
    },
    {
      id: "syarat-kewajiban-panitia",
      title: "Kewajiban panitia",
      body: [
        "Panitia wajib:",
        [
          "Memberikan informasi event yang akurat, termasuk nama, jadwal, lokasi, harga tiket, dan ketentuan khusus;",
          "Bertanggung jawab penuh atas penyelenggaraan event, perizinan, keselamatan, dan layanan kepada peserta, termasuk kriteria dan penerbitan e-sertifikat;",
          "Menggunakan data peserta hanya untuk tujuan event, termasuk email dan WhatsApp blast yang hanya dikirim kepada peserta sesuai persetujuan, dan mematuhi Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi;",
          "Tidak menggunakan GateNEST untuk menjual atau mendistribusikan tiket palsu, menipu peserta, atau memungut biaya di luar yang tercantum;",
          "Memberitahu peserta dan kami jika event dibatalkan, dijadwal ulang, atau berubah secara signifikan.",
        ],
      ],
    },
    {
      id: "syarat-kewajiban-peserta",
      title: "Kewajiban peserta",
      body: [
        "Peserta wajib:",
        [
          "Memberikan data yang benar saat mendaftar, termasuk nama lengkap, karena nama tersebut tercetak pada e-sertifikat;",
          "Menjaga kerahasiaan tiket dan tidak menyebarluaskan kode QR kepada pihak lain untuk digunakan tanpa izin;",
          "Mematuhi ketentuan event yang ditetapkan panitia dan petugas di lokasi;",
          "Tidak mengalihkan tiket tanpa mengikuti mekanisme yang ditentukan panitia.",
        ],
      ],
    },
    {
      id: "syarat-pengembalian-dana",
      title: "Tiket dan pengembalian dana",
      body: [
        "Saat ini semua tiket GateNEST gratis, sehingga belum ada transaksi pembayaran. Jika di kemudian hari tiket berbayar, kami akan memperbarui bagian ini dan memberitahukan Anda sebelumnya. Ketentuan pembayaran, biaya layanan, dan pengembalian dana akan dijelaskan pada saat itu.",
      ],
    },
    {
      id: "syarat-check-in",
      title: "Check-in",
      body: [
        [
          "Tiket hanya berlaku untuk satu peserta dan satu kali masuk, kecuali panitia menentukan lain.",
          "Panitia atau petugas berhak menolak akses jika tiket tidak valid, digunakan lebih dari satu kali, atau peserta melanggar ketentuan event.",
          "Data check-in dapat digunakan panitia untuk keperluan laporan kehadiran.",
        ],
      ],
    },
    {
      id: "syarat-larangan",
      title: "Konten dan perilaku yang dilarang",
      body: [
        "Kamu dilarang menggunakan GateNEST untuk:",
        [
          "Mengunggah konten yang melanggar hukum, menyinggung SARA, mengandung kekerasan, atau melanggar hak pihak lain;",
          "Melakukan penipuan, spam, atau penyebaran tautan berbahaya;",
          "Mengakses, menyalin, atau mengambil data pengguna lain secara tidak sah, termasuk dengan scraping;",
          "Mengganggu, merekayasa balik, atau mencoba menembus keamanan layanan;",
          "Memalsukan identitas atau tiket.",
        ],
        "Kami berhak menangguhkan atau menghapus konten dan akun yang melanggar ketentuan ini.",
      ],
    },
    {
      id: "syarat-kekayaan-intelektual",
      title: "Kekayaan intelektual",
      body: [
        "Seluruh hak atas platform, merek, logo, dan desain GateNEST dimiliki oleh kami atau pemberi lisensinya. Konten yang Anda unggah tetap menjadi milikmu, tetapi kamu memberi kami lisensi non-eksklusif terbatas untuk menampilkan dan memproses konten tersebut semata-mata untuk menjalankan layanan.",
      ],
    },
    {
      id: "syarat-batasan-tanggung-jawab",
      title: "Batasan tanggung jawab",
      body: [
        "Sejauh diizinkan oleh hukum yang berlaku:",
        [
          "GateNEST adalah penyedia platform. Kami tidak bertanggung jawab atas penyelenggaraan, kualitas, keselamatan, atau pembatalan event, yang sepenuhnya menjadi tanggung jawab panitia.",
          "Kami tidak bertanggung jawab atas kerugian tidak langsung, kehilangan keuntungan, atau kerugian akibat gangguan layanan di luar kendali kami.",
          "Total tanggung jawab kami atas klaim apa pun terbatas pada biaya layanan yang diterima GateNEST dari panitia terkait event tersebut dalam 3 (tiga) bulan terakhir, atau Rp\u00a05.000.000 (lima juta rupiah) jika tidak ada biaya layanan.",
        ],
      ],
    },
    {
      id: "syarat-penghentian",
      title: "Penangguhan dan penghentian",
      body: [
        "Kami dapat menangguhkan atau menghentikan akses Anda jika terjadi pelanggaran syarat ini, aktivitas yang mencurigakan, atau kewajiban hukum. Anda dapat berhenti menggunakan layanan kapan saja dengan menghapus akun melalui pengaturan atau menghubungi kami.",
      ],
    },
    {
      id: "syarat-perubahan",
      title: "Perubahan syarat",
      body: [
        "Kami dapat mengubah syarat ini dari waktu ke waktu. Perubahan material akan diberitahukan sebelum berlaku. Dengan tetap menggunakan layanan setelah perubahan berlaku, kamu dianggap menyetujui syarat yang baru.",
      ],
    },
    {
      id: "syarat-hukum",
      title: "Hukum yang berlaku dan penyelesaian sengketa",
      body: [
        "Syarat ini tunduk pada hukum Republik Indonesia. Sengketa diupayakan diselesaikan secara musyawarah. Jika tidak tercapai kesepakatan, para pihak sepakat menyelesaikannya melalui Pengadilan Negeri Kota Malang.",
      ],
    },
    {
      id: "syarat-hubungi-kami",
      title: "Hubungi kami",
      body: [CONTACT],
    },
  ],
  contactTitle: "Pertanyaan soal syarat ini?",
};
