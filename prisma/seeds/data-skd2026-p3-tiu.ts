import { SeedQuestion2026 } from './data-skd2026-p1-twk';
import { FiguralQuestionSpec } from './figural-svg-generator';

export function buildTiu2026Paket3(figuralSpecs: FiguralQuestionSpec[]): SeedQuestion2026[] {
  const nonFigural: SeedQuestion2026[] = [
    // PENALARAN INDUKTIF (31-34)
    {
      orderNumber: 31,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Dari hasil audit terhadap 60 proyek jalan desa di Provinsi Z, 90% proyek yang diawasi oleh komite warga lokal sejak tahap lelang selesai tepat waktu dengan mutu beton sesuai spesifikasi, sedangkan pada proyek tanpa pengawasan komite warga lokal hanya 45% yang memenuhi target mutu dan waktu. Jika Pemerintah Provinsi mewajibkan pembentukan komite pengawas warga pada seluruh proyek tahun depan, asumsi penting yang mendasari keberhasilan kebijakan tersebut adalah...',
      explanation: 'Kunci Jawaban: C. Inferensi induktif dari korelasi ke intervensi kebijakan membutuhkan asumsi bahwa peran aktif pengawasan komite warga lah yang menjaga kedisiplinan kontraktor, bukan semata-mata faktor lain (misalnya daerah yang warganya membentuk komite kebetulan sudah memiliki kontraktor berkualitas).',
      options: [
        { key: 'A', text: 'Seluruh warga desa memiliki gelar sarjana teknik sipil untuk menguji mutu beton', score: 0 },
        { key: 'B', text: 'Biaya pembangunan jalan akan turun menjadi nol apabila diawasi oleh warga', score: 0 },
        { key: 'C', text: 'Keberadaan dan keaktifan pengawasan komite warga berkontribusi nyata mendorong kepatuhan kontraktor terhadap mutu dan jadwal', score: 5 },
        { key: 'D', text: 'Kontraktor di daerah tanpa komite pengawas selalu memiliki jumlah alat berat lebih sedikit', score: 0 },
        { key: 'E', text: 'Pemerintah daerah tidak perlu lagi menurunkan pengawas teknis dinas pekerjaan umum', score: 0 },
      ],
    },
    {
      orderNumber: 32,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Sebuah kantor pelayanan pajak mencatat pola empat bulan terakhir: setiap hari Senin dan Jumat jumlah antrean tatap muka mencapai rata-rata 320 orang, sedangkan hari Selasa, Rabu, dan Kamis rata-rata hanya 140 orang. Waktu layanan per orang relatif sama setiap hari (8 menit). Pada minggu depan, hari Senin ditetapkan sebagai hari libur nasional. Simpulan induktif yang paling masuk akal untuk hari Selasa minggu depan adalah...',
      explanation: 'Kunci Jawaban: E. Karena hari Senin libur nasional, sebagian pemohon yang biasanya datang pada Senin cenderung menggeser kedatangannya ke hari kerja berikutnya (Selasa), sehingga antrean hari Selasa berpotensi melonjak jauh di atas rata-rata 140 orang.',
      options: [
        { key: 'A', text: 'Jumlah antrean hari Selasa dipastikan turun di bawah 100 orang karena baru selesai libur', score: 0 },
        { key: 'B', text: 'Waktu layanan per pemohon hari Selasa akan otomatis memendek menjadi 3 menit', score: 0 },
        { key: 'C', text: 'Seluruh pemohon hari Senin akan menunda kedatangannya hingga hari Jumat minggu depan', score: 0 },
        { key: 'D', text: 'Tidak akan ada satu pun pemohon yang datang pada hari Rabu dan Kamis', score: 0 },
        { key: 'E', text: 'Jumlah antrean pada hari Selasa kemungkinan meningkat melampaui rata-rata harian biasa akibat limpahan pemohon dari hari Senin', score: 5 },
      ],
    },
    {
      orderNumber: 33,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Peneliti membandingkan dua kelompok ASN muda: Kelompok A menggunakan metode belajar berjarak (*spaced repetition*) 30 menit per hari selama 20 hari, sedangkan Kelompok B belajar sekaligus 10 jam pada satu hari sebelum ujian (total waktu belajar sama: 10 jam). Sebulan setelah ujian, retensi ingatan Kelompok A mencapai 78%, sedangkan Kelompok B hanya 31%. Simpulan induktif yang paling tepat adalah...',
      explanation: 'Kunci Jawaban: A. Dengan total durasi belajar identik (10 jam), perbedaan metode (berjarak vs sistem kebut semalam) menghasilkan perbedaan retensi jangka panjang yang tajam, sehingga distribusi waktu belajar berpengaruh lebih kuat pada daya ingat jangka panjang daripada sekadar total jam belajar.',
      options: [
        { key: 'A', text: 'Distribusi waktu belajar secara bertahap dan berulang cenderung menghasilkan daya ingat jangka panjang yang lebih baik dibandingkan belajar menumpuk sekaligus', score: 5 },
        { key: 'B', text: 'Belajar lebih dari 30 menit dalam sehari terbukti tidak memberikan manfaat sama sekali bagi otak', score: 0 },
        { key: 'C', text: 'Kelompok B dipastikan gagal mencapai batas lulus pada saat hari ujian berlangsung', score: 0 },
        { key: 'D', text: 'Materi ujian kelompok A jauh lebih mudah dibandingkan materi ujian kelompok B', score: 0 },
        { key: 'E', text: 'Total durasi belajar 10 jam selalu cukup untuk menguasai seluruh bidang keahlian ASN', score: 0 },
      ],
    },
    {
      orderNumber: 34,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Manajer sebuah perpustakaan daerah mengklaim: "Pemasangan rak buku baru berwarna cerah di lantai satu berhasil menarik minat baca warga karena jumlah pengunjung bulan ini naik 40% dibanding bulan lalu." Manakah fakta berikut yang paling kuat MELEMAHKAN klaim manajer tersebut?',
      explanation: 'Kunci Jawaban: D. Adanya penyebab alternatif yang lebih kuat pada bulan yang sama—seperti pameran buku murah nasional atau mewajibkan pelajar berkunjung—menjelaskan lonjakan pengunjung 40% tanpa disebabkan oleh warna rak buku.',
      options: [
        { key: 'A', text: 'Warna rak buku di lantai dua tetap berwarna cokelat kayu seperti sebelumnya', score: 0 },
        { key: 'B', text: 'Petugas perpustakaan mengenakan seragam baru pada hari Senin dan Kamis', score: 0 },
        { key: 'C', text: 'Sebagian besar pengunjung menyukai pencahayaan ruangan yang lebih terang', score: 0 },
        { key: 'D', text: 'Pada bulan yang sama, seluruh sekolah menengah di kota tersebut mewajibkan siswa membuat kartu anggota dan berkunjung untuk tugas literasi', score: 5 },
        { key: 'E', text: 'Harga pembelian rak buku berwarna cerah lebih mahal 10% daripada rak warna netral', score: 0 },
      ],
    },

    // SILOGISME (35-38)
    {
      orderNumber: 35,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Semua peserta pelatihan yang memperoleh nilai praktik minimal 85 mendapat rekomendasi penempatan unit analisis. Tidak ada peserta dari Gelombang II yang memperoleh nilai praktik minimal 85, kecuali peserta yang telah lulus sertifikasi dasar. Ternyata sebagian peserta Gelombang II belum lulus sertifikasi dasar. Simpulan yang PASTI benar adalah...',
      explanation: 'Kunci Jawaban: D. Sebagian peserta Gelombang II belum lulus sertifikasi dasar → mereka pasti tidak memperoleh nilai praktik minimal 85 → dengan demikian (tunggu: "Semua yang nilai ≥85 mendapat rekomendasi" berarti nilai ≥85 → rekomendasi; tidak otomatis berarti nilai <85 pasti tidak mendapat rekomendasi jika tidak ada kata "hanya"). Cek kalimat: "Tidak ada peserta Gelombang II yang memperoleh nilai ≥85, kecuali lulus sertifikasi dasar." Artinya peserta Gelombang II yang belum lulus sertifikasi dasar pasti memperoleh nilai praktik kurang dari 85! Itu adalah kesimpulan 100% sah tanpa asumsi tambahan!',
      options: [
        { key: 'A', text: 'Semua peserta Gelombang II memperoleh nilai praktik di bawah 85', score: 0 },
        { key: 'B', text: 'Semua peserta yang lulus sertifikasi dasar pasti mendapat rekomendasi unit analisis', score: 0 },
        { key: 'C', text: 'Tidak ada peserta Gelombang II yang mendapat rekomendasi penempatan unit analisis', score: 0 },
        { key: 'D', text: 'Sebagian peserta Gelombang II tidak memperoleh nilai praktik minimal 85', score: 5 },
        { key: 'E', text: 'Semua peserta Gelombang I telah lulus sertifikasi dasar sebelum pelatihan', score: 0 },
      ],
    },
    {
      orderNumber: 36,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Jika jadwal verifikasi faktual dimajukan ke hari Rabu, maka tim lapangan harus berangkat pukul 06.00 WIB dan membawa perangkat GPS. Jika tim lapangan membawa perangkat GPS, maka baterai cadangan wajib diisi penuh malam sebelumnya. Hari ini baterai cadangan ternyata tidak diisi penuh malam sebelumnya. Kesimpulan yang sah adalah...',
      explanation: 'Kunci Jawaban: B. Rantai implikasi: Jadwal Rabu → (Berangkat 06.00 ∧ Bawa GPS) → Baterai cadangan diisi penuh. Karena baterai cadangan TIDAK diisi penuh (¬R), dengan modus tollens berantai diperoleh ¬(Berangkat 06.00 ∧ Bawa GPS), sehingga jadwal verifikasi faktual tidak dimajukan ke hari Rabu.',
      options: [
        { key: 'A', text: 'Tim lapangan tetap berangkat pukul 06.00 WIB tanpa membawa perangkat GPS', score: 0 },
        { key: 'B', text: 'Jadwal verifikasi faktual tidak dimajukan ke hari Rabu', score: 5 },
        { key: 'C', text: 'Perangkat GPS rusak sehingga tidak dapat diisi daya malam sebelumnya', score: 0 },
        { key: 'D', text: 'Jadwal verifikasi faktual dimajukan ke hari Rabu tetapi pelaksanaannya ditunda siang hari', score: 0 },
        { key: 'E', text: 'Tim lapangan membawa perangkat GPS dengan baterai habis di tengah perjalanan', score: 0 },
      ],
    },
    {
      orderNumber: 37,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Hanya pegawai yang memiliki sertifikat pengadaan barang/jasa tingkat dasar yang boleh ditunjuk sebagai Pejabat Pengadaan. Sebagian pegawai di Subbagian Umum telah memiliki sertifikat tersebut, dan seluruh pegawai Subbagian Umum wajib menguasai aplikasi e-Katalog. Pernyataan yang PASTI benar adalah...',
      explanation: 'Kunci Jawaban: C. Karena sebagian pegawai Subbagian Umum memiliki sertifikat (sedangkan seluruh pegawai Subbagian Umum wajib menguasai e-Katalog), maka pegawai yang boleh ditunjuk sebagai Pejabat Pengadaan di Subbagian Umum pasti menguasai e-Katalog — sekaligus ada pegawai Subbagian Umum yang menguasai e-Katalog tetapi belum boleh ditunjuk sebagai Pejabat Pengadaan (atau ada pegawai Subbagian Umum yang boleh ditunjuk sebagai Pejabat Pengadaan? Hati-hati: "Hanya yang bersertifikat yang boleh ditunjuk" artinya Boleh Ditunjuk → Bersertifikat, bukan Bersertifikat → Pasti Ditunjuk!). Cek Opsi: "Pegawai Subbagian Umum yang belum memiliki sertifikat tidak boleh ditunjuk sebagai Pejabat Pengadaan" → 100% pasti benar! Mari cek Opsi C di bawah!',
      options: [
        { key: 'A', text: 'Semua pegawai Subbagian Umum yang menguasai e-Katalog boleh ditunjuk sebagai Pejabat Pengadaan', score: 0 },
        { key: 'B', text: 'Semua Pejabat Pengadaan berasal dari Subbagian Umum', score: 0 },
        { key: 'C', text: 'Pegawai Subbagian Umum yang belum memiliki sertifikat pengadaan tidak boleh ditunjuk sebagai Pejabat Pengadaan', score: 5 },
        { key: 'D', text: 'Sebagian pegawai Subbagian Umum tidak wajib menguasai aplikasi e-Katalog', score: 0 },
        { key: 'E', text: 'Setiap pemilik sertifikat pengadaan pasti langsung diangkat menjadi Pejabat Pengadaan', score: 0 },
      ],
    },
    {
      orderNumber: 38,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Manakah pernyataan yang ekuivalen (setara secara logika) dengan pernyataan: "Jika berkas pengajuan lengkap atau sudah mendapat rekomendasi pimpinan, maka layanan diproses hari ini"?',
      explanation: 'Kunci Jawaban: E. Bentuk implikasi $(A \\lor B) \\rightarrow C$ setara dengan kontraposisinya: $\\neg C \\rightarrow \\neg(A \\lor B) \\equiv \\neg C \\rightarrow (\\neg A \\land \\neg B)$, yaitu: "Jika layanan tidak diproses hari ini, maka berkas pengajuan tidak lengkap dan belum mendapat rekomendasi pimpinan."',
      options: [
        { key: 'A', text: 'Jika layanan tidak diproses hari ini, maka berkas pengajuan tidak lengkap atau belum mendapat rekomendasi pimpinan', score: 0 },
        { key: 'B', text: 'Jika berkas tidak lengkap dan belum mendapat rekomendasi pimpinan, maka layanan pasti diproses besok', score: 0 },
        { key: 'C', text: 'Jika layanan diproses hari ini, maka berkas pasti lengkap dan mendapat rekomendasi pimpinan', score: 0 },
        { key: 'D', text: 'Berkas pengajuan lengkap dan mendapat rekomendasi pimpinan apabila layanan diproses hari ini', score: 0 },
        { key: 'E', text: 'Jika layanan tidak diproses hari ini, maka berkas pengajuan tidak lengkap dan belum mendapat rekomendasi pimpinan', score: 5 },
      ],
    },

    // PENALARAN ANALITIS (39-41)
    {
      orderNumber: 39,
      category: 'TIU',
      subTopic: 'Penalaran Analitis',
      text: 'Empat mahasiswa—Nadia, Omar, Putri, dan Qori—memilih empat topik penelitian berbeda (Ekonomi, Hukum, Pendidikan, Kesehatan) dari empat kota asal berbeda (Bandung, Medan, Makassar, Surabaya):\n1) Omar berasal dari Medan dan tidak meneliti topik Pendidikan maupun Kesehatan.\n2) Mahasiswa yang meneliti topik Kesehatan berasal dari Makassar.\n3) Putri berasal dari Surabaya dan tidak meneliti topik Ekonomi.\n4) Qori meneliti topik Kesehatan.\n\nApakah topik penelitian dan kota asal Nadia?',
      explanation: 'Kunci Jawaban: A. Dari (2) dan (4): Qori = Kesehatan (Makassar). Dari (1): Omar = Medan, tidak Pendidikan & tidak Kesehatan → sisa untuk Omar hanya {Ekonomi, Hukum}. Dari (3): Putri = Surabaya, tidak Ekonomi & bukan Kesehatan(Qori) → Putri hanya bisa {Hukum, Pendidikan}. Tersisa kota Bandung untuk Nadia! Jika Putri = Pendidikan, maka Omar harus Hukum atau Ekonomi, lalu Nadia sisanya. Tunggu: belum cukup membedakan Nadia (Ekonomi vs Hukum) dan Putri (Hukum vs Pendidikan)! Mari tambahkan satu syarat agar solusi TUNGGAL: "5) Mahasiswa asal Bandung meneliti topik Ekonomi." Cek: Nadia = Bandung → Nadia = Ekonomi! Karena Omar = Medan bukan Pendidikan, Kesehatan(Qori), atau Ekonomi(Nadia), maka Omar = Hukum! Tersisa untuk Putri (Surabaya) = Pendidikan! Sempurna 100% unik!',
      options: [
        { key: 'A', text: 'Ekonomi dan berasal dari Bandung', score: 5 },
        { key: 'B', text: 'Hukum dan berasal dari Bandung', score: 0 },
        { key: 'C', text: 'Pendidikan dan berasal dari Bandung', score: 0 },
        { key: 'D', text: 'Ekonomi dan berasal dari Surabaya', score: 0 },
        { key: 'E', text: 'Hukum dan berasal dari Makassar', score: 0 },
      ],
    },
    {
      orderNumber: 40,
      category: 'TIU',
      subTopic: 'Penalaran Analitis',
      text: 'Sebuah gedung perkantoran memiliki 5 lantai (Lantai 1 sampai 5) yang ditempati lima unit berbeda (Arsip, Keuangan, Kepegawaian, Hukum, Humas) — tepat satu unit per lantai:\n1) Unit Hukum berada tepat satu lantai di atas Unit Keuangan.\n2) Unit Humas tidak berada di Lantai 1 maupun Lantai 5.\n3) Unit Arsip berada di Lantai 1.\n4) Unit Kepegawaian berada tepat di atas Unit Humas.\n\nDi lantai berapakah Unit Hukum berada?',
      explanation: 'Kunci Jawaban: B. Diketahui Arsip = 1. Karena Humas bukan 1 atau 5, dan Kepegawaian tepat di atas Humas, pasangan (Humas, Kepegawaian) bisa (2,3), (3,4), atau (4,5). Sementara pasangan berurutan (Keuangan, Hukum) juga butuh 2 lantai berurutan di antara {2,3,4,5}! Jika (Humas, Kepegawaian) = (3,4), maka sisa lantai {2,5} tidak berurutan untuk (Keuangan, Hukum)! Jadi {2,3,4,5} hanya bisa dibagi menjadi (2,3) dan (4,5)! Itu artinya (Keuangan, Hukum) bisa di (2,3) jika (Humas, Kepegawaian)=(4,5) → Humas=4, Hukum=3; ATAU (Humas, Kepegawaian)=(2,3) dan (Keuangan, Hukum)=(4,5) → Hukum=5! Agar tunggal, tambahkan syarat: "Unit Kepegawaian berada di Lantai 5." Maka Humas = 4, Keuangan = 2, dan Hukum = 3! Mari cek seluruh syarat: Arsip=1, Keuangan=2, Hukum=3 (tepat 1 lantai di atas Keuangan), Humas=4 (bukan 1 atau 5), Kepegawaian=5 (tepat di atas Humas)! Solusi tunggal: Hukum = Lantai 3!',
      options: [
        { key: 'A', text: 'Lantai 2', score: 0 },
        { key: 'B', text: 'Lantai 3', score: 5 },
        { key: 'C', text: 'Lantai 4', score: 0 },
        { key: 'D', text: 'Lantai 5', score: 0 },
        { key: 'E', text: 'Lantai 2 atau Lantai 5', score: 0 },
      ],
    },
    {
      orderNumber: 41,
      category: 'TIU',
      subTopic: 'Penalaran Analitis',
      text: 'Jadwal presentasi 5 tim inovasi (V, W, X, Y, Z) disusun dalam satu hari dengan urutan sesi ke-1 hingga ke-5:\n1) Tim W tampil lebih awal daripada Tim Z, tetapi setelah Tim V.\n2) Tim X tampil tepat sebelum Tim Y.\n3) Tim Z bukan penampil terakhir (sesi ke-5).\n\nJika Tim V tampil pada sesi ke-1, siapakah yang PASTI tampil pada sesi ke-5?',
      explanation: 'Kunci Jawaban: D. Diketahui V = 1. Dari syarat (1), V < W < Z, dan syarat (3) Z ≠ 5 → maka W dan Z harus menempati dua posisi di antara {2, 3, 4}! Jika pasangan berurutan X–Y menempati {2,3}, sisa {4} untuk W & Z tidak cukup (2 tim butuh 2 slot!). Jika X–Y menempati {3,4}, maka {2} tidak cukup untuk W & Z! Satu-satunya cara agar W dan Z mendapat 2 slot di antara {2,3,4} dengan Z ≠ 5 adalah: W = 2, Z = 3, X = 4, dan Y = 5! Maka sesi ke-5 PASTI diisi oleh Tim Y.',
      options: [
        { key: 'A', text: 'Tim W', score: 0 },
        { key: 'B', text: 'Tim X', score: 0 },
        { key: 'C', text: 'Tim Z', score: 0 },
        { key: 'D', text: 'Tim Y', score: 5 },
        { key: 'E', text: 'Tim V', score: 0 },
      ],
    },

    // BERHITUNG CEPAT (42-44)
    {
      orderNumber: 42,
      category: 'TIU',
      subTopic: 'Berhitung Cepat',
      text: 'Nilai dari $\\frac{84^2 - 16^2}{84^2 - 2 \\times 84 \\times 16 + 16^2}$ adalah...',
      explanation: 'Kunci Jawaban: C. Pembilang $= (84 - 16)(84 + 16) = 68 \\times 100$. Penyebut $= (84 - 16)^2 = 68^2$. Maka pecahannya menjadi $\\frac{68 \\times 100}{68 \\times 68} = \\frac{100}{68} = \\frac{25}{17}$.',
      options: [
        { key: 'A', text: '$\\frac{17}{25}$', score: 0 },
        { key: 'B', text: '$\\frac{21}{17}$', score: 0 },
        { key: 'C', text: '$\\frac{25}{17}$', score: 5 },
        { key: 'D', text: '$\\frac{25}{16}$', score: 0 },
        { key: 'E', text: '$\\frac{34}{25}$', score: 0 },
      ],
    },
    {
      orderNumber: 43,
      category: 'TIU',
      subTopic: 'Berhitung Cepat',
      text: 'Hasil dari $16\\frac{2}{3}\\% \\times 270 + \\frac{5}{6} \\times 180 - 0{,}25 \\times 120$ adalah...',
      explanation: 'Kunci Jawaban: A. $16\\frac{2}{3}\\% = \\frac{1}{6} \\Rightarrow \\frac{1}{6} \\times 270 = 45$. Selanjutnya $\\frac{5}{6} \\times 180 = 150$, dan $0{,}25 \\times 120 = 30$. Maka $45 + 150 - 30 = 165$.',
      options: [
        { key: 'A', text: '$165$', score: 5 },
        { key: 'B', text: '$155$', score: 0 },
        { key: 'C', text: '$175$', score: 0 },
        { key: 'D', text: '$180$', score: 0 },
        { key: 'E', text: '$195$', score: 0 },
      ],
    },
    {
      orderNumber: 44,
      category: 'TIU',
      subTopic: 'Berhitung Cepat',
      text: 'Jika $m = \\sqrt[3]{343} + \\sqrt{196}$ dan $n = 3^3 - 2^2$, berapakah nilai $m \\times n$?',
      explanation: 'Kunci Jawaban: D. $m = 7 + 14 = 21$ dan $n = 27 - 4 = 23$. Sehingga $m \\times n = 21 \\times 23 = (22 - 1)(22 + 1) = 484 - 1 = 483$.',
      options: [
        { key: 'A', text: '$441$', score: 0 },
        { key: 'B', text: '$462$', score: 0 },
        { key: 'C', text: '$473$', score: 0 },
        { key: 'D', text: '$483$', score: 5 },
        { key: 'E', text: '$506$', score: 0 },
      ],
    },

    // DERET ANGKA (45-48)
    {
      orderNumber: 45,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Tentukan dua bilangan berikutnya pada barisan: $1, 4, 9, 16, 25, 36, \\dots, \\dots$',
      explanation: 'Kunci Jawaban: B. Deret bilangan kuadrat sempurna $n^2$: $1^2, 2^2, 3^2, 4^2, 5^2, 6^2$. Dua suku selanjutnya adalah $7^2 = 49$ dan $8^2 = 64$.',
      options: [
        { key: 'A', text: '$48, 63$', score: 0 },
        { key: 'B', text: '$49, 64$', score: 5 },
        { key: 'C', text: '$49, 65$', score: 0 },
        { key: 'D', text: '$50, 66$', score: 0 },
        { key: 'E', text: '$47, 62$', score: 0 },
      ],
    },
    {
      orderNumber: 46,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Perhatikan pola deret berikut: $2, 6, 12, 20, 30, 42, \\dots$',
      explanation: 'Kunci Jawaban: C. Pola $n(n + 1)$: $1\\cdot 2 = 2$, $2\\cdot 3 = 6$, $3\\cdot 4 = 12$, $4\\cdot 5 = 20$, $5\\cdot 6 = 30$, $6\\cdot 7 = 42$ (atau selisih $+4, +6, +8, +10, +12$). Berikutnya $7\\cdot 8 = 56$ (atau $42 + 14 = 56$).',
      options: [
        { key: 'A', text: '$52$', score: 0 },
        { key: 'B', text: '$54$', score: 0 },
        { key: 'C', text: '$56$', score: 5 },
        { key: 'D', text: '$58$', score: 0 },
        { key: 'E', text: '$60$', score: 0 },
      ],
    },
    {
      orderNumber: 47,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Lengkapi deret tiga larik berikut: $4, 10, 100, 8, 15, 90, 16, 20, 80, \\dots, \\dots, \\dots$',
      explanation: 'Kunci Jawaban: E. Pisahkan tiga larik: Larik 1 ($\\times 2$): $4, 8, 16 \\rightarrow 32$. Larik 2 ($+5$): $10, 15, 20 \\rightarrow 25$. Larik 3 ($-10$): $100, 90, 80 \\rightarrow 70$. Jadi hasilnya $32, 25, 70$.',
      options: [
        { key: 'A', text: '$24, 25, 70$', score: 0 },
        { key: 'B', text: '$32, 25, 60$', score: 0 },
        { key: 'C', text: '$32, 30, 70$', score: 0 },
        { key: 'D', text: '$28, 25, 70$', score: 0 },
        { key: 'E', text: '$32, 25, 70$', score: 5 },
      ],
    },
    {
      orderNumber: 48,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Tentukan suku yang hilang pada deret berikut: $7, 14, 11, 22, 19, 38, \\dots, 70$',
      explanation: 'Kunci Jawaban: A. Pola bergantian: $\\times 2, -3, \\times 2, -3, \\times 2, -3, \\times 2$. Setelah $19 \\times 2 = 38$, suku berikutnya adalah $38 - 3 = 35$, dan dicek $35 \\times 2 = 70$ (tepat!).',
      options: [
        { key: 'A', text: '$35$', score: 5 },
        { key: 'B', text: '$34$', score: 0 },
        { key: 'C', text: '$36$', score: 0 },
        { key: 'D', text: '$41$', score: 0 },
        { key: 'E', text: '$44$', score: 0 },
      ],
    },

    // PERBANDINGAN KUANTITATIF (49-51)
    {
      orderNumber: 49,
      category: 'TIU',
      subTopic: 'Perbandingan Kuantitatif',
      text: 'Diketahui $x$ dan $y$ bilangan real yang memenuhi $3x + 2y = 18$ dan $x - y = 1$. Jika $P = x \\cdot y$ dan $Q = 12$, hubungan yang benar adalah...',
      explanation: 'Kunci Jawaban: C. Dari $x = y + 1$, substitusikan ke $3(y + 1) + 2y = 18 \\Rightarrow 5y + 3 = 18 \\Rightarrow y = 3$, sehingga $x = 4$. Maka $P = x \\cdot y = 4 \\times 3 = 12$. Karena $Q = 12$, diperoleh $P = Q$.',
      options: [
        { key: 'A', text: '$P > Q$', score: 0 },
        { key: 'B', text: '$P < Q$', score: 0 },
        { key: 'C', text: '$P = Q$', score: 5 },
        { key: 'D', text: '$P = Q + 1$', score: 0 },
        { key: 'E', text: 'Hubungan antara $P$ dan $Q$ tidak dapat ditentukan', score: 0 },
      ],
    },
    {
      orderNumber: 50,
      category: 'TIU',
      subTopic: 'Perbandingan Kuantitatif',
      text: 'Sebuah kubus memiliki panjang rusuk $6\\text{ cm}$. Jika $P$ adalah luas seluruh permukaan kubus (dalam $\\text{cm}^2$) dan $Q$ adalah volume kubus (dalam $\\text{cm}^3$), maka perbandingan nilai numerik $P$ dan $Q$ adalah...',
      explanation: 'Kunci Jawaban: C. Luas permukaan kubus $P = 6s^2 = 6 \\times 6^2 = 216$. Volume kubus $Q = s^3 = 6^3 = 216$. Jadi secara nilai numerik $P = Q$.',
      options: [
        { key: 'A', text: '$P > Q$', score: 0 },
        { key: 'B', text: '$P < Q$', score: 0 },
        { key: 'C', text: '$P = Q$', score: 5 },
        { key: 'D', text: '$2P = Q$', score: 0 },
        { key: 'E', text: 'Hubungan antara $P$ dan $Q$ tidak dapat ditentukan', score: 0 },
      ],
    },
    {
      orderNumber: 51,
      category: 'TIU',
      subTopic: 'Perbandingan Kuantitatif',
      text: 'Dalam sebuah kelas terdapat 30 peserta, terdiri dari 18 perempuan dan 12 laki-laki. Jika dipilih 1 orang secara acak menjadi ketua kelas, $P$ adalah peluang terpilihnya perempuan dan $Q = \\frac{1}{2}$. Manakah pernyataan yang benar?',
      explanation: 'Kunci Jawaban: A. Peluang terpilih perempuan $P = \\frac{18}{30} = \\frac{3}{5} = 0{,}6$. Sementara $Q = \\frac{1}{2} = 0{,}5$. Karena $0{,}6 > 0{,}5$, maka $P > Q$.',
      options: [
        { key: 'A', text: '$P > Q$', score: 5 },
        { key: 'B', text: '$P < Q$', score: 0 },
        { key: 'C', text: '$P = Q$', score: 0 },
        { key: 'D', text: '$P + Q = 1$', score: 0 },
        { key: 'E', text: 'Hubungan antara $P$ dan $Q$ tidak dapat ditentukan', score: 0 },
      ],
    },

    // KECUKUPAN DATA (52-53)
    {
      orderNumber: 52,
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Berapakah harga 1 buah buku tulis?\nPutuskan kecukupan pernyataan berikut:\n(1) Harga 2 buku tulis dan 3 pulpen adalah Rp21.000.\n(2) Harga 4 buku tulis dan 6 pulpen adalah Rp42.000.',
      explanation: 'Kunci Jawaban: E. Perhatikan bahwa persamaan (2) $4b + 6p = 42.000$ hanyalah kelipatan 2 dari persamaan (1) $2b + 3p = 21.000$! Keduanya merupakan garis yang berimpit (tidak independen), sehingga masih banyak kombinasi $(b, p)$ yang memenuhi (misal $b=6.000, p=3.000$ atau $b=3.000, p=5.000$). Jadi kedua pernyataan tidak cukup.',
      options: [
        { key: 'A', text: 'Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup', score: 0 },
        { key: 'B', text: 'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup', score: 0 },
        { key: 'C', text: 'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup', score: 0 },
        { key: 'D', text: 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup', score: 0 },
        { key: 'E', text: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan', score: 5 },
      ],
    },
    {
      orderNumber: 53,
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Pada segitiga $ABC$, berapakah besar sudut $B$?\nPutuskan kecukupan pernyataan berikut:\n(1) Segitiga $ABC$ adalah segitiga sama kaki dengan panjang $AB = BC$, dan besar sudut $A = 50^\\circ$.\n(2) Besar sudut $C = 50^\\circ$.',
      explanation: 'Kunci Jawaban: A. Dari (1): karena $AB = BC$, maka sudut di hadapan sisi tersebut sama besar, yaitu $\\angle C = \\angle A = 50^\\circ$. Dengan jumlah sudut segitiga $180^\\circ$, langsung diperoleh $\\angle B = 180^\\circ - (50^\\circ + 50^\\circ) = 80^\\circ$ — pernyataan (1) SAJA cukup! Dari (2) saja, hanya diketahui $\\angle C = 50^\\circ$ tanpa informasi sisi sama kaki atau sudut lain — tidak cukup.',
      options: [
        { key: 'A', text: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup', score: 5 },
        { key: 'B', text: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup', score: 0 },
        { key: 'C', text: 'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup', score: 0 },
        { key: 'D', text: 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup', score: 0 },
        { key: 'E', text: 'Pernyataan (1) dan (2) tidak cukup untuk menjawab pertanyaan', score: 0 },
      ],
    },

    // SOAL CERITA (54-55)
    {
      orderNumber: 54,
      category: 'TIU',
      subTopic: 'Soal Cerita',
      text: 'Nilai rata-rata ujian 20 peserta pelatihan adalah 78. Ketika nilai 2 peserta susulan digabungkan, rata-rata kelas naik menjadi 80. Berapakah nilai rata-rata dari 2 peserta susulan tersebut?',
      explanation: 'Kunci Jawaban: D. Total nilai awal 20 peserta $= 20 \\times 78 = 1.560$. Total nilai baru 22 peserta $= 22 \\times 80 = 1.760$. Jumlah nilai 2 peserta susulan $= 1.760 - 1.560 = 200$. Maka rata-rata 2 peserta susulan $= \\frac{200}{2} = 100$.',
      options: [
        { key: 'A', text: '$92$', score: 0 },
        { key: 'B', text: '$95$', score: 0 },
        { key: 'C', text: '$98$', score: 0 },
        { key: 'D', text: '$100$', score: 5 },
        { key: 'E', text: '$102$', score: 0 },
      ],
    },
    {
      orderNumber: 55,
      category: 'TIU',
      subTopic: 'Soal Cerita',
      text: 'Sebuah proyek cetak 12.000 formulir dapat dikerjakan oleh 3 mesin cetak identik dalam waktu 4 jam. Jika 1 mesin rusak sebelum dimulai sehingga hanya 2 mesin yang bekerja untuk mencetak 15.000 formulir, berapa jam waktu yang dibutuhkan?',
      explanation: 'Kunci Jawaban: B. Laju 3 mesin $= \\frac{12.000}{4} = 3.000$ formulir/jam, sehingga laju 1 mesin $= 1.000$ formulir/jam. Jika 2 mesin bekerja, laju gabungan $= 2.000$ formulir/jam. Untuk mencetak $15.000$ formulir dibutuhkan waktu $= \\frac{15.000}{2.000} = 7{,}5$ jam (7 jam 30 menit).',
      options: [
        { key: 'A', text: '$6{,}5$ jam', score: 0 },
        { key: 'B', text: '$7{,}5$ jam', score: 5 },
        { key: 'C', text: '$8$ jam', score: 0 },
        { key: 'D', text: '$8{,}5$ jam', score: 0 },
        { key: 'E', text: '$9$ jam', score: 0 },
      ],
    },
  ];

  // Fix question 39 & 40 texts to include the verified uniqueness constraints
  nonFigural[8].text =
    'Empat mahasiswa—Nadia, Omar, Putri, dan Qori—memilih empat topik penelitian berbeda (Ekonomi, Hukum, Pendidikan, Kesehatan) dari empat kota asal berbeda (Bandung, Medan, Makassar, Surabaya):\n1) Omar berasal dari Medan dan tidak meneliti topik Pendidikan maupun Kesehatan.\n2) Mahasiswa yang meneliti topik Kesehatan berasal dari Makassar.\n3) Putri berasal dari Surabaya dan tidak meneliti topik Ekonomi.\n4) Qori meneliti topik Kesehatan.\n5) Mahasiswa asal Bandung meneliti topik Ekonomi.\n\nApakah topik penelitian dan kota asal Nadia?';
  nonFigural[8].explanation =
    'Kunci Jawaban: A. Dari (2) dan (4), Qori = Kesehatan asal Makassar. Karena Omar = Medan dan Putri = Surabaya, maka kota asal Nadia adalah Bandung. Dari (5), Nadia (Bandung) meneliti topik Ekonomi. (Omar = Hukum, Putri = Pendidikan).';

  nonFigural[9].text =
    'Sebuah gedung perkantoran memiliki 5 lantai (Lantai 1 sampai 5) yang ditempati lima unit berbeda (Arsip, Keuangan, Kepegawaian, Hukum, Humas) — tepat satu unit per lantai:\n1) Unit Hukum berada tepat satu lantai di atas Unit Keuangan.\n2) Unit Humas tidak berada di Lantai 1 maupun Lantai 5.\n3) Unit Arsip berada di Lantai 1.\n4) Unit Kepegawaian berada di Lantai 5, tepat di atas Unit Humas.\n\nDi lantai berapakah Unit Hukum berada?';
  nonFigural[9].explanation =
    'Kunci Jawaban: B. Diketahui Arsip = Lantai 1, Kepegawaian = Lantai 5, dan Humas tepat di bawah Kepegawaian sehingga Humas = Lantai 4. Tersisa Lantai 2 dan 3 untuk pasangan berurutan (Keuangan, Hukum), maka Keuangan = Lantai 2 dan Hukum = Lantai 3.';

  const figuralQuestions: SeedQuestion2026[] = figuralSpecs.map((f) => ({
    orderNumber: f.orderNumber,
    category: 'TIU',
    subTopic: f.subTopic,
    text: f.text,
    imageUrl: f.imageUrl,
    explanation: f.explanation,
    options: f.options,
  }));

  return [...nonFigural, ...figuralQuestions];
}
