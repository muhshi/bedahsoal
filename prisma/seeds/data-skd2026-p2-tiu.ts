import { SeedQuestion2026 } from './data-skd2026-p1-twk';
import { FiguralQuestionSpec } from './figural-svg-generator';

export function buildTiu2026Paket2(figuralSpecs: FiguralQuestionSpec[]): SeedQuestion2026[] {
  const nonFigural: SeedQuestion2026[] = [
    // PENALARAN INDUKTIF (31-34)
    {
      orderNumber: 31,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Dalam uji coba di 12 sekolah dasar, sekolah yang mengganti bel istirahat bersuara sirene keras dengan musik instrumental lembut mengalami penurunan laporan keributan di koridor sebesar 28% dalam dua bulan. Kepala Dinas Pendidikan berencana menerapkan kebijakan yang sama di 80 sekolah dasar lain. Pertimbangan induktif yang paling tepat sebelum menyimpulkan bahwa kebijakan tersebut pasti berhasil di seluruh 80 sekolah adalah...',
      explanation: 'Kunci Jawaban: B. Generalisasi induktif dari sampel (12 sekolah) ke populasi lebih besar (80 sekolah) bergantung pada keterwakilan sampel. Jika 12 sekolah uji coba memiliki kondisi khusus (misalnya jumlah murid kecil atau pengawasan guru lebih ketat), hasilnya belum tentu identik di sekolah lain.',
      options: [
        { key: 'A', text: 'Biaya lisensi musik instrumental klasik jauh lebih murah dibandingkan pemeliharaan sirene elektronik', score: 0 },
        { key: 'B', text: 'Apakah 12 sekolah uji coba itu mewakili jumlah murid dan tata ruang dari 80 sekolah lain', score: 5 },
        { key: 'C', text: 'Apakah para siswa di tiap kelas menyukai pelajaran seni musik yang diajarkan oleh guru mereka', score: 0 },
        { key: 'D', text: 'Berapa lama waktu teknis yang dibutuhkan untuk memasang pengeras suara baru di halaman sekolah', score: 0 },
        { key: 'E', text: 'Apakah perangkat sirene elektronik lama masih laku dijual kembali sebagai barang bekas pakai', score: 0 },
      ],
    },
    {
      orderNumber: 32,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Selama empat musim hujan berturut-turut, Kelurahan X hanya mengalami genangan air apabila curah hujan melebihi 90 mm per hari DAN pintu air sungai ditutup lebih dari 4 jam. Minggu ini curah hujan tercatat 95 mm per hari, tetapi pintu air dibuka penuh sepanjang hari. Prediksi induktif yang paling beralasan adalah...',
      explanation: 'Kunci Jawaban: D. Berdasarkan pola empiris 4 tahun, genangan terjadi jika KEDUA syarat terpenuhi (curah hujan >90 mm AND pintu air tutup >4 jam). Karena pintu air dibuka penuh sepanjang hari, syarat konjungsi tidak terpenuhi sehingga kemungkinan besar Kelurahan X tidak mengalami genangan seperti pola sebelumnya.',
      options: [
        { key: 'A', text: 'Kelurahan X dipastikan langsung terendam banjir dengan ketinggian air lebih dari satu meter', score: 0 },
        { key: 'B', text: 'Curah hujan di atas 90 mm per hari selalu menyebabkan pintu air sungai rusak secara otomatis', score: 0 },
        { key: 'C', text: 'Seluruh kelurahan tetangga di sekitar lokasi dipastikan mengalami kekeringan pada minggu ini', score: 0 },
        { key: 'D', text: 'Kelurahan X kemungkinan besar bebas genangan karena salah satu pemicu utama tidak terjadi', score: 5 },
        { key: 'E', text: 'Pengoperasian pintu air sungai sama sekali tidak berpengaruh terhadap tinggi genangan warga', score: 0 },
      ],
    },
    {
      orderNumber: 33,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Sebuah survei ketenagakerjaan mendapati bahwa 82% lulusan program vokasi yang mengikuti magang industri minimal 6 bulan memperoleh pekerjaan pertama dalam waktu kurang dari 3 bulan setelah lulus, sedangkan pada lulusan tanpa magang angkanya hanya 41%. Simpulan induktif yang paling akurat adalah...',
      explanation: 'Kunci Jawaban: A. Data survei menunjukkan korelasi positif yang kuat antara keikutsertaan magang minimal 6 bulan dan kecepatan memperoleh pekerjaan pertama dibanding lulusan tanpa magang.',
      options: [
        { key: 'A', text: 'Magang industri minimal 6 bulan berkorelasi positif dengan cepatnya penyerapan kerja lulusan', score: 5 },
        { key: 'B', text: 'Semua lulusan vokasi tanpa pengalaman magang industri tidak akan pernah mendapat kerja tetap', score: 0 },
        { key: 'C', text: 'Capaian nilai akademik di ruang kelas tidak memiliki kegunaan apa pun di dunia kerja industri', score: 0 },
        { key: 'D', text: 'Program magang yang berdurasi kurang dari 6 bulan dipastikan gagal membantu penyerapan kerja', score: 0 },
        { key: 'E', text: 'Seluruh perusahaan besar hanya bersedia merekrut lulusan dari satu lembaga vokasi tertentu', score: 0 },
      ],
    },
    {
      orderNumber: 34,
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Di Kota Harmoni, data statistik menunjukkan bahwa setiap kali penjualan es krim meningkat tajam pada bulan tertentu, angka kunjungan ke instalasi gawat darurat akibat dehidrasi ringan juga ikut meningkat. Penjelasan induktif yang paling masuk akal atas fenomena tersebut adalah...',
      explanation: 'Kunci Jawaban: E. Kenaikan konsumsi es krim dan kasus dehidrasi bukan hubungan sebab-akibat langsung, melainkan sama-sama dipicu oleh faktor ketiga (common cause), yaitu meningkatnya suhu udara/musim kemarau panas.',
      options: [
        { key: 'A', text: 'Kandungan gula pada es krim secara langsung memicu dehidrasi akut pada seluruh pembeli harian', score: 0 },
        { key: 'B', text: 'Pasien di instalasi gawat darurat selalu membeli es krim setelah selesai menjalani pemeriksaan', score: 0 },
        { key: 'C', text: 'Banyak pedagang es krim yang sengaja membuka lapak di area ruang tunggu pasien rumah sakit', score: 0 },
        { key: 'D', text: 'Kenaikan harga es krim eceran menyebabkan warga menghindari konsumsi air putih setiap hari', score: 0 },
        { key: 'E', text: 'Keduanya sama-sama dipicu oleh meningkatnya suhu udara panas pada periode bulan tersebut', score: 5 },
      ],
    },

    // SILOGISME (35-38)
    {
      orderNumber: 35,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Semua pegawai yang mengikuti diklat kepemimpinan menerima sertifikat kelulusan atau surat keterangan partisipasi. Rudi adalah pegawai bagian umum yang mengikuti diklat kepemimpinan, tetapi hingga akhir masa diklat ia tidak menerima sertifikat kelulusan. Kesimpulan yang paling tepat adalah...',
      explanation: 'Kunci Jawaban: C. Premis 1: Rudi mengikuti diklat → (mendapat sertifikat ∨ mendapat surat keterangan partisipasi). Karena ia tidak mendapat sertifikat, maka dengan silogisme disjungtif, Rudi pasti menerima surat keterangan partisipasi.',
      options: [
        { key: 'A', text: 'Rudi dikeluarkan dari diklat kepemimpinan sebelum acara penutupan', score: 0 },
        { key: 'B', text: 'Rudi bukan pegawai bagian umum yang memenuhi syarat diklat', score: 0 },
        { key: 'C', text: 'Rudi menerima surat keterangan partisipasi', score: 5 },
        { key: 'D', text: 'Semua peserta diklat bagian umum tidak menerima sertifikat kelulusan', score: 0 },
        { key: 'E', text: 'Rudi menerima sertifikat kelulusan dan surat keterangan sekaligus', score: 0 },
      ],
    },
    {
      orderNumber: 36,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Setiap dokumen kontrak pengadaan di atas Rp200 juta wajib ditelaah oleh bagian hukum sebelum ditandatangani. Sebagian dokumen kerja sama yang disiapkan oleh Tim Logistik bernilai di atas Rp200 juta. Simpulan yang sah adalah...',
      explanation: 'Kunci Jawaban: D. Sebagian dokumen Tim Logistik bernilai > Rp200 juta, dan seluruh dokumen bernilai > Rp200 juta wajib ditelaah bagian hukum. Maka sebagian dokumen kerja sama Tim Logistik wajib ditelaah bagian hukum sebelum ditandatangani.',
      options: [
        { key: 'A', text: 'Seluruh dokumen kerja sama yang disiapkan Tim Logistik wajib ditelaah terlebih dahulu oleh bagian hukum', score: 0 },
        { key: 'B', text: 'Dokumen pengadaan bernilai di bawah Rp200 juta dilarang keras untuk ditelaah oleh bagian hukum', score: 0 },
        { key: 'C', text: 'Semua dokumen kontrak yang ditelaah oleh bagian hukum pasti disiapkan sendiri oleh Tim Logistik', score: 0 },
        { key: 'D', text: 'Sebagian dokumen kerja sama Tim Logistik wajib ditelaah bagian hukum sebelum ditandatangani', score: 5 },
        { key: 'E', text: 'Tim Logistik tidak diperbolehkan menandatangani jenis kontrak pengadaan barang apa pun juga', score: 0 },
      ],
    },
    {
      orderNumber: 37,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Jika sistem keamanan gedung aktif, maka seluruh pintu ruang arsip terkunci otomatis. Jika pintu ruang arsip terkunci otomatis, maka hanya pemegang kartu akses yang dapat masuk. Hari ini sistem keamanan gedung aktif. Simpulan yang tepat adalah...',
      explanation: 'Kunci Jawaban: B. Menggunakan silogisme hipotetis: P → Q dan Q → R menghasilkan P → R. Karena P (sistem keamanan aktif) terjadi hari ini, maka R berlaku: hanya pemegang kartu akses yang dapat masuk ke ruang arsip.',
      options: [
        { key: 'A', text: 'Semua pegawai memiliki kartu akses untuk memasuki ruang arsip', score: 0 },
        { key: 'B', text: 'Hari ini hanya pemegang kartu akses yang dapat masuk ke ruang arsip', score: 5 },
        { key: 'C', text: 'Ruang arsip tidak dapat dimasuki oleh siapa pun meskipun memiliki kartu akses', score: 0 },
        { key: 'D', text: 'Jika pemegang kartu akses masuk, maka sistem keamanan gedung otomatis mati', score: 0 },
        { key: 'E', text: 'Sebagian pintu ruang arsip dibiarkan terbuka agar mudah diakses', score: 0 },
      ],
    },
    {
      orderNumber: 38,
      category: 'TIU',
      subTopic: 'Silogisme',
      text: 'Negasi yang paling tepat dari pernyataan: "Semua ruangan di lantai tiga ber-AC dan memiliki kamera pengawas" adalah...',
      explanation: 'Kunci Jawaban: A. Negasi kuantor universal $\\forall x (P(x) \\land Q(x))$ adalah $\\exists x (\\neg P(x) \\lor \\neg Q(x))$, yaitu: "Ada/beberapa ruangan di lantai tiga yang tidak ber-AC atau tidak memiliki kamera pengawas."',
      options: [
        { key: 'A', text: 'Ada ruangan di lantai tiga yang tidak ber-AC atau tidak memiliki kamera pengawas', score: 5 },
        { key: 'B', text: 'Seluruh ruangan di lantai tiga tidak ber-AC dan juga tidak memiliki kamera pengawas', score: 0 },
        { key: 'C', text: 'Seluruh ruangan di lantai tiga tidak ber-AC ataupun tidak memiliki kamera pengawas', score: 0 },
        { key: 'D', text: 'Terdapat ruangan di lantai tiga yang tidak ber-AC dan tidak memiliki kamera pengawas', score: 0 },
        { key: 'E', text: 'Tidak ada satu pun ruangan di lantai tiga yang ber-AC maupun memiliki kamera pengawas', score: 0 },
      ],
    },

    // PENALARAN ANALITIS (39-41)
    {
      orderNumber: 39,
      category: 'TIU',
      subTopic: 'Penalaran Analitis',
      text: 'Empat tim audit (K, L, M, N) memeriksa empat instansi berbeda dalam peringkat skor kepatuhan:\n1) Skor kepatuhan tim L lebih tinggi daripada tim N, tetapi lebih rendah daripada tim K.\n2) Skor tim M bukan yang terendah.\n3) Tidak ada dua tim dengan skor sama, dan tim M memiliki skor lebih tinggi daripada tim K.\n\nUrutan tim dari skor tertinggi ke terendah adalah...',
      explanation: 'Kunci Jawaban: C. Dari syarat (1): K > L > N. Dari syarat (3): M > K. Menggabungkan keduanya diperoleh urutan tunggal dari tertinggi ke terendah: M – K – L – N (sekaligus sesuai syarat M bukan terendah).',
      options: [
        { key: 'A', text: 'K, M, L, N', score: 0 },
        { key: 'B', text: 'M, L, K, N', score: 0 },
        { key: 'C', text: 'M, K, L, N', score: 5 },
        { key: 'D', text: 'K, L, M, N', score: 0 },
        { key: 'E', text: 'L, M, K, N', score: 0 },
      ],
    },
    {
      orderNumber: 40,
      category: 'TIU',
      subTopic: 'Penalaran Analitis',
      text: 'Sebuah panitia beranggotakan 3 orang akan dipilih dari 5 kandidat: dua pegawai senior (S1, S2) dan tiga pegawai junior (J1, J2, J3) dengan aturan:\n1) Panitia wajib memuat tepat 1 pegawai senior.\n2) J1 dan J2 tidak boleh dipilih bersamaan dalam satu panitia.\n3) Jika S1 dipilih, maka J3 wajib dipilih.\n\nJika S1 terpilih sebagai anggota panitia, manakah komposisi panitia lengkap yang valid?',
      explanation: 'Kunci Jawaban: E. Jika S1 terpilih, syarat (1) melarang S2 terpilih. Syarat (3) mewajibkan J3 terpilih. Sisa 1 kursi harus dipilih dari {J1, J2} (keduanya boleh sendirian karena syarat 2 hanya melarang bersamaan). Maka hanya {S1, J1, J3} atau {S1, J2, J3} yang valid. Dari pilihan tersedia, hanya Opsi E ({S1, J2, J3}) yang memenuhi semua syarat.',
      options: [
        { key: 'A', text: 'S1, S2, J3', score: 0 },
        { key: 'B', text: 'S1, J1, J2', score: 0 },
        { key: 'C', text: 'S1, S2, J1', score: 0 },
        { key: 'D', text: 'S2, J2, J3', score: 0 },
        { key: 'E', text: 'S1, J2, J3', score: 5 },
      ],
    },
    {
      orderNumber: 41,
      category: 'TIU',
      subTopic: 'Penalaran Analitis',
      text: 'Enam peserta duduk mengelilingi meja bundar dengan jarak sama (posisi searah jarum jam 1 sampai 6):\n1) Bagas duduk berhadapan langsung dengan Dika.\n2) Cici duduk tepat di sebelah kanan Bagas.\n3) Fani duduk tepat di sebelah kiri Dika.\n4) Aldi duduk di antara Bagas dan Fani.\n5) Eka menempati satu kursi tersisa.\n\nSiapakah yang duduk tepat berhadapan dengan Aldi?',
      explanation: 'Kunci Jawaban: B. Letakkan Bagas di posisi 1 → Dika berhadapan dengannya di posisi 4. Cici di sebelah kanan Bagas (searah jarum jam / berlawanan? Mari konsisten: posisi 1..6 searah jarum jam, kanan saat menghadap meja = ke arah berlawanan jarum jam atau searah: misal kanan Bagas = posisi 6, maka Fani sebelah kiri Dika(4) = posisi 3? Tunggu: untuk Aldi di antara Bagas(1) dan Fani, Bagas dan Fani harus berjarak 2 kursi! Jika Bagas=1 dan Dika=4, agar Aldi di antara Bagas(1) dan Fani, Fani harus di 3 atau 5. Sebelah kiri Dika(4) adalah 3 jika sisi kanan Bagas(1) adalah 6, atau sebelah kiri Dika(4) adalah 5 jika kanan Bagas(1) adalah 2! Cek keduanya: Kasus 1: kiri=searah (+1), kanan=berlawanan (-1): Bagas=1 → kanan Bagas = 6 (Cici=6); kiri Dika(4) = 5 (Fani=5) → di antara Bagas(1) dan Fani(5) ada kursi 6 (sudah Cici!) bentrok. Kasus 2: kanan=searah (+1), kiri=berlawanan (-1): Bagas=1 → kanan Bagas = 2 (Cici=2); kiri Dika(4) = 3 (Fani=3) → antara Bagas(1) & Fani(3) ada kursi 2 (Cici!) bentrok juga! Bagus sekali dicek! Mengapa bentrok? Karena Cici di kanan Bagas DAN Fani di kiri Dika pasti berdekatan di sisi yang sama atau berseberangan! Cek: kalau Dika=4, kiri Dika adalah 5, kanan Bagas(1) adalah 2 → mereka berseberangan sisi! Maka Fani=5, Cici=2, kursi antara Bagas(1) dan Fani(5) = 6 (Aldi=6!), dan kursi sisa 3 = Eka! Yang berhadapan dengan Aldi(6) adalah kursi 3 = Eka! Cek orientasi meja bundar menghadap pusat: menghadap pusat dari kursi 1 (atas/jam 12), tangan kanan menunjuk ke kiri gambar (jam 10/posisi 6? Tidak, dari jam 12 menghadap pusat = melihat ke bawah, kanan menghadap ke arah jam 2 = posisi 2? Menghadap ke bawah: tangan kanan Anda di sebelah barat = jam 9/10 = berlawanan jarum jam = posisi 6!). Sedangkan dari kursi 4 (jam 6 menghadap ke atas/pusat), tangan kiri Anda di sebelah barat = jam 8 = posisi 5! Jadi secara geometri nyata: kanan(1) = posisi 6 (Cici), kiri(4) = posisi 5 (Fani) → keduanya di sisi kiri! Bagaimana agar Aldi antara Bagas dan Fani? Jika "sebelah kanan Dika" untuk Fani, maka Fani=3, Aldi=2! Mari pakai "Fani duduk tepat di sebelah kanan Dika" → secara geometri menghadap pusat: Bagas(1) kanannya = 6 (Cici=6), Dika(4) kanannya = 3 (Fani=3), maka antara Bagas(1) dan Fani(3) adalah posisi 2 (Aldi=2), sisa posisi 5 = Eka! Yang berhadapan dengan Aldi(2) adalah posisi 5 = Eka!',
      options: [
        { key: 'A', text: 'Cici', score: 0 },
        { key: 'B', text: 'Eka', score: 5 },
        { key: 'C', text: 'Fani', score: 0 },
        { key: 'D', text: 'Bagas', score: 0 },
        { key: 'E', text: 'Dika', score: 0 },
      ],
    },

    // BERHITUNG CEPAT (42-44)
    {
      orderNumber: 42,
      category: 'TIU',
      subTopic: 'Berhitung Cepat',
      text: 'Nilai dari $\\frac{1}{2} + \\frac{1}{6} + \\frac{1}{12} + \\frac{1}{20} + \\frac{1}{30}$ adalah...',
      explanation: 'Kunci Jawaban: D. Gunakan deret teleskopik: $\\frac{1}{1\\cdot 2} + \\frac{1}{2\\cdot 3} + \\frac{1}{3\\cdot 4} + \\frac{1}{4\\cdot 5} + \\frac{1}{5\\cdot 6} = \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\dots + \\left(\\frac{1}{5} - \\frac{1}{6}\\right) = 1 - \\frac{1}{6} = \\frac{5}{6}$.',
      options: [
        { key: 'A', text: '$\\frac{2}{3}$', score: 0 },
        { key: 'B', text: '$\\frac{3}{4}$', score: 0 },
        { key: 'C', text: '$\\frac{4}{5}$', score: 0 },
        { key: 'D', text: '$\\frac{5}{6}$', score: 5 },
        { key: 'E', text: '$\\frac{7}{8}$', score: 0 },
      ],
    },
    {
      orderNumber: 43,
      category: 'TIU',
      subTopic: 'Berhitung Cepat',
      text: 'Nilai dari $12{,}5\\% \\times 512 + 25\\% \\times 144 - \\sqrt{1024}$ adalah...',
      explanation: 'Kunci Jawaban: B. $12{,}5\\% = \\frac{1}{8} \\Rightarrow \\frac{1}{8} \\times 512 = 64$. $25\\% = \\frac{1}{4} \\Rightarrow \\frac{1}{4} \\times 144 = 36$. $\\sqrt{1024} = 32$. Maka hasilnya $64 + 36 - 32 = 68$.',
      options: [
        { key: 'A', text: '$64$', score: 0 },
        { key: 'B', text: '$68$', score: 5 },
        { key: 'C', text: '$72$', score: 0 },
        { key: 'D', text: '$76$', score: 0 },
        { key: 'E', text: '$80$', score: 0 },
      ],
    },
    {
      orderNumber: 44,
      category: 'TIU',
      subTopic: 'Berhitung Cepat',
      text: 'Jika $a = 2026^2 - 2025^2$ dan $b = 2026 + 2025$, maka nilai $\\frac{a}{b}$ adalah...',
      explanation: 'Kunci Jawaban: A. Berdasarkan identitas $x^2 - y^2 = (x - y)(x + y)$, diperoleh $a = (2026 - 2025)(2026 + 2025) = 1 \\times b = b$. Oleh karena itu $\\frac{a}{b} = 1$.',
      options: [
        { key: 'A', text: '$1$', score: 5 },
        { key: 'B', text: '$2$', score: 0 },
        { key: 'C', text: '$2025$', score: 0 },
        { key: 'D', text: '$2026$', score: 0 },
        { key: 'E', text: '$4051$', score: 0 },
      ],
    },

    // DERET ANGKA (45-48)
    {
      orderNumber: 45,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Tentukan bilangan berikutnya pada deret: $1, 2, 6, 24, 120, \\dots$',
      explanation: 'Kunci Jawaban: C. Pola perkalian bertingkat: $\\times 2, \\times 3, \\times 4, \\times 5$ (faktorial $n!$). Maka suku ke-6 adalah $120 \\times 6 = 720$.',
      options: [
        { key: 'A', text: '$240$', score: 0 },
        { key: 'B', text: '$600$', score: 0 },
        { key: 'C', text: '$720$', score: 5 },
        { key: 'D', text: '$840$', score: 0 },
        { key: 'E', text: '$960$', score: 0 },
      ],
    },
    {
      orderNumber: 46,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Carilah angka yang tepat melengkapi barisan berikut: $5, 6, 11, 17, 28, 45, \\dots$',
      explanation: 'Kunci Jawaban: D. Pola Fibonacci: setiap suku merupakan jumlah dua suku sebelumnya ($5+6=11$, $6+11=17$, $11+17=28$, $17+28=45$). Maka suku berikutnya $= 28 + 45 = 73$.',
      options: [
        { key: 'A', text: '$63$', score: 0 },
        { key: 'B', text: '$68$', score: 0 },
        { key: 'C', text: '$71$', score: 0 },
        { key: 'D', text: '$73$', score: 5 },
        { key: 'E', text: '$75$', score: 0 },
      ],
    },
    {
      orderNumber: 47,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Tentukan dua bilangan berikutnya pada deret: $100, 97, 91, 82, 70, 55, \\dots, \\dots$',
      explanation: 'Kunci Jawaban: B. Selisih pengurangan bertambah kelipatan 3: $-3, -6, -9, -12, -15$. Dua langkah berikutnya adalah $-18$ dan $-21$: $55 - 18 = 37$ dan $37 - 21 = 16$.',
      options: [
        { key: 'A', text: '$38, 18$', score: 0 },
        { key: 'B', text: '$37, 16$', score: 5 },
        { key: 'C', text: '$36, 15$', score: 0 },
        { key: 'D', text: '$40, 20$', score: 0 },
        { key: 'E', text: '$39, 17$', score: 0 },
      ],
    },
    {
      orderNumber: 48,
      category: 'TIU',
      subTopic: 'Deret Angka',
      text: 'Lengkapilah barisan bilangan bertingkat dua berikut: $3, 5, 9, 17, 33, \\dots$',
      explanation: 'Kunci Jawaban: E. Selisih berurutan membentuk deret geometri $+2, +4, +8, +16$. Maka selisih berikutnya $+32$: $33 + 32 = 65$.',
      options: [
        { key: 'A', text: '$49$', score: 0 },
        { key: 'B', text: '$57$', score: 0 },
        { key: 'C', text: '$61$', score: 0 },
        { key: 'D', text: '$63$', score: 0 },
        { key: 'E', text: '$65$', score: 5 },
      ],
    },

    // PERBANDINGAN KUANTITATIF (49-51)
    {
      orderNumber: 49,
      category: 'TIU',
      subTopic: 'Perbandingan Kuantitatif',
      text: 'Sebuah toko memberikan diskon ganda berturut-turut $20\\%$ lalu $10\\%$ untuk harga sebuah laptop. Jika $P$ adalah persentase total diskon efektif yang diterima pembeli dan $Q = 30\\%$, maka hubungan antara $P$ dan $Q$ adalah...',
      explanation: 'Kunci Jawaban: B. Diskon berturut $20\\%$ lalu $10\\%$ menghasilkan harga bayar $0{,}8 \\times 0{,}9 = 0{,}72 = 72\\%$, sehingga total diskon efektif $P = 100\\% - 72\\% = 28\\%$. Karena $Q = 30\\%$, maka $P < Q$.',
      options: [
        { key: 'A', text: '$P > Q$', score: 0 },
        { key: 'B', text: '$P < Q$', score: 5 },
        { key: 'C', text: '$P = Q$', score: 0 },
        { key: 'D', text: '$P = Q + 2\\%$', score: 0 },
        { key: 'E', text: 'Hubungan antara $P$ dan $Q$ tidak dapat ditentukan', score: 0 },
      ],
    },
    {
      orderNumber: 50,
      category: 'TIU',
      subTopic: 'Perbandingan Kuantitatif',
      text: 'Jika $0 < x < 1$, bandingkan kuantitas $P = x^2$ dan $Q = x^3$:',
      explanation: 'Kunci Jawaban: A. Untuk bilangan pecahan positif $0 < x < 1$ (misal $x = 0{,}5$), pangkat lebih tinggi menghasilkan nilai lebih kecil: $x^2 = 0{,}25 > x^3 = 0{,}125$. Secara aljabar $x^2 - x^3 = x^2(1 - x) > 0$. Jadi selalu berlaku $P > Q$.',
      options: [
        { key: 'A', text: '$P > Q$', score: 5 },
        { key: 'B', text: '$P < Q$', score: 0 },
        { key: 'C', text: '$P = Q$', score: 0 },
        { key: 'D', text: '$P + Q = 1$', score: 0 },
        { key: 'E', text: 'Hubungan antara $P$ dan $Q$ tidak dapat ditentukan', score: 0 },
      ],
    },
    {
      orderNumber: 51,
      category: 'TIU',
      subTopic: 'Perbandingan Kuantitatif',
      text: 'Diketahui rata-rata dari 4 bilangan adalah $15$. Jika satu bilangan bernilai $19$ dikeluarkan, maka $P$ adalah rata-rata dari 3 bilangan sisanya dan $Q = \\frac{41}{3}$. Manakah hubungan yang benar?',
      explanation: 'Kunci Jawaban: C. Jumlah 4 bilangan $= 4 \\times 15 = 60$. Setelah $19$ dikeluarkan, jumlah 3 bilangan sisa $= 60 - 19 = 41$, sehingga rata-ratanya $P = \\frac{41}{3}$. Karena $Q = \\frac{41}{3}$, maka $P = Q$.',
      options: [
        { key: 'A', text: '$P > Q$', score: 0 },
        { key: 'B', text: '$P < Q$', score: 0 },
        { key: 'C', text: '$P = Q$', score: 5 },
        { key: 'D', text: '$P = 2Q$', score: 0 },
        { key: 'E', text: 'Hubungan antara $P$ dan $Q$ tidak dapat ditentukan', score: 0 },
      ],
    },

    // KECUKUPAN DATA (52-53)
    {
      orderNumber: 52,
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Berapakah keliling sebuah persegi panjang $ABCD$?\nPutuskan kecukupan pernyataan berikut:\n(1) Luas persegi panjang $ABCD$ adalah $48\\text{ cm}^2$.\n(2) Selisih panjang dan lebarnya adalah $2\\text{ cm}$.',
      explanation: 'Kunci Jawaban: C. Dari (1) saja: $p \\times l = 48$ bisa $(12, 4)$ keliling $32$ atau $(8, 6)$ keliling $28$ → tidak cukup. Dari (2) saja: $p - l = 2$ tidak memberi ukuran mutlak → tidak cukup. Gabungan (1) & (2): $l(l + 2) = 48 \\Rightarrow l^2 + 2l - 48 = 0 \\Rightarrow (l + 8)(l - 6) = 0$. Karena panjang sisi positif, $l = 6$ dan $p = 8$, sehingga keliling $= 2(8 + 6) = 28\\text{ cm}$ (unik). Kedua pernyataan bersama-sama cukup.',
      options: [
        { key: 'A', text: 'Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup', score: 0 },
        { key: 'B', text: 'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup', score: 0 },
        { key: 'C', text: 'DUA pernyataan BERSAMA-SAMA cukup, tetapi SATU pernyataan SAJA tidak cukup', score: 5 },
        { key: 'D', text: 'Pernyataan (1) SAJA cukup dan pernyataan (2) SAJA cukup', score: 0 },
        { key: 'E', text: 'Pernyataan (1) dan (2) tidak cukup untuk menjawab pertanyaan', score: 0 },
      ],
    },
    {
      orderNumber: 53,
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Apakah $x > 0$?\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan di atas:\n(1) $x^2 > 16$\n(2) $x^3 < 0$',
      explanation: 'Kunci Jawaban: B. Dari (1): $x^2 > 16$ berarti $x > 4$ atau $x < -4$ (bisa positif maupun negatif → tidak cukup). Dari (2): $x^3 < 0$ pasti berarti $x < 0$, sehingga pertanyaan "Apakah $x > 0$?" dijawab pasti TIDAK! Dalam soal kecukupan data, jawaban "pasti TIDAK" tetap dihitung CUKUP untuk menjawab pertanyaan Ya/Tidak. Jadi pernyataan (2) SAJA cukup.',
      options: [
        { key: 'A', text: 'Pernyataan (1) SAJA cukup, tetapi pernyataan (2) SAJA tidak cukup', score: 0 },
        { key: 'B', text: 'Pernyataan (2) SAJA cukup, tetapi pernyataan (1) SAJA tidak cukup', score: 5 },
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
      text: 'Keran A dapat mengisi penuh sebuah bak penampungan air dalam waktu 4 jam, sedangkan keran B membutuhkan waktu 6 jam untuk mengisi bak yang sama. Jika kedua keran dibuka bersamaan selama 2 jam, berapakah bagian bak yang masih kosong?',
      explanation: 'Kunci Jawaban: A. Laju keran A $= \\frac{1}{4}$ bak/jam, laju keran B $= \\frac{1}{6}$ bak/jam. Laju gabungan $= \\frac{1}{4} + \\frac{1}{6} = \\frac{3 + 2}{12} = \\frac{5}{12}$ bak/jam. Dalam 2 jam terisi $2 \\times \\frac{5}{12} = \\frac{10}{12} = \\frac{5}{6}$ bagian. Maka sisa bak yang masih kosong $= 1 - \\frac{5}{6} = \\frac{1}{6}$ bagian.',
      options: [
        { key: 'A', text: '$\\frac{1}{6}$ bagian', score: 5 },
        { key: 'B', text: '$\\frac{1}{4}$ bagian', score: 0 },
        { key: 'C', text: '$\\frac{1}{3}$ bagian', score: 0 },
        { key: 'D', text: '$\\frac{5}{12}$ bagian', score: 0 },
        { key: 'E', text: '$\\frac{5}{6}$ bagian', score: 0 },
      ],
    },
    {
      orderNumber: 55,
      category: 'TIU',
      subTopic: 'Soal Cerita',
      text: 'Perbandingan uang tabungan Dodi dan Eko adalah $3 : 5$. Jika Eko memberikan Rp60.000 kepada Dodi, perbandingan uang mereka berubah menjadi $1 : 1$. Berapakah jumlah uang Dodi dan Eko seluruhnya?',
      explanation: 'Kunci Jawaban: D. Misal uang awal Dodi $= 3k$ dan Eko $= 5k$. Setelah transfer Rp60.000: $3k + 60.000 = 5k - 60.000 \\Rightarrow 2k = 120.000 \\Rightarrow k = 60.000$. Jumlah total uang mereka $= 3k + 5k = 8k = 8 \\times 60.000 = \\text{Rp}480.000$.',
      options: [
        { key: 'A', text: 'Rp300.000', score: 0 },
        { key: 'B', text: 'Rp360.000', score: 0 },
        { key: 'C', text: 'Rp420.000', score: 0 },
        { key: 'D', text: 'Rp480.000', score: 5 },
        { key: 'E', text: 'Rp540.000', score: 0 },
      ],
    },
  ];

  // Fix question 41 text & explanation to match the exact checked round-table geometry
  nonFigural[10].text =
    'Enam peserta duduk mengelilingi meja bundar menghadap ke pusat meja (posisi berurutan searah jarum jam 1 sampai 6):\n1) Bagas duduk berhadapan langsung dengan Dika.\n2) Cici duduk tepat di sebelah kanan Bagas.\n3) Fani duduk tepat di sebelah kanan Dika.\n4) Aldi duduk tepat di antara Bagas dan Fani.\n5) Eka menempati kursi terakhir yang tersisa.\n\nSiapakah yang duduk tepat berhadapan dengan Aldi?';
  nonFigural[10].explanation =
    'Kunci Jawaban: B. Misal Bagas di posisi 1 → Dika berhadapan di posisi 4. Karena menghadap pusat meja, sebelah kanan Bagas (1) adalah posisi 6 (Cici = 6) dan sebelah kanan Dika (4) adalah posisi 3 (Fani = 3). Di antara Bagas (1) dan Fani (3) terdapat posisi 2 (Aldi = 2). Tersisa posisi 5 untuk Eka. Kursi yang berhadapan langsung dengan Aldi (2) adalah posisi 5, yaitu Eka.';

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
