export type LegalSection = { id: string; title: string; paragraphs: string[]; bullets?: string[] };
export type LegalDocument = {
  slug: "terms" | "privacy" | "refund" | "license";
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export const legalDocuments: Record<LegalDocument["slug"], LegalDocument> = {
  terms: {
    slug: "terms",
    title: "Syarat & Ketentuan",
    description: "Aturan penggunaan situs, produk digital, dan layanan Excode Project.",
    updated: "1 Desember 2026",
    intro:
      "Dengan mengakses situs dan menggunakan layanan Excode Project, kamu menyetujui syarat dan ketentuan berikut. Bacalah dengan saksama sebelum melakukan pembelian atau mengajukan project.",
    sections: [
      {
        id: "umum",
        title: "1. Ketentuan umum",
        paragraphs: [
          "Excode Project adalah penyedia aset digital dan layanan pengembangan yang beroperasi dari Indonesia. Seluruh transaksi tunduk pada hukum yang berlaku di Indonesia.",
          "Kami dapat memperbarui syarat ini dari waktu ke waktu. Versi terbaru selalu tersedia di halaman ini dan berlaku sejak tanggal pembaruan.",
        ],
      },
      {
        id: "produk",
        title: "2. Produk digital",
        paragraphs: [
          "Produk digital bersifat non-tangible dan dikirim melalui tautan unduhan di dashboard serta email. Pastikan data kontak yang kamu masukkan benar.",
          "Gambar preview, mockup, dan contoh tampilan bersifat ilustratif. Kami berupaya menampilkan produk seakurat mungkin, namun lingkungan teknis pengguna dapat berbeda.",
        ],
        bullets: [
          "Satu pembelian berlaku untuk satu lisensi sesuai tingkat yang dipilih.",
          "Produk tidak boleh dijual ulang, dibagikan, atau didistribusikan sebagai produk utuh.",
          "Update minor dan patch diberikan sesuai ketentuan lisensi.",
        ],
      },
      {
        id: "layanan",
        title: "3. Layanan project",
        paragraphs: [
          "Lingkup pekerjaan, biaya, dan timeline layanan ditetapkan dalam proposal tertulis yang disetujui kedua pihak. Perubahan di luar lingkup akan dituangkan dalam addendum.",
          "Pembayaran layanan dilakukan dua tahap: 50% di awal dan 50% setelah deliverable final disetujui, kecuali disepakati lain dalam proposal.",
          "Keterlambatan dari pihak klien—termasuk keterlambatan materi, feedback, atau persetujuan—dapat menggeser timeline yang disepakati.",
        ],
      },
      {
        id: "akademik",
        title: "4. Pendampingan akademik",
        paragraphs: [
          "Layanan pendampingan akademik bertujuan membantu proses belajar dan penyusunan karya, bukan mengerjakan atau menggantikan karya pengguna.",
          "Pengguna bertanggung jawab penuh atas keaslian karya dan kepatuhan terhadap aturan institusinya. Excode tidak bertanggung jawab atas konsekuensi pelanggaran integritas akademik oleh pengguna.",
        ],
      },
      {
        id: "tanggung-jawab",
        title: "5. Batasan tanggung jawab",
        paragraphs: [
          "Produk dan layanan disediakan apa adanya. Kami tidak menjamin produk bebas dari gangguan atau selalu sesuai dengan kebutuhan spesifik yang tidak disepakati sebelumnya.",
          "Tanggung jawab kami atas kerugian yang timbul dibatasi pada nilai transaksi yang relevan, sejauh diizinkan hukum.",
        ],
      },
      {
        id: "kontak",
        title: "6. Kontak",
        paragraphs: [
          "Pertanyaan mengenai syarat ini dapat dikirim ke hello@excodeproject.com. Kami akan merespons dalam waktu satu hari kerja.",
        ],
      },
    ],
  },
  privacy: {
    slug: "privacy",
    title: "Kebijakan Privasi",
    description: "Cara Excode Project mengumpulkan, menggunakan, dan melindungi data pribadimu.",
    updated: "1 Desember 2026",
    intro:
      "Privasi kamu penting. Kebijakan ini menjelaskan data apa yang kami kumpulkan, mengapa, dan bagaimana hakmu atas data tersebut.",
    sections: [
      {
        id: "data",
        title: "1. Data yang kami kumpulkan",
        paragraphs: ["Kami hanya mengumpulkan data yang diperlukan untuk memproses transaksi dan memberikan layanan."],
        bullets: [
          "Identitas dasar: nama, email, nomor WhatsApp, dan kota.",
          "Data transaksi: produk yang dibeli, lisensi, dan riwayat invoice.",
          "Data teknis: alamat IP dan informasi perangkat untuk keamanan.",
          "Materi project yang kamu kirim secara sukarela untuk kebutuhan layanan.",
        ],
      },
      {
        id: "penggunaan",
        title: "2. Penggunaan data",
        paragraphs: [
          "Data digunakan untuk memproses order, memberikan akses produk, menindaklanjuti permintaan layanan, dan mengirim informasi yang relevan.",
          "Kami tidak menjual data pribadimu kepada pihak ketiga. Data hanya dibagikan kepada penyedia layanan yang membantu operasional, seperti gateway pembayaran dan layanan email, sesuai kebutuhan.",
        ],
      },
      {
        id: "penyimpanan",
        title: "3. Penyimpanan & keamanan",
        paragraphs: [
          "Data disimpan selama diperlukan untuk tujuan layanan dan kewajiban hukum. Kami menggunakan akses berbasis peran dan enkripsi untuk melindungi data.",
          "Untuk pendampingan akademik, materi sensitif dapat dihapus atas permintaan setelah sesi berakhir, kecuali disepakati lain.",
        ],
      },
      {
        id: "hak",
        title: "4. Hak kamu",
        paragraphs: ["Kamu berhak meminta akses, koreksi, atau penghapusan data pribadimu sejauh tidak bertentangan dengan kewajiban hukum yang berlaku."],
        bullets: [
          "Mengakses data yang kami simpan tentangmu.",
          "Meminta koreksi data yang tidak akurat.",
          "Meminta penghapusan data setelah hubungan layanan berakhir.",
          "Menarik persetujuan komunikasi pemasaran kapan saja.",
        ],
      },
      {
        id: "cookie",
        title: "5. Cookie",
        paragraphs: [
          "Situs menggunakan penyimpanan lokal untuk fungsi keranjang dan preferensi tampilan. Kami tidak menggunakan cookie iklan pihak ketiga tanpa persetujuanmu.",
        ],
      },
      {
        id: "hubungi",
        title: "6. Menghubungi kami",
        paragraphs: ["Untuk pertanyaan terkait privasi, kirim email ke hello@excodeproject.com dengan subjek 'Privasi Data'."],
      },
    ],
  },
  refund: {
    slug: "refund",
    title: "Kebijakan Refund",
    description: "Ketentuan pengembalian dana untuk produk digital dan layanan Excode Project.",
    updated: "1 Desember 2026",
    intro:
      "Kami ingin setiap pembelian terasa adil. Karena sifat produk digital, kebijakan pengembalian dana disusun dengan mempertimbangkan akses yang sudah diberikan.",
    sections: [
      {
        id: "produk-digital",
        title: "1. Produk digital",
        paragraphs: [
          "Produk digital yang sudah diunduh atau diakses tidak dapat dikembalikan dana, karena file tidak dapat 'dikembalikan' secara fisik.",
        ],
        bullets: [
          "Refund dapat dipertimbangkan jika file rusak dan tidak dapat kami perbaiki dalam 3 hari kerja.",
          "Refund dapat dipertimbangkan jika produk yang diterima materially berbeda dari deskripsi.",
          "Pembelian ganda atas produk yang sama dapat direfund untuk transaksi berlebih.",
          "Permintaan diajukan maksimal 7 hari setelah tanggal transaksi.",
        ],
      },
      {
        id: "layanan",
        title: "2. Layanan project",
        paragraphs: [
          "Untuk layanan, refund dihitung berdasarkan progres pekerjaan dan milestone yang sudah diselesaikan, sesuai perjanjian yang disepakati.",
          "Jika pembatalan dilakukan oleh pihak Excode sebelum pekerjaan dimulai, pembayaran awal dikembalikan penuh setelah dikurangi biaya administrasi yang wajar.",
        ],
      },
      {
        id: "proses",
        title: "3. Proses pengajuan",
        paragraphs: [
          "Kirim permintaan ke hello@excodeproject.com dengan menyertakan kode order, alasan, dan bukti pendukung. Kami meninjau dalam 3 hari kerja.",
          "Refund yang disetujui diproses ke metode pembayaran awal dalam 5–14 hari kerja, bergantung pada penyedia pembayaran.",
        ],
      },
      {
        id: "pengecualian",
        title: "4. Pengecualian",
        paragraphs: ["Refund tidak berlaku untuk produk gratis, biaya layanan pihak ketiga, atau pembelian yang melanggar ketentuan lisensi."],
      },
    ],
  },
  license: {
    slug: "license",
    title: "Kebijakan Lisensi",
    description: "Hak penggunaan produk digital Excode Project untuk lisensi Personal, Commercial, dan Extended.",
    updated: "1 Desember 2026",
    intro:
      "Setiap produk Excode dilisensikan, bukan dijual. Lisensi memberi hak penggunaan sesuai tingkat yang dipilih—bukan pemindahan kepemilikan atas karya.",
    sections: [
      {
        id: "personal",
        title: "1. Lisensi Personal",
        paragraphs: [
          "Untuk project pribadi, portofolio non-komersial, dan pembelajaran. Lisensi ini terikat pada satu individu.",
        ],
        bullets: ["Satu project pribadi", "Tidak untuk produk yang dijual", "Update minor gratis", "Dukungan komunitas"],
      },
      {
        id: "commercial",
        title: "2. Lisensi Commercial",
        paragraphs: [
          "Untuk satu produk atau project komersial milik sendiri atau klien tunggal, dengan tim hingga tiga orang.",
        ],
        bullets: ["Satu end product komersial", "Tim hingga 3 orang", "Dukungan email 30 hari", "Update patch gratis"],
      },
      {
        id: "extended",
        title: "3. Lisensi Extended",
        paragraphs: [
          "Untuk kebutuhan agency dan client work berulang, dengan tim hingga sepuluh orang dan priority support.",
        ],
        bullets: [
          "Unlimited end product untuk client",
          "Tim hingga 10 orang",
          "Konsultasi teknis & priority support 12 bulan",
          "Tidak termasuk distribusi ulang produk sumber",
        ],
      },
      {
        id: "larangan",
        title: "4. Larangan umum",
        paragraphs: ["Hal berikut tidak diizinkan pada semua tingkat lisensi:"],
        bullets: [
          "Menjual ulang, membagikan, atau mendistribusikan file sumber sebagai produk utuh.",
          "Mengklaim karya sebagai milik sendiri untuk dijual kembali.",
          "Menggunakan aset dalam produk yang bersaing langsung dengan produk asal.",
          "Menghapus atau menyembunyikan atribusi yang diwajibkan.",
        ],
      },
      {
        id: "kepemilikan",
        title: "5. Kepemilikan & atribusi",
        paragraphs: [
          "Hak cipta tetap pada Excode Project dan kontributornya. Untuk karya client, kepemilikan end product dapat dialihkan sesuai perjanjian terpisah.",
          "Atribusi tidak wajib untuk produk berbayar, kecuali dinyatakan lain pada halaman produk. Produk gratis memerlukan atribusi yang wajar.",
        ],
      },
      {
        id: "pelanggaran",
        title: "6. Pelanggaran lisensi",
        paragraphs: [
          "Pelanggaran lisensi dapat menyebabkan pencabutan akses tanpa refund dan tindakan hukum sesuai peraturan yang berlaku.",
        ],
      },
    ],
  },
};
