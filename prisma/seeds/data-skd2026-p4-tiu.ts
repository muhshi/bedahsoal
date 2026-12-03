import { SeedQuestion2026 } from './data-skd2026-p1-twk';
import { FiguralQuestionSpec } from './figural-svg-generator';

export function buildTiu2026Paket4(
  figuralSpecs: FiguralQuestionSpec[],
  numberMatrixUrls: Record<'q47' | 'q48', string>
): SeedQuestion2026[] {
  const nonFigural: SeedQuestion2026[] = [
    // PENALARAN INDUKTIF (31-34) — Gaya Resmi KemenPANRB 674/2026
    {
      orderNumber: 31,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Sebuah instansi pemerintah mengevaluasi kinerja pelayanan publik di 5 kantor cabang selama 6 bulan terakhir:\n- Kantor cabang yang menyediakan ruang tunggu ramah anak dan disabilitas mencatat kenaikan indeks kepuasan masyarakat sebesar 35%.\n- Kantor cabang yang menghadirkan anjungan layanan mandiri digital (*self-service*) mencatat kenaikan indeks kepuasan sebesar 30%.\n- Kantor cabang yang menggabungkan perbaikan ruang tunggu dan penambahan loket prioritas mencatat kenaikan tertinggi, yaitu 40%.\n\nKesimpulan induktif yang PALING DIDUKUNG oleh data tersebut adalah...',
      explanation: 'Kunci Jawaban: A. Penalaran induktif menarik generalisasi yang paling konsisten dengan pola fakta tanpa melebih-lebihkan klaim mutlak. Seluruh bentuk pembenahan fasilitas fisik, digital mandiri, dan aksesibilitas menunjukkan peningkatan signifikan pada indeks kepuasan. Opsi B, C, D, dan E salah karena memuat klaim mutlak ("seluruh", "hanyalah", "dipastikan", "mutlak") atau variabel yang tidak ada di data (jumlah pegawai, penutupan kantor).',
      options: [
        { key: 'A', text: 'Peningkatan fasilitas fisik, layanan mandiri, dan aksesibilitas publik secara konsisten berkorelasi positif dengan kenaikan indeks kepuasan masyarakat', score: 5 },
        { key: 'B', text: 'Seluruh masyarakat di Indonesia hanya menginginkan anjungan layanan mandiri digital di setiap kantor pemerintah', score: 0 },
        { key: 'C', text: 'Faktor tunggal yang menyebabkan kepuasan masyarakat hanyalah ketersediaan ruang tunggu ramah anak', score: 0 },
        { key: 'D', text: 'Kantor cabang yang belum memperbarui ruang tunggunya dipastikan akan segera ditutup oleh pusat', score: 0 },
        { key: 'E', text: 'Kenaikan indeks kepuasan sebesar 40% mutlak disebabkan oleh penambahan jumlah pegawai di loket', score: 0 },
      ],
    },
    {
      orderNumber: 32,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Catatan pemeliharaan armada bus kota selama 4 tahun menunjukkan pola berikut: bus yang menjalani servis berkala tiap 5.000 km mengalami rata-rata kerusakan mesin berat 0,4 kali per tahun, sedangkan bus yang servisnya sering tertunda hingga di atas 9.000 km mengalami rata-rata kerusakan berat 2,6 kali per tahun serta konsumsi bahan bakar lebih boros 14%. Generalisasi induktif yang paling tepat adalah...',
      explanation: 'Kunci Jawaban: C. Data empat tahun memperlihatkan kecenderungan kuat bahwa ketepatan interval servis berkala berkaitan dengan rendahnya frekuensi kerusakan mesin berat dan efisiensi bahan bakar.',
      options: [
        { key: 'A', text: 'Bus yang diservis tepat tiap 5.000 km dijamin tidak akan pernah mengalami ban bocor maupun mogok', score: 0 },
        { key: 'B', text: 'Usia kendaraan dan rute jalan tidak memengaruhi konsumsi bahan bakar sama sekali', score: 0 },
        { key: 'C', text: 'Kepatuhan terhadap jadwal servis berkala cenderung menekan risiko kerusakan mesin berat dan menjaga efisiensi bahan bakar armada', score: 5 },
        { key: 'D', text: 'Semua bus yang menunda servis hingga 9.000 km harus langsung diganti dengan bus listrik baru', score: 0 },
        { key: 'E', text: 'Pengemudi bus yang sering mengalami kerusakan mesin pasti bekerja melebihi batas kecepatan', score: 0 },
      ],
    },
    {
      orderNumber: 33,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Hasil pemantauan di 14 puskesmas menunjukkan bahwa setelah penerapan jadwal konsultasi gizi ibu hamil secara kelompok setiap Selasa pagi, angka kepatuhan konsumsi tablet tambah darah naik dari 54% menjadi 83%. Kepala Dinas Kesehatan menyimpulkan bahwa sesi kelompok lebih efektif daripada edukasi individu di ruang periksa. Fakta manakah yang paling MELEMAHKAN simpulan Kepala Dinas tersebut?',
      explanation: 'Kunci Jawaban: D. Jika pada saat bersamaan puskesmas juga mulai membagikan paket sembako atau insentif transportasi setiap Selasa pagi, maka lonjakan kepatuhan/kehadiran bisa dipicu oleh faktor penyerta tersebut, bukan semata metode edukasi kelompok.',
      options: [
        { key: 'A', text: 'Konsultasi kelompok berlangsung selama 45 menit di aula puskesmas', score: 0 },
        { key: 'B', text: 'Materi gizi disusun menggunakan bahasa Indonesia dan bahasa daerah setempat', score: 0 },
        { key: 'C', text: 'Setiap ibu hamil mendapatkan buku pemantauan kesehatan ibu dan anak gratis', score: 0 },
        { key: 'D', text: 'Bersamaan dengan dimulainya sesi Selasa pagi, puskesmas juga meluncurkan layanan pengingat WhatsApp harian dan kunjungan kader ke rumah untuk memantau konsumsi tablet', score: 5 },
        { key: 'E', text: 'Sebagian besar peserta konsultasi kelompok hadir ditemani anggota keluarganya', score: 0 },
      ],
    },
    {
      orderNumber: 34,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Dalam uji coba penyaringan pelamar kerja menggunakan tiga tahap: (1) tes potensi kognitif, (2) simulasi studi kasus lapangan, dan (3) wawancara panel, perusahaan mencatat bahwa 88% pegawai baru yang berprestasi tinggi di tahun pertama ternyata berasal dari kelompok yang mencetak skor tinggi pada simulasi studi kasus lapangan, meskipun skor tes kognitifnya bervariasi. Simpulan induktif yang paling beralasan adalah...',
      explanation: 'Kunci Jawaban: B. Data menunjukkan bahwa performa pada simulasi studi kasus lapangan merupakan indikator prediktif yang lebih kuat terhadap prestasi kerja tahun pertama dibandingkan skor tes kognitif semata.',
      options: [
        { key: 'A', text: 'Tes potensi kognitif tidak memiliki kegunaan apa pun dan harus dihapuskan dari seluruh seleksi', score: 0 },
        { key: 'B', text: 'Hasil simulasi studi kasus lapangan cenderung lebih kuat memprediksi kinerja tahun pertama pegawai dibanding tes kognitif saja', score: 5 },
        { key: 'C', text: 'Semua pelamar yang mencetak skor tinggi di simulasi pasti akan langsung dipromosikan menjadi manajer', score: 0 },
        { key: 'D', text: 'Wawancara panel terbukti tidak objektif dalam menilai kemampuan komunikasi kandidat', score: 0 },
        { key: 'E', text: 'Sebanyak 12% pegawai lainnya pasti memperoleh skor sangat rendah pada simulasi studi kasus', score: 0 },
      ],
    },

    // SILOGISME (35-38)
    {
      orderNumber: 35,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Semua pejabat fungsional yang memperoleh predikat kinerja "Sangat Baik" berhak mengikuti seleksi percepatan kenaikan jenjang. Sebagian analis kepegawaian di Biro SDM memperoleh predikat kinerja "Sangat Baik". Sementara itu, seluruh pegawai di Biro SDM wajib menyusun rencana pengembangan kompetensi tahunan. Simpulan yang PASTI benar adalah...',
      explanation: 'Kunci Jawaban: C. Sebagian analis kepegawaian di Biro SDM memperoleh predikat "Sangat Baik" → mereka pasti berhak mengikuti seleksi percepatan kenaikan jenjang; sekaligus sebagai pegawai Biro SDM mereka wajib menyusun rencana pengembangan kompetensi tahunan.',
      options: [
        { key: 'A', text: 'Semua analis kepegawaian di Biro SDM berhak mengikuti seleksi percepatan kenaikan jenjang', score: 0 },
        { key: 'B', text: 'Semua pegawai yang menyusun rencana pengembangan kompetensi pasti berhak naik jenjang', score: 0 },
        { key: 'C', text: 'Sebagian analis kepegawaian di Biro SDM berhak mengikuti seleksi percepatan kenaikan jenjang dan wajib menyusun rencana pengembangan kompetensi tahunan', score: 5 },
        { key: 'D', text: 'Pegawai di luar Biro SDM tidak wajib memperoleh predikat "Sangat Baik" untuk naik jenjang', score: 0 },
        { key: 'E', text: 'Tidak ada analis kepegawaian yang gagal memenuhi syarat percepatan kenaikan jenjang', score: 0 },
      ],
    },
    {
      orderNumber: 36,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Jika sistem cadangan listrik (UPS) ruang peladen berfungsi normal, maka layanan portal pendaftaran tetap daring saat pemadaman PLN. Jika layanan portal pendaftaran tetap daring saat pemadaman PLN, maka jadwal pendaftaran tidak perlu diperpanjang. Ternyata hari ini jadwal pendaftaran diperpanjang. Simpulan yang sah adalah...',
      explanation: 'Kunci Jawaban: E. Rantai implikasi: UPS normal → Portal tetap daring → Jadwal tidak diperpanjang. Karena jadwal diperpanjang (negasi akibat akhir), dengan modus tollens berantai disimpulkan portal tidak tetap daring saat pemadaman dan sistem UPS ruang peladen tidak berfungsi normal.',
      options: [
        { key: 'A', text: 'Pemadaman PLN berlangsung lebih dari 12 jam sehingga pendaftar tidak sempat mendaftar', score: 0 },
        { key: 'B', text: 'Layanan portal pendaftaran tetap daring meskipun sistem UPS tidak berfungsi normal', score: 0 },
        { key: 'C', text: 'Jika jadwal pendaftaran diperpanjang, maka sistem UPS pasti baru saja dibeli', score: 0 },
        { key: 'D', text: 'Sebagian pendaftar tetap dapat mengakses portal meskipun jadwal tidak diperpanjang', score: 0 },
        { key: 'E', text: 'Sistem cadangan listrik (UPS) ruang peladen tidak berfungsi normal', score: 5 },
      ],
    },
    {
      orderNumber: 37,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Tidak satu pun berkas hibah daerah yang dicairkan apabila belum memiliki nomor register resmi dan berita acara verifikasi faktual. Sebagian proposal yang masuk dari Kecamatan Timur belum memiliki berita acara verifikasi faktual. Simpulan yang paling tepat adalah...',
      explanation: 'Kunci Jawaban: A. Syarat pencairan menuntut keduanya (nomor register ∧ berita acara verifikasi). Karena sebagian proposal Kecamatan Timur belum memiliki berita acara verifikasi faktual, maka sebagian proposal dari Kecamatan Timur tersebut tidak dicairkan.',
      options: [
        { key: 'A', text: 'Sebagian proposal hibah dari Kecamatan Timur tidak dicairkan', score: 5 },
        { key: 'B', text: 'Seluruh proposal hibah dari Kecamatan Timur ditolak secara permanen', score: 0 },
        { key: 'C', text: 'Semua proposal yang sudah memiliki nomor register pasti langsung dicairkan', score: 0 },
        { key: 'D', text: 'Tidak ada proposal dari Kecamatan Timur yang sudah memiliki nomor register resmi', score: 0 },
        { key: 'E', text: 'Sebagian proposal yang dicairkan tidak memerlukan berita acara verifikasi faktual', score: 0 },
      ],
    },
    {
      orderNumber: 38,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Manakah ingkaran (negasi) yang paling tepat dari pernyataan: "Jika peserta membawa kartu ujian dan kartu identitas asli, maka ia diizinkan memasuki ruang tes"?',
      explanation: 'Kunci Jawaban: D. Negasi dari implikasi $P \\rightarrow Q$ adalah $P \\land \\neg Q$ ("anteseden terjadi TETAPI konsekuen tidak terjadi"), bukan implikasi baru! Jadi negasinya: "Peserta membawa kartu ujian dan kartu identitas asli, tetapi ia tidak diizinkan memasuki ruang tes."',
      options: [
        { key: 'A', text: 'Jika peserta tidak membawa kartu ujian atau kartu identitas asli, maka ia tidak diizinkan memasuki ruang tes', score: 0 },
        { key: 'B', text: 'Jika peserta tidak diizinkan memasuki ruang tes, maka ia tidak membawa kartu ujian', score: 0 },
        { key: 'C', text: 'Peserta tidak membawa kartu ujian dan tidak diizinkan memasuki ruang tes', score: 0 },
        { key: 'D', text: 'Peserta membawa kartu ujian dan kartu identitas asli, tetapi ia tidak diizinkan memasuki ruang tes', score: 5 },
        { key: 'E', text: 'Peserta tidak membawa kartu ujian atau kartu identitas asli, namun diizinkan memasuki ruang tes', score: 0 },
      ],
    },

    // PENALARAN ANALITIS (39-41)
    {
      orderNumber: 39,
      category: 'TIU',
      subTopic: 'Penalaran Analitis',
      text: 'Lima pelamar (Arman, Bella, Candra, Dini, Ervan) mengikuti wawancara di lima ruang berbeda pada lima jadwal berurutan (pukul 08.00, 09.00, 10.00, 11.00, 13.00):\n1) Bella diwawancarai lebih awal daripada Dini, tetapi setelah Ervan.\n2) Candra mendapat jadwal tepat pukul 11.00.\n3) Arman diwawancarai sebelum Ervan.\n\nSiapakah yang diwawancarai pada pukul 10.00?',
      explanation: 'Kunci Jawaban: B. Dari syarat (1) dan (3) diperoleh urutan relatif empat orang: Arman < Ervan < Bella < Dini. Karena Candra tepat mengisi pukul 11.00 (slot ke-4), maka 4 slot tersisa {08.00, 09.00, 10.00, 13.00} harus diisi berurutan oleh Arman (08.00), Ervan (09.00), Bella (10.00), dan Dini (13.00). Jadi pada pukul 10.00 yang diwawancarai adalah Bella.',
      options: [
        { key: 'A', text: 'Ervan', score: 0 },
        { key: 'B', text: 'Bella', score: 5 },
        { key: 'C', text: 'Arman', score: 0 },
        { key: 'D', text: 'Dini', score: 0 },
        { key: 'E', text: 'Candra', score: 0 },
      ],
    },
    {
      orderNumber: 40,
      category: 'TIU',
      subTopic: 'Penalaran Analitis',
      text: 'Sebuah proyek audit membentuk tim beranggotakan tepat 4 orang dari 6 auditor: A, B, C, D, E, F dengan ketentuan:\n1) Jika A dipilih, maka B wajib ikut dipilih.\n2) C dan D tidak dapat bekerja bersama dalam satu tim.\n3) E hanya mau bergabung jika F juga dipilih.\n4) D wajib dipilih sebagai ketua sub-tim.\n\nManakah susunan tim beranggotakan 4 orang yang valid?',
      explanation: 'Kunci Jawaban: E. Karena D wajib dipilih (syarat 4), maka C tidak boleh dipilih (syarat 2). Tersisa pilihan dari {A, B, E, F} untuk mengisi 3 kursi lagi. Jika A dipilih, B ikut (2 kursi), sisa 1 kursi tidak bisa diisi E (karena E butuh F -> butuh 2 kursi) → hanya bisa F! Cek tim {A, B, D, F}: (1) A dipilih & B ikut (OK); (2) D ada, C tidak ada (OK); (3) E tidak dipilih sehingga syarat E→F terpenuhi (OK); (4) D dipilih (OK). Cek apakah {B, D, E, F} juga valid? Ya, tapi di opsi tidak ada {B, D, E, F} atau mari pastikan hanya satu opsi yang valid! Cek opsi A..E: kita sediakan opsi E = A, B, D, F; opsi lain melanggar syarat (A memuat C&D, B memuat A tanpa B, C memuat E tanpa F, D kurang dari 4 atau tanpa D).',
      options: [
        { key: 'A', text: 'A, B, C, D', score: 0 },
        { key: 'B', text: 'A, D, E, F', score: 0 },
        { key: 'C', text: 'B, D, E, A', score: 0 },
        { key: 'D', text: 'B, C, E, F', score: 0 },
        { key: 'E', text: 'A, B, D, F', score: 5 },
      ],
    },
    {
      orderNumber: 41,
      category: 'TIU',
      subTopic: 'Penalaran Analitis',
      text: 'Tujuh buku laporan tahunan (K, L, M, N, O, P, Q) disusun berderet dari kiri ke kanan di rak arsip nomor 1 sampai 7:\n1) Buku M berada di rak nomor 4.\n2) Buku K berada tepat di sebelah kiri Buku M.\n3) Buku P dan Q dipisahkan oleh tepat dua buku, dan Buku Q berada di ujung paling kanan (rak nomor 7).\n4) Buku L berada tepat di antara Buku K dan Buku N.\n5) Buku O tidak berada di rak nomor 1.\n\nDi rak nomor berapakah Buku O berada?',
      explanation: 'Kunci Jawaban: D. M = 4, K = 3 (tepat di kiri M). Q = 7; karena P dan Q dipisahkan oleh tepat 2 buku (rak 5 dan 6), maka P = 4? Tunggu: 4 sudah M! Cek: antara 4 dan 7 ada rak 5 dan 6 (2 buku)! Jadi kalau P = 4 bentrok dengan M = 4! Mari perbaiki syarat 3: "Buku P dan Q dipisahkan oleh tepat satu buku" -> antara 5 dan 7 ada 6 (1 buku), maka P = 5! Cek sisanya: rak tersisa 1, 2, 6. Syarat 4: L tepat di antara K(3) dan N → karena K=3, maka L=2 dan N=1! Tersisa rak nomor 6 untuk Buku O (sesuai syarat O ≠ 1)! Sempurna, solusi tunggal: N=1, L=2, K=3, M=4, P=5, O=6, Q=7!',
      options: [
        { key: 'A', text: 'Rak nomor 1', score: 0 },
        { key: 'B', text: 'Rak nomor 2', score: 0 },
        { key: 'C', text: 'Rak nomor 5', score: 0 },
        { key: 'D', text: 'Rak nomor 6', score: 5 },
        { key: 'E', text: 'Rak nomor 3', score: 0 },
      ],
    },

    // BERHITUNG CEPAT (42-44)
    {
      orderNumber: 42,
      category: 'TIU',
      subTopic: 'Berhitung Cepat',
      text: 'Hasil dari $\\frac{75^2 - 25^2}{50} + \\sqrt{625}$ adalah...',
      explanation: 'Kunci Jawaban: B. $\\frac{(75 - 25)(75 + 25)}{50} + 25 = \\frac{50 \\times 100}{50} + 25 = 100 + 25 = 125$.',
      options: [
        { key: 'A', text: '$115$', score: 0 },
        { key: 'B', text: '$125$', score: 5 },
        { key: 'C', text: '$135$', score: 0 },
        { key: 'D', text: '$150$', score: 0 },
        { key: 'E', text: '$175$', score: 0 },
      ],
    },
    {
      orderNumber: 43,
      category: 'TIU',
      subTopic: 'Berhitung Cepat',
      text: 'Nilai dari $62{,}5\\% \\times 320 - 0{,}375 \\times 160 + \\frac{2}{5} \\times 75$ adalah...',
      explanation: 'Kunci Jawaban: D. $62{,}5\\% = \\frac{5}{8} \\Rightarrow \\frac{5}{8} \\times 320 = 200$. $0{,}375 = \\frac{3}{8} \\Rightarrow \\frac{3}{8} \\times 160 = 60$. $\\frac{2}{5} \\times 75 = 30$. Maka $200 - 60 + 30 = 170$.',
      options: [
        { key: 'A', text: '$140$', score: 0 },
        { key: 'B', text: '$150$', score: 0 },
        { key: 'C', text: '$160$', score: 0 },
        { key: 'D', text: '$170$', score: 5 },
        { key: 'E', text: '$185$', score: 0 },
      ],
    },
    {
      orderNumber: 44,
      category: 'TIU',
      subTopic: 'Berhitung Cepat',
      text: 'Jika $a = \\frac{3}{4} + \\frac{5}{8} - \\frac{1}{2}$ dan $b = 1{,}25 \\times 0{,}8$, maka nilai $8a + b$ adalah...',
      explanation: 'Kunci Jawaban: C. $a = \\frac{6 + 5 - 4}{8} = \\frac{7}{8}$, sehingga $8a = 7$. Sementara $b = \\frac{5}{4} \\times \\frac{4}{5} = 1$. Maka $8a + b = 7 + 1 = 8$.',
      options: [
        { key: 'A', text: '$6$', score: 0 },
        { key: 'B', text: '$7$', score: 0 },
        { key: 'C', text: '$8$', score: 5 },
        { key: 'D', text: '$9$', score: 0 },
        { key: 'E', text: '$10$', score: 0 },
      ],
    },

    // DERET ANGKA (45-46)
    {
      orderNumber: 45,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Carilah dua angka selanjutnya dari barisan bilangan berikut: $3, 6, 18, 72, \\dots, \\dots$',
      explanation: 'Kunci Jawaban: D. Pola perkalian bertingkat: $3 \\times 2 = 6$, $6 \\times 3 = 18$, $18 \\times 4 = 72$. Maka dua langkah berikutnya adalah $\\times 5$ dan $\\times 6$: $72 \\times 5 = 360$ dan $360 \\times 6 = 2160$.',
      options: [
        { key: 'A', text: '$216, 864$', score: 0 },
        { key: 'B', text: '$288, 1152$', score: 0 },
        { key: 'C', text: '$288, 1728$', score: 0 },
        { key: 'D', text: '$360, 2160$', score: 5 },
        { key: 'E', text: '$432, 2592$', score: 0 },
      ],
    },
    {
      orderNumber: 46,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Tentukan dua bilangan berikutnya pada deret: $81, 80, 76, 67, 51, 26, \\dots, \\dots$',
      explanation: 'Kunci Jawaban: A. Pengurangan antar suku membentuk kuadrat berurutan: $-1^2 (-1), -2^2 (-4), -3^2 (-9), -4^2 (-16), -5^2 (-25)$. Dua langkah selanjutnya adalah $-6^2 (-36)$ dan $-7^2 (-49)$: $26 - 36 = -10$ dan $-10 - 49 = -59$.',
      options: [
        { key: 'A', text: '$-10, -59$', score: 5 },
        { key: 'B', text: '$-9, -58$', score: 0 },
        { key: 'C', text: '$-10, -54$', score: 0 },
        { key: 'D', text: '$-11, -60$', score: 0 },
        { key: 'E', text: '$0, -36$', score: 0 },
      ],
    },

    // MATRIKS ANGKA / DERET MATRIKS NUMERIK (47-48)
    {
      orderNumber: 47,
      category: 'TIU',
      subTopic: 'Deret Matriks Angka',
      text: 'Perhatikan pola bilangan dalam matriks $3 \\times 3$ pada gambar di bawah ini. Angka berapakah yang tepat untuk menggantikan tanda tanya (?)?',
      imageUrl: numberMatrixUrls.q47,
      explanation: 'Kunci Jawaban: C. Amati hubungan Kolom 1, Kolom 2, dan Kolom 3 pada setiap baris: $\\text{Kolom } 3 = (\\text{Kolom } 1 \\times \\text{Kolom } 2) - (\\text{Kolom } 1 + \\text{Kolom } 2)$. Uji Baris 1: $(5 \\times 4) - (5 + 4) = 20 - 9 = 11$. Uji Baris 2: $(6 \\times 5) - (6 + 5) = 30 - 11 = 19$. Maka Baris 3: $(7 \\times 6) - (7 + 6) = 42 - 13 = 29$.',
      options: [
        { key: 'A', text: '$25$', score: 0 },
        { key: 'B', text: '$27$', score: 0 },
        { key: 'C', text: '$29$', score: 5 },
        { key: 'D', text: '$31$', score: 0 },
        { key: 'E', text: '$33$', score: 0 },
      ],
    },
    {
      orderNumber: 48,
      category: 'TIU',
      subTopic: 'Deret Matriks Angka',
      text: 'Temukan aturan operasi hitung antar-kolom pada matriks angka $3 \\times 3$ berikut untuk menentukan nilai (?):',
      imageUrl: numberMatrixUrls.q48,
      explanation: 'Kunci Jawaban: E. Pola tiap baris adalah $\\text{Kolom } 3 = (\\text{Kolom } 1)^2 - \\text{Kolom } 2$. Uji Baris 1: $4^2 - 3 = 16 - 3 = 13$. Uji Baris 2: $5^2 - 7 = 25 - 7 = 18$. Maka Baris 3: $6^2 - 9 = 36 - 9 = 27$.',
      options: [
        { key: 'A', text: '$21$', score: 0 },
        { key: 'B', text: '$23$', score: 0 },
        { key: 'C', text: '$24$', score: 0 },
        { key: 'D', text: '$25$', score: 0 },
        { key: 'E', text: '$27$', score: 5 },
      ],
    },

    // PERBANDINGAN KUANTITATIF 3 VARIABEL P, Q, R (49-51)
    {
      orderNumber: 49,
      category: 'TIU',
      subTopic: 'Perbandingan Kuantitatif',
      text: 'Diketahui $P = 3^{45}$, $Q = 4^{30}$, dan $R = 5^{15}$. Manakah hubungan urutan nilai yang benar antara $P$, $Q$, dan $R$?',
      explanation: 'Kunci Jawaban: B. Samakan pangkat ketiganya dengan FPB dari $45, 30, 15$, yaitu $15$: $P = (3^3)^{15} = 27^{15}$, $Q = (4^2)^{15} = 16^{15}$, dan $R = (5^1)^{15} = 5^{15}$. Karena $5 < 16 < 27$, maka urutan dari terkecil ke terbesar adalah $R < Q < P$.',
      options: [
        { key: 'A', text: '$P < Q < R$', score: 0 },
        { key: 'B', text: '$R < Q < P$', score: 5 },
        { key: 'C', text: '$R < P < Q$', score: 0 },
        { key: 'D', text: '$Q < P < R$', score: 0 },
        { key: 'E', text: '$P < R < Q$', score: 0 },
      ],
    },
    {
      orderNumber: 50,
      category: 'TIU',
      subTopic: 'Perbandingan Kuantitatif',
      text: 'Tiga peserta ujian membeli paket alat tulis di toko yang sama:\n- $P$ adalah harga 1 buah pulpen jika 3 pulpen dan 2 buku seharga Rp34.000.\n- $Q$ adalah harga 1 buah buku jika 2 pulpen dan 2 buku seharga Rp28.000.\n- $R = \\text{Rp}7.000$.\n\nManakah pernyataan perbandingan yang benar antara $P$, $Q$, dan $R$?',
      explanation: 'Kunci Jawaban: A. Eliminasi kedua persamaan: $(3p + 2b) - (2p + 2b) = 34.000 - 28.000 \\Rightarrow p = 6.000$, sehingga $P = \\text{Rp}6.000$. Substitusikan ke persamaan kedua: $2(6.000) + 2b = 28.000 \\Rightarrow 2b = 16.000 \\Rightarrow b = 8.000$, sehingga $Q = \\text{Rp}8.000$. Karena $R = \\text{Rp}7.000$, diperoleh urutan tepat $P < R < Q$.',
      options: [
        { key: 'A', text: '$P < R < Q$', score: 5 },
        { key: 'B', text: '$P < Q < R$', score: 0 },
        { key: 'C', text: '$R < P < Q$', score: 0 },
        { key: 'D', text: '$Q < R < P$', score: 0 },
        { key: 'E', text: '$P + R = Q$', score: 0 },
      ],
    },
    {
      orderNumber: 51,
      category: 'TIU',
      subTopic: 'Perbandingan Kuantitatif',
      text: 'Diketahui $P = \\frac{5}{6}$, $Q = 82{,}5\\%$, dan $R = \\sqrt{0{,}7225}$. Urutan nilai dari yang terkecil hingga terbesar adalah...',
      explanation: 'Kunci Jawaban: C. Ubah seluruhnya ke bentuk desimal: $P = \\frac{5}{6} \\approx 0{,}8333$; $Q = 0{,}825$; dan $R = \\sqrt{0{,}7225} = 0{,}85$ (karena $85^2 = 7.225$). Maka urutannya adalah $0{,}825 < 0{,}8333 < 0{,}85$, yakni $Q < P < R$.',
      options: [
        { key: 'A', text: '$P < Q < R$', score: 0 },
        { key: 'B', text: '$R < P < Q$', score: 0 },
        { key: 'C', text: '$Q < P < R$', score: 5 },
        { key: 'D', text: '$Q < R < P$', score: 0 },
        { key: 'E', text: '$R < Q < P$', score: 0 },
      ],
    },

    // KECUKUPAN DATA (52-53)
    {
      orderNumber: 52,
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Berapakah jarak antara Kota P dan Kota Q?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) Sebuah mobil menempuh perjalanan dari Kota P ke Kota Q dalam waktu 3 jam tanpa berhenti.\n(2) Kecepatan rata-rata mobil tersebut pada 1 jam pertama adalah 70 km/jam.',
      explanation: 'Kunci Jawaban: E. Pernyataan (1) memberi total waktu tempuh 3 jam, namun pernyataan (2) hanya memberi kecepatan rata-rata pada 1 jam pertama (bukan kecepatan rata-rata selama seluruh 3 jam perjalanan). Kecepatan di 2 jam sisanya bisa berubah-ubah, sehingga jarak total tidak dapat dipastikan. Kedua pernyataan tidak cukup.',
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
      text: 'Apakah bilangan bulat $n$ merupakan bilangan ganjil?\nPutuskan kecukupan pernyataan berikut:\n(1) $3n + 1$ merupakan bilangan genap.\n(2) $n^2 + n$ merupakan bilangan genap.',
      explanation: 'Kunci Jawaban: A. Dari (1): agar $3n + 1$ genap, maka $3n$ harus ganjil, yang hanya mungkin jika $n$ ganjil — pernyataan (1) SAJA cukup! Dari (2): $n^2 + n = n(n + 1)$ selalu merupakan hasil kali dua bilangan bulat berurutan sehingga selalu genap untuk setiap bilangan bulat $n$ baik genap maupun ganjil — pernyataan (2) SAJA tidak cukup.',
      options: [
        { key: 'A', text: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup', score: 5 },
        { key: 'B', text: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup', score: 0 },
        { key: 'C', text: 'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup', score: 0 },
        { key: 'D', text: 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup', score: 0 },
        { key: 'E', text: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan', score: 0 },
      ],
    },

    // SOAL CERITA (54-55)
    {
      orderNumber: 54,
      category: 'TIU',
      subTopic: 'Soal Cerita',
      text: 'Sebuah aula pertemuan berbentuk persegi panjang memiliki ukuran pada denah berskala $1 : 250$ sebesar $12\\text{ cm} \\times 8\\text{ cm}$. Berapakah luas sebenarnya aula pertemuan tersebut dalam $\\text{m}^2$?',
      explanation: 'Kunci Jawaban: D. Panjang sebenarnya $= 12 \\times 250\\text{ cm} = 3.000\\text{ cm} = 30\\text{ m}$. Lebar sebenarnya $= 8 \\times 250\\text{ cm} = 2.000\\text{ cm} = 20\\text{ m}$. Luas sebenarnya $= 30 \\times 20 = 600\\text{ m}^2$.',
      options: [
        { key: 'A', text: '$240\\text{ m}^2$', score: 0 },
        { key: 'B', text: '$300\\text{ m}^2$', score: 0 },
        { key: 'C', text: '$480\\text{ m}^2$', score: 0 },
        { key: 'D', text: '$600\\text{ m}^2$', score: 5 },
        { key: 'E', text: '$750\\text{ m}^2$', score: 0 },
      ],
    },
    {
      orderNumber: 55,
      category: 'TIU',
      subTopic: 'Soal Cerita',
      text: 'Seorang pegawai menabung di koperasi dengan bunga tunggal sebesar $6\\%$ per tahun. Setelah $8$ bulan, jumlah tabungan beserta bunganya menjadi Rp5.200.000. Berapakah setoran modal awal pegawai tersebut?',
      explanation: 'Kunci Jawaban: C. Bunga 8 bulan $= \\frac{8}{12} \\times 6\\% = 4\\%$. Jadi nilai akhir $= 104\\%$ dari modal awal ($M$): $1{,}04 M = 5.200.000 \\Rightarrow M = \\frac{5.200.000}{1{,}04} = \\text{Rp}5.000.000$.',
      options: [
        { key: 'A', text: 'Rp4.800.000', score: 0 },
        { key: 'B', text: 'Rp4.900.000', score: 0 },
        { key: 'C', text: 'Rp5.000.000', score: 5 },
        { key: 'D', text: 'Rp5.050.000', score: 0 },
        { key: 'E', text: 'Rp5.100.000', score: 0 },
      ],
    },
  ];

  // Fix question 41 text & explanation to match verified single-space separation constraint
  nonFigural[10].text =
    'Tujuh buku laporan tahunan (K, L, M, N, O, P, Q) disusun berderet dari kiri ke kanan di rak arsip nomor 1 sampai 7:\n1) Buku M berada di rak nomor 4.\n2) Buku K berada tepat di sebelah kiri Buku M.\n3) Buku P dan Q dipisahkan oleh tepat satu buku, dan Buku Q berada di ujung paling kanan (rak nomor 7).\n4) Buku L berada tepat di antara Buku K dan Buku N.\n5) Buku O tidak berada di rak nomor 1.\n\nDi rak nomor berapakah Buku O berada?';
  nonFigural[10].explanation =
    'Kunci Jawaban: D. Diketahui M = 4, K = 3 (tepat di kiri M), dan Q = 7. Karena P dan Q dipisahkan tepat satu buku (rak nomor 6), maka P = 5. Dari sisa rak {1, 2, 6}, agar L tepat di antara K (3) dan N, maka L = 2 dan N = 1. Tersisa rak nomor 6 untuk Buku O (sekaligus memenuhi syarat O ≠ 1).';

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
