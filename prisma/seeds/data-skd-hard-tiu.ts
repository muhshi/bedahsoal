import { SeedQuestion } from './data-skd2-twk';

export const tiuQuestionsHard: SeedQuestion[] = [
  // ==========================================
  // ANALOGI LANJUT (Soal 31 - 35)
  // ==========================================
  {
    orderNumber: 31,
    category: 'TIU',
    subTopic: 'Analogi Kata',
    text: 'ARSITEK : RANCANGAN : GEDUNG = SUTRADARA : SKENARIO : ...',
    explanation:
      'Kunci Jawaban: D. Hubungan tiga istilah: [Profesi perancang utama] menyusun [dokumen cetak biru/naskah panduan] untuk mewujudkan [karya akhir]. Arsitek menyusun rancangan untuk mewujudkan gedung, sedangkan sutradara mengarahkan berdasarkan skenario untuk mewujudkan film.',
    options: [
      { key: 'A', text: 'Bioskop', score: 0 },
      { key: 'B', text: 'Kamera', score: 0 },
      { key: 'C', text: 'Aktor', score: 0 },
      { key: 'D', text: 'Film', score: 5 },
      { key: 'E', text: 'Panggung', score: 0 },
    ],
  },
  {
    orderNumber: 32,
    category: 'TIU',
    subTopic: 'Analogi Kata',
    text: 'BENIH : TUNAS : POHON = PROLOG : KLIMAKS : ...',
    explanation:
      'Kunci Jawaban: B. Hubungan tiga istilah adalah urutan fase perkembangan dari tahap awal, tahap tengah/puncak, hingga tahap akhir. Benih berkembang menjadi tunas lalu menjadi pohon dewasa, sebagaimana prolog mengawali alur menuju klimaks lalu diakhiri oleh epilog.',
    options: [
      { key: 'A', text: 'Sinopsis', score: 0 },
      { key: 'B', text: 'Epilog', score: 5 },
      { key: 'C', text: 'Konflik', score: 0 },
      { key: 'D', text: 'Antagonis', score: 0 },
      { key: 'E', text: 'Naskah', score: 0 },
    ],
  },
  {
    orderNumber: 33,
    category: 'TIU',
    subTopic: 'Analogi Kata',
    text: 'ANTROPOLOGI : MANUSIA : KEBUDAYAAN = GEOLOGI : BUMI : ...',
    explanation:
      'Kunci Jawaban: E. Hubungan tiga istilah adalah [Disiplin ilmu] yang mempelajari [objek utama] secara khusus pada aspek [materi/fenomena kajiannya]. Antropologi mempelajari manusia dari sisi kebudayaan, sedangkan geologi mempelajari bumi dari sisi struktur batuan dan lapisan keraknya.',
    options: [
      { key: 'A', text: 'Cuaca', score: 0 },
      { key: 'B', text: 'Bintang', score: 0 },
      { key: 'C', text: 'Samudra', score: 0 },
      { key: 'D', text: 'Tumbuhan', score: 0 },
      { key: 'E', text: 'Batuan', score: 5 },
    ],
  },
  {
    orderNumber: 34,
    category: 'TIU',
    subTopic: 'Analogi Kata',
    text: 'PARADOKS : KONTRADIKSI : HARMONI = ANARKI : KEKACAUAN : ...',
    explanation:
      'Kunci Jawaban: A. Hubungan tiga istilah: istilah pertama sekelompok makna/berdekatan dengan istilah kedua, dan keduanya berlawanan makna (antonim) dengan istilah ketiga. Paradoks sejalan dengan kontradiksi dan berlawanan dengan harmoni; anarki sejalan dengan kekacauan dan berlawanan dengan ketertiban.',
    options: [
      { key: 'A', text: 'Ketertiban', score: 5 },
      { key: 'B', text: 'Pemberontakan', score: 0 },
      { key: 'C', text: 'Kebebasan', score: 0 },
      { key: 'D', text: 'Kerusuhan', score: 0 },
      { key: 'E', text: 'Kegaduhan', score: 0 },
    ],
  },
  {
    orderNumber: 35,
    category: 'TIU',
    subTopic: 'Analogi Kalimat',
    text: 'Kalimat manakah yang memiliki pola hubungan logis paling sepadan dengan kalimat: "Meskipun biaya logistik melonjak tajam akibat gangguan jalur pelayaran, perusahaan tetap mempertahankan harga jual agar daya beli pelanggan terjaga."?',
    explanation:
      'Kunci Jawaban: C. Pola kalimat sumber: [Meskipun kondisi eksternal memperberat beban], [pelaku tetap menjaga konsistensi standar/kebijakan] agar [kepentingan pihak yang dilayani tetap terlindungi]. Opsi C memiliki relasi konsesif-tujuan yang identik persis.',
    options: [
      { key: 'A', text: 'Karena tarif pajak impor diturunkan pemerintah, produsen segera menaikkan kapasitas ekspor ke luar negeri.', score: 0 },
      { key: 'B', text: 'Apabila jumlah pengunjung perpustakaan meningkat di akhir pekan, petugas akan menambah jam buka layanan hingga malam.', score: 0 },
      { key: 'C', text: 'Sekalipun jumlah berkas permohonan melonjak dua kali lipat menjelang batas akhir, petugas tetap menerapkan verifikasi ketat agar keakuratan data penerima bantuan terjaga.', score: 5 },
      { key: 'D', text: 'Selain memperbaiki sistem kelistrikan gedung, panitia juga menyiapkan genset berkapasitas besar sebagai cadangan.', score: 0 },
      { key: 'E', text: 'Semakin tinggi curah hujan di kawasan pegunungan, semakin besar risiko tanah longsor di sepanjang jalur lintas provinsi.', score: 0 },
    ],
  },

  // ==========================================
  // SILOGISME LOGIKA LANJUT (Soal 36 - 41)
  // ==========================================
  {
    orderNumber: 36,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Diketahui empat premis: (1) Jika proyek jalan tol selesai tepat waktu, maka distribusi logistik antarwilayah lancar. (2) Jika distribusi logistik antarwilayah lancar atau pasokan pupuk aman, maka harga pangan stabil. (3) Jika harga pangan stabil, maka inflasi daerah terkendali. (4) Faktanya, inflasi daerah saat ini tidak terkendali. Simpulan yang paling sah adalah...',
    explanation:
      'Kunci Jawaban: D. Dari (4) inflasi tidak terkendali ($\\neg I$) dan (3) $S \\rightarrow I$, diperoleh $\\neg S$ (harga pangan tidak stabil). Dari (2) $(L \\lor P) \\rightarrow S$ dan $\\neg S$, diperoleh $\\neg(L \\lor P) \\equiv \\neg L \\land \\neg P$ (distribusi logistik tidak lancar dan pasokan pupuk tidak aman). Dari (1) $T \\rightarrow L$ dan $\\neg L$, diperoleh $\\neg T$ (proyek jalan tol tidak selesai tepat waktu). Jadi simpulan lengkapnya: proyek jalan tol tidak selesai tepat waktu dan pasokan pupuk tidak aman.',
    options: [
      { key: 'A', text: 'Proyek jalan tol tidak selesai tepat waktu, tetapi pasokan pupuk tetap aman.', score: 0 },
      { key: 'B', text: 'Distribusi logistik antarwilayah lancar, namun harga pangan tidak stabil.', score: 0 },
      { key: 'C', text: 'Proyek jalan tol selesai tepat waktu atau pasokan pupuk aman.', score: 0 },
      { key: 'D', text: 'Proyek jalan tol tidak selesai tepat waktu dan pasokan pupuk tidak aman.', score: 5 },
      { key: 'E', text: 'Harga pangan stabil, tetapi inflasi daerah tetap tidak terkendali akibat faktor lain.', score: 0 },
    ],
  },
  {
    orderNumber: 37,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Semua pegawai di bidang perencanaan menguasai analisis statistik. Tidak ada satu pun pegawai yang menguasai analisis statistik yang gagal membaca grafik tren ekonomi. Sebagian pegawai yang bertugas di ruang kerja lantai tiga adalah pegawai bidang perencanaan. Simpulan yang pasti benar adalah...',
    explanation:
      'Kunci Jawaban: B. Sebagian pegawai di ruang kerja lantai tiga adalah pegawai bidang perencanaan, dan semua pegawai bidang perencanaan menguasai analisis statistik. Karena tidak satu pun penguasai analisis statistik gagal membaca grafik tren ekonomi, maka sebagian pegawai yang bertugas di ruang kerja lantai tiga pasti menguasai analisis statistik dan mampu (tidak gagal) membaca grafik tren ekonomi.',
    options: [
      { key: 'A', text: 'Semua pegawai yang bertugas di ruang kerja lantai tiga tidak gagal membaca grafik tren ekonomi.', score: 0 },
      { key: 'B', text: 'Sebagian pegawai yang bertugas di ruang kerja lantai tiga menguasai analisis statistik dan tidak gagal membaca grafik tren ekonomi.', score: 5 },
      { key: 'C', text: 'Semua pegawai yang mampu membaca grafik tren ekonomi adalah pegawai bidang perencanaan.', score: 0 },
      { key: 'D', text: 'Pegawai di luar bidang perencanaan pasti gagal membaca grafik tren ekonomi.', score: 0 },
      { key: 'E', text: 'Tidak ada pegawai di ruang kerja lantai tiga yang berasal dari luar bidang perencanaan.', score: 0 },
    ],
  },
  {
    orderNumber: 38,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Ingkaran (negasi) yang sah secara logika dari pernyataan majemuk: "Jika anggaran disahkan dan lelang tuntas, maka jembatan dibangun atau jalan diperlebar" adalah...',
    explanation:
      'Kunci Jawaban: E. Bentuk logika pernyataan tersebut adalah $(A \\land B) \\rightarrow (C \\lor D)$. Ingkaran dari implikasi $P \\rightarrow Q$ adalah $P \\land \\neg Q$. Maka ingkarannya adalah $(A \\land B) \\land \\neg(C \\lor D) \\equiv A \\land B \\land \\neg C \\land \\neg D$, yakni: Anggaran disahkan dan lelang tuntas, tetapi jembatan tidak dibangun dan jalan tidak diperlebar.',
    options: [
      { key: 'A', text: 'Jika anggaran tidak disahkan atau lelang tidak tuntas, maka jembatan tidak dibangun dan jalan tidak diperlebar.', score: 0 },
      { key: 'B', text: 'Anggaran disahkan dan lelang tuntas, tetapi jembatan tidak dibangun atau jalan tidak diperlebar.', score: 0 },
      { key: 'C', text: 'Jika jembatan tidak dibangun dan jalan tidak diperlebar, maka anggaran belum disahkan.', score: 0 },
      { key: 'D', text: 'Anggaran tidak disahkan atau lelang tidak tuntas, sehingga jembatan tidak dibangun.', score: 0 },
      { key: 'E', text: 'Anggaran disahkan dan lelang tuntas, tetapi jembatan tidak dibangun dan jalan tidak diperlebar.', score: 5 },
    ],
  },
  {
    orderNumber: 39,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Setiap pelamar yang lolos ke tahap wawancara akhir wajib menyerahkan portofolio proyek atau surat rekomendasi atasan langsung. Bagus adalah salah satu pelamar yang dinyatakan lolos ke tahap wawancara akhir. Namun atasan langsung Bagus sedang menjalani cuti panjang di luar negeri sehingga tidak menerbitkan surat rekomendasi apa pun. Simpulan yang tepat adalah...',
    explanation:
      'Kunci Jawaban: A. Karena Bagus lolos ke tahap wawancara akhir, berlaku syarat disjungsi: Bagus wajib menyerahkan portofolio proyek ($P$) atau surat rekomendasi atasan ($R$). Karena surat rekomendasi atasan tidak tersedia ($\\neg R$), agar syarat kelulusan tetap terpenuhi maka wajib berlaku $P$: Bagus wajib menyerahkan portofolio proyek.',
    options: [
      { key: 'A', text: 'Bagus wajib menyerahkan portofolio proyek.', score: 5 },
      { key: 'B', text: 'Bagus otomatis gugur dari tahap wawancara akhir.', score: 0 },
      { key: 'C', text: 'Bagus tidak perlu menyerahkan portofolio proyek maupun surat rekomendasi.', score: 0 },
      { key: 'D', text: 'Semua pelamar yang lolos hanya menyerahkan portofolio proyek.', score: 0 },
      { key: 'E', text: 'Bagus dapat menunda pengumpulan syarat hingga atasannya pulang dari cuti.', score: 0 },
    ],
  },
  {
    orderNumber: 40,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Seseorang dinyatakan lulus sertifikasi auditor madya jika dan hanya jika ia lulus ujian teori akuntansi dan lulus uji studi kasus lapangan. Raka dinyatakan tidak lulus sertifikasi auditor madya, meskipun hasil ujian teori akuntansinya dinyatakan lulus. Simpulan yang pasti benar adalah...',
    explanation:
      'Kunci Jawaban: C. Hubungan biimplikasi $L \\leftrightarrow (T \\land K)$ berarti tidak lulus ($\\neg L$) ekuivalen dengan $\\neg(T \\land K) \\equiv \\neg T \\lor \\neg K$. Karena diketahui $T$ benar (Raka lulus ujian teori akuntansi), maka satu-satunya penyebab ia tidak lulus sertifikasi adalah $\\neg K$: Raka tidak lulus uji studi kasus lapangan.',
    options: [
      { key: 'A', text: 'Raka tidak lulus ujian teori akuntansi maupun uji studi kasus lapangan.', score: 0 },
      { key: 'B', text: 'Raka lulus uji studi kasus lapangan, tetapi nilai ujian teorinya belum mencukupi.', score: 0 },
      { key: 'C', text: 'Raka tidak lulus uji studi kasus lapangan.', score: 5 },
      { key: 'D', text: 'Peserta lain yang lulus ujian teori pasti lulus sertifikasi auditor madya.', score: 0 },
      { key: 'E', text: 'Tidak dapat dipastikan apakah Raka lulus uji studi kasus lapangan.', score: 0 },
    ],
  },
  {
    orderNumber: 41,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Sebagian dokumen di brankas utama berkategori rahasia negara. Semua dokumen berkategori rahasia negara hanya boleh diakses oleh pejabat pimpinan tinggi pratama. Tidak satu pun staf pelaksana yang berstatus sebagai pejabat pimpinan tinggi pratama. Simpulan yang sah adalah...',
    explanation:
      'Kunci Jawaban: D. Sebagian dokumen di brankas utama adalah dokumen rahasia negara. Karena seluruh dokumen rahasia negara hanya boleh diakses oleh pejabat pimpinan tinggi pratama sementara tidak ada staf pelaksana yang berstatus demikian, maka sebagian dokumen di brankas utama tidak boleh diakses oleh staf pelaksana.',
    options: [
      { key: 'A', text: 'Semua dokumen di brankas utama tidak boleh diakses oleh staf pelaksana.', score: 0 },
      { key: 'B', text: 'Sebagian staf pelaksana diperbolehkan mengakses dokumen berkategori rahasia negara.', score: 0 },
      { key: 'C', text: 'Semua dokumen yang tidak berada di brankas utama boleh diakses oleh staf pelaksana.', score: 0 },
      { key: 'D', text: 'Sebagian dokumen di brankas utama tidak boleh diakses oleh staf pelaksana.', score: 5 },
      { key: 'E', text: 'Pejabat pimpinan tinggi pratama hanya boleh mengakses dokumen di brankas utama.', score: 0 },
    ],
  },

  // ==========================================
  // PENALARAN ANALITIS KOMPLEKS (Soal 42 - 47)
  // ==========================================
  {
    orderNumber: 42,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Enam orang analis (A, B dari divisi Hukum; C, D dari divisi Ekonomi; serta E, F dari divisi Teknik) duduk mengelilingi meja bundar dengan jarak kursi simetris: (1) Tidak ada dua orang dari divisi yang sama duduk bersebelahan. (2) A duduk tepat berhadapan dengan E. (3) B duduk tepat bersebelahan dengan E. (4) C tidak duduk bersebelahan dengan A maupun B. Siapakah analis yang duduk tepat berhadapan dengan B?',
    explanation:
      'Kunci Jawaban: E. Tempatkan A (Hukum) di posisi jam 12, maka E (Teknik) di jam 6. Karena B (Hukum) bersebelahan dengan E, B berada di jam 4 atau jam 8 (keduanya simetris). Misalkan B = jam 4. Karena C (Ekonomi) tidak boleh bersebelahan dengan A (jam 12) maupun B (jam 4), C tidak boleh di jam 2, jam 6 (ditempati E), jam 10, atau jam 12; satu-satunya kursi tersisa adalah jam 8! Tersisa kursi jam 2 dan jam 10 untuk D (Ekonomi) dan F (Teknik). Karena C (Ekonomi) berada di jam 8, D (Ekonomi) tidak boleh duduk di kursi sebelahnya (jam 10), sehingga D wajib di jam 2 dan F wajib di jam 10. Kursi jam 10 (F) tepat berhadapan dengan kursi jam 4 (B). Hal yang sama berlaku jika B di jam 8 (F menjadi di jam 2, tetap berhadapan dengan B). Jadi yang berhadapan dengan B adalah F.',
    options: [
      { key: 'A', text: 'A', score: 0 },
      { key: 'B', text: 'C', score: 0 },
      { key: 'C', text: 'D', score: 0 },
      { key: 'D', text: 'E', score: 0 },
      { key: 'E', text: 'F', score: 5 },
    ],
  },
  {
    orderNumber: 43,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Enam kegiatan pelatihan (P, Q, R, S, T, dan U) dijadwalkan selama 3 hari (Senin, Selasa, Rabu), masing-masing terdiri atas Sesi Pagi dan Sesi Siang (1 kegiatan per sesi): (1) P dilaksanakan pada hari yang sama dengan Q, dengan P pada sesi pagi. (2) R dilaksanakan tepat satu hari lebih awal daripada T. (3) S dilaksanakan pada sesi siang, namun bukan pada hari Rabu. (4) U dilaksanakan pada hari Selasa sesi pagi. Kegiatan apakah yang dijadwalkan pada hari Selasa sesi siang?',
    explanation:
      'Kunci Jawaban: D. Karena U menempati Selasa Pagi, pasangan (P, Q) yang butuh sesi pagi dan siang di hari yang sama hanya mungkin di Senin atau Rabu. Andaikan (P, Q) di Senin, maka Senin penuh, Selasa Pagi = U, sehingga S (sesi siang bukan Rabu) wajib di Selasa Siang. Akibatnya tersisa Rabu Pagi dan Rabu Siang untuk R dan T—mustahil karena R harus satu hari lebih awal daripada T. Maka (P, Q) wajib di Rabu (P = Rabu Pagi, Q = Rabu Siang). Tersisa Senin Pagi, Senin Siang, dan Selasa Siang untuk R, S, dan T. Agar R satu hari lebih awal daripada T, T harus di Selasa Siang dan R di Senin Pagi, sehingga S wajib di Senin Siang. Jadi kegiatan pada Selasa Siang adalah T.',
    options: [
      { key: 'A', text: 'P', score: 0 },
      { key: 'B', text: 'Q', score: 0 },
      { key: 'C', text: 'R', score: 0 },
      { key: 'D', text: 'T', score: 5 },
      { key: 'E', text: 'S', score: 0 },
    ],
  },
  {
    orderNumber: 44,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Enam peserta uji kompetensi (K, L, M, N, O, dan P) memperoleh nilai akhir yang seluruhnya berbeda: (1) Nilai L lebih tinggi daripada M, tetapi lebih rendah daripada O. (2) Nilai N lebih tinggi daripada O. (3) Nilai K lebih rendah daripada M. (4) Nilai P lebih tinggi daripada M, tetapi tidak lebih tinggi daripada L. Siapakah peserta yang menempati peringkat keempat tertinggi?',
    explanation:
      'Kunci Jawaban: C. Dari syarat (1) dan (2) diperoleh N > O > L > M. Dari syarat (3) diperoleh M > K. Dari syarat (4), karena semua nilai berbeda dan P tidak lebih tinggi daripada L namun lebih tinggi daripada M, diperoleh L > P > M. Menggabungkan semuanya menghasilkan urutan ketat dari peringkat 1 hingga 6: N (1) > O (2) > L (3) > P (4) > M (5) > K (6). Peringkat keempat tertinggi adalah P.',
    options: [
      { key: 'A', text: 'L', score: 0 },
      { key: 'B', text: 'M', score: 0 },
      { key: 'C', text: 'P', score: 5 },
      { key: 'D', text: 'O', score: 0 },
      { key: 'E', text: 'K', score: 0 },
    ],
  },
  {
    orderNumber: 45,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Dari tujuh pegawai (A, B, C, D, E, F, dan G), akan dibentuk tim khusus beranggotakan tepat 5 orang dengan syarat: (1) Jika A dipilih, maka B harus dipilih dan C tidak boleh dipilih. (2) Jika B dipilih, maka D harus dipilih. (3) E dan F hanya dapat dipilih bersama-sama atau tidak keduanya. (4) D dan G tidak boleh dipilih bersama-sama. Jika A dipastikan masuk ke dalam tim, dua pegawai yang PASTI TIDAK terpilih adalah...',
    explanation:
      'Kunci Jawaban: B. Karena A dipilih, syarat (1) mengharuskan B dipilih dan C tidak boleh dipilih. Karena B dipilih, syarat (2) mengharuskan D dipilih. Karena D dipilih, syarat (4) melarang G dipilih. Sejauh ini anggota pasti adalah {A, B, D} (3 orang), sedangkan C dan G gugur. Untuk melengkapi kuota tepat 5 orang dari sisa kandidat {E, F}, keduanya wajib dipilih bersama sesuai syarat (3), membentuk tim unik {A, B, D, E, F}. Jadi dua pegawai yang pasti tidak terpilih adalah C dan G.',
    options: [
      { key: 'A', text: 'C dan E', score: 0 },
      { key: 'B', text: 'C dan G', score: 5 },
      { key: 'C', text: 'D dan G', score: 0 },
      { key: 'D', text: 'E dan F', score: 0 },
      { key: 'E', text: 'F dan G', score: 0 },
    ],
  },
  {
    orderNumber: 46,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Enam rumah berderet dari barat ke timur dengan nomor urut 1 sampai 6 dihuni oleh enam warga berbeda (Pak Ali, Bu Budi, Pak Candra, Bu Dewi, Pak Eko, dan Bu Fani): (1) Rumah Pak Candra bernomor 1. (2) Di antara rumah Pak Eko dan rumah Bu Dewi terdapat tepat dua rumah, dengan nomor rumah Pak Eko lebih kecil daripada rumah Bu Dewi. (3) Rumah Pak Eko bernomor genap. (4) Rumah Bu Budi berada tepat di sebelah timur (nomor tepat satu lebih besar) rumah Bu Fani. Siapakah penghuni rumah bernomor 4 dan bernomor 6 secara berturut-turut?',
    explanation:
      'Kunci Jawaban: A. Pak Candra = nomor 1, tersisa nomor {2, 3, 4, 5, 6}. Dari syarat (2), nomor rumah Bu Dewi = nomor rumah Pak Eko + 3. Karena Pak Eko bernomor genap (syarat 3) dalam {2, 3, 4, 5, 6}, kemungkinan nomor Pak Eko hanyalah 2 atau 4; namun jika Pak Eko = 4 maka Bu Dewi = 7 (mustahil). Jadi Pak Eko = 2 dan Bu Dewi = 5. Tersisa nomor {3, 4, 6} untuk Bu Fani, Bu Budi, dan Pak Ali. Syarat (4) mengharuskan (Bu Fani, Bu Budi) berurutan, sehingga Bu Fani = 3 dan Bu Budi = 4, lalu sisanya Pak Ali = 6. Urutan lengkap 1–6: Candra, Eko, Fani, Budi, Dewi, Ali. Jadi nomor 4 = Bu Budi dan nomor 6 = Pak Ali.',
    options: [
      { key: 'A', text: 'Bu Budi dan Pak Ali', score: 5 },
      { key: 'B', text: 'Bu Fani dan Pak Ali', score: 0 },
      { key: 'C', text: 'Bu Budi dan Bu Dewi', score: 0 },
      { key: 'D', text: 'Pak Ali dan Bu Budi', score: 0 },
      { key: 'E', text: 'Bu Fani dan Bu Dewi', score: 0 },
    ],
  },
  {
    orderNumber: 47,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Lima tim basket (Garuda, Elang, Rajawali, Merpati, dan Walet) mengikuti turnamen setengah kompetisi (setiap tim bertemu tepat satu kali; menang = 3 poin, seri = 1 poin, kalah = 0 poin): (1) Garuda memenangkan seluruh pertandingannya. (2) Elang hanya kalah dari Garuda, bermain seri melawan Merpati, dan menang atas tim lainnya. (3) Rajawali hanya menang melawan Walet, seri melawan Merpati, serta kalah pada pertandingan lainnya. (4) Merpati tidak pernah kalah selain saat menghadapi Garuda, namun juga tidak pernah meraih kemenangan. Berapakah total poin yang dikumpulkan oleh tim Merpati dan tim Walet secara berturut-turut?',
    explanation:
      'Kunci Jawaban: C. Setiap tim bermain 4 kali. Merpati kalah 1 kali dari Garuda dan tidak pernah menang serta tidak pernah kalah dari tim lain, berarti Merpati seri 3 kali (melawan Elang, Rajawali, dan Walet) sehingga poin Merpati $= 0 + 3(1) = 3$ poin. Sementara itu, Walet kalah dari Garuda, kalah dari Elang, kalah dari Rajawali, dan bermain seri melawan Merpati, sehingga poin Walet $= 0 + 0 + 0 + 1 = 1$ poin. Jadi total poin Merpati dan Walet adalah $3$ dan $1$.',
    options: [
      { key: 'A', text: '$4$ dan $1$', score: 0 },
      { key: 'B', text: '$3$ dan $2$', score: 0 },
      { key: 'C', text: '$3$ dan $1$', score: 5 },
      { key: 'D', text: '$2$ dan $1$', score: 0 },
      { key: 'E', text: '$4$ dan $0$', score: 0 },
    ],
  },

  // ==========================================
  // DERET ANGKA LANJUT (Soal 48 - 53)
  // ==========================================
  {
    orderNumber: 48,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Tentukan suku ke-7 dari barisan bilangan bertingkat berikut: $2, 5, 11, 23, 44, 77, ...$',
    explanation:
      'Kunci Jawaban: D. Ini adalah deret bertingkat tiga. Selisih tingkat-1: $3, 6, 12, 21, 33$. Selisih tingkat-2: $3, 6, 9, 12$ (bertambah tetap $+3$). Maka selisih tingkat-2 selanjutnya adalah $12 + 3 = 15$, selisih tingkat-1 selanjutnya adalah $33 + 15 = 48$, sehingga suku ke-7 adalah $77 + 48 = 125$.',
    options: [
      { key: 'A', text: '$118$', score: 0 },
      { key: 'B', text: '$120$', score: 0 },
      { key: 'C', text: '$122$', score: 0 },
      { key: 'D', text: '$125$', score: 5 },
      { key: 'E', text: '$131$', score: 0 },
    ],
  },
  {
    orderNumber: 49,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Angka yang tepat untuk melengkapi deret $1, 2, 4, 7, 13, 24, 44, ...$ adalah...',
    explanation:
      'Kunci Jawaban: B. Pola barisan ini adalah penjumlahan tiga suku sebelumnya (barisan Tribonacci): $1 + 2 + 4 = 7$, $2 + 4 + 7 = 13$, $4 + 7 + 13 = 24$, $7 + 13 + 24 = 44$. Maka suku berikutnya adalah $13 + 24 + 44 = 81$.',
    options: [
      { key: 'A', text: '$75$', score: 0 },
      { key: 'B', text: '$81$', score: 5 },
      { key: 'C', text: '$84$', score: 0 },
      { key: 'D', text: '$88$', score: 0 },
      { key: 'E', text: '$92$', score: 0 },
    ],
  },
  {
    orderNumber: 50,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Tentukan dua bilangan lanjutan dari barisan dua larik berikut: $3, 120, 7, 60, 15, 30, 31, 15, ..., ...$',
    explanation:
      'Kunci Jawaban: E. Larik posisi ganjil ($3, 7, 15, 31, ...$) menggunakan pola $\\times 2 + 1$: $31 \\times 2 + 1 = 63$. Larik posisi genap ($120, 60, 30, 15, ...$) menggunakan pola $\\div 2$: $15 \\div 2 = 7{,}5$. Jadi dua bilangan lanjutan adalah $63$ dan $7{,}5$.',
    options: [
      { key: 'A', text: '$62$ dan $7{,}5$', score: 0 },
      { key: 'B', text: '$63$ dan $5$', score: 0 },
      { key: 'C', text: '$61$ dan $7{,}5$', score: 0 },
      { key: 'D', text: '$7{,}5$ dan $63$', score: 0 },
      { key: 'E', text: '$63$ dan $7{,}5$', score: 5 },
    ],
  },
  {
    orderNumber: 51,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Bilangan berapakah yang tepat untuk melanjutkan barisan berikut: $4, 9, 25, 49, 121, 169, ...$',
    explanation:
      'Kunci Jawaban: C. Barisan tersebut merupakan kuadrat dari urutan bilangan prima: $2^2 = 4$, $3^2 = 9$, $5^2 = 25$, $7^2 = 49$, $11^2 = 121$, $13^2 = 169$. Bilangan prima berikutnya setelah $13$ adalah $17$, sehingga suku selanjutnya adalah $17^2 = 289$.',
    options: [
      { key: 'A', text: '$225$', score: 0 },
      { key: 'B', text: '$256$', score: 0 },
      { key: 'C', text: '$289$', score: 5 },
      { key: 'D', text: '$324$', score: 0 },
      { key: 'E', text: '$361$', score: 0 },
    ],
  },
  {
    orderNumber: 52,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Angka lanjutan dari deret $2, 6, 3, 12, 8, 40, 35, ...$ adalah...',
    explanation:
      'Kunci Jawaban: A. Pola operasi bergantian kali dan kurang dengan angka yang meningkat berurutan mulai dari $3$: $2 \\times 3 = 6$, $6 - 3 = 3$, $3 \\times 4 = 12$, $12 - 4 = 8$, $8 \\times 5 = 40$, $40 - 5 = 35$. Langkah selanjutnya adalah dikalikan $6$: $35 \\times 6 = 210$.',
    options: [
      { key: 'A', text: '$210$', score: 5 },
      { key: 'B', text: '$175$', score: 0 },
      { key: 'C', text: '$205$', score: 0 },
      { key: 'D', text: '$215$', score: 0 },
      { key: 'E', text: '$245$', score: 0 },
    ],
  },
  {
    orderNumber: 53,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Tentukan pecahan lanjutan pada deret berikut: $\\frac{1}{3}, \\; \\frac{2}{5}, \\; \\frac{4}{9}, \\; \\frac{8}{17}, \\; \\frac{16}{33}, \\; ...$',
    explanation:
      'Kunci Jawaban: D. Pembilang selalu dikalikan $2$ ($1, 2, 4, 8, 16 \\rightarrow 32$). Penyebut mengikuti pola $2^n + 1$ atau $\\times 2 - 1$ ($3, 5, 9, 17, 33 \\rightarrow 33 \\times 2 - 1 = 65$). Jadi suku lanjutannya adalah $\\frac{32}{65}$.',
    options: [
      { key: 'A', text: '$\\frac{24}{49}$', score: 0 },
      { key: 'B', text: '$\\frac{32}{63}$', score: 0 },
      { key: 'C', text: '$\\frac{32}{64}$', score: 0 },
      { key: 'D', text: '$\\frac{32}{65}$', score: 5 },
      { key: 'E', text: '$\\frac{32}{67}$', score: 0 },
    ],
  },

  // ==========================================
  // BERHITUNG CEPAT LANJUT (Soal 54 - 57)
  // ==========================================
  {
    orderNumber: 54,
    category: 'TIU',
    subTopic: 'Berhitung Cepat',
    text: 'Hitunglah hasil dari $\\frac{(4{,}25)^2 - (1{,}75)^2}{4{,}25 + 1{,}75} \\times \\frac{3}{5} + 12{,}5\\% \\times 16 = ...$',
    explanation:
      'Kunci Jawaban: B. Sederhanakan pecahan awal dengan identitas $a^2 - b^2 = (a - b)(a + b)$ sehingga $\\frac{(4{,}25 - 1{,}75)(4{,}25 + 1{,}75)}{4{,}25 + 1{,}75} = 4{,}25 - 1{,}75 = 2{,}5$. Kalikan dengan $\\frac{3}{5} = 0{,}6$: $2{,}5 \\times 0{,}6 = 1{,}5$. Lalu $12{,}5\\% \\times 16 = \\frac{1}{8} \\times 16 = 2$. Jadi hasil akhirnya $1{,}5 + 2 = 3{,}5$.',
    options: [
      { key: 'A', text: '$3{,}0$', score: 0 },
      { key: 'B', text: '$3{,}5$', score: 5 },
      { key: 'C', text: '$4{,}0$', score: 0 },
      { key: 'D', text: '$4{,}5$', score: 0 },
      { key: 'E', text: '$5{,}0$', score: 0 },
    ],
  },
  {
    orderNumber: 55,
    category: 'TIU',
    subTopic: 'Berhitung Cepat',
    text: 'Bentuk sederhana dari $\\sqrt{11 + 2\\sqrt{30}} - \\sqrt{6}$ adalah...',
    explanation:
      'Kunci Jawaban: C. Gunakan sifat akar bersarang $\\sqrt{(a + b) + 2\\sqrt{ab}} = \\sqrt{a} + \\sqrt{b}$. Cari dua bilangan yang jumlahnya $11$ dan hasil kalinya $30$, yakni $6$ dan $5$. Maka $\\sqrt{11 + 2\\sqrt{30}} = \\sqrt{6} + \\sqrt{5}$. Jika dikurangi $\\sqrt{6}$, tersisa $\\sqrt{5}$.',
    options: [
      { key: 'A', text: '$\\sqrt{2}$', score: 0 },
      { key: 'B', text: '$\\sqrt{3}$', score: 0 },
      { key: 'C', text: '$\\sqrt{5}$', score: 5 },
      { key: 'D', text: '$2\\sqrt{5}$', score: 0 },
      { key: 'E', text: '$5$', score: 0 },
    ],
  },
  {
    orderNumber: 56,
    category: 'TIU',
    subTopic: 'Berhitung Cepat',
    text: 'Diketahui $\\frac{1}{a} + \\frac{1}{b} = \\frac{5}{12}$ dan $a \\cdot b = 24$. Berapakah nilai dari $a^2 + b^2$?',
    explanation:
      'Kunci Jawaban: E. Samakan penyebut: $\\frac{a + b}{ab} = \\frac{5}{12}$. Karena $ab = 24$, diperoleh $\\frac{a + b}{24} = \\frac{5}{12} \\implies a + b = 10$. Gunakan identitas aljabar $a^2 + b^2 = (a + b)^2 - 2ab = 10^2 - 2(24) = 100 - 48 = 52$.',
    options: [
      { key: 'A', text: '$36$', score: 0 },
      { key: 'B', text: '$44$', score: 0 },
      { key: 'C', text: '$48$', score: 0 },
      { key: 'D', text: '$50$', score: 0 },
      { key: 'E', text: '$52$', score: 5 },
    ],
  },
  {
    orderNumber: 57,
    category: 'TIU',
    subTopic: 'Berhitung Cepat',
    text: 'Hitunglah nilai dari $\\left(1 - \\frac{1}{2}\\right)\\left(1 - \\frac{1}{3}\\right)\\left(1 - \\frac{1}{4}\\right)\\cdots\\left(1 - \\frac{1}{50}\\right) \\times 100 = ...$',
    explanation:
      'Kunci Jawaban: A. Ubah setiap faktor menjadi pecahan tunggal: $\\frac{1}{2} \\times \\frac{2}{3} \\times \\frac{3}{4} \\times \\cdots \\times \\frac{49}{50}$. Dengan prinsip teleskopik, pembilang dan penyebut bersebelahan saling meniadakan sehingga tersisa $\\frac{1}{50}$. Dikalikan $100$ menghasilkan $\\frac{1}{50} \\times 100 = 2$.',
    options: [
      { key: 'A', text: '$2$', score: 5 },
      { key: 'B', text: '$1$', score: 0 },
      { key: 'C', text: '$4$', score: 0 },
      { key: 'D', text: '$25$', score: 0 },
      { key: 'E', text: '$50$', score: 0 },
    ],
  },

  // ==========================================
  // PERBANDINGAN KUANTITATIF LANJUT (Soal 58 - 61)
  // ==========================================
  {
    orderNumber: 58,
    category: 'TIU',
    subTopic: 'Perbandingan Kuantitatif',
    text: 'Diketahui bilangan real $x$ memenuhi $-1 < x < 0$. Jika $P = x^3 + x$ dan $Q = x^2 + 1$, manakah hubungan yang pasti benar antara $P$ dan $Q$?',
    explanation:
      'Kunci Jawaban: B. Karena $x < 0$, maka $x^3 < 0$ dan $x < 0$, sehingga penjumlahannya $P = x^3 + x$ selalu bernilai negatif ($P < 0$). Sebaliknya, karena $x^2 > 0$, maka $Q = x^2 + 1$ selalu lebih besar dari $1$ ($Q > 1$). Oleh karena itu, $P < Q$ selalu berlaku.',
    options: [
      { key: 'A', text: '$P > Q$', score: 0 },
      { key: 'B', text: '$P < Q$', score: 5 },
      { key: 'C', text: '$P = Q$', score: 0 },
      { key: 'D', text: '$P + Q = 0$', score: 0 },
      { key: 'E', text: 'Hubungan $P$ dan $Q$ tidak dapat ditentukan', score: 0 },
    ],
  },
  {
    orderNumber: 59,
    category: 'TIU',
    subTopic: 'Perbandingan Kuantitatif',
    text: 'Untuk setiap bilangan real $x \\neq 0$, ditetapkan $P = \\frac{x^4 + 2x^2 + 1}{x^2 + 1}$ dan $Q = x^2 + 1$. Hubungan antara $P$ dan $Q$ adalah...',
    explanation:
      'Kunci Jawaban: C. Pembilang pada $P$ merupakan kuadrat sempurna: $x^4 + 2x^2 + 1 = (x^2 + 1)^2$. Karena $x^2 + 1 > 0$ untuk semua $x$ real, maka $P = \\frac{(x^2 + 1)^2}{x^2 + 1} = x^2 + 1$. Dengan demikian $P = Q$.',
    options: [
      { key: 'A', text: '$P > Q$', score: 0 },
      { key: 'B', text: '$P < Q$', score: 0 },
      { key: 'C', text: '$P = Q$', score: 5 },
      { key: 'D', text: '$P = 2Q$', score: 0 },
      { key: 'E', text: 'Informasi tidak cukup untuk menentukan hubungan $P$ dan $Q$', score: 0 },
    ],
  },
  {
    orderNumber: 60,
    category: 'TIU',
    subTopic: 'Perbandingan Kuantitatif',
    text: 'Sebuah tabung tertutup berjari-jari $r$ dan tinggi $t$ mengalami perubahan ukuran: jari-jarinya diperbesar $25\\%$ dan tingginya diperkecil $36\\%$. Jika $P$ menyatakan volume tabung mula-mula, $Q$ menyatakan volume tabung setelah perubahan, dan $R = 0{,}95P$, manakah urutan yang benar?',
    explanation:
      'Kunci Jawaban: C. Volume baru $Q = \\pi (1{,}25r)^2 (0{,}64t) = \\pi (\\frac{25}{16} r^2)(\\frac{16}{25} t) = \\pi r^2 t = P$. Karena $P = Q$ dan $R = 0{,}95P < P$, maka hubungan yang tepat adalah $R < P = Q$.',
    options: [
      { key: 'A', text: '$Q < R < P$', score: 0 },
      { key: 'B', text: '$R < Q < P$', score: 0 },
      { key: 'C', text: '$R < P = Q$', score: 5 },
      { key: 'D', text: '$P < Q < R$', score: 0 },
      { key: 'E', text: '$R = Q < P$', score: 0 },
    ],
  },
  {
    orderNumber: 61,
    category: 'TIU',
    subTopic: 'Perbandingan Kuantitatif',
    text: 'Diketahui $a > b$ dan $c \\neq 0$ adalah bilangan real. Jika $P = ac$ dan $Q = bc$, manakah pernyataan yang paling tepat mengenai hubungan antara $P$ dan $Q$?',
    explanation:
      'Kunci Jawaban: E. Meskipun $a > b$, tanda bilangan $c$ tidak diketahui. Jika $c > 0$, maka $ac > bc$ ($P > Q$). Namun jika $c < 0$, mengalikan ketidaksamaan dengan bilangan negatif membalik tanda menjadi $ac < bc$ ($P < Q$). Karena kedua kemungkinan terjadi, informasi yang diberikan tidak cukup.',
    options: [
      { key: 'A', text: '$P > Q$', score: 0 },
      { key: 'B', text: '$P < Q$', score: 0 },
      { key: 'C', text: '$P = Q$', score: 0 },
      { key: 'D', text: '$P - Q > 1$', score: 0 },
      { key: 'E', text: 'Informasi yang diberikan tidak cukup untuk menentukan hubungan antara $P$ dan $Q$', score: 5 },
    ],
  },

  // ==========================================
  // SOAL CERITA HOTS (Soal 62 - 65)
  // ==========================================
  {
    orderNumber: 62,
    category: 'TIU',
    subTopic: 'Soal Cerita',
    text: 'Sebuah kereta api barang sepanjang $180\\text{ meter}$ melaju dengan kecepatan tetap $54\\text{ km/jam}$. Pada jalur paralel searah, sebuah kereta api ekspres sepanjang $120\\text{ meter}$ melaju dengan kecepatan tetap $90\\text{ km/jam}$. Berapa detik waktu yang dibutuhkan kereta ekspres terhitung sejak ujung depannya tepat sejajar dengan ekor kereta barang hingga ekor kereta ekspres tepat melewati ujung depan kereta barang?',
    explanation:
      'Kunci Jawaban: D. Konversi kecepatan ke meter/detik: $54\\text{ km/jam} = \\frac{54.000}{3.600} = 15\\text{ m/s}$, dan $90\\text{ km/jam} = \\frac{90.000}{3.600} = 25\\text{ m/s}$. Kecepatan relatif menyusul searah adalah $25 - 15 = 10\\text{ m/s}$. Jarak tempuh relatif total agar seluruh badan kereta ekspres melampaui seluruh badan kereta barang adalah $180 + 120 = 300\\text{ meter}$. Waktu yang dibutuhkan $= \\frac{300}{10} = 30\\text{ detik}$.',
    options: [
      { key: 'A', text: '$18\\text{ detik}$', score: 0 },
      { key: 'B', text: '$20\\text{ detik}$', score: 0 },
      { key: 'C', text: '$24\\text{ detik}$', score: 0 },
      { key: 'D', text: '$30\\text{ detik}$', score: 5 },
      { key: 'E', text: '$36\\text{ detik}$', score: 0 },
    ],
  },
  {
    orderNumber: 63,
    category: 'TIU',
    subTopic: 'Soal Cerita',
    text: 'Harga modal sebuah unit komputer dinas dari distributor adalah Rp8.000.000. Sebuah toko memasang harga label tertentu sehingga meskipun memberikan diskon sebesar $20\\%$ kepada instansi pembeli, toko tersebut tetap meraih keuntungan sebesar $25\\%$ dari harga modalnya. Berapakah harga label yang dipasang toko sebelum diskon?',
    explanation:
      'Kunci Jawaban: B. Harga jual setelah diskon yang menghasilkan laba $25\\%$ dari modal adalah $1{,}25 \\times \\text{Rp}8.000.000 = \\text{Rp}10.000.000$. Karena harga jual ini adalah $80\\%$ (setelah diskon $20\\%$) dari harga label $H$, berlaku $0{,}8 \\times H = 10.000.000 \\implies H = \\frac{10.000.000}{0{,}8} = \\text{Rp}12.500.000$.',
    options: [
      { key: 'A', text: 'Rp12.000.000', score: 0 },
      { key: 'B', text: 'Rp12.500.000', score: 5 },
      { key: 'C', text: 'Rp13.000.000', score: 0 },
      { key: 'D', text: 'Rp13.500.000', score: 0 },
      { key: 'E', text: 'Rp14.000.000', score: 0 },
    ],
  },
  {
    orderNumber: 64,
    category: 'TIU',
    subTopic: 'Soal Cerita',
    text: 'Tim A yang beranggotakan $6$ orang mampu menyelesaikan audit data dalam waktu $10\\text{ hari}$, sedangkan Tim B yang beranggotakan $4$ orang mampu menyelesaikan pekerjaan yang sama dalam waktu $15\\text{ hari}$. Jika dibentuk tim gabungan yang terdiri atas $3$ orang dari Tim A dan $2$ orang dari Tim B dengan kecepatan kerja masing-masing tetap, dalam berapa harikah pekerjaan tersebut akan selesai?',
    explanation:
      'Kunci Jawaban: C. Beban pekerjaan jika dikerjakan oleh Tim A adalah $6 \\times 10 = 60$ orang-hari (kecepatan 1 orang Tim A $= \\frac{1}{60}$/hari), sehingga $3$ orang Tim A menyelesaikan $\\frac{3}{60} = \\frac{1}{20}$ pekerjaan/hari. Demikian pula untuk Tim B: $4 \\times 15 = 60$ orang-hari (kecepatan 1 orang Tim B $= \\frac{1}{60}$/hari), sehingga $2$ orang Tim B menyelesaikan $\\frac{2}{60} = \\frac{1}{30}$ pekerjaan/hari. Kecepatan gabungan $= \\frac{1}{20} + \\frac{1}{30} = \\frac{3 + 2}{60} = \\frac{5}{60} = \\frac{1}{12}$ pekerjaan/hari. Jadi pekerjaan selesai dalam $12\\text{ hari}$.',
    options: [
      { key: 'A', text: '$8\\text{ hari}$', score: 0 },
      { key: 'B', text: '$10\\text{ hari}$', score: 0 },
      { key: 'C', text: '$12\\text{ hari}$', score: 5 },
      { key: 'D', text: '$14\\text{ hari}$', score: 0 },
      { key: 'E', text: '$15\\text{ hari}$', score: 0 },
    ],
  },
  {
    orderNumber: 65,
    category: 'TIU',
    subTopic: 'Soal Cerita',
    text: 'Dari $5$ pegawai bagian Keuangan dan $4$ pegawai bagian Hukum akan dipilih tim investigasi beranggotakan $4$ orang. Jika disyaratkan bahwa di dalam tim tersebut minimal harus terdapat $2$ orang dari bagian Hukum, berapakah banyak susunan tim berbeda yang dapat dibentuk?',
    explanation:
      'Kunci Jawaban: E. Hitung berdasarkan tiga kasus yang memenuhi syarat minimal $2$ orang Hukum: (1) $2$ Hukum dan $2$ Keuangan $= C(4,2) \\times C(5,2) = 6 \\times 10 = 60$ cara; (2) $3$ Hukum dan $1$ Keuangan $= C(4,3) \\times C(5,1) = 4 \\times 5 = 20$ cara; (3) $4$ Hukum dan $0$ Keuangan $= C(4,4) \\times C(5,0) = 1 \\times 1 = 1$ cara. Total susunan tim $= 60 + 20 + 1 = 81$ cara.',
    options: [
      { key: 'A', text: '$60$', score: 0 },
      { key: 'B', text: '$65$', score: 0 },
      { key: 'C', text: '$75$', score: 0 },
      { key: 'D', text: '$80$', score: 0 },
      { key: 'E', text: '$81$', score: 5 },
    ],
  },
];
