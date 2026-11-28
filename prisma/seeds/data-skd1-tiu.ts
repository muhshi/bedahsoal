import { SeedQuestion } from './data-skd2-twk';

export const tiuQuestionsPaket1: SeedQuestion[] = [
  // ==========================================
  // ANALOGI KATA & KALIMAT (Soal 31 - 35)
  // ==========================================
  {
    orderNumber: 31,
    category: 'TIU',
    subTopic: 'Analogi Kata',
    text: 'KARTOGRAFER : PETA = KOREOGRAFER : ...',
    explanation:
      'Kunci Jawaban: B. Hubungan analogi berupa profesi pencipta karya dan hasil karyanya. Seorang kartografer merancang/membuat peta, sebagaimana seorang koreografer merancang/membuat susunan gerak tari.',
    options: [
      { key: 'A', text: 'Panggung pertunjukan', score: 0 },
      { key: 'B', text: 'Gerak tari', score: 5 },
      { key: 'C', text: 'Lagu daerah', score: 0 },
      { key: 'D', text: 'Naskah drama', score: 0 },
      { key: 'E', text: 'Kostum adat', score: 0 },
    ],
  },
  {
    orderNumber: 32,
    category: 'TIU',
    subTopic: 'Analogi Kata',
    text: 'INSOMNIA : TIDUR = AMNESIA : ...',
    explanation:
      'Kunci Jawaban: D. Hubungan analogi adalah kondisi gangguan kesehatan dan fungsi biologis/kognitif yang terganggu atau hilang. Insomnia merupakan gangguan kesulitan tidur, sedangkan amnesia merupakan gangguan kehilangan ingatan (memori).',
    options: [
      { key: 'A', text: 'Bicara', score: 0 },
      { key: 'B', text: 'Bernapas', score: 0 },
      { key: 'C', text: 'Melihat', score: 0 },
      { key: 'D', text: 'Ingatan', score: 5 },
      { key: 'E', text: 'Keseimbangan', score: 0 },
    ],
  },
  {
    orderNumber: 33,
    category: 'TIU',
    subTopic: 'Analogi Kata',
    text: 'KILOMETER : JARAK = KNOT : ...',
    explanation:
      'Kunci Jawaban: A. Hubungan analogi adalah satuan ukur baku dan besaran yang diukurnya. Kilometer merupakan satuan ukur jarak, sedangkan knot (mil laut per jam) merupakan satuan ukur kecepatan (khususnya kapal laut dan pesawat/angin).',
    options: [
      { key: 'A', text: 'Kecepatan', score: 5 },
      { key: 'B', text: 'Kedalaman laut', score: 0 },
      { key: 'C', text: 'Massa jenis', score: 0 },
      { key: 'D', text: 'Tekanan udara', score: 0 },
      { key: 'E', text: 'Volume cairan', score: 0 },
    ],
  },
  {
    orderNumber: 34,
    category: 'TIU',
    subTopic: 'Analogi Kata',
    text: 'KARDIOLOG : JANTUNG = OFTALMOLOG : ...',
    explanation:
      'Kunci Jawaban: C. Hubungan analogi adalah dokter spesialis dan organ tubuh yang menjadi bidang keahliannya. Kardiolog adalah dokter spesialis jantung, sedangkan oftalmolog adalah dokter spesialis mata.',
    options: [
      { key: 'A', text: 'Ginjal', score: 0 },
      { key: 'B', text: 'Kulit', score: 0 },
      { key: 'C', text: 'Mata', score: 5 },
      { key: 'D', text: 'Paru-paru', score: 0 },
      { key: 'E', text: 'Saraf', score: 0 },
    ],
  },
  {
    orderNumber: 35,
    category: 'TIU',
    subTopic: 'Analogi Kalimat',
    text: 'Kalimat manakah yang memiliki pola hubungan analogi paling sepadan dengan kalimat: "Nelayan menggunakan jaring untuk menangkap ikan di laut."?',
    explanation:
      'Kunci Jawaban: E. Pola hubungan kalimat sumber adalah: [Profesi] menggunakan [Alat kerja] untuk [Aktivitas produktif terhadap objek] di [Lokasi kerja]. Opsi E ("Petani menggunakan sabit untuk memanen padi di sawah") memiliki struktur peran semantik yang identik secara berurutan.',
    options: [
      { key: 'A', text: 'Mahasiswa membaca buku di perpustakaan menjelang ujian akhir semester.', score: 0 },
      { key: 'B', text: 'Pedagang menjual sayuran segar kepada pembeli di pasar pagi.', score: 0 },
      { key: 'C', text: 'Dokter memeriksa pasien di ruang gawat darurat pada malam hari.', score: 0 },
      { key: 'D', text: 'Arsitek menggambar gedung bertingkat berdasarkan pesanan klien perusahaan.', score: 0 },
      { key: 'E', text: 'Petani menggunakan sabit untuk memanen padi di sawah.', score: 5 },
    ],
  },

  // ==========================================
  // SILOGISME LOGIKA (Soal 36 - 41)
  // ==========================================
  {
    orderNumber: 36,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Diketahui premis-premis berikut: (1) Jika anggaran riset disetujui DPR, maka laboratorium biomedis baru akan dibangun. (2) Jika laboratorium biomedis baru dibangun, maka uji klinis vaksin dalam negeri dapat dipercepat. (3) Anggaran riset disetujui DPR. Simpulan yang paling tepat adalah...',
    explanation:
      'Kunci Jawaban: B. Menggunakan silogisme hipotetik ($P \\rightarrow Q$ dan $Q \\rightarrow R$ menghasilkan $P \\rightarrow R$) lalu modus ponens karena $P$ bernilai benar ("Anggaran riset disetujui DPR"), maka simpulan sahnya adalah $R$: uji klinis vaksin dalam negeri dapat dipercepat.',
    options: [
      { key: 'A', text: 'Laboratorium biomedis baru dibangun, tetapi uji klinis vaksin tetap berjalan lambat.', score: 0 },
      { key: 'B', text: 'Uji klinis vaksin dalam negeri dapat dipercepat.', score: 5 },
      { key: 'C', text: 'Jika uji klinis vaksin dipercepat, anggaran riset pasti belum disetujui DPR.', score: 0 },
      { key: 'D', text: 'Anggaran riset hanya digunakan untuk membeli vaksin impor.', score: 0 },
      { key: 'E', text: 'Tidak dapat ditarik kesimpulan mengenai uji klinis vaksin.', score: 0 },
    ],
  },
  {
    orderNumber: 37,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Semua peserta Seleksi Kompetensi Bidang wajib membawa kartu identitas asli. Sebagian pelamar formasi auditor adalah peserta Seleksi Kompetensi Bidang. Simpulan yang sah dari kedua pernyataan tersebut adalah...',
    explanation:
      'Kunci Jawaban: C. Premis mayor berkuantor universal ("Semua peserta SKB wajib membawa kartu identitas asli") dan premis minor berkuantor partikular ("Sebagian pelamar formasi auditor adalah peserta SKB"). Simpulan yang sah adalah: sebagian pelamar formasi auditor wajib membawa kartu identitas asli.',
    options: [
      { key: 'A', text: 'Semua pelamar formasi auditor wajib membawa kartu identitas asli.', score: 0 },
      { key: 'B', text: 'Semua yang membawa kartu identitas asli adalah pelamar formasi auditor.', score: 0 },
      { key: 'C', text: 'Sebagian pelamar formasi auditor wajib membawa kartu identitas asli.', score: 5 },
      { key: 'D', text: 'Tidak ada pelamar formasi auditor yang membawa kartu identitas asli.', score: 0 },
      { key: 'E', text: 'Sebagian peserta Seleksi Kompetensi Bidang tidak wajib membawa kartu identitas asli.', score: 0 },
    ],
  },
  {
    orderNumber: 38,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Jika server pusat mengalami pemadaman listrik lebih dari dua jam, maka portal layanan pendaftaran akan dinonaktifkan sementara. Faktanya, portal layanan pendaftaran saat ini tetap aktif melayani pendaftar. Kesimpulan yang paling tepat adalah...',
    explanation:
      'Kunci Jawaban: A. Berdasarkan hukum Modus Tollens ($P \\rightarrow Q$ dan $\\neg Q$, maka $\\neg P$). Karena konsekuen $Q$ tidak terjadi (portal tetap aktif), maka anteseden $P$ pasti tidak terjadi: server pusat tidak mengalami pemadaman listrik lebih dari dua jam.',
    options: [
      { key: 'A', text: 'Server pusat tidak mengalami pemadaman listrik lebih dari dua jam.', score: 5 },
      { key: 'B', text: 'Server pusat mengalami pemadaman listrik lebih dari dua jam, tetapi memiliki cadangan daya.', score: 0 },
      { key: 'C', text: 'Portal layanan pendaftaran akan segera dinonaktifkan dalam dua jam ke depan.', score: 0 },
      { key: 'D', text: 'Pemadaman listrik di server pusat terjadi tepat selama dua jam.', score: 0 },
      { key: 'E', text: 'Semua pendaftar berhasil masuk meskipun server pusat padam total.', score: 0 },
    ],
  },
  {
    orderNumber: 39,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Ingkaran (negasi) yang paling tepat dari pernyataan majemuk: "Semua pegawai di unit arsip menguasai sistem kearsipan digital dan bekerja tepat waktu" adalah...',
    explanation:
      'Kunci Jawaban: D. Negasi dari pernyataan berkuantor universal $\\forall x (P(x) \\land Q(x))$ adalah $\\exists x (\\neg P(x) \\lor \\neg Q(x))$ sesuai Hukum De Morgan. Artinya: ada (beberapa) pegawai di unit arsip yang tidak menguasai sistem kearsipan digital atau tidak bekerja tepat waktu.',
    options: [
      { key: 'A', text: 'Semua pegawai di unit arsip tidak menguasai sistem kearsipan digital dan tidak bekerja tepat waktu.', score: 0 },
      { key: 'B', text: 'Ada pegawai di unit arsip yang tidak menguasai sistem kearsipan digital dan tidak bekerja tepat waktu.', score: 0 },
      { key: 'C', text: 'Semua pegawai di unit arsip menguasai sistem kearsipan digital atau bekerja tepat waktu.', score: 0 },
      { key: 'D', text: 'Ada pegawai di unit arsip yang tidak menguasai sistem kearsipan digital atau tidak bekerja tepat waktu.', score: 5 },
      { key: 'E', text: 'Tidak ada pegawai di unit arsip yang bekerja tepat waktu.', score: 0 },
    ],
  },
  {
    orderNumber: 40,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Jika dokumen persyaratan lengkap atau surat keterangan domisili terlampir, maka berkas permohonan diproses hari ini. Ternyata, berkas permohonan tidak diproses hari ini. Kesimpulan yang sah adalah...',
    explanation:
      'Kunci Jawaban: E. Dari implikasi $(A \\lor B) \\rightarrow C$ dan fakta $\\neg C$, berdasarkan Modus Tollens diperoleh $\\neg(A \\lor B)$. Menurut Hukum De Morgan, $\\neg(A \\lor B) \\equiv \\neg A \\land \\neg B$. Jadi, dokumen persyaratan tidak lengkap dan surat keterangan domisili tidak terlampir.',
    options: [
      { key: 'A', text: 'Dokumen persyaratan tidak lengkap atau surat keterangan domisili tidak terlampir.', score: 0 },
      { key: 'B', text: 'Dokumen persyaratan lengkap, tetapi surat keterangan domisili belum terlampir.', score: 0 },
      { key: 'C', text: 'Surat keterangan domisili terlampir, tetapi petugas sedang libur.', score: 0 },
      { key: 'D', text: 'Berkas permohonan akan diproses besok meskipun dokumen tidak lengkap.', score: 0 },
      { key: 'E', text: 'Dokumen persyaratan tidak lengkap dan surat keterangan domisili tidak terlampir.', score: 5 },
    ],
  },
  {
    orderNumber: 41,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Tidak ada tenaga kesehatan di puskesmas kecamatan tersebut yang bekerja kurang dari 35 jam per minggu. Sebagian tenaga kesehatan di puskesmas kecamatan tersebut adalah bidan desa. Simpulan yang tepat adalah...',
    explanation:
      'Kunci Jawaban: B. Kalimat pertama ekuivalen dengan: "Semua tenaga kesehatan di puskesmas tersebut bekerja paling sedikit 35 jam per minggu." Karena sebagian tenaga kesehatan adalah bidan desa, maka sebagian bidan desa di puskesmas tersebut bekerja paling sedikit 35 jam per minggu.',
    options: [
      { key: 'A', text: 'Semua bidan desa di wilayah kecamatan bekerja lebih dari 35 jam per minggu.', score: 0 },
      { key: 'B', text: 'Sebagian bidan desa di puskesmas kecamatan tersebut bekerja paling sedikit 35 jam per minggu.', score: 5 },
      { key: 'C', text: 'Sebagian tenaga kesehatan di puskesmas tersebut bekerja kurang dari 35 jam per minggu.', score: 0 },
      { key: 'D', text: 'Bidan desa yang bukan tenaga puskesmas selalu bekerja kurang dari 35 jam per minggu.', score: 0 },
      { key: 'E', text: 'Semua tenaga kesehatan di puskesmas kecamatan tersebut adalah bidan desa.', score: 0 },
    ],
  },

  // ==========================================
  // PENALARAN ANALITIS (Soal 42 - 47)
  // ==========================================
  {
    orderNumber: 42,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Lima tim inovasi pelayanan publik (A, B, C, D, dan E) dijadwalkan mempresentasikan karyanya secara bergiliran pada urutan ke-1 sampai ke-5 dengan ketentuan: (1) Tim A tampil tepat sebelum Tim C. (2) Tim C tampil pada urutan ke-2. (3) Tim D tidak tampil pada urutan ke-1 maupun ke-5. (4) Tim E tampil tepat sebelum Tim B. Tim manakah yang tampil pada urutan ke-4?',
    explanation:
      'Kunci Jawaban: E. Diketahui C = urutan 2. Karena A tepat sebelum C, maka A = urutan 1. Tersisa urutan 3, 4, 5 untuk D, E, dan B. Karena E tampil tepat sebelum B, pasangan (E, B) harus berurutan di (3,4) atau (4,5). Namun D tidak boleh di urutan 5, sehingga D wajib di urutan 3, dan (E, B) di urutan (4, 5). Susunan lengkapnya: 1-A, 2-C, 3-D, 4-E, 5-B. Jadi yang tampil pada urutan ke-4 adalah Tim E.',
    options: [
      { key: 'A', text: 'Tim A', score: 0 },
      { key: 'B', text: 'Tim B', score: 0 },
      { key: 'C', text: 'Tim C', score: 0 },
      { key: 'D', text: 'Tim D', score: 0 },
      { key: 'E', text: 'Tim E', score: 5 },
    ],
  },
  {
    orderNumber: 43,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Enam perwakilan bagian (F, G, H, I, J, dan K) duduk melingkar mengelilingi meja bundar dengan jarak antar-kursi yang sama: (1) F duduk tepat berhadapan dengan I. (2) G duduk bersebelahan dengan F. (3) H duduk tepat berhadapan dengan G. (4) J tidak duduk bersebelahan dengan I. Siapakah yang duduk tepat di antara G dan I?',
    explanation:
      'Kunci Jawaban: D. Tempatkan F di posisi 12 jam, maka I di posisi 6 jam. G bersebelahan dengan F (misalkan posisi 2 jam), sehingga H yang berhadapan dengan G berada di posisi 8 jam. Tersisa dua kursi di posisi 4 jam (di antara G dan I) dan posisi 10 jam (di antara H dan F) untuk J dan K. Karena J tidak boleh bersebelahan dengan I, J harus duduk di posisi 10 jam, sehingga kursi di antara G dan I ditempati oleh K (hal yang sama berlaku jika posisi G dan J dicerminkan berlawanan arah).',
    options: [
      { key: 'A', text: 'F', score: 0 },
      { key: 'B', text: 'H', score: 0 },
      { key: 'C', text: 'J', score: 0 },
      { key: 'D', text: 'K', score: 5 },
      { key: 'E', text: 'Tidak dapat ditentukan', score: 0 },
    ],
  },
  {
    orderNumber: 44,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Lima peserta seleksi (Rina, Sinta, Tono, Umar, dan Viko) memperoleh skor tryout yang semuanya berbeda: (1) Skor Umar lebih tinggi daripada Sinta, tetapi lebih rendah daripada Rina. (2) Skor Viko lebih tinggi daripada Rina. (3) Skor Tono lebih tinggi daripada Umar, namun lebih rendah daripada Rina. Siapakah peserta yang menempati peringkat ketiga tertinggi?',
    explanation:
      'Kunci Jawaban: C. Dari syarat (1) diperoleh Rina > Umar > Sinta. Dari syarat (2) diperoleh Viko > Rina. Dari syarat (3) diperoleh Rina > Tono > Umar. Menggabungkan seluruh ketidaksamaan menghasilkan urutan dari tertinggi ke terendah: Viko (1) > Rina (2) > Tono (3) > Umar (4) > Sinta (5). Peringkat ketiga tertinggi adalah Tono.',
    options: [
      { key: 'A', text: 'Rina', score: 0 },
      { key: 'B', text: 'Sinta', score: 0 },
      { key: 'C', text: 'Tono', score: 5 },
      { key: 'D', text: 'Umar', score: 0 },
      { key: 'E', text: 'Viko', score: 0 },
    ],
  },
  {
    orderNumber: 45,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Dari 6 orang analis (P, Q, R, S, T, dan U), akan dibentuk tim satuan tugas beranggotakan tepat 4 orang dengan syarat: (1) Jika P dipilih, maka Q harus dipilih. (2) R dan S tidak boleh dipilih bersama-sama. (3) T hanya mau dipilih apabila U juga dipilih. (4) Jika Q dipilih, maka R tidak boleh dipilih. Jika P dan T dipastikan masuk ke dalam tim, dua anggota lain yang pasti terpilih adalah...',
    explanation:
      'Kunci Jawaban: A. Karena P terpilih, menurut syarat (1) Q wajib dipilih. Karena Q dipilih, menurut syarat (4) R tidak boleh dipilih. Sementara itu, karena T terpilih, menurut syarat (3) U wajib dipilih. Anggota yang sudah pasti masuk adalah P, Q, T, dan U yang telah memenuhi kuota tepat 4 orang. Jadi dua anggota lain tersebut adalah Q dan U.',
    options: [
      { key: 'A', text: 'Q dan U', score: 5 },
      { key: 'B', text: 'Q dan R', score: 0 },
      { key: 'C', text: 'Q dan S', score: 0 },
      { key: 'D', text: 'R dan U', score: 0 },
      { key: 'E', text: 'S dan U', score: 0 },
    ],
  },
  {
    orderNumber: 46,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Sebuah gedung perkantoran memiliki 5 lantai (lantai 1 hingga lantai 5 dari bawah ke atas) yang masing-masing ditempati tepat satu unit: Arsip, Keuangan, Hukum, Humas, dan Umum. Diketahui: (1) Unit Humas berada di lantai 5. (2) Unit Umum berada tepat satu lantai di bawah Humas. (3) Unit Hukum berada di lantai lebih tinggi daripada Keuangan, tetapi lebih rendah daripada Umum. (4) Unit Arsip tidak berada di lantai 1 dan tidak bersebelahan dengan lantai unit Keuangan. Unit apakah yang menempati lantai 2?',
    explanation:
      'Kunci Jawaban: B. Dari (1) Humas = lantai 5, dan (2) Umum = lantai 4. Tersisa lantai 1, 2, dan 3 untuk Keuangan, Hukum, dan Arsip. Karena Arsip tidak boleh di lantai 1 dan Keuangan < Hukum, mari uji posisi Keuangan: jika Keuangan = 2, maka Hukum = 3 dan Arsip = 1 (melanggar syarat 4). Jadi Keuangan wajib di lantai 1. Karena Arsip tidak boleh bersebelahan dengan Keuangan (lantai 1), Arsip tidak boleh di lantai 2, sehingga Arsip = lantai 3 dan Hukum = lantai 2. Susunan dari lantai 1 ke 5: Keuangan, Hukum, Arsip, Umum, Humas.',
    options: [
      { key: 'A', text: 'Arsip', score: 0 },
      { key: 'B', text: 'Hukum', score: 5 },
      { key: 'C', text: 'Keuangan', score: 0 },
      { key: 'D', text: 'Umum', score: 0 },
      { key: 'E', text: 'Humas', score: 0 },
    ],
  },
  {
    orderNumber: 47,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Empat orang staf (Andi, Budi, Citra, dan Dika) mendapat jadwal piket bergiliran satu orang per hari dari Senin hingga Kamis: (1) Citra piket lebih awal daripada Andi. (2) Budi tidak piket pada hari Senin ataupun Rabu. (3) Dika piket tepat satu hari setelah Budi. Siapakah yang mendapat jadwal piket pada hari Kamis?',
    explanation:
      'Kunci Jawaban: D. Budi tidak piket Senin maupun Rabu, sehingga Budi hanya mungkin pada Selasa atau Kamis. Karena Dika piket tepat satu hari setelah Budi, Budi tidak mungkin di hari Kamis (tidak ada hari setelah Kamis dalam jadwal). Maka Budi = Selasa dan Dika = Rabu. Tersisa hari Senin dan Kamis untuk Citra dan Andi. Karena Citra lebih awal daripada Andi, Citra = Senin dan Andi = Kamis.',
    options: [
      { key: 'A', text: 'Budi', score: 0 },
      { key: 'B', text: 'Citra', score: 0 },
      { key: 'C', text: 'Dika', score: 0 },
      { key: 'D', text: 'Andi', score: 5 },
      { key: 'E', text: 'Budi atau Dika', score: 0 },
    ],
  },

  // ==========================================
  // DERET ANGKA (Soal 48 - 53)
  // ==========================================
  {
    orderNumber: 48,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Tentukan angka lanjutan dari barisan bilangan berikut: $5, 8, 14, 23, 35, 50, ...$',
    explanation:
      'Kunci Jawaban: C. Barisan ini merupakan deret bertingkat dengan selisih kelipatan 3: $5 + 3 = 8$, $8 + 6 = 14$, $14 + 9 = 23$, $23 + 12 = 35$, $35 + 15 = 50$. Suku berikutnya ditambah $18$: $50 + 18 = 68$.',
    options: [
      { key: 'A', text: '$65$', score: 0 },
      { key: 'B', text: '$66$', score: 0 },
      { key: 'C', text: '$68$', score: 5 },
      { key: 'D', text: '$70$', score: 0 },
      { key: 'E', text: '$72$', score: 0 },
    ],
  },
  {
    orderNumber: 49,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Tentukan dua angka lanjutan dari barisan bilangan berikut: $4, 25, 9, 21, 16, 17, 25, ..., ...$',
    explanation:
      'Kunci Jawaban: B. Terdapat dua larik pola selang-seling. Larik ganjil (suku ke-1, 3, 5, 7, 9): $2^2 = 4$, $3^2 = 9$, $4^2 = 16$, $5^2 = 25$, sehingga suku ke-9 adalah $6^2 = 36$. Larik genap (suku ke-2, 4, 6, 8): $25, 21, 17$ (selalu dikurangi $4$), sehingga suku ke-8 adalah $17 - 4 = 13$. Jadi dua suku lanjutannya adalah $13$ dan $36$.',
    options: [
      { key: 'A', text: '$13$ dan $34$', score: 0 },
      { key: 'B', text: '$13$ dan $36$', score: 5 },
      { key: 'C', text: '$14$ dan $36$', score: 0 },
      { key: 'D', text: '$36$ dan $13$', score: 0 },
      { key: 'E', text: '$12$ dan $35$', score: 0 },
    ],
  },
  {
    orderNumber: 50,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Angka berapakah yang tepat untuk melanjutkan deret berikut: $1, 3, 6, 9, 27, 31, ...$',
    explanation:
      'Kunci Jawaban: E. Pola operasi bergantian tambah dan kali dengan bilangan berurutan mulai dari 2: $1 + 2 = 3$, $3 \\times 2 = 6$, $6 + 3 = 9$, $9 \\times 3 = 27$, $27 + 4 = 31$. Langkah selanjutnya adalah dikalikan $4$: $31 \\times 4 = 124$.',
    options: [
      { key: 'A', text: '$35$', score: 0 },
      { key: 'B', text: '$62$', score: 0 },
      { key: 'C', text: '$93$', score: 0 },
      { key: 'D', text: '$116$', score: 0 },
      { key: 'E', text: '$124$', score: 5 },
    ],
  },
  {
    orderNumber: 51,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Nilai kelanjutan dari barisan $3, 4, 7, 11, 18, 29, 47, ...$ adalah...',
    explanation:
      'Kunci Jawaban: A. Pola barisan ini adalah penjumlahan dua suku sebelumnya (barisan Lucas/Fibonacci): $3 + 4 = 7$, $4 + 7 = 11$, $7 + 11 = 18$, $11 + 18 = 29$, $18 + 29 = 47$. Maka suku berikutnya adalah $29 + 47 = 76$.',
    options: [
      { key: 'A', text: '$76$', score: 5 },
      { key: 'B', text: '$72$', score: 0 },
      { key: 'C', text: '$74$', score: 0 },
      { key: 'D', text: '$78$', score: 0 },
      { key: 'E', text: '$81$', score: 0 },
    ],
  },
  {
    orderNumber: 52,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Angka yang tepat untuk melengkapi deret desimal $0{,}25 ; 0{,}5 ; 1{,}25 ; 2{,}5 ; 3{,}25 ; 6{,}5 ; ...$ adalah...',
    explanation:
      'Kunci Jawaban: D. Pola barisan selang-seling operasi $\\times 2$ dan $+ 0{,}75$: $0{,}25 \\times 2 = 0{,}5$; $0{,}5 + 0{,}75 = 1{,}25$; $1{,}25 \\times 2 = 2{,}5$; $2{,}5 + 0{,}75 = 3{,}25$; $3{,}25 \\times 2 = 6{,}5$. Suku berikutnya adalah $6{,}5 + 0{,}75 = 7{,}25$.',
    options: [
      { key: 'A', text: '$7{,}00$', score: 0 },
      { key: 'B', text: '$7{,}15$', score: 0 },
      { key: 'C', text: '$13{,}00$', score: 0 },
      { key: 'D', text: '$7{,}25$', score: 5 },
      { key: 'E', text: '$7{,}50$', score: 0 },
    ],
  },
  {
    orderNumber: 53,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Tentukan suku ke-6 dari pola bilangan berikut: $2, 10, 30, 68, 130, ...$',
    explanation:
      'Kunci Jawaban: B. Rumus suku ke-$n$ barisan ini adalah $U_n = n^3 + n$: $1^3 + 1 = 2$, $2^3 + 2 = 10$, $3^3 + 3 = 30$, $4^3 + 4 = 68$, $5^3 + 5 = 130$. Untuk $n = 6$, diperoleh $6^3 + 6 = 216 + 6 = 222$.',
    options: [
      { key: 'A', text: '$216$', score: 0 },
      { key: 'B', text: '$222$', score: 5 },
      { key: 'C', text: '$226$', score: 0 },
      { key: 'D', text: '$240$', score: 0 },
      { key: 'E', text: '$252$', score: 0 },
    ],
  },

  // ==========================================
  // BERHITUNG CEPAT (Soal 54 - 57)
  // ==========================================
  {
    orderNumber: 54,
    category: 'TIU',
    subTopic: 'Berhitung Cepat',
    text: 'Hitunglah nilai dari $\\frac{3}{8} \\times 64\\% + \\frac{5}{8} \\times 0{,}64 = ...$',
    explanation:
      'Kunci Jawaban: C. Perhatikan bahwa $64\\% = 0{,}64$. Dengan sifat distributif perkalian: $0{,}64 \\times \\left(\\frac{3}{8} + \\frac{5}{8}\\right) = 0{,}64 \\times \\frac{8}{8} = 0{,}64$.',
    options: [
      { key: 'A', text: '$0{,}32$', score: 0 },
      { key: 'B', text: '$0{,}48$', score: 0 },
      { key: 'C', text: '$0{,}64$', score: 5 },
      { key: 'D', text: '$0{,}80$', score: 0 },
      { key: 'E', text: '$1{,}28$', score: 0 },
    ],
  },
  {
    orderNumber: 55,
    category: 'TIU',
    subTopic: 'Berhitung Cepat',
    text: 'Nilai dari $\\frac{685^2 - 315^2}{370}$ adalah...',
    explanation:
      'Kunci Jawaban: A. Gunakan identitas selisih kuadrat $a^2 - b^2 = (a - b)(a + b)$: $\\frac{(685 - 315)(685 + 315)}{370} = \\frac{370 \\times 1000}{370} = 1000$.',
    options: [
      { key: 'A', text: '$1000$', score: 5 },
      { key: 'B', text: '$370$', score: 0 },
      { key: 'C', text: '$500$', score: 0 },
      { key: 'D', text: '$740$', score: 0 },
      { key: 'E', text: '$1370$', score: 0 },
    ],
  },
  {
    orderNumber: 56,
    category: 'TIU',
    subTopic: 'Berhitung Cepat',
    text: 'Hasil dari $\\frac{12{,}5\\% \\times 480}{0{,}4} + 25\\% \\times 120$ adalah...',
    explanation:
      'Kunci Jawaban: D. Ingat $12{,}5\\% = \\frac{1}{8}$ dan $25\\% = \\frac{1}{4}$. Maka $\\frac{1}{8} \\times 480 = 60$, lalu $\\frac{60}{0{,}4} = \\frac{600}{4} = 150$. Sementara $\\frac{1}{4} \\times 120 = 30$. Jumlah totalnya adalah $150 + 30 = 180$.',
    options: [
      { key: 'A', text: '$90$', score: 0 },
      { key: 'B', text: '$120$', score: 0 },
      { key: 'C', text: '$150$', score: 0 },
      { key: 'D', text: '$180$', score: 5 },
      { key: 'E', text: '$210$', score: 0 },
    ],
  },
  {
    orderNumber: 57,
    category: 'TIU',
    subTopic: 'Berhitung Cepat',
    text: 'Hitunglah nilai dari $(3{,}75)^2 - 2(3{,}75)(1{,}75) + (1{,}75)^2 = ...$',
    explanation:
      'Kunci Jawaban: B. Gunakan identitas kuadrat selisih $a^2 - 2ab + b^2 = (a - b)^2$. Dengan $a = 3{,}75$ dan $b = 1{,}75$, diperoleh $(3{,}75 - 1{,}75)^2 = 2^2 = 4$.',
    options: [
      { key: 'A', text: '$2$', score: 0 },
      { key: 'B', text: '$4$', score: 5 },
      { key: 'C', text: '$5{,}5$', score: 0 },
      { key: 'D', text: '$8$', score: 0 },
      { key: 'E', text: '$16$', score: 0 },
    ],
  },

  // ==========================================
  // PERBANDINGAN KUANTITATIF (Soal 58 - 61)
  // ==========================================
  {
    orderNumber: 58,
    category: 'TIU',
    subTopic: 'Perbandingan Kuantitatif',
    text: 'Diketahui $x > 0$ dan $y > 0$. Jika $P = \\frac{x + 2y}{x + y}$ dan $Q = 1$, manakah hubungan yang tepat antara kuantitas $P$ dan $Q$?',
    explanation:
      'Kunci Jawaban: A. Karena $x > 0$ dan $y > 0$, pecahan $P$ dapat diuraikan menjadi $\\frac{(x + y) + y}{x + y} = 1 + \\frac{y}{x + y}$. Karena $\\frac{y}{x + y} > 0$, maka nilai $P$ selalu lebih besar dari $1$, sehingga $P > Q$.',
    options: [
      { key: 'A', text: '$P > Q$', score: 5 },
      { key: 'B', text: '$P < Q$', score: 0 },
      { key: 'C', text: '$P = Q$', score: 0 },
      { key: 'D', text: '$P = 2Q$', score: 0 },
      { key: 'E', text: 'Informasi yang diberikan tidak cukup untuk menentukan hubungan antara $P$ dan $Q$', score: 0 },
    ],
  },
  {
    orderNumber: 59,
    category: 'TIU',
    subTopic: 'Perbandingan Kuantitatif',
    text: 'Diberikan $P = \\frac{3}{7}$ dari $35\\%$ dan $Q = \\frac{5}{9}$ dari $27\\%$. Hubungan yang benar antara $P$ dan $Q$ adalah...',
    explanation:
      'Kunci Jawaban: C. Hitung masing-masing nilai: $P = \\frac{3}{7} \\times 35\\% = 3 \\times 5\\% = 15\\% = 0{,}15$. Sedangkan $Q = \\frac{5}{9} \\times 27\\% = 5 \\times 3\\% = 15\\% = 0{,}15$. Jadi $P = Q$.',
    options: [
      { key: 'A', text: '$P > Q$', score: 0 },
      { key: 'B', text: '$P < Q$', score: 0 },
      { key: 'C', text: '$P = Q$', score: 5 },
      { key: 'D', text: '$2P = Q$', score: 0 },
      { key: 'E', text: 'Tidak dapat ditentukan dari informasi yang tersedia', score: 0 },
    ],
  },
  {
    orderNumber: 60,
    category: 'TIU',
    subTopic: 'Perbandingan Kuantitatif',
    text: 'Diketahui $n$ adalah bilangan bulat yang memenuhi $2 < n < 6$. Jika $P = n^2 - 1$ dan $Q = 3n + 3$, manakah pernyataan yang benar?',
    explanation:
      'Kunci Jawaban: E. Bilangan bulat $n$ yang memenuhi $2 < n < 6$ adalah $n \\in \\{3, 4, 5\\}$. Uji tiap nilai: untuk $n = 3$, $P = 8$ dan $Q = 12$ ($P < Q$); untuk $n = 4$, $P = 15$ dan $Q = 15$ ($P = Q$); untuk $n = 5$, $P = 24$ dan $Q = 18$ ($P > Q$). Karena hasil perbandingan berubah tergantung nilai $n$, informasi belum cukup untuk menentukan satu hubungan tunggal.',
    options: [
      { key: 'A', text: '$P > Q$', score: 0 },
      { key: 'B', text: '$P < Q$', score: 0 },
      { key: 'C', text: '$P = Q$', score: 0 },
      { key: 'D', text: '$P - Q = 6$', score: 0 },
      { key: 'E', text: 'Informasi yang diberikan tidak cukup untuk memutuskan salah satu pilihan di atas', score: 5 },
    ],
  },
  {
    orderNumber: 61,
    category: 'TIU',
    subTopic: 'Perbandingan Kuantitatif',
    text: 'Sebuah persegi panjang mula-mula berukuran panjang $15\\text{ cm}$ dan lebar $10\\text{ cm}$. Jika panjangnya ditambah $20\\%$ dan lebarnya dikurangi $20\\%$, misalkan $P$ adalah luas persegi panjang mula-mula dan $Q$ adalah luas persegi panjang setelah perubahan. Hubungan antara $P$ dan $Q$ adalah...',
    explanation:
      'Kunci Jawaban: A. Luas awal $P = 15 \\times 10 = 150\\text{ cm}^2$. Setelah diubah: panjang baru $15 \\times 1{,}2 = 18\\text{ cm}$ dan lebar baru $10 \\times 0{,}8 = 8\\text{ cm}$, sehingga luas baru $Q = 18 \\times 8 = 144\\text{ cm}^2$. Secara umum $(1 + r)(1 - r) = 1 - r^2 < 1$, sehingga $P > Q$.',
    options: [
      { key: 'A', text: '$P > Q$', score: 5 },
      { key: 'B', text: '$P < Q$', score: 0 },
      { key: 'C', text: '$P = Q$', score: 0 },
      { key: 'D', text: '$Q = 1{,}04P$', score: 0 },
      { key: 'E', text: 'Tidak dapat ditentukan', score: 0 },
    ],
  },

  // ==========================================
  // SOAL CERITA (Soal 62 - 65)
  // ==========================================
  {
    orderNumber: 62,
    category: 'TIU',
    subTopic: 'Soal Cerita',
    text: 'Kota A dan Kota B berjarak $265\\text{ km}$. Pada pukul 07.00 WIB, sebuah mobil dinas berangkat dari Kota A menuju Kota B dengan kecepatan rata-rata $50\\text{ km/jam}$. Pada pukul 07.30 WIB, sebuah bus berangkat dari Kota B menuju Kota A melalui rute yang sama dengan kecepatan rata-rata $70\\text{ km/jam}$. Pada pukul berapakah kedua kendaraan tersebut berpapasan?',
    explanation:
      'Kunci Jawaban: D. Antara pukul 07.00 hingga 07.30 WIB ($0{,}5\\text{ jam}$), mobil dari Kota A sudah menempuh jarak $0{,}5 \\times 50 = 25\\text{ km}$. Sisa jarak pada pukul 07.30 WIB adalah $265 - 25 = 240\\text{ km}$. Kecepatan gabungan berlawanan arah adalah $50 + 70 = 120\\text{ km/jam}$. Waktu tempuh menuju titik papasan adalah $\\frac{240}{120} = 2\\text{ jam}$ setelah pukul 07.30 WIB, yaitu pukul 09.30 WIB.',
    options: [
      { key: 'A', text: 'Pukul 09.00 WIB', score: 0 },
      { key: 'B', text: 'Pukul 09.15 WIB', score: 0 },
      { key: 'C', text: 'Pukul 09.20 WIB', score: 0 },
      { key: 'D', text: 'Pukul 09.30 WIB', score: 5 },
      { key: 'E', text: 'Pukul 09.45 WIB', score: 0 },
    ],
  },
  {
    orderNumber: 63,
    category: 'TIU',
    subTopic: 'Soal Cerita',
    text: 'Sebuah toko buku memasang harga banderol Rp150.000 untuk sebuah buku ensiklopedia. Pada promo akhir bulan, toko memberikan diskon ganda sebesar $20\\%$ ditambah diskon lagi $10\%$ dari harga setelah diskon pertama. Jika pada harga promo tersebut toko masih memperoleh keuntungan $20\\%$ dari harga modalnya, berapakah harga modal pembelian buku tersebut?',
    explanation:
      'Kunci Jawaban: B. Harga setelah diskon pertama $20\\%$: $150.000 \\times 0{,}8 = \\text{Rp}120.000$. Harga setelah diskon kedua $10\\%$: $120.000 \\times 0{,}9 = \\text{Rp}108.000$. Karena Rp108.000 memuat keuntungan $20\\%$ atas modal $M$, berlaku $1{,}2 \\times M = 108.000$, sehingga $M = \\frac{108.000}{1{,}2} = \\text{Rp}90.000$.',
    options: [
      { key: 'A', text: 'Rp85.000', score: 0 },
      { key: 'B', text: 'Rp90.000', score: 5 },
      { key: 'C', text: 'Rp95.000', score: 0 },
      { key: 'D', text: 'Rp96.000', score: 0 },
      { key: 'E', text: 'Rp100.000', score: 0 },
    ],
  },
  {
    orderNumber: 64,
    category: 'TIU',
    subTopic: 'Soal Cerita',
    text: 'Suatu proyek perbaikan saluran irigasi direncanakan selesai dalam waktu $30$ hari oleh $24$ orang pekerja. Setelah bekerja selama $10$ hari, proyek dihentikan selama $4$ hari karena banjir. Agar proyek tetap selesai tepat waktu sesuai rencana awal, berapakah jumlah pekerja tambahan yang harus didatangkan?',
    explanation:
      'Kunci Jawaban: C. Total beban kerja proyek adalah $30 \\times 24 = 720$ orang-hari. Dalam $10$ hari awal telah selesai $10 \\times 24 = 240$ orang-hari, sehingga tersisa beban $720 - 240 = 480$ orang-hari. Sisa hari efektif adalah $30 - 10 - 4 = 16$ hari. Pekerja yang dibutuhkan selama sisa waktu adalah $\\frac{480}{16} = 30$ pekerja, sehingga tambahan pekerja yang dibutuhkan adalah $30 - 24 = 6$ orang.',
    options: [
      { key: 'A', text: '4 orang', score: 0 },
      { key: 'B', text: '5 orang', score: 0 },
      { key: 'C', text: '6 orang', score: 5 },
      { key: 'D', text: '8 orang', score: 0 },
      { key: 'E', text: '10 orang', score: 0 },
    ],
  },
  {
    orderNumber: 65,
    category: 'TIU',
    subTopic: 'Soal Cerita',
    text: 'Dari $6$ orang pegawai laki-laki dan $4$ orang pegawai perempuan, akan dipilih tim verifikasi beranggotakan $3$ orang secara acak. Berapakah peluang terpilihnya tim yang terdiri atas tepat $2$ orang laki-laki dan $1$ orang perempuan?',
    explanation:
      'Kunci Jawaban: E. Banyak cara memilih $3$ orang dari $10$ orang adalah $C(10,3) = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 120$. Banyak cara memilih $2$ laki-laki dari $6$ dan $1$ perempuan dari $4$ adalah $C(6,2) \\times C(4,1) = 15 \\times 4 = 60$. Jadi peluangnya adalah $\\frac{60}{120} = \\frac{1}{2}$.',
    options: [
      { key: 'A', text: '$\\frac{1}{4}$', score: 0 },
      { key: 'B', text: '$\\frac{1}{3}$', score: 0 },
      { key: 'C', text: '$\\frac{3}{10}$', score: 0 },
      { key: 'D', text: '$\\frac{2}{5}$', score: 0 },
      { key: 'E', text: '$\\frac{1}{2}$', score: 5 },
    ],
  },
];
