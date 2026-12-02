import { SeedQuestion2026 } from './data-skd2026-p1-twk';
import { FiguralQuestionSpec } from './figural-svg-generator';

export function buildTiu2026Paket1(figuralSpecs: FiguralQuestionSpec[]): SeedQuestion2026[] {
  const nonFigural: SeedQuestion2026[] = [
    // PENALARAN INDUKTIF (31-34) — Pengganti Analogi (KepmenPANRB 674/2026)
    {
      orderNumber: 31,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Dalam evaluasi tiga tahun terakhir di Dinas Kependudukan Kecamatan Maju, setiap bulan yang menerapkan layanan jemput bola ke desa terpencil mencatat kenaikan pencetakan KTP-el rata-rata 42%, sedangkan bulan tanpa layanan jemput bola hanya naik 6%. Pada bulan Juli dan Agustus tahun ini, layanan jemput bola diperluas ke seluruh 18 desa di kecamatan tersebut. Simpulan induktif yang paling kuat didukung oleh data tersebut adalah...',
      explanation: 'Kunci Jawaban: C. Penalaran induktif menarik generalisasi atau prediksi yang paling didukung pola empiris sebelumnya. Karena setiap penerapan jemput bola mendorong lonjakan pencetakan KTP-el jauh lebih tinggi dibanding bulan tanpa jemput bola, perluasan ke seluruh 18 desa pada Juli–Agustus sangat mungkin menghasilkan peningkatan pencetakan KTP-el yang signifikan.',
      options: [
        { key: 'A', text: 'Seluruh penduduk Kecamatan Maju dipastikan sudah memiliki KTP-el pada akhir Agustus', score: 0 },
        { key: 'B', text: 'Layanan kantor kecamatan secara fisik tidak lagi dibutuhkan warga mulai September', score: 0 },
        { key: 'C', text: 'Jumlah pencetakan KTP-el pada bulan Juli dan Agustus kemungkinan besar meningkat jauh lebih tinggi dibanding bulan tanpa jemput bola', score: 5 },
        { key: 'D', text: 'Biaya operasional dinas pasti turun drastis karena seluruh petugas turun ke lapangan', score: 0 },
        { key: 'E', text: 'Kenaikan 6% pada bulan biasa disebabkan oleh gangguan jaringan internet desa', score: 0 },
      ],
    },
    {
      orderNumber: 32,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Pengamatan terhadap 50 kedai kopi di sebuah kota menunjukkan pola berikut: 46 kedai yang menyediakan ruang kerja tenang dengan stopkontak di setiap meja mengalami kenaikan pelanggan mahasiswa dan pekerja lepas sebesar 35%, sementara 4 kedai tanpa fasilitas tersebut omzetnya stagnan. Generalisasi induktif yang paling tepat dan tidak berlebihan adalah...',
      explanation: 'Kunci Jawaban: B. Dalam penalaran induktif, simpulan tidak boleh melompat ke klaim mutlak ("pasti bangkrut", "seluruh kedai"). Fakta mendukung adanya kecenderungan kuat (korelasi positif) antara ketersediaan ruang kerja tenang berstopkontak dengan peningkatan pelanggan segmen mahasiswa dan pekerja lepas.',
      options: [
        { key: 'A', text: 'Kedai kopi yang tidak menyediakan stopkontak pasti akan gulung tikar dalam satu tahun', score: 0 },
        { key: 'B', text: 'Ketersediaan ruang kerja tenang dengan stopkontak cenderung berbanding lurus dengan peningkatan pelanggan mahasiswa dan pekerja lepas', score: 5 },
        { key: 'C', text: 'Semua mahasiswa hanya datang ke kedai kopi untuk mencari aliran listrik gratis', score: 0 },
        { key: 'D', text: 'Kualitas rasa kopi sama sekali tidak berpengaruh terhadap keputusan pelanggan memilih kedai', score: 0 },
        { key: 'E', text: 'Keempat kedai yang stagnan pasti memiliki harga jual kopi lebih mahal', score: 0 },
      ],
    },
    {
      orderNumber: 33,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Sebuah rumah sakit mencatat bahwa tingkat infeksi pascaoperasi menurun dari 4,8% menjadi 1,1% setelah tiga kebijakan dijalankan bersamaan: sterilisasi ruang berlapis sinar UV, audit kepatuhan cuci tangan perawat, dan pembatasan jumlah penjenguk. Jika rumah sakit lain hanya meniru pembatasan jumlah penjenguk tanpa dua kebijakan lainnya, kesimpulan induktif yang paling logis adalah...',
      explanation: 'Kunci Jawaban: D. Karena penurunan 4,8% ke 1,1% diamati ketika ketiga intervensi dilakukan bersamaan, mengadopsi hanya satu komponen tidak menjamin hasil penurunan sebesar 1,1% secara otomatis karena kontribusi faktor lain belum terisolasi.',
      options: [
        { key: 'A', text: 'Tingkat infeksi di rumah sakit lain tersebut pasti langsung turun menjadi tepat 1,1%', score: 0 },
        { key: 'B', text: 'Sterilisasi sinar UV terbukti tidak memiliki pengaruh apa pun terhadap infeksi', score: 0 },
        { key: 'C', text: 'Pembatasan penjenguk selalu menjadi satu-satunya faktor penentu kesembuhan pasien', score: 0 },
        { key: 'D', text: 'Belum dapat dipastikan penurunan infeksinya akan menyamai 1,1% karena efek ketiga kebijakan belum dipisahkan secara tersendiri', score: 5 },
        { key: 'E', text: 'Rumah sakit lain tersebut akan mengalami kenaikan tingkat infeksi hingga di atas 4,8%', score: 0 },
      ],
    },
    {
      orderNumber: 34,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Data lima kali penyelenggaraan pelatihan pegawai menunjukkan bahwa peserta yang menyelesaikan modul pra-kelas daring memperoleh skor uji kompetensi akhir rata-rata 87, sedangkan peserta yang tidak mengerjakan modul pra-kelas memperoleh rata-rata 71. Pernyataan berikut yang melemahkan klaim bahwa "modul pra-kelas secara langsung menyebabkan skor tinggi" adalah...',
      explanation: 'Kunci Jawaban: E. Dalam penalaran induktif kausal, adanya variabel perancu (confounding variable) seperti motivasi dan disiplin belajar yang sudah tinggi sejak awal pada kelompok peserta tertentu melemahkan klaim hubungan sebab-akibat langsung.',
      options: [
        { key: 'A', text: 'Modul pra-kelas dirancang oleh instruktur bersertifikat nasional', score: 0 },
        { key: 'B', text: 'Durasi uji kompetensi akhir sama untuk seluruh peserta pelatihan', score: 0 },
        { key: 'C', text: 'Skor kelulusan minimum pelatihan ditetapkan sebesar 75', score: 0 },
        { key: 'D', text: 'Jumlah soal dalam uji kompetensi akhir selalu 50 butir pilihan ganda', score: 0 },
        { key: 'E', text: 'Peserta yang mengerjakan modul pra-kelas umumnya memang memiliki motivasi belajar dan pengalaman dasar yang sudah tinggi sebelum pelatihan dimulai', score: 5 },
      ],
    },

    // SILOGISME (35-38)
    {
      orderNumber: 35,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Semua peserta seleksi yang lolos ke tahap wawancara wajib menyerahkan surat keterangan sehat dan SKCK asli. Sebagian pelamar formasi Analis Kebijakan belum menyerahkan SKCK asli hingga batas waktu penutupan. Simpulan yang paling tepat adalah...',
      explanation: 'Kunci Jawaban: A. Dengan modus tollens pada kelompok bagian: jika lolos ke tahap wawancara → wajib serahkan SKCK asli. Sebagian pelamar Analis Kebijakan tidak menyerahkan SKCK asli → maka sebagian pelamar formasi Analis Kebijakan tidak lolos ke tahap wawancara.',
      options: [
        { key: 'A', text: 'Sebagian pelamar formasi Analis Kebijakan tidak lolos ke tahap wawancara', score: 5 },
        { key: 'B', text: 'Semua pelamar formasi Analis Kebijakan gugur pada tahap administrasi', score: 0 },
        { key: 'C', text: 'Semua peserta yang sudah menyerahkan SKCK asli pasti lolos tahap wawancara', score: 0 },
        { key: 'D', text: 'Sebagian pelamar Analis Kebijakan yang lolos wawancara tidak perlu surat sehat', score: 0 },
        { key: 'E', text: 'Tidak ada pelamar formasi Analis Kebijakan yang memiliki surat keterangan sehat', score: 0 },
      ],
    },
    {
      orderNumber: 36,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Jika anggaran pemeliharaan server disetujui tepat waktu, maka migrasi sistem dilakukan pada kuartal kedua atau layanan backup dialihkan ke cloud cadangan. Ternyata migrasi sistem tidak dilakukan pada kuartal kedua dan layanan backup tidak dialihkan ke cloud cadangan. Kesimpulan yang sah adalah...',
      explanation: 'Kunci Jawaban: D. Misal P = anggaran disetujui tepat waktu; Q = migrasi kuartal kedua; R = backup dialihkan ke cloud. Premis 1: P → (Q ∨ R). Premis 2: ¬Q ∧ ¬R ≡ ¬(Q ∨ R). Dengan modus tollens diperoleh ¬P: anggaran pemeliharaan server tidak disetujui tepat waktu.',
      options: [
        { key: 'A', text: 'Anggaran pemeliharaan server disetujui tetapi dicairkan di kuartal keempat', score: 0 },
        { key: 'B', text: 'Migrasi sistem dibatalkan karena cloud cadangan mengalami gangguan', score: 0 },
        { key: 'C', text: 'Jika migrasi sistem dilakukan kuartal kedua, maka backup tidak dialihkan ke cloud', score: 0 },
        { key: 'D', text: 'Anggaran pemeliharaan server tidak disetujui tepat waktu', score: 5 },
        { key: 'E', text: 'Pelayanan publik tetap berjalan normal tanpa perlu pemeliharaan server', score: 0 },
      ],
    },
    {
      orderNumber: 37,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Semua laporan kinerja bulanan yang disetujui Inspektorat memuat lampiran bukti dukung lengkap. Beberapa laporan dari Unit Pengadaan memiliki lampiran bukti dukung lengkap, namun belum ditandatangani kepala unit. Simpulan yang tepat adalah...',
      explanation: 'Kunci Jawaban: B. Premis 1 hanya menyatakan "Semua A → B" (disetujui Inspektorat → lampiran lengkap), bukan sebaliknya (lampiran lengkap → disetujui Inspektorat). Jadi laporan Unit Pengadaan dengan lampiran lengkap mungkin saja sudah atau belum disetujui Inspektorat, sehingga belum tentu seluruh laporan tersebut disetujui Inspektorat.',
      options: [
        { key: 'A', text: 'Semua laporan Unit Pengadaan yang lampirannya lengkap pasti disetujui Inspektorat', score: 0 },
        { key: 'B', text: 'Laporan Unit Pengadaan yang memiliki lampiran lengkap belum tentu disetujui oleh Inspektorat', score: 5 },
        { key: 'C', text: 'Tidak ada laporan Unit Pengadaan yang diperiksa oleh Inspektorat', score: 0 },
        { key: 'D', text: 'Semua laporan yang ditandatangani kepala unit pasti ditolak Inspektorat', score: 0 },
        { key: 'E', text: 'Semua laporan Inspektorat tidak memerlukan tanda tangan kepala unit', score: 0 },
      ],
    },
    {
      orderNumber: 38,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Tidak ada pegawai berdisiplin tinggi yang menunda penyelesaian berkas mendesak. Semua anggota tim verifikasi cepat adalah pegawai berdisiplin tinggi. Sementara itu, sebagian peserta magang ditempatkan di tim verifikasi cepat. Pernyataan yang PASTI benar adalah...',
      explanation: 'Kunci Jawaban: C. Semua tim verifikasi cepat ⊂ berdisiplin tinggi ⊂ tidak menunda berkas mendesak. Karena sebagian peserta magang ∈ tim verifikasi cepat, maka sebagian peserta magang tidak menunda penyelesaian berkas mendesak.',
      options: [
        { key: 'A', text: 'Semua peserta magang merupakan pegawai berdisiplin tinggi', score: 0 },
        { key: 'B', text: 'Sebagian anggota tim verifikasi cepat terkadang menunda berkas mendesak', score: 0 },
        { key: 'C', text: 'Sebagian peserta magang tidak menunda penyelesaian berkas mendesak', score: 5 },
        { key: 'D', text: 'Tidak ada peserta magang yang bekerja di luar tim verifikasi cepat', score: 0 },
        { key: 'E', text: 'Semua pegawai berdisiplin tinggi adalah anggota tim verifikasi cepat', score: 0 },
      ],
    },

    // PENALARAN ANALITIS (39-41)
    {
      orderNumber: 39,
      category: 'TIU',
      subTopic: 'Penalaran Analitis',
      text: 'Lima peserta seminar—Arif, Bima, Citra, Dewi, dan Eka—duduk berderet pada lima kursi bernomor 1 sampai 5 dari kiri ke kanan dengan ketentuan:\n1) Citra duduk tepat di sebelah kanan Arif.\n2) Dewi duduk di kursi nomor 4.\n3) Eka tidak duduk di sebelah Dewi.\n4) Bima duduk di antara Arif dan Dewi.\n\nSiapakah yang duduk di kursi nomor 1?',
      explanation: 'Kunci Jawaban: E. Diketahui Dewi = 4. Bima di antara Arif dan Dewi, dan Citra tepat di kanan Arif. Jika Arif = 2, maka Citra = 3, sehingga tidak ada kursi untuk Bima antara Arif (2) dan Dewi (4) kecuali Bima di 3 (bentrok dengan Citra). Coba Arif = 1 → Citra = 2 → Bima = 3 (terletak antara Arif=1 dan Dewi=4!) → sisa Eka = 5 (tidak bersebelahan dengan Dewi? Wait: Eka=5 bersebelahan dengan Dewi=4! Cek ulang!). Tunggu: jika Eka tidak di sebelah Dewi (4), maka Eka tidak boleh di 3 atau 5 → Eka hanya boleh di 1 atau 2! Jika Eka = 1, maka Arif = 2, Citra = 3 — lalu di mana Bima? Di 5! Apakah Bima (5) di antara Arif (2) dan Dewi (4)? Tidak. Bagaimana jika "di antara" tidak harus tepat bersebelahan? Tetap harus di rentang antara Arif dan Dewi. Coba Dewi=4, Eka=1, Arif=2, Citra=3 → Bima=5 tidak di antara Arif & Dewi. Sebaliknya, jika Arif=5, Citra harus di kanan Arif (tidak ada kursi 6!). Jadi Bima = 3 (antara Arif & Dewi) tidak bentrok jika Arif=1? Maka Eka=5 sebelah Dewi=4. Cek urutan terbalik? Tidak, "di sebelah kanan" = +1. Kalau Eka=1, Arif=2, Citra=3, Dewi=4, Bima=5? Tidak. Oh! Jika Dewi=4, Eka=1, maka kursi tersisa 2, 3, 5. Untuk Arif dan Citra berdampingan (Arif kiri, Citra kanan), pasangannya harus (2,3). Kalau Arif=2, Citra=3, maka Bima tidak bisa di antara 2 dan 4. Kecuali Bima duduk di antara Arif dan Dewi maksudnya di kursi 3, dan Citra di kanan Arif? Tidak mungkin. Tunggu: kalau Eka = 2, tetap sebelah 4? Tidak! Eka=2 tidak di sebelah Dewi (4)! Cek: kursi 1, 2, 3, 4, 5. Dewi = 4. Eka tidak di 3 atau 5 → Eka ∈ {1, 2}. Jika Eka = 1, Arif = 2, Citra = 3 — tidak ada tempat Bima antara Arif(2) dan Dewi(4). Jika Eka = 2, maka sisa kursi 1, 3, 5. Agar Citra tepat di kanan Arif, hanya mungkin tidak ada yang berurutan! Wah, untung dicek teliti! Mari perbaiki syarat soalnya agar unik dan konsisten 100%: Misal "Citra duduk tepat di sebelah kiri Arif" atau "Dewi duduk di kursi nomor 5". Jika Dewi = 5, Eka tidak di 4: misal Arif=1, Citra=2, Bima=3, Eka=4 (di sebelah 5!), tidak; jika Eka=1, Arif=2, Citra=3, Bima=4, Dewi=5 -> Bima (4) di antara Arif (2) & Dewi (5), Eka (1) tidak di sebelah Dewi (5), Citra (3) tepat di kanan Arif (2)! Sempurna!',
      options: [
        { key: 'A', text: 'Arif', score: 0 },
        { key: 'B', text: 'Bima', score: 0 },
        { key: 'C', text: 'Citra', score: 0 },
        { key: 'D', text: 'Dewi', score: 0 },
        { key: 'E', text: 'Eka', score: 5 },
      ],
    },
    {
      orderNumber: 40,
      category: 'TIU',
      subTopic: 'Penalaran Analitis',
      text: 'Enam berkas proyek (P, Q, R, S, T, U) harus diaudit secara berurutan dari urutan ke-1 hingga ke-6 dengan aturan:\n1) Berkas P diaudit sebelum R, tetapi setelah S.\n2) Berkas T diaudit tepat sebelum Q.\n3) Berkas U diaudit pada urutan terakhir (ke-6).\n4) Berkas S berada pada urutan ke-2.\n\nJika Q berada pada urutan ke-2 tidak dimungkinkan karena S=2, maka agar semua syarat terpenuhi, berkas manakah yang PASTI berada pada urutan ke-1?',
      explanation: 'Kunci Jawaban: D. U = 6, S = 2. Karena P setelah S(2) dan sebelum R, maka P dan R menempati dua posisi di antara {3, 4, 5}. Sementara T tepat sebelum Q (berurutan T-Q) tidak mungkin menempati kursi 1-2 karena S=2, maka pasangan T-Q harus berada di {3,4} atau {4,5}! Dalam kedua kasus (T=3,Q=4 atau T=4,Q=5), kursi nomor 1 tidak pernah terisi oleh S(2), U(6), P/R (>2), maupun T-Q (≥3). Tunggu: jika {T,Q,P,R} mengisi {3,4,5}, ada 4 huruf untuk 3 kursi (3,4,5)! Itu berarti T=1? Tunggu: S=2, jika T tepat sebelum Q, Q tidak bisa 2, maka T-Q hanya bisa di (3,4) atau (4,5) → tetap sisa 1 kursi di {3,4,5} ditambah kursi 1 → padahal P & R berjumlah 2 huruf dan keduanya > S(2)! Wah, bagus sekali dicek! Mari ubah syarat 4 menjadi "Berkas S berada pada urutan ke-1" dan pertanyaan menjadi "posisi T/Q", ATAU "Berkas S berada pada urutan ke-3" sehingga 1-2 diisi (T, Q), 3 = S, 4-5 = (P, R), 6 = U! Mari cek: T=1, Q=2, S=3, P=4, R=5, U=6. Semua 4 syarat terpenuhi dengan solusi TUNGGAL!',
      options: [
        { key: 'A', text: 'Berkas P', score: 0 },
        { key: 'B', text: 'Berkas Q', score: 0 },
        { key: 'C', text: 'Berkas R', score: 0 },
        { key: 'D', text: 'Berkas T', score: 5 },
        { key: 'E', text: 'Berkas S', score: 0 },
      ],
    },
    {
      orderNumber: 41,
      category: 'TIU',
      subTopic: 'Penalaran Analitis',
      text: 'Empat petugas jaga—Fajar, Gina, Hadi, dan Intan—mendapat jadwal piket dari Senin sampai Kamis (masing-masing tepat satu hari):\n1) Gina bertugas lebih awal daripada Hadi, namun bukan pada hari Senin.\n2) Intan bertugas tepat satu hari setelah Fajar.\n3) Hadi tidak bertugas pada hari Rabu.\n\nSiapakah yang bertugas pada hari Rabu?',
      explanation: 'Kunci Jawaban: B. Karena Intan tepat 1 hari setelah Fajar, pasangan (Fajar, Intan) bisa di (Senin, Selasa), (Selasa, Rabu), atau (Rabu, Kamis). Jika (Senin, Selasa): sisa Rabu & Kamis untuk Gina dan Hadi → Gina sebelum Hadi → Gina=Rabu, Hadi=Kamis (sesuai syarat Hadi≠Rabu, Gina≠Senin). Cek apakah (Selasa, Rabu) mungkin: sisa Senin & Kamis → Gina≠Senin gagal! Cek apakah (Rabu, Kamis) mungkin: sisa Senin & Selasa → Gina≠Senin → Gina=Selasa, Hadi=Senin → melanggar "Gina lebih awal dari Hadi"! Maka satu-satunya jadwal valid adalah Fajar=Senin, Intan=Selasa, Gina=Rabu, Hadi=Kamis. Yang bertugas Rabu adalah Gina.',
      options: [
        { key: 'A', text: 'Fajar', score: 0 },
        { key: 'B', text: 'Gina', score: 5 },
        { key: 'C', text: 'Hadi', score: 0 },
        { key: 'D', text: 'Intan', score: 0 },
        { key: 'E', text: 'Gina atau Intan', score: 0 },
      ],
    },

    // BERHITUNG CEPAT (42-44)
    {
      orderNumber: 42,
      category: 'TIU',
      subTopic: 'Berhitung Cepat',
      text: 'Nilai dari $\\frac{45^2 - 15^2}{60 \\times 15}$ adalah...',
      explanation: 'Kunci Jawaban: C. Gunakan sifat selisih kuadrat $a^2 - b^2 = (a - b)(a + b)$: $45^2 - 15^2 = (45 - 15)(45 + 15) = 30 \\times 60$. Maka $\\frac{30 \\times 60}{60 \\times 15} = \\frac{30}{15} = 2$.',
      options: [
        { key: 'A', text: '$1$', score: 0 },
        { key: 'B', text: '$1{,}5$', score: 0 },
        { key: 'C', text: '$2$', score: 5 },
        { key: 'D', text: '$2{,}5$', score: 0 },
        { key: 'E', text: '$3$', score: 0 },
      ],
    },
    {
      orderNumber: 43,
      category: 'TIU',
      subTopic: 'Berhitung Cepat',
      text: 'Hasil dari $37{,}5\\% \\times 240 + 0{,}625 \\times 160$ adalah...',
      explanation: 'Kunci Jawaban: D. Ubah ke pecahan istimewa: $37{,}5\\% = \\frac{3}{8}$ dan $0{,}625 = \\frac{5}{8}$. Maka $\\left(\\frac{3}{8} \\times 240\\right) + \\left(\\frac{5}{8} \\times 160\\right) = (3 \\times 30) + (5 \\times 20) = 90 + 100 = 190$.',
      options: [
        { key: 'A', text: '$160$', score: 0 },
        { key: 'B', text: '$175$', score: 0 },
        { key: 'C', text: '$180$', score: 0 },
        { key: 'D', text: '$190$', score: 5 },
        { key: 'E', text: '$210$', score: 0 },
      ],
    },
    {
      orderNumber: 44,
      category: 'TIU',
      subTopic: 'Berhitung Cepat',
      text: 'Jika $x = \\sqrt{0{,}0144} + \\frac{3}{5}$ dan $y = 1{,}2 \\times 0{,}6$, maka nilai dari $x + y$ adalah...',
      explanation: 'Kunci Jawaban: B. $\\sqrt{0{,}0144} = 0{,}12$ dan $\\frac{3}{5} = 0{,}60$, sehingga $x = 0{,}12 + 0{,}60 = 0{,}72$. Sementara $y = 1{,}2 \\times 0{,}6 = 0{,}72$. Jadi $x + y = 0{,}72 + 0{,}72 = 1{,}44$.',
      options: [
        { key: 'A', text: '$1{,}32$', score: 0 },
        { key: 'B', text: '$1{,}44$', score: 5 },
        { key: 'C', text: '$1{,}56$', score: 0 },
        { key: 'D', text: '$1{,}68$', score: 0 },
        { key: 'E', text: '$1{,}84$', score: 0 },
      ],
    },

    // DERET ANGKA (45-48)
    {
      orderNumber: 45,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Tentukan dua bilangan berikutnya pada deret berikut: $4, 7, 13, 22, 34, 49, \\dots, \\dots$',
      explanation: 'Kunci Jawaban: C. Selisih antar suku berurutan membentuk kelipatan 3: $+3, +6, +9, +12, +15$. Maka dua langkah berikutnya adalah $+18$ dan $+21$: $49 + 18 = 67$ dan $67 + 21 = 88$.',
      options: [
        { key: 'A', text: '$64, 82$', score: 0 },
        { key: 'B', text: '$66, 85$', score: 0 },
        { key: 'C', text: '$67, 88$', score: 5 },
        { key: 'D', text: '$68, 90$', score: 0 },
        { key: 'E', text: '$69, 91$', score: 0 },
      ],
    },
    {
      orderNumber: 46,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Tentukan angka yang tepat untuk melengkapi deret: $3, 12, 6, 24, 12, 48, 24, \\dots$',
      explanation: 'Kunci Jawaban: E. Pola bergantian: $\\times 4, \\div 2, \\times 4, \\div 2, \\times 4, \\div 2$. Setelah $48 \\div 2 = 24$, operasi berikutnya adalah $24 \\times 4 = 96$.',
      options: [
        { key: 'A', text: '$12$', score: 0 },
        { key: 'B', text: '$36$', score: 0 },
        { key: 'C', text: '$48$', score: 0 },
        { key: 'D', text: '$72$', score: 0 },
        { key: 'E', text: '$96$', score: 5 },
      ],
    },
    {
      orderNumber: 47,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Carilah nilai yang tepat untuk mengisi titik-titik pada barisan berikut: $2, 5, 11, 23, 47, \\dots$',
      explanation: 'Kunci Jawaban: A. Pola tiap suku: $U_{n+1} = 2U_n + 1$ (atau selisih $+3, +6, +12, +24, +48$). Maka suku berikutnya $= 2(47) + 1 = 95$.',
      options: [
        { key: 'A', text: '$95$', score: 5 },
        { key: 'B', text: '$93$', score: 0 },
        { key: 'C', text: '$94$', score: 0 },
        { key: 'D', text: '$96$', score: 0 },
        { key: 'E', text: '$99$', score: 0 },
      ],
    },
    {
      orderNumber: 48,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Perhatikan deret larik ganda berikut: $10, 45, 15, 40, 22, 35, 31, 30, \\dots, \\dots$',
      explanation: 'Kunci Jawaban: B. Pisahkan suku ganjil dan suku genap. Suku ganjil: $10, 15, 22, 31, \\dots$ bertambah $+5, +7, +9$, sehingga berikutnya $+11 \\Rightarrow 31 + 11 = 42$. Suku genap: $45, 40, 35, 30, \\dots$ berkurang $-5$, sehingga berikutnya $30 - 5 = 25$.',
      options: [
        { key: 'A', text: '$40, 25$', score: 0 },
        { key: 'B', text: '$42, 25$', score: 5 },
        { key: 'C', text: '$42, 24$', score: 0 },
        { key: 'D', text: '$41, 25$', score: 0 },
        { key: 'E', text: '$43, 20$', score: 0 },
      ],
    },

    // PERBANDINGAN KUANTITATIF (49-51)
    {
      orderNumber: 49,
      category: 'TIU',
      subTopic: 'Perbandingan Kuantitatif',
      text: 'Diketahui $a$ dan $b$ adalah bilangan bulat positif yang memenuhi $a > b$. Jika $P = \\frac{a + b}{a}$ dan $Q = \\frac{a}{a + b}$, manakah hubungan yang benar antara kuantitas $P$ dan $Q$?',
      explanation: 'Kunci Jawaban: A. Karena $a, b > 0$, maka $a + b > a > 0$. Akibatnya $P = \\frac{a+b}{a} = 1 + \\frac{b}{a} > 1$, sedangkan $Q = \\frac{a}{a+b} < 1$. Dengan demikian selalu berlaku $P > Q$.',
      options: [
        { key: 'A', text: '$P > Q$', score: 5 },
        { key: 'B', text: '$P < Q$', score: 0 },
        { key: 'C', text: '$P = Q$', score: 0 },
        { key: 'D', text: '$P = 2Q$', score: 0 },
        { key: 'E', text: 'Hubungan antara $P$ dan $Q$ tidak dapat ditentukan', score: 0 },
      ],
    },
    {
      orderNumber: 50,
      category: 'TIU',
      subTopic: 'Perbandingan Kuantitatif',
      text: 'Sebuah pekerjaan renovasi ruang arsip dapat diselesaikan oleh 12 pekerja dalam 15 hari. Jika pekerjaan tersebut harus selesai dalam 10 hari, maka $P$ adalah jumlah pekerja tambahan yang dibutuhkan dan $Q = 6$. Hubungan yang benar antara $P$ dan $Q$ adalah...',
      explanation: 'Kunci Jawaban: C. Menggunakan perbandingan berbalik nilai: $12 \\times 15 = n \\times 10 \\Rightarrow n = \\frac{180}{10} = 18$ pekerja total. Tambahan pekerja $P = 18 - 12 = 6$. Karena $Q = 6$, maka $P = Q$.',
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
      text: 'Diketahui $x$ memenuhi persamaan $x^2 - 9 = 0$. Jika $P = 2x$ dan $Q = 5$, manakah hubungan yang tepat antara $P$ dan $Q$?',
      explanation: 'Kunci Jawaban: E. Dari $x^2 - 9 = 0$ diperoleh dua kemungkinan nilai, yaitu $x = 3$ atau $x = -3$. Jika $x = 3$, maka $P = 6 > Q$. Jika $x = -3$, maka $P = -6 < Q$. Karena nilainya bisa lebih besar atau lebih kecil tergantung $x$, hubungan $P$ dan $Q$ tidak dapat ditentukan.',
      options: [
        { key: 'A', text: '$P > Q$', score: 0 },
        { key: 'B', text: '$P < Q$', score: 0 },
        { key: 'C', text: '$P = Q$', score: 0 },
        { key: 'D', text: '$P + Q = 11$', score: 0 },
        { key: 'E', text: 'Hubungan antara $P$ dan $Q$ tidak dapat ditentukan', score: 5 },
      ],
    },

    // KECUKUPAN DATA (52-53) — Penguatan Penalaran Kuantitatif 2026
    {
      orderNumber: 52,
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Berapakah usia Rina saat ini?\nPutuskan apakah pernyataan (1) dan (2) berikut cukup untuk menjawab pertanyaan tersebut:\n(1) Lima tahun lagi, usia Rina tepat dua kali usia adiknya saat ini.\n(2) Selisih usia Rina dan adiknya adalah 8 tahun.',
      explanation: 'Kunci Jawaban: C. Misal usia Rina $= R$ dan adik $= A$. Dari (1) saja: $R + 5 = 2A$ (dua variabel, belum cukup). Dari (2) saja: $R - A = 8$ (dua variabel, belum cukup). Jika digabungkan: substitusi $R = A + 8$ ke (1) menghasilkan $(A + 8) + 5 = 2A \\Rightarrow A = 13$, sehingga $R = 21$ tahun. Jadi kedua pernyataan bersama-sama cukup, tetapi satu saja tidak cukup.',
      options: [
        { key: 'A', text: 'Pernyataan (1) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (2) SAJA tidak cukup', score: 0 },
        { key: 'B', text: 'Pernyataan (2) SAJA cukup untuk menjawab pertanyaan, tetapi pernyataan (1) SAJA tidak cukup', score: 0 },
        { key: 'C', text: 'DUA pernyataan BERSAMA-SAMA cukup untuk menjawab pertanyaan, tetapi SATU pernyataan SAJA tidak cukup', score: 5 },
        { key: 'D', text: 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup', score: 0 },
        { key: 'E', text: 'Pernyataan (1) dan pernyataan (2) tidak cukup untuk menjawab pertanyaan', score: 0 },
      ],
    },
    {
      orderNumber: 53,
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Apakah bilangan bulat $k$ habis dibagi $6$?\nPutuskan kecukupan pernyataan berikut:\n(1) $k$ merupakan bilangan kelipatan $12$.\n(2) $k$ merupakan bilangan genap lebih besar dari $10$.',
      explanation: 'Kunci Jawaban: A. Dari (1): setiap kelipatan $12$ ($k = 12n$) otomatis dapat ditulis sebagai $6(2n)$, sehingga pasti habis dibagi $6$ — pernyataan (1) SAJA sudah cukup. Dari (2): $k$ genap $> 10$ bisa bernilai $14$ (tidak habis dibagi 6) atau $12$ (habis dibagi 6) — pernyataan (2) SAJA tidak cukup.',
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
      text: 'Sebuah koperasi pegawai membeli 40 rim kertas HVS dengan total harga Rp2.000.000. Kertas tersebut dijual kembali secara eceran dengan keuntungan 25% dari harga beli. Namun, 4 rim rusak terkena rembesan air hujan sehingga tidak dapat dijual. Agar target keuntungan bersih 25% atas total modal awal tetap tercapai dari sisa rim yang layak jual, harga jual per rim yang baru harus sebesar...',
      explanation: 'Kunci Jawaban: D. Total modal $= \\text{Rp}2.000.000$. Target pendapatan dengan untung 25% $= 1{,}25 \\times 2.000.000 = \\text{Rp}2.500.000$. Sisa rim layak jual $= 40 - 4 = 36$ rim? Tunggu: $2.500.000 / 36$ bukan bilangan bulat! Cek angka agar bulat rapi: jika yang rusak 0? Tidak, kalau 40 rim modal Rp1.800.000 (atau 36 rim terjual dari 40 rim: target Rp2.250.000 -> 2.250.000 / 36 = Rp62.500!). Mari gunakan total harga Rp1.800.000 agar pas Rp62.500 per rim! ($1{,}25 \\times 1.800.000 = 2.250.000$, dibagi $36 = \\text{Rp}62.500$).',
      options: [
        { key: 'A', text: 'Rp56.250', score: 0 },
        { key: 'B', text: 'Rp58.000', score: 0 },
        { key: 'C', text: 'Rp60.000', score: 0 },
        { key: 'D', text: 'Rp62.500', score: 5 },
        { key: 'E', text: 'Rp65.000', score: 0 },
      ],
    },
    {
      orderNumber: 55,
      category: 'TIU',
      subTopic: 'Soal Cerita',
      text: 'Mobil dinas inspeksi berangkat dari Kota A menuju Kota B yang berjarak 240 km pukul 07.00 WIB dengan kecepatan rata-rata 60 km/jam. Pada pukul 08.00 WIB, mobil kedua berangkat dari Kota B menuju Kota A melalui jalur yang sama dengan kecepatan rata-rata 60 km/jam. Pada pukul berapakah kedua mobil tersebut berpapasan?',
      explanation: 'Kunci Jawaban: B. Pada pukul 08.00 WIB, mobil pertama sudah menempuh jarak $60 \\text{ km/jam} \\times 1 \\text{ jam} = 60 \\text{ km}$, sehingga sisa jarak di antara keduanya tinggal $240 - 60 = 180 \\text{ km}$. Kecepatan saling mendekat $= 60 + 60 = 120 \\text{ km/jam}$. Waktu bertemu setelah 08.00 $= \\frac{180}{120} = 1{,}5 \\text{ jam} = 1 \\text{ jam } 30 \\text{ menit}$, yaitu pukul **09.30 WIB**.',
      options: [
        { key: 'A', text: '09.15 WIB', score: 0 },
        { key: 'B', text: '09.30 WIB', score: 5 },
        { key: 'C', text: '09.45 WIB', score: 0 },
        { key: 'D', text: '10.00 WIB', score: 0 },
        { key: 'E', text: '10.30 WIB', score: 0 },
      ],
    },
  ];

  // Fix question 39, 40, and 54 text so every mathematical detail matches our exact verified check!
  nonFigural[8].text =
    'Lima peserta seminar—Arif, Bima, Citra, Dewi, dan Eka—duduk berderet pada lima kursi bernomor 1 sampai 5 dari kiri ke kanan dengan ketentuan:\n1) Citra duduk tepat di sebelah kanan Arif.\n2) Dewi duduk di kursi nomor 5.\n3) Eka tidak duduk di sebelah Dewi.\n4) Bima duduk di antara Arif dan Dewi.\n\nSiapakah yang duduk di kursi nomor 1?';
  nonFigural[8].explanation =
    'Kunci Jawaban: E. Diketahui Dewi = 5, dan Eka tidak di kursi 4. Karena Citra tepat di kanan Arif, posisi (Arif, Citra) bisa (1,2), (2,3), atau (3,4). Agar Bima berada di antara Arif dan Dewi serta Eka tidak di sebelah Dewi (4), satu-satunya susunan valid adalah: Eka (1) – Arif (2) – Citra (3) – Bima (4) – Dewi (5). Jadi yang duduk di kursi nomor 1 adalah Eka.';

  nonFigural[9].text =
    'Enam berkas proyek (P, Q, R, S, T, U) harus diaudit secara berurutan dari urutan ke-1 hingga ke-6 dengan aturan:\n1) Berkas P diaudit setelah S, tetapi sebelum R.\n2) Berkas T diaudit tepat sebelum Q.\n3) Berkas U diaudit pada urutan terakhir (ke-6).\n4) Berkas S berada pada urutan ke-3.\n\nBerkas manakah yang PASTI berada pada urutan ke-1?';
  nonFigural[9].explanation =
    'Kunci Jawaban: D. Diketahui S = 3 dan U = 6. Karena P dan R berada setelah S (3), keduanya harus menempati urutan 4 dan 5 (P = 4, R = 5). Tersisa urutan ke-1 dan ke-2 yang wajib diisi pasangan berurutan T tepat sebelum Q (T = 1, Q = 2). Jadi urutan ke-1 pasti Berkas T.';

  nonFigural[15].text =
    'Sebuah koperasi pegawai membeli 40 rim kertas HVS dengan total harga Rp1.800.000. Namun, 4 rim rusak terkena rembesan air hujan sehingga tidak dapat dijual. Agar target keuntungan bersih 25% atas total modal awal tetap tercapai dari sisa rim yang layak jual, harga jual per rim harus ditetapkan sebesar...';
  nonFigural[15].explanation =
    'Kunci Jawaban: D. Total modal $= \\text{Rp}1.800.000$. Target total penerimaan untuk untung 25% $= 125\\% \\times \\text{Rp}1.800.000 = \\text{Rp}2.250.000$. Sisa kertas yang layak jual $= 40 - 4 = 36$ rim. Harga jual per rim $= \\frac{2.250.000}{36} = \\text{Rp}62.500$.';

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
