import { SeedQuestion } from './data-skd2-twk';

export const tkpQuestionsPaket2: SeedQuestion[] = [
  // ==========================================
  // PELAYANAN PUBLIK (Soal 66 - 73)
  // ==========================================
  {
    orderNumber: 66,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Anda bertugas di loket pelayanan kependudukan. Saat antrean warga sedang sangat padat di siang hari, seorang kakek penyandang disabilitas fisik dengan kursi roda tampak kesulitan mengambil nomor antrean dan kebingungan di pintu masuk. Sikap yang Anda ambil adalah...',
    explanation: `**Indikator: Pelayanan Publik & Kepedulian Kelompok Rentan (BerAKHLAK: Berorientasi Pelayanan)**

**Rubrik Penilaian:**
- **Skor 5 (E):** Meminta izin pemohon di depan sejenak, segera menghampiri sang kakek, dan mengambilkan nomor antrean prioritasnya agar langsung terlayani dengan nyaman.
- **Skor 4 (C):** Segera berkoordinasi cepat dengan petugas keamanan untuk mendampingi kakek tersebut menuju loket pelayanan prioritas.
- **Skor 3 (B):** Mengimbau petugas pengatur antrean dari balik loket agar membantu kakek mengambilkan nomor khusus disabilitas.
- **Skor 2 (A):** Menunggu kakek tersebut tiba di depan meja loket baru segera memprioritaskan pemeriksaan berkas permohonannya.
- **Skor 1 (D):** Tetap melayani antrean di loket sesuai urutan sistem agar pemohon lain tidak mengeluhkan penundaan proses.`,
    options: [
      { key: 'A', text: 'Menunggu kakek tiba di depan loket lalu segera memprioritaskan pemeriksaan berkasnya', score: 2 },
      { key: 'B', text: 'Mengimbau petugas pengatur antrean dari balik loket agar membantu kakek mengambilkan nomor khusus disabilitas', score: 3 },
      { key: 'C', text: 'Berkoordinasi cepat dengan petugas keamanan untuk mendampingi kakek tersebut menuju loket pelayanan prioritas', score: 4 },
      { key: 'D', text: 'Tetap melayani antrean di loket sesuai urutan sistem agar pemohon lain tidak mengeluhkan penundaan proses', score: 1 },
      { key: 'E', text: 'Meminta izin pemohon di depan sejenak, menghampiri kakek, dan mengambilkan nomor antrean prioritasnya', score: 5 },
    ],
  },
  {
    orderNumber: 67,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang warga meluapkan amarahnya di media sosial resmi dinas tempat Anda bertugas karena permohonan izin operasional usahanya belum terbit melampaui estimasi waktu SOP. Unggahan tersebut menjadi viral dan memicu komentar negatif warganet. Sebagai admin layanan dan ASN yang membidangi, respon Anda adalah...',
    explanation: `**Indikator: Pelayanan Publik Prima & Komunikasi Krisis (BerAKHLAK: Berorientasi Pelayanan, Akuntabel)**

**Rubrik Penilaian:**
- **Skor 5 (B):** Merespons santun disertai permohonan maaf dan meminta nomor berkas via pesan resmi guna melacak langsung kendala teknisnya sampai tuntas.
- **Skor 4 (A):** Menyampaikan permohonan maaf di kolom komentar dan mengundang warga tersebut berkonsultasi langsung di kantor untuk penyelesaian.
- **Skor 3 (C):** Menginformasikan kanal pengaduan resmi instansi di kolom komentar agar keluhan warga tercatat dalam sistem pelaporan.
- **Skor 2 (D):** Menjelaskan secara terbuka bahwa keterlambatan terjadi akibat lonjakan berkas serta meminta warga bersabar menunggu giliran.
- **Skor 1 (E):** Menunggu klarifikasi resmi dari tim teknis terlebih dahulu sebelum menanggapi keluhan warga di kanal media sosial.`,
    options: [
      { key: 'A', text: 'Menyampaikan permohonan maaf di kolom komentar dan mengundang warga tersebut berkonsultasi langsung di kantor', score: 4 },
      { key: 'B', text: 'Merespons santun disertai permohonan maaf dan meminta nomor berkas via pesan resmi guna melacak kendalanya', score: 5 },
      { key: 'C', text: 'Menginformasikan kanal pengaduan resmi instansi di kolom komentar agar keluhan warga tercatat dalam sistem', score: 3 },
      { key: 'D', text: 'Menjelaskan secara terbuka bahwa keterlambatan terjadi akibat lonjakan berkas serta meminta warga bersabar menunggu', score: 2 },
      { key: 'E', text: 'Menunggu klarifikasi resmi dari tim teknis terlebih dahulu sebelum menanggapi keluhan warga di kanal media sosial', score: 1 },
    ],
  },
  {
    orderNumber: 68,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang pengusaha datang ke meja pelayanan Anda hendak mengurus perpanjangan izin trayek. Karena ingin urusannya selesai kilat dalam 30 menit, ia menyelipkan amplop tebal berisi uang tunai ke bawah map dokumen Anda sambil berbisik agar Anda mempercepat tanda tangan persetujuan. Sikap Anda adalah...',
    explanation: `**Indikator: Integritas Pelayanan Publik & Anti-Gratifikasi (BerAKHLAK: Akuntabel)**

**Rubrik Penilaian:**
- **Skor 5 (C):** Mengembalikan amplop secara santun namun tegas, menegaskan layanan bebas pungli, dan memproses berkas sesuai urutan SOP yang berlaku.
- **Skor 4 (D):** Mengembalikan amplop secara langsung dengan mengingatkan bahwa upaya percepatan di luar prosedur melanggar aturan hukum.
- **Skor 3 (E):** Menolak amplop tersebut dengan bahasa isyarat tegas lalu memproses berkas pemohon sesuai urutan antrean harian.
- **Skor 2 (B):** Menunda pemrosesan berkas pengusaha tersebut hingga ia berinisiatif mengambil kembali amplop yang ditinggalkan.
- **Skor 1 (A):** Menerima berkasnya namun menitipkan amplop tersebut ke bagian tata usaha untuk dikonsultasikan kepada atasan.`,
    options: [
      { key: 'A', text: 'Menerima berkasnya namun menitipkan amplop tersebut ke bagian tata usaha untuk dikonsultasikan kepada atasan', score: 1 },
      { key: 'B', text: 'Menunda pemrosesan berkas pengusaha tersebut hingga ia berinisiatif mengambil kembali amplop yang ditinggalkan', score: 2 },
      { key: 'C', text: 'Mengembalikan amplop secara santun namun tegas, menegaskan layanan bebas pungli, dan memproses berkas sesuai SOP', score: 5 },
      { key: 'D', text: 'Mengembalikan amplop secara langsung dengan mengingatkan bahwa upaya percepatan di luar prosedur melanggar aturan', score: 4 },
      { key: 'E', text: 'Menolak amplop tersebut dengan bahasa isyarat tegas lalu memproses berkas pemohon sesuai urutan antrean harian', score: 3 },
    ],
  },
  {
    orderNumber: 69,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Jam pelayanan kantor Anda telah resmi ditutup pukul 16.00 WIB dan Anda sudah bersiap merapikan meja kerja untuk pulang. Tiba-tiba seorang ibu bersama anaknya yang sakit datang terengah-engah dari desa terpencil menempuh perjalanan 4 jam dengan angkutan umum, memerlukan surat rekomendasi rujukan berobat darurat ke rumah sakit pusat. Tindakan Anda adalah...',
    explanation: `**Indikator: Orientasi Pelayanan Kemanusiaan & Dedikasi (BerAKHLAK: Berorientasi Pelayanan)**

**Rubrik Penilaian:**
- **Skor 5 (A):** Menunda kepulangan sejenak, menyalakan kembali perangkat kerja, dan segera menerbitkan surat rujukan daruratnya hingga tuntas.
- **Skor 4 (B):** Melaporkan kondisi darurat warga tersebut kepada atasan untuk memohon izin diskresi penerbitan surat di luar jam kerja resmi.
- **Skor 3 (C):** Memberikan surat pengantar darurat tertulis sementara dan meminta ibu tersebut mengurus cap resmi pada esok hari.
- **Skor 2 (D):** Memberi tahu dengan sopan bahwa loket sudah tutup dan menyarankannya datang paling awal pada pagi hari berikutnya.
- **Skor 1 (E):** Menjelaskan bahwa sistem aplikasi pelayanan otomatis terkunci pukul 16.00 sehingga pencetakan surat baru bisa esok hari.`,
    options: [
      { key: 'A', text: 'Menunda kepulangan sejenak, menyalakan kembali perangkat kerja, dan segera menerbitkan surat rujukan daruratnya', score: 5 },
      { key: 'B', text: 'Melaporkan kondisi darurat warga tersebut kepada atasan untuk memohon izin diskresi penerbitan surat di luar jam kerja', score: 4 },
      { key: 'C', text: 'Memberikan surat pengantar darurat tertulis sementara dan meminta ibu tersebut mengurus cap resmi pada esok hari', score: 3 },
      { key: 'D', text: 'Memberi tahu dengan sopan bahwa loket sudah tutup dan menyarankannya datang paling awal pada pagi hari berikutnya', score: 2 },
      { key: 'E', text: 'Menjelaskan bahwa sistem aplikasi pelayanan otomatis terkunci pukul 16.00 sehingga pencetakan surat baru bisa esok hari', score: 1 },
    ],
  },
  {
    orderNumber: 70,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Instansi Anda baru saja meluncurkan aplikasi pelayanan terpadu berbasis web. Banyak warga lanjut usia dan masyarakat awam yang mengeluh kesulitan mengunggah dokumen persyaratan secara daring dan menuntut sistem manual kertas dikembalikan seperti semula. Sikap Anda menghadapi situasi ini adalah...',
    explanation: `**Indikator: Pelayanan Publik Inovatif & Inklusif (BerAKHLAK: Adaptif, Berorientasi Pelayanan)**

**Rubrik Penilaian:**
- **Skor 5 (D):** Menyediakan meja asistensi tatap muka di ruang layanan untuk mendampingi warga yang kesulitan mengunggah berkas tanpa menghentikan transformasi digital.
- **Skor 4 (B):** Menyusun infografis dan panduan visual alur pendaftaran daring yang dipasang di titik strategis ruang tunggu.
- **Skor 3 (A):** Menerima berkas fisik khusus bagi pemohon lansia sambil menunggu kesiapan mereka beralih ke layanan daring.
- **Skor 2 (C):** Menegaskan bahwa layanan berbasis web sudah menjadi ketentuan resmi sehingga seluruh pemohon wajib menyesuaikannya.
- **Skor 1 (E):** Menyarankan pemohon meminta bantuan anggota keluarga muda atau kerabatnya untuk mengunggah berkas dari rumah.`,
    options: [
      { key: 'A', text: 'Menerima berkas fisik khusus bagi pemohon lansia sambil menunggu kesiapan mereka beralih ke layanan daring', score: 3 },
      { key: 'B', text: 'Menyusun infografis dan panduan visual alur pendaftaran daring yang dipasang di titik strategis ruang tunggu', score: 4 },
      { key: 'C', text: 'Menegaskan bahwa layanan berbasis web sudah menjadi ketentuan resmi sehingga seluruh pemohon wajib menyesuaikannya', score: 2 },
      { key: 'D', text: 'Menyediakan meja asistensi tatap muka di ruang layanan untuk mendampingi warga yang kesulitan mengunggah berkas', score: 5 },
      { key: 'E', text: 'Menyarankan pemohon meminta bantuan anggota keluarga muda atau kerabatnya untuk mengunggah berkas dari rumah', score: 1 },
    ],
  },
  {
    orderNumber: 71,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Anda melihat rekan kerja satu ruangan di meja informasi bersikap ketus dan membentak seorang warga desa yang berulang kali menanyakan cara mengisi formulir permohonan akta. Warga tersebut tampak gemetar dan malu di hadapan orang banyak. Tindakan Anda adalah...',
    explanation: `**Indikator: Standar Etika Pelayanan & Mediasi Santun (BerAKHLAK: Harmonis, Berorientasi Pelayanan)**

**Rubrik Penilaian:**
- **Skor 5 (C):** Mengambil alih komunikasi secara ramah untuk membimbing warga tersebut mengisi formulir hingga tuntas, lalu mengingatkan rekan kerja secara empat mata.
- **Skor 4 (E):** Menenangkan warga desa tersebut serta mengajaknya berpindah ke meja Anda untuk dibantu mengisi formulir hingga selesai.
- **Skor 3 (B):** Memberi kode halus kepada rekan kerja agar menurunkan nada bicara demi menjaga kenyamanan suasana ruang tunggu.
- **Skor 2 (D):** Mencatat kejadian tersebut sebagai bahan evaluasi internal dan melaporkannya kepada atasan pada akhir jam kerja.
- **Skor 1 (A):** Tetap fokus menyelesaikan antrean pemohon di meja Anda agar tidak menimbulkan penumpukan warga di loket lain.`,
    options: [
      { key: 'A', text: 'Tetap fokus menyelesaikan antrean pemohon di meja Anda agar tidak menimbulkan penumpukan warga di loket lain', score: 1 },
      { key: 'B', text: 'Memberi kode halus kepada rekan kerja agar menurunkan nada bicara demi menjaga kenyamanan suasana ruang tunggu', score: 3 },
      { key: 'C', text: 'Mengambil alih komunikasi secara ramah untuk membimbing warga tersebut, lalu mengingatkan rekan kerja secara empat mata', score: 5 },
      { key: 'D', text: 'Mencatat kejadian tersebut sebagai bahan evaluasi internal dan melaporkannya kepada atasan pada akhir jam kerja', score: 2 },
      { key: 'E', text: 'Menenangkan warga desa tersebut serta mengajaknya berpindah ke meja Anda untuk dibantu mengisi formulir hingga selesai', score: 4 },
    ],
  },
  {
    orderNumber: 72,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Di tengah jam sibuk pelayanan, sistem jaringan internet pusat mengalami kendala teknis (server *down*) di seluruh karesidenan. Ratusan pemohon mulai gelisah dan gaduh di ruang tunggu. Langkah paling solutif yang Anda lakukan adalah...',
    explanation: `**Indikator: Ketanggapan Krisis Layanan Publik (BerAKHLAK: Adaptif, Berorientasi Pelayanan)**

**Rubrik Penilaian:**
- **Skor 5 (B):** Menyampaikan penjelasan transparan dan mencatat tanda terima berkas manual agar dapat langsung diproses begitu server pulih.
- **Skor 4 (A):** Membagikan kartu nomor prioritas kepada pemohon yang hadir agar dapat langsung dilayani saat jaringan kembali normal.
- **Skor 3 (C):** Meminta warga tetap menunggu dengan tertib di ruang pelayanan sembari memantau progres perbaikan jaringan dari pusat.
- **Skor 2 (D):** Menginformasikan gangguan teknis yang terjadi serta menyarankan pemohon kembali pada hari berikutnya saat sistem pulih.
- **Skor 1 (E):** Menunggu pemberitahuan pemulihan dari tim IT pusat sebelum memberikan keterangan resmi kepada warga di ruang tunggu.`,
    options: [
      { key: 'A', text: 'Membagikan kartu nomor prioritas kepada pemohon yang hadir agar dapat langsung dilayani saat jaringan kembali normal', score: 4 },
      { key: 'B', text: 'Menyampaikan penjelasan transparan dan mencatat tanda terima berkas manual agar dapat langsung diproses begitu server pulih', score: 5 },
      { key: 'C', text: 'Meminta warga tetap menunggu dengan tertib di ruang pelayanan sembari memantau progres perbaikan jaringan dari pusat', score: 3 },
      { key: 'D', text: 'Menginformasikan gangguan teknis yang terjadi serta menyarankan pemohon kembali pada hari berikutnya saat sistem pulih', score: 2 },
      { key: 'E', text: 'Menunggu pemberitahuan pemulihan dari tim IT pusat sebelum memberikan keterangan resmi kepada warga di ruang tunggu', score: 1 },
    ],
  },
  {
    orderNumber: 73,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Instansi Anda mendapatkan alokasi dana pembenahan fasilitas pelayanan publik. Berdasarkan kotak saran dan survei kepuasan masyarakat (SKM), banyak ibu menyusui dan warga difabel mengeluhkan ketiadaan fasilitas inklusif. Rekomendasi yang Anda ajukan dalam rapat tim adalah...',
    explanation: `**Indikator: Desain Pelayanan Publik Inklusif (BerAKHLAK: Berorientasi Pelayanan)**

**Rubrik Penilaian:**
- **Skor 5 (D):** Memprioritaskan penyediaan ruang laktasi, jalur kursi roda, dan toilet difabel sesuai standar pelayanan prima guna menjawab langsung keluhan SKM kelompok rentan.
- **Skor 4 (C):** Membagi anggaran secara seimbang antara perbaikan fasilitas tunggu umum dan penyediaan bilik laktasi sederhana.
- **Skor 3 (B):** Menambah pendingin udara serta fasilitas pengisian daya ponsel di ruang tunggu demi kenyamanan seluruh pengunjung.
- **Skor 2 (A):** Mengalokasikan anggaran untuk penataan ulang interior lobi utama agar tampak lebih rapi dan representatif bagi tamu.
- **Skor 1 (E):** Mengusulkan peremajaan sistem perangkat komputer loket terlebih dahulu guna mempercepat waktu proses administrasi.`,
    options: [
      { key: 'A', text: 'Mengalokasikan anggaran untuk penataan ulang interior lobi utama agar tampak lebih rapi dan representatif bagi tamu', score: 2 },
      { key: 'B', text: 'Menambah pendingin udara serta fasilitas pengisian daya ponsel di ruang tunggu demi kenyamanan seluruh pengunjung', score: 3 },
      { key: 'C', text: 'Membagi anggaran secara seimbang antara perbaikan ruang tunggu umum dan bilik laktasi', score: 4 },
      { key: 'D', text: 'Memprioritaskan penyediaan ruang laktasi, jalur kursi roda, dan toilet difabel sesuai standar pelayanan prima', score: 5 },
      { key: 'E', text: 'Mengusulkan peremajaan sistem perangkat komputer loket terlebih dahulu guna mempercepat waktu proses administrasi', score: 1 },
    ],
  },

  // ==========================================
  // JEJARING KERJA (Soal 74 - 81)
  // ==========================================
  {
    orderNumber: 74,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Pemerintah sedang menggalakkan program percepatan penurunan stunting lintas sektoral. Dinas Anda ditunjuk sebagai koordinator lapangan yang melibatkan Dinas Kesehatan, Dinas Sosial, dan aparat kelurahan. Namun masing-masing instansi cenderung bekerja sendiri-sendiri (ego sektoral). Strategi yang Anda inisiasi adalah...',
    explanation: `**Indikator: Kolaborasi Lintas Sektor & Jejaring Strategis (BerAKHLAK: Kolaboratif)**

**Rubrik Penilaian:**
- **Skor 5 (E):** Menginisiasi forum koordinasi rutin dengan pembagian peran jelas dan basis data sasaran terpadu lintas instansi agar kerja bersama terukur.
- **Skor 4 (A):** Mengadakan forum komunikasi antarpimpinan instansi guna menyamakan persepsi serta mencairkan hambatan koordinasi.
- **Skor 3 (C):** Mengirimkan surat edaran pembagian tugas kepada dinas mitra dan meminta laporan capaian masing-masing tiap bulan.
- **Skor 2 (B):** Menjalankan program intervensi di lapangan secara mandiri dengan mengoptimalkan sumber daya internal yang tersedia.
- **Skor 1 (D):** Memastikan capaian target di unit kerja sendiri terpenuhi sesuai jadwal agar laporan evaluasi instansi tetap baik.`,
    options: [
      { key: 'A', text: 'Mengadakan forum komunikasi antarpimpinan instansi guna menyamakan persepsi serta mencairkan hambatan koordinasi', score: 4 },
      { key: 'B', text: 'Menjalankan program intervensi di lapangan secara mandiri dengan mengoptimalkan sumber daya internal yang tersedia', score: 2 },
      { key: 'C', text: 'Mengirimkan surat pembagian tugas kepada dinas mitra dan meminta laporan capaian tiap bulan', score: 3 },
      { key: 'D', text: 'Memastikan capaian target di unit kerja sendiri terpenuhi sesuai jadwal agar laporan evaluasi instansi tetap baik', score: 1 },
      { key: 'E', text: 'Menginisiasi forum koordinasi rutin dengan pembagian peran jelas dan basis data sasaran terpadu lintas instansi', score: 5 },
    ],
  },
  {
    orderNumber: 75,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Dalam rapat tim kerja gabungan penyusunan program tahunan, terjadi perdebatan panas antara Bagian Perencanaan dan Bagian Keuangan mengenai alokasi anggaran pelatihan digital. Keduanya bersikukuh dengan argumen masing-masing sehingga rapat menemui jalan buntu (*deadlock*). Sikap Anda adalah...',
    explanation: `**Indikator: Negosiasi, Mediasi Tim, & Orientasi Solusi Menang-Menang (BerAKHLAK: Harmonis, Kolaboratif)**

**Rubrik Penilaian:**
- **Skor 5 (C):** Menawarkan solusi implementasi bertahap berbasis proyek rintisan terukur yang selaras dengan kapasitas anggaran kedua pihak.
- **Skor 4 (B):** Menengahi diskusi dengan merangkum poin kesepahaman kedua pihak serta menyusun daftar skala prioritas kegiatan.
- **Skor 3 (D):** Mengusulkan mekanisme pemungutan suara agar rapat segera memperoleh keputusan final dan tidak berlarut-larut.
- **Skor 2 (A):** Mendukung usulan Bagian Keuangan untuk menunda program digital demi menjaga efisiensi pagu anggaran tahun berjalan.
- **Skor 1 (E):** Menyarankan penundaan agenda pembahasan anggaran pelatihan tersebut ke rapat triwulan berikutnya agar forum tidak larut.`,
    options: [
      { key: 'A', text: 'Mendukung usulan Bagian Keuangan untuk menunda program digital demi menjaga efisiensi pagu anggaran tahun berjalan', score: 2 },
      { key: 'B', text: 'Menengahi diskusi dengan merangkum poin kesepahaman kedua pihak serta menyusun daftar skala prioritas kegiatan', score: 4 },
      { key: 'C', text: 'Menawarkan solusi implementasi bertahap berbasis proyek rintisan terukur yang selaras dengan kapasitas anggaran', score: 5 },
      { key: 'D', text: 'Mengusulkan mekanisme pemungutan suara agar rapat segera memperoleh keputusan final dan tidak berlarut-larut', score: 3 },
      { key: 'E', text: 'Menyarankan penundaan agenda pembahasan anggaran pelatihan tersebut ke rapat triwulan berikutnya agar forum tidak larut', score: 1 },
    ],
  },
  {
    orderNumber: 76,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Instansi Anda sedang merancang kebijakan baru terkait pengelolaan sampah terpadu berbasis masyarakat. Anda ditugaskan membangun kemitraan dengan organisasi non-pemerintah (LSM lingkungan) dan komunitas bank sampah warga. Langkah awal yang Anda tempuh adalah...',
    explanation: `**Indikator: Membangun Hubungan Kemitraan Strategis (BerAKHLAK: Kolaboratif)**

**Rubrik Penilaian:**
- **Skor 5 (A):** Menggelar forum diskusi terbuka bersama komunitas untuk menggali kendala lapangan serta merancang skema kolaboratif secara setara.
- **Skor 4 (D):** Mengirimkan draf rancangan kebijakan kepada praktisi lingkungan dan komunitas guna meminta masukan tertulis mereka.
- **Skor 3 (B):** Menyelesaikan draf aturan di kantor lalu mengundang komunitas terkait dalam sesi sosialisasi sebelum implementasi.
- **Skor 2 (C):** Memberikan bantuan hibah operasional kepada komunitas lokal guna mendorong kelancaran sosialisasi program di lapangan.
- **Skor 1 (E):** Menyusun rancangan kebijakan sepenuhnya secara internal terlebih dahulu agar substansi regulasi cepat disahkan pimpinan.`,
    options: [
      { key: 'A', text: 'Menggelar forum diskusi terbuka bersama komunitas untuk menggali kendala lapangan serta merancang skema kolaboratif', score: 5 },
      { key: 'B', text: 'Menyelesaikan draf aturan di kantor lalu mengundang komunitas terkait dalam sesi sosialisasi sebelum implementasi', score: 3 },
      { key: 'C', text: 'Memberikan bantuan hibah operasional kepada komunitas lokal guna mendorong kelancaran sosialisasi program di lapangan', score: 2 },
      { key: 'D', text: 'Mengirimkan draf rancangan kebijakan kepada praktisi lingkungan dan komunitas guna meminta masukan tertulis mereka', score: 4 },
      { key: 'E', text: 'Menyusun rancangan kebijakan sepenuhnya secara internal terlebih dahulu agar substansi regulasi cepat disahkan pimpinan', score: 1 },
    ],
  },
  {
    orderNumber: 77,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Seorang teman akrab semasa kuliah yang kini menjadi direktur perusahaan swasta bidang teknologi menghubungi Anda untuk mengajak makan malam santai. Di tengah percakapan, ia mulai menanyakan bocoran spesifikasi teknis proyek pengadaan server yang akan dilelang oleh instansi Anda bulan depan. Sikap profesional Anda dalam menjaga jejaring pertemanan adalah...',
    explanation: `**Indikator: Batasan Etika Profesional dalam Jejaring Hubungan (BerAKHLAK: Akuntabel, Loyal)**

**Rubrik Penilaian:**
- **Skor 5 (B):** Menjelaskan secara santun bahwa rincian tender bersifat rahasia dan mengajaknya memantau pengumuman resmi di portal LPSE secara adil.
- **Skor 4 (E):** Mengalihkan pembicaraan secara sopan dan menegaskan bahwa Anda memisahkan urusan pertemanan dengan tugas kedinasan.
- **Skor 3 (D):** Menolak membahas urusan pekerjaan secara singkat dan segera mengakhiri pertemuan agar tidak terjadi kesalahpahaman.
- **Skor 2 (C):** Menyarankan teman Anda menghubungi staf unit pengadaan secara langsung untuk menanyakan informasi teknis persiapan lelang.
- **Skor 1 (A):** Memberikan gambaran perkiraan jadwal serta kebutuhan umum proyek secara informal agar hubungan pertemanan tetap terjaga.`,
    options: [
      { key: 'A', text: 'Memberikan gambaran perkiraan jadwal serta kebutuhan umum proyek secara informal agar hubungan pertemanan tetap terjaga', score: 1 },
      { key: 'B', text: 'Menjelaskan secara santun bahwa rincian tender bersifat rahasia dan mengajaknya memantau pengumuman di LPSE', score: 5 },
      { key: 'C', text: 'Menyarankan teman Anda menghubungi staf unit pengadaan secara langsung untuk menanyakan informasi teknis persiapan lelang', score: 2 },
      { key: 'D', text: 'Menolak membahas urusan pekerjaan secara singkat dan segera mengakhiri pertemuan agar tidak terjadi kesalahpahaman', score: 3 },
      { key: 'E', text: 'Mengalihkan pembicaraan secara sopan dan menegaskan bahwa Anda memisahkan urusan pertemanan dengan tugas kedinasan', score: 4 },
    ],
  },
  {
    orderNumber: 78,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda baru saja dipindahtugaskan ke sebuah kelompok kerja (Pokja) strategis yang anggotanya terdiri atas perwakilan dari berbagai bidang yang belum pernah Anda kenal sebelumnya. Pada pertemuan pertama, sebagian besar anggota tampak pasif, canggung, dan enggan memulai interaksi. Tindakan proaktif Anda adalah...',
    explanation: `**Indikator: Membangun Kohesi Tim & Inisiatif Interpersonal (BerAKHLAK: Kolaboratif, Harmonis)**

**Rubrik Penilaian:**
- **Skor 5 (D):** Mengambil inisiatif membuka perkenalan hangat dan mengajak anggota bertukar pandangan guna membangun kekompakan serta energi kolaborasi tim.
- **Skor 4 (B):** Menyapa rekan di sekitar meja dan menanyakan bidang keahlian masing-masing guna memudahkan pembagian tugas tim.
- **Skor 3 (A):** Menunggu ketua Pokja membuka sesi perkenalan resmi satu per satu sebelum memulai percakapan dengan anggota lainnya.
- **Skor 2 (C):** Mempelajari dokumen kerangka acuan Pokja secara mandiri di tempat duduk sambil menunggu pembahasan teknis dimulai.
- **Skor 1 (E):** Menjaga sikap profesional dengan hanya berinteraksi seperlunya selama rapat formal berlangsung sesuai agenda kerja.`,
    options: [
      { key: 'A', text: 'Menunggu ketua Pokja membuka sesi perkenalan resmi satu per satu sebelum memulai percakapan dengan anggota lainnya', score: 3 },
      { key: 'B', text: 'Menyapa rekan di sekitar meja dan menanyakan bidang keahlian masing-masing guna memudahkan pembagian tugas tim', score: 4 },
      { key: 'C', text: 'Mempelajari dokumen kerangka acuan Pokja secara mandiri di tempat duduk sambil menunggu pembahasan teknis dimulai', score: 2 },
      { key: 'D', text: 'Mengambil inisiatif membuka perkenalan hangat dan mengajak anggota bertukar pandangan guna membangun kekompakan tim', score: 5 },
      { key: 'E', text: 'Menjaga sikap profesional dengan hanya berinteraksi seperlunya selama rapat formal berlangsung sesuai agenda kerja', score: 1 },
    ],
  },
  {
    orderNumber: 79,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Seksi kerja sebelah di dinas Anda sedang kelabakan menyelesaikan rekonsiliasi data inventaris aset daerah menjelang audit BPK karena dua orang stafnya jatuh sakit demam berdarah. Di sisi lain, tugas rutin harian Anda saat itu sudah selesai dikerjakan. Sikap yang Anda tunjukkan adalah...',
    explanation: `**Indikator: Sinergi Tim & Solidaritas Organisasi (BerAKHLAK: Kolaboratif, Harmonis)**

**Rubrik Penilaian:**
- **Skor 5 (B):** Melapor kepada atasan untuk izin membantu seksi sebelah agar persiapan audit BPK instansi tuntas tepat waktu sesuai prosedur koordinasi.
- **Skor 4 (E):** Mendatangi meja kerja seksi sebelah untuk menanyakan bagian rekonsiliasi data yang dapat segera Anda bantu kerjakan.
- **Skor 3 (A):** Menyampaikan dukungan moral kepada kepala seksi sebelah serta siap membantu apabila diminta secara resmi oleh pimpinan.
- **Skor 2 (C):** Menggunakan waktu luang tersebut untuk membaca pedoman teknis jabatan demi meningkatkan kapasitas diri.
- **Skor 1 (D):** Memanfaatkan waktu kerja yang tersisa untuk merapikan arsip meja pribadi agar siap menghadapi tugas esok hari.`,
    options: [
      { key: 'A', text: 'Menyampaikan dukungan moral kepada kepala seksi sebelah serta siap membantu apabila diminta secara resmi', score: 3 },
      { key: 'B', text: 'Melapor kepada atasan untuk izin membantu seksi sebelah agar persiapan audit BPK instansi tuntas tepat waktu', score: 5 },
      { key: 'C', text: 'Menggunakan waktu luang tersebut untuk membaca pedoman teknis jabatan demi meningkatkan kapasitas diri', score: 2 },
      { key: 'D', text: 'Memanfaatkan waktu kerja yang tersisa untuk merapikan arsip meja pribadi agar siap menghadapi tugas esok hari', score: 1 },
      { key: 'E', text: 'Mendatangi meja kerja seksi sebelah untuk menanyakan bagian rekonsiliasi data yang dapat segera Anda bantu', score: 4 },
    ],
  },
  {
    orderNumber: 80,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Pemerintah daerah berencana menata kawasan sentra kuliner malam di alun-alun kota. Rencana ini melibatkan Dinas Perhubungan (rekayasa lalu lintas), Satpol PP (penertiban), dan Dinas Perdagangan (pemberdayaan pedagang). Namun, sering muncul ketegangan di lapangan antara Satpol PP dan para pedagang kaki lima binaan Dinas Perdagangan. Rekomendasi peran koordinasi yang Anda usulkan adalah...',
    explanation: `**Indikator: Mediasi Sektoral & Manajemen Konflik Lapangan (BerAKHLAK: Harmonis, Kolaboratif)**

**Rubrik Penilaian:**
- **Skor 5 (C):** Membentuk tim komunikasi terpadu lintas instansi dan perwakilan pedagang guna menyepakati tata kelola zonasi bersama secara persuasif.
- **Skor 4 (A):** Menggelar rapat koordinasi rutin antara pimpinan Satpol PP dan Dinas Perdagangan untuk menyamakan langkah di lapangan.
- **Skor 3 (D):** Memfokuskan koordinasi pada rekayasa arus lalu lintas sekitar alun-alun agar kemacetan tidak memicu ketegangan.
- **Skor 2 (B):** Menyerahkan pelaksanaan penertiban sepenuhnya kepada Satpol PP sesuai peraturan ketenteraman umum yang berlaku.
- **Skor 1 (E):** Menyarankan penghentian sementara aktivitas berdagang di kawasan alun-alun hingga seluruh regulasi penataan tuntas.`,
    options: [
      { key: 'A', text: 'Menggelar rapat koordinasi rutin antara pimpinan Satpol PP dan Dinas Perdagangan untuk menyamakan langkah di lapangan', score: 4 },
      { key: 'B', text: 'Menyerahkan pelaksanaan penertiban sepenuhnya kepada Satpol PP sesuai peraturan ketenteraman umum yang berlaku', score: 2 },
      { key: 'C', text: 'Membentuk tim komunikasi terpadu lintas instansi dan perwakilan pedagang guna menyepakati tata kelola zonasi bersama', score: 5 },
      { key: 'D', text: 'Memfokuskan koordinasi pada rekayasa arus lalu lintas sekitar alun-alun agar kemacetan tidak memicu ketegangan', score: 3 },
      { key: 'E', text: 'Menyarankan penghentian sementara aktivitas berdagang di kawasan alun-alun hingga seluruh regulasi penataan tuntas', score: 1 },
    ],
  },
  {
    orderNumber: 81,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Setelah mengikuti pelatihan kepemimpinan dan manajemen kinerja di Lembaga Administrasi Negara (LAN), Anda memiliki jaringan kontak yang luas dengan sesama ASN dari berbagai kementerian di seluruh penjuru Indonesia. Cara terbaik mendayagunakan jejaring profesional ini untuk kemajuan instansi Anda adalah...',
    explanation: `**Indikator: Pemanfaatan Jejaring Pengetahuan & Kolaborasi Antar-Lembaga (BerAKHLAK: Kompeten, Kolaboratif)**

**Rubrik Penilaian:**
- **Skor 5 (D):** Menginisiasi komunitas praktisi lintas instansi untuk berbagi praktik baik dan menjajaki sinergi program kerja secara berkelanjutan.
- **Skor 4 (B):** Secara berkala membagikan informasi pembaruan regulasi dan artikel inovasi kebijakan publik di forum komunikasi alumni.
- **Skor 3 (A):** Menyimpan kontak para alumni agar sewaktu-waktu dapat dimintai rujukan apabila muncul kendala teknis di unit kerja.
- **Skor 2 (C):** Memanfaatkan forum komunikasi alumni sebatas untuk menyapa dan menjaga silaturahmi di sela kesibukan pekerjaan.
- **Skor 1 (E):** Menjaga hubungan baik sebagai rekan seangkatan tanpa perlu mengaitkannya dengan aktivitas kedinasan instansi.`,
    options: [
      { key: 'A', text: 'Menyimpan kontak para alumni agar sewaktu-waktu dapat dimintai rujukan apabila muncul kendala teknis di unit kerja', score: 3 },
      { key: 'B', text: 'Secara berkala membagikan informasi pembaruan regulasi dan artikel inovasi kebijakan publik di forum alumni', score: 4 },
      { key: 'C', text: 'Memanfaatkan forum komunikasi alumni sebatas untuk menyapa dan menjaga silaturahmi di sela kesibukan pekerjaan', score: 2 },
      { key: 'D', text: 'Menginisiasi komunitas praktisi lintas instansi untuk berbagi praktik baik dan menjajaki sinergi program kerja', score: 5 },
      { key: 'E', text: 'Menjaga hubungan baik sebagai rekan seangkatan tanpa perlu mengaitkannya dengan aktivitas kedinasan instansi', score: 1 },
    ],
  },

  // ==========================================
  // SOSIAL BUDAYA (Soal 82 - 89)
  // ==========================================
  {
    orderNumber: 82,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Anda mendapatkan surat keputusan rotasi tugas ke wilayah pedalaman di provinsi yang memiliki norma adat, bahasa, dan kebiasaan yang sangat berbeda dengan daerah asal Anda. Beberapa kolega menakut-nakuti Anda tentang situasi daerah tersebut. Sikap awal yang Anda lakukan ketika tiba di tempat tugas baru adalah...',
    explanation: `**Indikator: Adaptabilitas & Penghormatan Keragaman Budaya (BerAKHLAK: Adaptif, Harmonis)**

**Rubrik Penilaian:**
- **Skor 5 (A):** Membuka diri dengan rendah hati, bersilaturahmi ke tokoh masyarakat, dan mempelajari norma adat setempat untuk membangun kepercayaan.
- **Skor 4 (D):** Mempelajari kosakata dasar bahasa daerah dan mengamati kebiasaan warga guna memperlancar komunikasi kedinasan.
- **Skor 3 (B):** Menjalankan tugas kedinasan secara profesional di kantor serta membatasi interaksi di luar urusan pekerjaan.
- **Skor 2 (C):** Menjalankan prosedur kerja sesuai standar pusat sambil berharap masyarakat setempat memahami pola komunikasi Anda.
- **Skor 1 (E):** Meminta penundaan waktu keberangkatan kepada atasan guna mempelajari profil wilayah dan menyiapkan mental lebih matang.`,
    options: [
      { key: 'A', text: 'Membuka diri dengan rendah hati, bersilaturahmi ke tokoh masyarakat, dan mempelajari norma adat setempat', score: 5 },
      { key: 'B', text: 'Menjalankan tugas kedinasan secara profesional di kantor serta membatasi interaksi di luar urusan pekerjaan', score: 3 },
      { key: 'C', text: 'Menjalankan prosedur kerja sesuai standar pusat sambil berharap masyarakat setempat memahami pola komunikasi Anda', score: 2 },
      { key: 'D', text: 'Mempelajari kosakata dasar bahasa daerah dan mengamati kebiasaan warga guna memperlancar komunikasi kedinasan', score: 4 },
      { key: 'E', text: 'Meminta penundaan waktu keberangkatan kepada atasan guna mempelajari profil wilayah dan menyiapkan mental lebih matang', score: 1 },
    ],
  },
  {
    orderNumber: 83,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Di ruang istirahat kantor, seorang pegawai melontarkan lelucon bernada stereotip negatif dan merendahkan terhadap suku rekan kerja baru yang sedang tidak berada di ruangan. Sebagian rekan lainnya tertawa mendengar gurauan tersebut. Sikap yang Anda ambil adalah...',
    explanation: `**Indikator: Keberanian Menegakkan Toleransi & Harmoni Sosial (BerAKHLAK: Harmonis)**

**Rubrik Penilaian:**
- **Skor 5 (C):** Mengingatkan dengan santun namun tegas bahwa candaan bernuansa stereotip suku tidak etis di lingkungan kerja profesional.
- **Skor 4 (B):** Menunjukkan sikap tidak nyaman secara sopan lalu mengarahkan pembicaraan ke topik pekerjaan yang lebih konstruktif.
- **Skor 3 (E):** Tidak ikut tertawa dan segera beranjak kembali ke meja kerja guna menghindari percakapan yang kurang produktif.
- **Skor 2 (A):** Tersenyum sekadarnya demi menjaga keakraban suasana istirahat meski dalam hati merasa kurang nyaman mendengar hal itu.
- **Skor 1 (D):** Menganggap candaan tersebut sebagai hal wajar dalam pergaulan santai selama tidak disampaikan langsung kepada orangnya.`,
    options: [
      { key: 'A', text: 'Tersenyum sekadarnya demi menjaga keakraban suasana istirahat meski dalam hati merasa kurang nyaman mendengar hal itu', score: 2 },
      { key: 'B', text: 'Menunjukkan sikap tidak nyaman secara sopan lalu mengarahkan pembicaraan ke topik pekerjaan yang lebih konstruktif', score: 4 },
      { key: 'C', text: 'Mengingatkan dengan santun namun tegas bahwa candaan bernuansa stereotip suku tidak etis di lingkungan kerja', score: 5 },
      { key: 'D', text: 'Menganggap candaan tersebut sebagai hal wajar dalam pergaulan santai selama tidak disampaikan langsung kepada orangnya', score: 1 },
      { key: 'E', text: 'Tidak ikut tertawa dan segera kembali ke meja kerja guna menghindari percakapan tak produktif', score: 3 },
    ],
  },
  {
    orderNumber: 84,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Menjelang peringatan hari besar keagamaan dari salah satu kelompok minoritas di kantor, panitia membutuhkan dukungan sukarelawan untuk membantu dekorasi aula dan penataan tempat duduk para tamu undangan. Sebagai rekan kerja yang berbeda keyakinan, sikap Anda adalah...',
    explanation: `**Indikator: Toleransi Beragama & Solidaritas Kebangsaan (BerAKHLAK: Harmonis)**

**Rubrik Penilaian:**
- **Skor 5 (E):** Turut membantu persiapan sarana tempat dan penataan ruang secara sukarela sebagai wujud solidaritas antarpegawai tanpa mencampuri ritual ibadah.
- **Skor 4 (B):** Menyampaikan ucapan selamat dengan tulus serta siap membantu jika panitia kekurangan tenaga teknis di lapangan.
- **Skor 3 (A):** Menghadiri sesi ramah tamah setelah rangkaian acara inti selesai sebagai bentuk penghormatan kepada rekan kerja.
- **Skor 2 (D):** Memilih tidak terlibat dalam kepanitiaan teknis demi menjaga batas keyakinan pribadi sekaligus menghormati acara.
- **Skor 1 (C):** Menyarankan panitia menggunakan jasa vendor luar agar pegawai lain tetap dapat fokus pada pekerjaan rutin kantor.`,
    options: [
      { key: 'A', text: 'Menghadiri sesi ramah tamah setelah rangkaian acara inti selesai sebagai bentuk penghormatan kepada rekan kerja', score: 3 },
      { key: 'B', text: 'Menyampaikan ucapan selamat dengan tulus serta siap membantu jika panitia kekurangan tenaga teknis di lapangan', score: 4 },
      { key: 'C', text: 'Menyarankan panitia menggunakan jasa vendor luar agar pegawai lain tetap dapat fokus pada pekerjaan rutin kantor', score: 1 },
      { key: 'D', text: 'Memilih tidak terlibat dalam kepanitiaan teknis demi menjaga batas keyakinan pribadi sekaligus menghormati acara', score: 2 },
      { key: 'E', text: 'Turut membantu persiapan sarana tempat dan penataan ruang secara sukarela sebagai wujud solidaritas antarpegawai', score: 5 },
    ],
  },
  {
    orderNumber: 85,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Dalam sebuah rapat dinas resmi yang dihadiri staf dari berbagai suku di Indonesia, sekelompok pegawai senior menggunakan bahasa daerah mereka dalam menyampaikan sanggahan dan berdiskusi intens di meja rapat, sehingga anggota rapat lain yang tidak mengerti bahasa tersebut merasa terasing dan bingung. Sikap Anda adalah...',
    explanation: `**Indikator: Etika Komunikasi Inklusif & Bahasa Persatuan (BerAKHLAK: Harmonis, Loyal)**

**Rubrik Penilaian:**
- **Skor 5 (B):** Mengusulkan dengan santun kepada pimpinan rapat agar forum memakai Bahasa Indonesia demi kesetaraan pemahaman seluruh peserta.
- **Skor 4 (D):** Meminta izin menyela dengan sopan agar poin sanggahan mereka dapat dirangkum kembali menggunakan Bahasa Indonesia.
- **Skor 3 (A):** Meminta bantuan rekan di sebelah yang memahami bahasa tersebut untuk menerjemahkan poin penting secara perlahan.
- **Skor 2 (C):** Mengikuti jalannya rapat secara pasif karena merasa sungkan menyela pembicaraan para pegawai senior tersebut.
- **Skor 1 (E):** Membiarkan diskusi berjalan apa adanya dan baru menanyakan inti keputusan rapat kepada notulis setelah forum berakhir.`,
    options: [
      { key: 'A', text: 'Meminta bantuan rekan di sebelah yang memahami bahasa tersebut untuk menerjemahkan poin penting secara perlahan', score: 3 },
      { key: 'B', text: 'Mengusulkan dengan santun kepada pimpinan rapat agar forum memakai Bahasa Indonesia demi kesetaraan pemahaman', score: 5 },
      { key: 'C', text: 'Mengikuti jalannya rapat secara pasif karena merasa sungkan menyela pembicaraan para pegawai senior tersebut', score: 2 },
      { key: 'D', text: 'Meminta izin menyela dengan sopan agar poin sanggahan mereka dapat dirangkum kembali menggunakan Bahasa Indonesia', score: 4 },
      { key: 'E', text: 'Membiarkan diskusi berjalan apa adanya dan baru menanyakan inti keputusan rapat kepada notulis setelah forum berakhir', score: 1 },
    ],
  },
  {
    orderNumber: 86,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Anda ditugaskan menjadi ketua panitia jamuan makan malam kunjungan delegasi perwakilan kementerian dari berbagai latar belakang budaya, termasuk peserta yang memiliki pantangan makanan religius tertentu (halal, vegetarian, dan bebas gluten). Langkah yang Anda ambil adalah...',
    explanation: `**Indikator: Penghormatan Terhadap Keberagaman & Pelayanan Berorientasi Pengguna (BerAKHLAK: Berorientasi Pelayanan, Harmonis)**

**Rubrik Penilaian:**
- **Skor 5 (D):** Mendata preferensi diet delegasi sejak awal serta menyiapkan variasi menu tersertifikasi dengan label yang jelas agar seluruh tamu nyaman.
- **Skor 4 (A):** Menyediakan variasi menu nusantara di meja prasmanan lengkap dengan label keterangan komposisi bahan pada tiap sajian.
- **Skor 3 (C):** Menyediakan menu umum prasmanan terlebih dahulu lalu menyiapkan opsi pengganti apabila ada tamu yang mengajukan keluhan.
- **Skor 2 (B):** Menyediakan menu standar instansi serta mempersilakan peserta berkebutuhan khusus memesan hidangan secara mandiri.
- **Skor 1 (E):** Menyajikan menu tradisional khas daerah tuan rumah sebagai bentuk promosi kekayaan kuliner lokal kepada para tamu.`,
    options: [
      { key: 'A', text: 'Menyediakan variasi menu nusantara di meja prasmanan lengkap dengan label keterangan komposisi bahan pada tiap sajian', score: 4 },
      { key: 'B', text: 'Menyediakan menu standar instansi serta mempersilakan peserta berkebutuhan khusus memesan hidangan secara mandiri', score: 2 },
      { key: 'C', text: 'Menyediakan menu umum prasmanan terlebih dahulu lalu menyiapkan opsi pengganti apabila ada tamu yang mengajukan keluhan', score: 3 },
      { key: 'D', text: 'Mendata preferensi diet delegasi sejak awal serta menyiapkan variasi menu tersertifikasi dengan label yang jelas', score: 5 },
      { key: 'E', text: 'Menyajikan menu tradisional khas daerah tuan rumah sebagai bentuk promosi kekayaan kuliner lokal kepada para tamu', score: 1 },
    ],
  },
  {
    orderNumber: 87,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Di desa lokasi penempatan proyek irigasi dinas Anda, terdapat kepercayaan adat bahwa hari tertentu adalah hari pantang bekerja di sawah dan saluran air. Sementara jadwal proyek dinas memiliki batas waktu ketat yang harus segera diselesaikan. Langkah bijak yang Anda tempuh adalah...',
    explanation: `**Indikator: Keselarasan Kebijakan dengan Kearifan Lokal (BerAKHLAK: Adaptif, Kolaboratif)**

**Rubrik Penilaian:**
- **Skor 5 (C):** Bermusyawarah dengan tetua adat dan kepala desa untuk menyelaraskan jadwal kerja proyek tanpa melanggar kearifan lokal setempat.
- **Skor 4 (B):** Mengalihkan pekerjaan pada hari pantang adat untuk aktivitas persiapan material di luar kawasan persawahan desa.
- **Skor 3 (D):** Meminta kepala desa menerbitkan surat izin khusus pengecualian bagi pekerjaan proyek strategis milik pemerintah.
- **Skor 2 (A):** Meminta pelaksana lapangan tetap bekerja sesuai jadwal kontrak nasional agar serapan anggaran tidak mengalami deviasi.
- **Skor 1 (E):** Mengusulkan penundaan jadwal penyelesaian proyek kepada pimpinan dinas agar sesuai dengan seluruh hari efektif adat.`,
    options: [
      { key: 'A', text: 'Meminta pelaksana lapangan tetap bekerja sesuai jadwal kontrak nasional agar serapan anggaran tidak mengalami deviasi', score: 2 },
      { key: 'B', text: 'Mengalihkan pekerjaan pada hari pantang adat untuk aktivitas persiapan material di luar kawasan persawahan desa', score: 4 },
      { key: 'C', text: 'Bermusyawarah dengan tetua adat dan kepala desa untuk menyelaraskan jadwal kerja tanpa melanggar kearifan lokal', score: 5 },
      { key: 'D', text: 'Meminta kepala desa menerbitkan surat izin khusus pengecualian bagi pekerjaan proyek strategis milik pemerintah', score: 3 },
      { key: 'E', text: 'Mengusulkan penundaan jadwal penyelesaian proyek kepada pimpinan dinas agar sesuai dengan seluruh hari efektif adat', score: 1 },
    ],
  },
  {
    orderNumber: 88,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Di lingkungan rukun tetangga (RT) tempat tinggal Anda, akan diadakan kerja bakti membersihkan saluran pemukiman dan gotong royong perbaikan pos ronda pada hari Minggu pagi. Pada saat bersamaan, Anda merasa lelah setelah sepekan lembur di kantor. Peran sosial Anda sebagai warga sekaligus aparatur negara adalah...',
    explanation: `**Indikator: Partisipasi Sosial & Keteladanan Masyarakat (BerAKHLAK: Harmonis, Loyal)**

**Rubrik Penilaian:**
- **Skor 5 (E):** Mengatur waktu istirahat malam dengan baik agar tetap hadir bergotong royong membaur bersama warga di pagi hari.
- **Skor 4 (A):** Menghadiri kerja bakti selama beberapa jam sesuai kemampuan fisik sambil membawakan minuman bagi para tetangga.
- **Skor 3 (B):** Meminta izin kepada pengurus RT untuk tidak hadir dan menitipkan sumbangan dana bagi keperluan konsumsi warga.
- **Skor 2 (D):** Beristirahat di rumah pada pagi hari lalu menyempatkan diri menyapa warga sekitar saat kegiatan hampir selesai.
- **Skor 1 (C):** Mengirimkan pesan permohonan maaf di grup warga serta berjanji akan berpartisipasi pada agenda kerja bakti bulan depan.`,
    options: [
      { key: 'A', text: 'Menghadiri kerja bakti selama beberapa jam sesuai kemampuan fisik sambil membawakan minuman bagi para tetangga', score: 4 },
      { key: 'B', text: 'Meminta izin kepada pengurus RT untuk tidak hadir dan menitipkan sumbangan dana bagi keperluan konsumsi warga', score: 3 },
      { key: 'C', text: 'Mengirimkan pesan permohonan maaf di grup warga serta berjanji akan berpartisipasi pada agenda kerja bakti bulan depan', score: 1 },
      { key: 'D', text: 'Beristirahat di rumah pada pagi hari lalu menyempatkan diri menyapa warga sekitar saat kegiatan hampir selesai', score: 2 },
      { key: 'E', text: 'Mengatur waktu istirahat malam dengan baik agar tetap hadir bergotong royong membaur bersama warga di pagi hari', score: 5 },
    ],
  },
  {
    orderNumber: 89,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Terjadi kesalahpahaman antarpemuda dari dua kelompok warga yang berbeda latar belakang etnis di wilayah binaan Anda yang nyaris memicu bentrokan massal. Posisi Anda saat itu berada di dekat lokasi kejadian. Tindakan preventif yang Anda lakukan adalah...',
    explanation: `**Indikator: Perekat Bangsa & Resolusi Konflik Komunal (BerAKHLAK: Harmonis)**

**Rubrik Penilaian:**
- **Skor 5 (A):** Segera menghubungi aparat keamanan serta tokoh masyarakat kedua kubu untuk meredam ketegangan secara persuasif dan terukur.
- **Skor 4 (C):** Mengajak perwakilan kedua kelompok pemuda duduk bersama di tempat netral untuk menelusuri akar kesalahpahaman.
- **Skor 3 (B):** Membantu mengarahkan warga rentan menjauh dari area keributan sembari menunggu petugas kepolisian tiba di lokasi.
- **Skor 2 (D):** Merekam situasi di lokasi kejadian melalui gawai guna melengkapi bahan laporan kronologis kepada pimpinan instansi.
- **Skor 1 (E):** Menjauh dari titik kerumunan agar keselamatan diri terjaga sembari memantau perkembangan situasi dari jarak aman.`,
    options: [
      { key: 'A', text: 'Segera menghubungi aparat keamanan serta tokoh masyarakat kedua kubu untuk meredam ketegangan secara persuasif', score: 5 },
      { key: 'B', text: 'Membantu mengarahkan warga rentan menjauh dari area keributan sembari menunggu petugas kepolisian tiba di lokasi', score: 3 },
      { key: 'C', text: 'Mengajak perwakilan kedua kelompok pemuda duduk bersama di tempat netral untuk menelusuri akar kesalahpahaman', score: 4 },
      { key: 'D', text: 'Merekam situasi di lokasi kejadian melalui gawai guna melengkapi bahan laporan kronologis kepada pimpinan instansi', score: 2 },
      { key: 'E', text: 'Menjauh dari titik kerumunan agar keselamatan diri terjaga sembari memantau perkembangan situasi dari jarak aman', score: 1 },
    ],
  },

  // ==========================================
  // TEKNOLOGI INFORMASI & KOMUNIKASI (Soal 90 - 96)
  // ==========================================
  {
    orderNumber: 90,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Pemerintah menerapkan sistem persuratan dinas elektronik (*e-Office/Srikandi*) untuk menghentikan cetak kertas memo manual. Beberapa staf senior di unit kerja Anda merasa gagap teknologi (gaptek), mengeluh sistem baru menyulitkan, dan tetap meminta staf muda mencetakkan naskah dinas dalam bentuk fisik untuk dibaca. Sikap Anda adalah...',
    explanation: `**Indikator: Fasilitator Transformasi Digital & Literasi TIK (BerAKHLAK: Adaptif, Kompeten)**

**Rubrik Penilaian:**
- **Skor 5 (B):** Mendampingi staf senior secara sabar lewat praktik langsung dan menyiapkan panduan ringkas fitur utama aplikasi agar mereka segera mandiri.
- **Skor 4 (E):** Mengajak seluruh rekan satu ruangan menggelar sesi latihan bersama secara berkala untuk menguasai fitur e-Office.
- **Skor 3 (A):** Tetap membantu mencetakkan naskah dinas penting sembari perlahan mengenalkan tombol navigasi dasar aplikasi.
- **Skor 2 (C):** Menyampaikan kendala adaptasi staf senior dalam rapat evaluasi bidang agar pimpinan segera menentukan kebijakan.
- **Skor 1 (D):** Menyarankan staf senior membaca buku panduan resmi aplikasi secara mandiri agar terbiasa mengoperasikannya.`,
    options: [
      { key: 'A', text: 'Tetap membantu mencetakkan naskah dinas penting sembari perlahan mengenalkan tombol navigasi dasar aplikasi', score: 3 },
      { key: 'B', text: 'Mendampingi staf senior secara sabar lewat praktik langsung dan menyiapkan panduan ringkas fitur utama aplikasi', score: 5 },
      { key: 'C', text: 'Menyampaikan kendala adaptasi staf senior dalam rapat evaluasi bidang agar pimpinan segera menentukan kebijakan', score: 2 },
      { key: 'D', text: 'Menyarankan staf senior membaca buku panduan resmi aplikasi secara mandiri agar terbiasa mengoperasikannya', score: 1 },
      { key: 'E', text: 'Mengajak seluruh rekan satu ruangan menggelar sesi latihan bersama secara berkala untuk menguasai fitur e-Office', score: 4 },
    ],
  },
  {
    orderNumber: 91,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat sedang berada di kedai kopi bandara menunggu jadwal penerbangan tugas dinas, Anda harus mengirimkan draf dokumen kebijakan yang bersifat rahasia terbatas kepada atasan. Di kedai kopi tersebut tersedia jaringan Wi-Fi publik gratis tanpa sandi (*open Wi-Fi*). Langkah tepat yang Anda ambil terkait keamanan data adalah...',
    explanation: `**Indikator: Kesadaran Keamanan Siber & Perlindungan Data Kedinasan (BerAKHLAK: Akuntabel, Kompeten)**

**Rubrik Penilaian:**
- **Skor 5 (D):** Menghindari Wi-Fi publik terbuka dengan memakai *tethering* data pribadi serta mengaktifkan koneksi VPN resmi instansi saat mengirim dokumen.
- **Skor 4 (A):** Memanfaatkan sambungan *hotspot* seluler pribadi dari gawai Anda untuk mengirimkan draf dokumen tersebut dengan aman.
- **Skor 3 (B):** Mengamankan berkas dengan kata sandi arsip sebelum mengirimkannya melalui jaringan Wi-Fi terbuka kedai kopi.
- **Skor 2 (E):** Menggunakan Wi-Fi publik hanya sebentar saat mengunggah berkas lalu segera memutus sambungan jaringan perangkat.
- **Skor 1 (C):** Menggunakan Wi-Fi bandara karena pengiriman dilakukan melalui portal surat elektronik resmi milik instansi pemerintah.`,
    options: [
      { key: 'A', text: 'Memanfaatkan sambungan hotspot seluler pribadi dari gawai Anda untuk mengirimkan draf dokumen tersebut dengan aman', score: 4 },
      { key: 'B', text: 'Mengamankan berkas dengan kata sandi arsip sebelum mengirimkannya melalui jaringan Wi-Fi terbuka kedai kopi', score: 3 },
      { key: 'C', text: 'Menggunakan Wi-Fi bandara karena pengiriman dilakukan melalui portal surat elektronik resmi milik instansi pemerintah', score: 1 },
      { key: 'D', text: 'Menghindari Wi-Fi publik terbuka dengan memakai tethering data pribadi serta mengaktifkan koneksi VPN instansi', score: 5 },
      { key: 'E', text: 'Menggunakan Wi-Fi publik hanya sebentar saat mengunggah berkas lalu segera memutus sambungan jaringan perangkat', score: 2 },
    ],
  },
  {
    orderNumber: 92,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Di grup pesan instan WhatsApp keluarga besar Anda, salah seorang kerabat membagikan tautan artikel berita sensasional yang menyatakan bahwa program bantuan sosial terbaru kementerian tempat Anda bekerja adalah skema penipuan data pribadi. Pesan tersebut mulai dipercayai oleh anggota keluarga lainnya. Tindakan Anda adalah...',
    explanation: `**Indikator: Literasi Digital, Klarifikasi Hoaks, & Duta Komunikasi Publik (BerAKHLAK: Loyal, Akuntabel)**

**Rubrik Penilaian:**
- **Skor 5 (C):** Memberikan klarifikasi santun disertai tautan siaran pers resmi kementerian dan tips verifikasi berita digital kepada keluarga.
- **Skor 4 (E):** Menghubungi kerabat pengirim secara pribadi untuk meluruskan informasi serta memintanya mengoreksi pesan di grup.
- **Skor 3 (A):** Menuliskan pesan singkat di grup bahwa informasi tersebut tidak benar dan meminta keluarga tidak meneruskannya.
- **Skor 2 (B):** Tidak menanggapi unggahan tersebut karena menghindari diskusi isu pekerjaan di dalam ruang percakapan keluarga.
- **Skor 1 (D):** Meminta admin grup menghapus tautan artikel tersebut tanpa penjelasan agar tidak memicu perdebatan berkepanjangan.`,
    options: [
      { key: 'A', text: 'Menuliskan pesan singkat di grup bahwa informasi tersebut tidak benar dan meminta keluarga tidak meneruskannya', score: 3 },
      { key: 'B', text: 'Tidak menanggapi unggahan tersebut karena menghindari diskusi isu pekerjaan di dalam ruang percakapan keluarga', score: 2 },
      { key: 'C', text: 'Memberikan klarifikasi santun disertai tautan siaran pers resmi kementerian dan tips verifikasi berita digital', score: 5 },
      { key: 'D', text: 'Meminta admin grup menghapus tautan artikel tersebut tanpa penjelasan agar tidak memicu perdebatan berkepanjangan', score: 1 },
      { key: 'E', text: 'Menghubungi kerabat pengirim secara pribadi untuk meluruskan informasi serta memintanya mengoreksi pesan di grup', score: 4 },
    ],
  },
  {
    orderNumber: 93,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Perkembangan kecerdasan buatan (*Artificial Intelligence / AI*) berkembang sangat pesat dalam pengolahan data dan penyusunan draf dokumen. Pimpinan unit kerja meminta masukan bagaimana tim dapat memanfaatkan AI untuk efisiensi pembuatan laporan tahunan instansi tanpa melanggar etika dan kerahasiaan data negara. Usulan Anda adalah...',
    explanation: `**Indikator: Pemanfaatan Teknologi Mutakhir Secara Etis & Bertanggung Jawab (BerAKHLAK: Adaptif, Akuntabel)**

**Rubrik Penilaian:**
- **Skor 5 (A):** Memanfaatkan AI untuk menyusun kerangka analisis disertai verifikasi faktual ketat tanpa mengunggah data rahasia ke platform publik.
- **Skor 4 (D):** Mengusulkan penyusunan pedoman internal tata cara penggunaan perangkat AI secara aman bagi seluruh staf penyusun.
- **Skor 3 (B):** Membatasi pemanfaatan AI hanya untuk pengecekan ejaan dan perbaikan tata bahasa pada naskah akhir laporan dinas.
- **Skor 2 (E):** Memanfaatkan AI untuk menyusun draf narasi laporan secara otomatis agar beban waktu analisis tim berkurang drastis.
- **Skor 1 (C):** Menyarankan penundaan adopsi AI hingga tersedia regulasi nasional khusus mengenai tata kelola kecerdasan buatan.`,
    options: [
      { key: 'A', text: 'Memanfaatkan AI untuk menyusun kerangka analisis disertai verifikasi faktual ketat tanpa mengunggah data rahasia', score: 5 },
      { key: 'B', text: 'Membatasi pemanfaatan AI hanya untuk pengecekan ejaan dan perbaikan tata bahasa pada naskah akhir laporan dinas', score: 3 },
      { key: 'C', text: 'Menyarankan penundaan adopsi AI hingga tersedia regulasi nasional khusus mengenai tata kelola kecerdasan buatan', score: 1 },
      { key: 'D', text: 'Mengusulkan penyusunan pedoman internal tata cara penggunaan perangkat AI secara aman bagi seluruh staf penyusun', score: 4 },
      { key: 'E', text: 'Memanfaatkan AI untuk menyusun draf narasi laporan secara otomatis agar beban waktu analisis tim berkurang drastis', score: 2 },
    ],
  },
  {
    orderNumber: 94,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat pelaksanaan seleksi uji kompetensi berbasis CAT di sebuah kantor perwakilan daerah, genset utama tiba-tiba meledak dan pasokan listrik padam, sementara UPS cadangan hanya mampu bertahan selama 20 menit. Anda bertugas sebagai koordinator teknis TIK ujian. Tindakan taktis dan solutif Anda adalah...',
    explanation: `**Indikator: Manajemen Insiden Kritis TIK & Kontinjensi Sistem (BerAKHLAK: Adaptif, Berorientasi Pelayanan)**

**Rubrik Penilaian:**
- **Skor 5 (E):** Mengamankan cadangan jawaban peserta di server lokal, membekukan *timer* ujian, dan mengaktifkan suplai daya darurat secepatnya.
- **Skor 4 (B):** Membekukan sementara waktu ujian peserta sembari berkoordinasi menyambungkan jalur daya ke genset cadangan lain.
- **Skor 3 (A):** Menghentikan sesi ujian hari itu demi keamanan perangkat keras server dan menjadwalkan ulang pada sesi berikutnya.
- **Skor 2 (D):** Mengimbau peserta memaksimalkan sisa waktu daya baterai UPS selama 20 menit untuk menyelesaikan soal prioritas.
- **Skor 1 (C):** Menghubungi pengelola gedung untuk memastikan penyebab kerusakan genset sambil menunggu pasokan listrik PLN pulih.`,
    options: [
      { key: 'A', text: 'Menghentikan sesi ujian hari itu demi keamanan perangkat keras server dan menjadwalkan ulang pada sesi berikutnya', score: 3 },
      { key: 'B', text: 'Membekukan sementara waktu ujian peserta sembari berkoordinasi menyambungkan jalur daya ke genset cadangan lain', score: 4 },
      { key: 'C', text: 'Menghubungi pengelola gedung untuk memastikan penyebab kerusakan genset sambil menunggu pasokan listrik PLN pulih', score: 1 },
      { key: 'D', text: 'Mengimbau peserta memaksimalkan sisa waktu daya baterai UPS selama 20 menit untuk menyelesaikan soal prioritas', score: 2 },
      { key: 'E', text: 'Mengamankan cadangan jawaban peserta di server lokal, membekukan timer, dan mengaktifkan suplai daya darurat', score: 5 },
    ],
  },
  {
    orderNumber: 95,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda menerima pesan email yang mengatasnamakan "Administrator IT Pusat BKN" dengan tampilan menyerupai portal resmi, yang meminta Anda segera memperbarui data profil kepegawaian dengan mengeklik tautan terlampir dalam waktu 1x24 jam atau akun Anda akan dibekukan. Sikap Anda menghadapi email tersebut adalah...',
    explanation: `**Indikator: Kewaspadaan Kejahatan Siber (Phishing Detection) (BerAKHLAK: Akuntabel, Kompeten)**

**Rubrik Penilaian:**
- **Skor 5 (B):** Tidak mengeklik tautan, memverifikasi domain pengirim, dan melaporkan indikasi *phishing* tersebut ke tim CSIRT instansi untuk mitigasi kolektif.
- **Skor 4 (C):** Menandai pesan sebagai spam lalu memeriksa status kepegawaian langsung melalui portal resmi pada peramban terpisah.
- **Skor 3 (A):** Mengabaikan dan langsung menghapus pesan tersebut dari kotak masuk pribadi agar tidak terklik secara tidak sengaja.
- **Skor 2 (D):** Membalas alamat email pengirim guna meminta nomor surat tugas resmi terkait instruksi pemutakhiran data pegawai.
- **Skor 1 (E):** Meneruskan email tersebut ke grup internal rekan kerja untuk menanyakan apakah mereka juga menerima pesan serupa.`,
    options: [
      { key: 'A', text: 'Mengabaikan dan langsung menghapus pesan tersebut dari kotak masuk pribadi agar tidak terklik secara tidak sengaja', score: 3 },
      { key: 'B', text: 'Tidak mengeklik tautan, memverifikasi domain pengirim, dan melaporkan indikasi phishing ke tim CSIRT instansi', score: 5 },
      { key: 'C', text: 'Menandai pesan sebagai spam lalu memeriksa status kepegawaian langsung melalui portal resmi pada peramban terpisah', score: 4 },
      { key: 'D', text: 'Membalas alamat email pengirim guna meminta nomor surat tugas resmi terkait instruksi pemutakhiran data pegawai', score: 2 },
      { key: 'E', text: 'Meneruskan email tersebut ke grup internal rekan kerja untuk menanyakan apakah mereka juga menerima pesan serupa', score: 1 },
    ],
  },
  {
    orderNumber: 96,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Melihat antrean fisik pemohon pelayanan di kantor Anda yang kerap mengular sejak subuh hari, Anda memiliki ide untuk membuat sistem tiket antrean daring berbasis bot pesan instan sederhana yang bisa diakses langsung dari ponsel warga. Namun ide ini membutuhkan koordinasi lintas seksi dan izin pimpinan. Langkah inisiatif Anda adalah...',
    explanation: `**Indikator: Inovasi Digital & Sikap Proaktif Berkelanjutan (BerAKHLAK: Adaptif, Berorientasi Pelayanan)**

**Rubrik Penilaian:**
- **Skor 5 (D):** Menyusun proposal analisis kebutuhan serta alur kerja sistem bot untuk dikonsultasikan secara resmi dan terstruktur kepada atasan.
- **Skor 4 (A):** Mengajak rekan teknisi TIK merancang simulasi prototipe bot terlebih dahulu sebelum memaparkannya kepada atasan.
- **Skor 3 (B):** Menyampaikan gagasan pembuatan sistem antrean daring tersebut secara lisan pada sesi evaluasi bulanan instansi.
- **Skor 2 (E):** Mengujicobakan prototipe bot antrean secara terbatas di loket Anda tanpa melibatkan seksi lain terlebih dahulu.
- **Skor 1 (C):** Menjalankan alur antrean fisik yang sudah berlaku sesuai SOP sambil menunggu kebijakan digitalisasi dari kantor pusat.`,
    options: [
      { key: 'A', text: 'Mengajak rekan teknisi TIK merancang simulasi prototipe bot terlebih dahulu sebelum memaparkannya kepada atasan', score: 4 },
      { key: 'B', text: 'Menyampaikan gagasan pembuatan sistem antrean daring tersebut secara lisan pada sesi evaluasi bulanan instansi', score: 3 },
      { key: 'C', text: 'Menjalankan alur antrean fisik yang sudah berlaku sesuai SOP sambil menunggu kebijakan digitalisasi dari kantor pusat', score: 1 },
      { key: 'D', text: 'Menyusun proposal analisis kebutuhan serta alur kerja sistem bot untuk dikonsultasikan secara resmi kepada atasan', score: 5 },
      { key: 'E', text: 'Mengujicobakan prototipe bot antrean secara terbatas di loket Anda tanpa melibatkan seksi lain terlebih dahulu', score: 2 },
    ],
  },

  // ==========================================
  // PROFESIONALISME (Soal 97 - 104)
  // ==========================================
  {
    orderNumber: 97,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Pukul 15.30 WIB menjelang akhir jam kerja, atasan Anda mendadak menugaskan Anda untuk menyusun materi bahan paparan Menteri untuk rapat kerja di DPR besok pagi pukul 08.00 WIB. Padahal Anda sudah memiliki janji makan malam merayakan ulang tahun anak Anda di rumah. Sikap profesional Anda dalam menyikapi situasi mendesak ini adalah...',
    explanation: `**Indikator: Manajemen Tekanan, Komitmen Tugas, & Solusi Bertanggung Jawab (BerAKHLAK: Akuntabel, Loyal)**

**Rubrik Penilaian:**
- **Skor 5 (C):** Menerima tugas dengan penuh tanggung jawab, memberi pengertian secara bijak kepada keluarga, dan menuntaskan bahan paparan berkualitas hingga selesai.
- **Skor 4 (B):** Meminta izin atasan untuk berkolaborasi dengan rekan sejawat guna mempercepat penyusunan paparan sebelum pulang.
- **Skor 3 (E):** Menyusun kerangka materi secara cepat dengan memodifikasi bahan paparan lama agar tidak terlambat pulang ke rumah.
- **Skor 2 (A):** Meminta izin pulang tepat waktu terlebih dahulu dan berjanji mengerjakan paparan dari rumah setelah acara selesai.
- **Skor 1 (D):** Menyampaikan secara jujur adanya agenda keluarga yang sudah lama direncanakan agar tugas dapat dialihkan ke staf lain.`,
    options: [
      { key: 'A', text: 'Meminta izin pulang tepat waktu terlebih dahulu dan berjanji mengerjakan paparan dari rumah setelah acara selesai', score: 2 },
      { key: 'B', text: 'Meminta izin atasan untuk berkolaborasi dengan rekan sejawat guna mempercepat penyusunan paparan sebelum pulang', score: 4 },
      { key: 'C', text: 'Menerima tugas dengan penuh tanggung jawab, memberi pengertian kepada keluarga, dan menuntaskan bahan paparan', score: 5 },
      { key: 'D', text: 'Menyampaikan secara jujur adanya agenda keluarga yang sudah lama direncanakan agar tugas dapat dialihkan ke staf lain', score: 1 },
      { key: 'E', text: 'Menyusun kerangka materi dengan memodifikasi paparan lama agar tidak terlambat pulang', score: 3 },
    ],
  },
  {
    orderNumber: 98,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda sedang menghadapi masalah pribadi yang cukup berat dalam urusan keluarga yang menguras emosi dan pikiran Anda. Namun di meja kantor, setumpuk berkas verifikasi anggaran yang membutuhkan ketelitian tinggi sudah menunggu tanda tangan dan telaah Anda. Cara Anda menjaga profesionalitas kerja adalah...',
    explanation: `**Indikator: Pemisahan Emosi Pribadi dengan Tanggung Jawab Profesional (BerAKHLAK: Akuntabel)**

**Rubrik Penilaian:**
- **Skor 5 (D):** Mengelola emosi dengan matang, memisahkan urusan pribadi dari tugas dinas, serta memfokuskan ketelitian penuh pada berkas anggaran.
- **Skor 4 (A):** Mengambil jeda istirahat sejenak untuk menenangkan pikiran sebelum mulai memeriksa berkas secara bertahap.
- **Skor 3 (B):** Tetap memproses verifikasi berkas sambil sesekali bertukar cerita ringan dengan rekan kerja untuk mengurangi beban.
- **Skor 2 (E):** Mengajukan izin pulang lebih awal demi menenangkan pikiran agar tidak terjadi kesalahan verifikasi di kemudian hari.
- **Skor 1 (C):** Menunda telaah berkas yang berisiko tinggi hingga keesokan hari dan memfokuskan diri pada tugas administratif ringan.`,
    options: [
      { key: 'A', text: 'Mengambil jeda istirahat sejenak untuk menenangkan pikiran sebelum mulai memeriksa berkas secara bertahap', score: 4 },
      { key: 'B', text: 'Tetap memproses verifikasi berkas sambil sesekali bertukar cerita ringan dengan rekan kerja untuk mengurangi beban', score: 3 },
      { key: 'C', text: 'Menunda telaah berkas yang berisiko tinggi hingga keesokan hari dan memfokuskan diri pada tugas administratif ringan', score: 1 },
      { key: 'D', text: 'Mengelola emosi dengan matang, memisahkan urusan pribadi dari tugas dinas, serta memfokuskan ketelitian pada berkas', score: 5 },
      { key: 'E', text: 'Mengajukan izin pulang lebih awal demi menenangkan pikiran agar tidak terjadi kesalahan verifikasi di kemudian hari', score: 2 },
    ],
  },
  {
    orderNumber: 99,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Setelah menyerahkan laporan hasil audit internal kepada Kepala Dinas, Anda baru menyadari terdapat kekeliruan perhitungan saldo kas senilai ratusan juta rupiah akibat kesalahan rumus formula Excel yang Anda buat. Laporan tersebut belum sempat dipublikasikan ke BPK. Sikap yang mencerminkan akuntabilitas profesional adalah...',
    explanation: `**Indikator: Kejujuran Intelektual, Akuntabilitas, & Keberanian Mengakui Kesalahan (BerAKHLAK: Akuntabel)**

**Rubrik Penilaian:**
- **Skor 5 (B):** Segera menghadap pimpinan untuk mengakui kekeliruan secara terbuka serta menyerahkan naskah revisi yang telah dikoreksi secara akurat.
- **Skor 4 (E):** Menarik kembali berkas laporan melalui staf tata usaha pimpinan untuk ditukar dengan lampiran yang sudah direvisi.
- **Skor 3 (A):** Menyiapkan draf perbaikan terlebih dahulu dan baru menyerahkannya apabila Kepala Dinas menanyakan kejanggalan angka.
- **Skor 2 (D):** Mengoreksi data di sistem komputer dan menyampaikan secara informal kepada tim penyusun agar segera disesuaikan.
- **Skor 1 (C):** Mencatat kekeliruan tersebut sebagai bahan perbaikan pada laporan audit periode berikutnya agar tidak terulang lagi.`,
    options: [
      { key: 'A', text: 'Menyiapkan draf perbaikan terlebih dahulu dan baru menyerahkannya apabila Kepala Dinas menanyakan kejanggalan angka', score: 3 },
      { key: 'B', text: 'Segera menghadap pimpinan untuk mengakui kekeliruan secara terbuka serta menyerahkan naskah revisi yang telah dikoreksi', score: 5 },
      { key: 'C', text: 'Mencatat kekeliruan tersebut sebagai bahan perbaikan pada laporan audit periode berikutnya agar tidak terulang lagi', score: 1 },
      { key: 'D', text: 'Mengoreksi data di sistem komputer dan menyampaikan secara informal kepada tim penyusun agar segera disesuaikan', score: 2 },
      { key: 'E', text: 'Menarik kembali berkas laporan melalui staf tata usaha pimpinan untuk ditukar dengan lampiran yang sudah direvisi', score: 4 },
    ],
  },
  {
    orderNumber: 100,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Seorang pejabat eselon di instansi Anda menitipkan sebuah perusahaan penyedia milik kerabatnya agar diloloskan dalam evaluasi kualifikasi teknis lelang pengadaan kendaraan dinas, meskipun dokumen teknis perusahaan tersebut tidak memenuhi syarat kapasitas minimum. Sikap Anda sebagai pejabat pengadaan adalah...',
    explanation: `**Indikator: Keteguhan Integritas & Kepatuhan Prinsip Pengadaan (BerAKHLAK: Akuntabel, Loyal pada Aturan)**

**Rubrik Penilaian:**
- **Skor 5 (E):** Menolak titipan secara profesional sesuai regulasi pengadaan dan menilai seluruh peserta lelang secara objektif dan transparan.
- **Skor 4 (B):** Menjelaskan dengan santun kepada pejabat tersebut bahwa sistem LPSE otomatis menggugurkan berkas yang kurang syarat.
- **Skor 3 (D):** Menunda penetapan hasil evaluasi sambil meminta arahan pertimbangan hukum dari bagian inspektorat daerah.
- **Skor 2 (A):** Memberikan kesempatan perpanjangan waktu melengkapi dokumen kualifikasi sebelum jadwal pengumuman resmi ditutup.
- **Skor 1 (C):** Menyampaikan berkas tersebut apa adanya kepada ketua panitia lelang agar keputusan akhir diambil secara kolektif.`,
    options: [
      { key: 'A', text: 'Memberikan kesempatan perpanjangan waktu melengkapi dokumen kualifikasi sebelum jadwal pengumuman resmi ditutup', score: 2 },
      { key: 'B', text: 'Menjelaskan dengan santun kepada pejabat tersebut bahwa sistem LPSE otomatis menggugurkan berkas yang kurang syarat', score: 4 },
      { key: 'C', text: 'Menyampaikan berkas tersebut apa adanya kepada ketua panitia lelang agar keputusan akhir diambil secara kolektif', score: 1 },
      { key: 'D', text: 'Menunda penetapan hasil evaluasi sambil meminta arahan pertimbangan hukum dari bagian inspektorat daerah', score: 3 },
      { key: 'E', text: 'Menolak titipan secara profesional sesuai regulasi pengadaan dan menilai seluruh peserta lelang secara objektif', score: 5 },
    ],
  },
  {
    orderNumber: 101,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Dinas tempat Anda bekerja belum mengalokasikan anggaran untuk pelatihan peningkatan kompetensi keahlian sertifikasi kehumasan/analisis data yang sangat Anda butuhkan untuk menunjang mutu hasil kerja Anda. Sikap pengembangan diri mandiri yang Anda ambil adalah...',
    explanation: `**Indikator: Kemandirian Belajar & Pengembangan Kapasitas Berkelanjutan (BerAKHLAK: Kompeten)**

**Rubrik Penilaian:**
- **Skor 5 (A):** Mengikuti kursus daring bereputasi secara mandiri dan menerapkan keahlian baru tersebut untuk peningkatan mutu kerja instansi.
- **Skor 4 (D):** Mempelajari materi terkait secara otodidak melalui literatur terbuka dan berdiskusi bersama rekan sejawat di kantor.
- **Skor 3 (B):** Mengajukan usulan kebutuhan pelatihan resmi dalam perencanaan anggaran tahun berikutnya agar terakomodasi DIPA.
- **Skor 2 (E):** Memfokuskan diri pada penyelesaian tugas rutin sesuai uraian jabatan tanpa memaksakan target sertifikasi tambahan.
- **Skor 1 (C):** Menyesuaikan standar target pekerjaan dengan kapasitas yang dimiliki saat ini sampai fasilitas pelatihan tersedia.`,
    options: [
      { key: 'A', text: 'Mengikuti kursus daring bereputasi secara mandiri dan menerapkan keahlian baru tersebut untuk peningkatan mutu kerja', score: 5 },
      { key: 'B', text: 'Mengajukan usulan kebutuhan pelatihan resmi dalam perencanaan anggaran tahun berikutnya agar terakomodasi DIPA', score: 3 },
      { key: 'C', text: 'Menyesuaikan standar target pekerjaan dengan kapasitas yang dimiliki saat ini sampai fasilitas pelatihan tersedia', score: 1 },
      { key: 'D', text: 'Mempelajari materi terkait secara otodidak melalui literatur terbuka dan berdiskusi bersama rekan sejawat', score: 4 },
      { key: 'E', text: 'Memfokuskan diri pada penyelesaian tugas rutin sesuai uraian jabatan tanpa memaksakan target sertifikasi tambahan', score: 2 },
    ],
  },
  {
    orderNumber: 102,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda dimutasi dari Bagian Kehumasan ke Bagian Pengelolaan Aset dan Barang Milik Daerah (BMD), sebuah bidang kerja yang sama sekali baru dan belum pernah Anda pelajari sebelumnya. Sikap Anda menghadapi rotasi jabatan ini adalah...',
    explanation: `**Indikator: Agilitas Belajar & Kemampuan Beradaptasi Cepat (BerAKHLAK: Adaptif, Kompeten)**

**Rubrik Penilaian:**
- **Skor 5 (C):** Memandang mutasi sebagai peluang belajar dengan mendalami regulasi aset dan cepat menyesuaikan ritme kerja baru.
- **Skor 4 (E):** Berkoordinasi aktif dengan pejabat pengelola sebelumnya untuk mempelajari alur penatausahaan inventaris aset.
- **Skor 3 (A):** Menjalankan tugas administrasi dasar secara bertahap sambil terus meminta pendampingan rekan di ruangan baru.
- **Skor 2 (B):** Mengajukan permohonan evaluasi penempatan ke bagian kepegawaian agar ditempatkan sesuai latar belakang keilmuan.
- **Skor 1 (D):** Menunggu jadwal bimbingan teknis resmi dari pemerintah pusat sebelum mulai menangani pencatatan aset strategis.`,
    options: [
      { key: 'A', text: 'Menjalankan tugas administrasi dasar secara bertahap sambil terus meminta pendampingan rekan di ruangan baru', score: 3 },
      { key: 'B', text: 'Mengajukan permohonan evaluasi penempatan ke bagian kepegawaian agar ditempatkan sesuai latar belakang keilmuan', score: 2 },
      { key: 'C', text: 'Memandang mutasi sebagai peluang belajar dengan mendalami regulasi aset dan cepat menyesuaikan ritme kerja', score: 5 },
      { key: 'D', text: 'Menunggu jadwal bimbingan teknis resmi dari pemerintah pusat sebelum mulai menangani pencatatan aset strategis', score: 1 },
      { key: 'E', text: 'Berkoordinasi aktif dengan pejabat pengelola sebelumnya untuk mempelajari alur penatausahaan inventaris aset', score: 4 },
    ],
  },
  {
    orderNumber: 103,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Dalam sesi evaluasi kinerja berkala triwulanan, atasan Anda melontarkan kritik yang sangat tajam dan bernada keras terhadap cara penyajian infografis capaian kinerja unit Anda di depan seluruh rekan sejawat. Reaksi emosional dan profesional Anda adalah...',
    explanation: `**Indikator: Kematangan Emosi & Penerimaan Umpan Balik Kritis (BerAKHLAK: Akuntabel, Kompeten)**

**Rubrik Penilaian:**
- **Skor 5 (B):** Menerima masukan dengan kepala dingin, mencatat poin perbaikan esensial, dan segera menyempurnakan infografis menjadi lebih akurat.
- **Skor 4 (D):** Mendengarkan kritik dengan tenang serta meminta waktu khusus seusai rapat untuk meminta arahan perbaikan mendalam.
- **Skor 3 (A):** Menerima kritik tersebut dengan diam meski merasa canggung dan kurang percaya diri di hadapan rekan kerja lain.
- **Skor 2 (E):** Menjelaskan bahwa keterbatasan waktu dan data dari unit lain memengaruhi hasil akhir tampilan infografis tersebut.
- **Skor 1 (C):** Memberikan pembelaan langsung dalam rapat bahwa format penyajian tersebut mengikuti contoh laporan tahun sebelumnya.`,
    options: [
      { key: 'A', text: 'Menerima kritik tersebut dengan diam meski merasa canggung dan kurang percaya diri di hadapan rekan kerja lain', score: 3 },
      { key: 'B', text: 'Menerima masukan dengan kepala dingin, mencatat poin perbaikan esensial, dan segera menyempurnakan infografis', score: 5 },
      { key: 'C', text: 'Memberikan pembelaan langsung dalam rapat bahwa format penyajian tersebut mengikuti contoh laporan tahun sebelumnya', score: 1 },
      { key: 'D', text: 'Mendengarkan kritik dengan tenang serta meminta waktu khusus seusai rapat untuk meminta arahan perbaikan mendalam', score: 4 },
      { key: 'E', text: 'Menjelaskan bahwa keterbatasan waktu dan data dari unit lain memengaruhi hasil akhir tampilan infografis tersebut', score: 2 },
    ],
  },
  {
    orderNumber: 104,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Ketika Kepala Seksi dan seluruh jajaran pimpinan sedang dinas luar kota selama tiga hari penuh, suasana kantor menjadi lengang dan beberapa rekan kerja mulai datang terlambat, pulang lebih cepat, serta asyik bermain gim daring di jam dinas. Sikap Anda adalah...',
    explanation: `**Indikator: Integritas Diri, Kedisiplinan Mandiri, & Nilai Etos Kerja (BerAKHLAK: Akuntabel)**

**Rubrik Penilaian:**
- **Skor 5 (D):** Tetap berdisiplin penuh mematuhi jam kerja dan menuntaskan target kinerja secara konsisten tanpa memerlukan pengawasan langsung.
- **Skor 4 (B):** Menjaga kedisiplinan kerja pribadi serta mengingatkan rekan terdekat secara santun agar tetap fokus pada tugas.
- **Skor 3 (A):** Menuntaskan pekerjaan pribadi terlebih dahulu lalu bergabung dalam obrolan santai bersama rekan kerja lainnya.
- **Skor 2 (E):** Tetap berada di meja kerja masing-masing sambil ikut menikmati suasana santai kantor agar tidak dianggap kaku.
- **Skor 1 (C):** Menyesuaikan ritme kehadiran dengan kondisi ruangan yang lengang asalkan tugas pokok mingguan tidak terbengkalai.`,
    options: [
      { key: 'A', text: 'Menuntaskan pekerjaan pribadi terlebih dahulu lalu bergabung dalam obrolan santai bersama rekan kerja lainnya', score: 3 },
      { key: 'B', text: 'Menjaga kedisiplinan kerja pribadi serta mengingatkan rekan terdekat secara santun agar tetap fokus pada tugas', score: 4 },
      { key: 'C', text: 'Menyesuaikan ritme kehadiran dengan kondisi ruangan yang lengang asalkan tugas pokok mingguan tidak terbengkalai', score: 1 },
      { key: 'D', text: 'Tetap berdisiplin penuh mematuhi jam kerja dan menuntaskan target kinerja secara konsisten tanpa pengawasan', score: 5 },
      { key: 'E', text: 'Tetap berada di meja kerja masing-masing sambil ikut menikmati suasana santai kantor agar tidak dianggap kaku', score: 2 },
    ],
  },

  // ==========================================
  // ANTI RADIKALISME (Soal 105 - 110)
  // ==========================================
  {
    orderNumber: 105,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Anda memperhatikan seorang rekan kerja satu ruangan yang belakangan ini kerap mengunggah status dan video di media sosial yang mengkafirkan kelompok lain, mempropagandakan kebencian terhadap lambang negara burung Garuda, dan mengajak pengikutnya mengganti sistem pemerintahan demokrasi dengan khilafah. Sikap Anda adalah...',
    explanation: `**Indikator: Deteksi Dini & Pencegahan Penyebaran Ideologi Radikal (BerAKHLAK: Loyal)**

**Rubrik Penilaian:**
- **Skor 5 (A):** Mengingatkan rekan secara empat mata terkait sumpah ASN pada Pancasila lalu melaporkan bukti konten ke pejabat pembina kepegawaian.
- **Skor 4 (D):** Mendokumentasikan bukti unggahan tersebut dan melaporkannya secara rahasia kepada unit kepatuhan internal instansi.
- **Skor 3 (E):** Menuliskan komentar sanggahan secara terbuka pada unggahannya untuk meluruskan pandangan kebangsaan tersebut.
- **Skor 2 (B):** Membisukan notifikasi serta memutus pertemanan media sosialnya agar aktivitas kerja di kantor tidak terganggu.
- **Skor 1 (C):** Memahami unggahan tersebut sebagai bentuk ekspresi pandangan pribadi di luar jam kerja selama tugas kantor selesai.`,
    options: [
      { key: 'A', text: 'Mengingatkan rekan secara empat mata terkait sumpah ASN pada Pancasila lalu melaporkan bukti ke pembina kepegawaian', score: 5 },
      { key: 'B', text: 'Membisukan notifikasi serta memutus pertemanan media sosialnya agar aktivitas kerja di kantor tidak terganggu', score: 2 },
      { key: 'C', text: 'Memahami unggahan tersebut sebagai bentuk ekspresi pandangan pribadi di luar jam kerja selama tugas kantor selesai', score: 1 },
      { key: 'D', text: 'Mendokumentasikan bukti unggahan tersebut dan melaporkannya secara rahasia kepada unit kepatuhan internal instansi', score: 4 },
      { key: 'E', text: 'Menuliskan komentar sanggahan secara terbuka pada unggahannya untuk meluruskan pandangan kebangsaan tersebut', score: 3 },
    ],
  },
  {
    orderNumber: 106,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Anda diajak oleh seorang senior di kantor untuk menghadiri kajian keagamaan terbatas di sebuah rumah kontrakan tertutup di luar jam kantor. Dalam kajian pertemuan pertama, penceramah secara eksplisit mendoktrinasi peserta agar menolak taat pada hukum positif negara Republik Indonesia, mengharamkan hormat bendera, dan menganjurkan baiat setia kepada amir kelompok rahasia. Sikap tegas Anda adalah...',
    explanation: `**Indikator: Keteguhan Ideologi Kebangsaan & Sikap Anti-Infiltrasi Ekstremisme (BerAKHLAK: Loyal)**

**Rubrik Penilaian:**
- **Skor 5 (D):** Menolak keterlibatan secara tegas, meninggalkan jaringan kajian tertutup tersebut, dan melapor ke atasan berwenang untuk mitigasi.
- **Skor 4 (B):** Segera berpamitan meninggalkan lokasi saat materi mengarah pada penolakan konstitusi dan tidak kembali lagi.
- **Skor 3 (A):** Menyimak acara hingga selesai demi menghormati undangan senior namun menolak mengikuti sesi pengucapan baiat.
- **Skor 2 (E):** Tetap menjaga sikap tenang hingga acara usai lalu secara perlahan menjauhi ajakan pertemuan dari senior tersebut.
- **Skor 1 (C):** Mengikuti forum kajian tersebut sampai tuntas sebagai bahan wawasan perbandingan tanpa berniat mempraktikkannya.`,
    options: [
      { key: 'A', text: 'Menyimak acara hingga selesai demi menghormati undangan senior namun menolak mengikuti sesi pengucapan baiat', score: 3 },
      { key: 'B', text: 'Segera berpamitan meninggalkan lokasi saat materi mengarah pada penolakan konstitusi dan tidak kembali lagi', score: 4 },
      { key: 'C', text: 'Mengikuti forum kajian tersebut sampai tuntas sebagai bahan wawasan perbandingan tanpa berniat mempraktikkannya', score: 1 },
      { key: 'D', text: 'Menolak keterlibatan secara tegas, meninggalkan jaringan kajian tertutup tersebut, dan melapor ke atasan berwenang', score: 5 },
      { key: 'E', text: 'Tetap menjaga sikap tenang hingga acara usai lalu secara perlahan menjauhi ajakan pertemuan dari senior tersebut', score: 2 },
    ],
  },
  {
    orderNumber: 107,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Pada saat pelaksanaan upacara peringatan Hari Pahlawan di halaman kantor instansi, Anda melihat beberapa orang pegawai baru dengan sengaja bersembunyi di toilet belakang dan secara terang-terangan menolak berdiri memberi hormat saat lagu kebangsaan Indonesia Raya berkumandang dengan dalih pemahaman ideologi tertentu. Langkah yang Anda ambil adalah...',
    explanation: `**Indikator: Disiplin Kehormatan Lambang Negara & Pembinaan Komitmen Kebangsaan (BerAKHLAK: Loyal)**

**Rubrik Penilaian:**
- **Skor 5 (C):** Menegur secara santun usai upacara, menjelaskan kedudukan hukum simbol negara, serta melaporkannya ke bagian kepegawaian untuk pembinaan.
- **Skor 4 (A):** Mengajak mereka berdiskusi usai upacara bahwa menghormati simbol negara merupakan kewajiban etika seluruh ASN.
- **Skor 3 (E):** Mendokumentasikan pelanggaran disiplin apel tersebut untuk langsung diteruskan kepada panitia pelaksana upacara.
- **Skor 2 (B):** Menganggap sikap tersebut sebagai persoalan keyakinan pribadi yang tidak perlu dibesar-besarkan di lingkungan kerja.
- **Skor 1 (D):** Membiarkan hal tersebut karena menganggap pembinaan kedisiplinan peserta upacara merupakan tugas petugas provost.`,
    options: [
      { key: 'A', text: 'Mengajak mereka berdiskusi usai upacara bahwa menghormati simbol negara merupakan kewajiban etika seluruh ASN', score: 4 },
      { key: 'B', text: 'Menganggap sikap tersebut sebagai persoalan keyakinan pribadi yang tidak perlu dibesar-besarkan di lingkungan kerja', score: 2 },
      { key: 'C', text: 'Menegur secara santun usai upacara, menjelaskan kedudukan hukum simbol negara, serta melaporkannya ke kepegawaian', score: 5 },
      { key: 'D', text: 'Membiarkan hal tersebut karena menganggap pembinaan kedisiplinan peserta upacara merupakan tugas petugas provost', score: 1 },
      { key: 'E', text: 'Mendokumentasikan pelanggaran disiplin apel tersebut untuk langsung diteruskan kepada panitia pelaksana upacara', score: 3 },
    ],
  },
  {
    orderNumber: 108,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Seorang tamu kedinasan yang sedang menunggu pelayanan di ruang lobi tiba-tiba berteriak dengan lantang menyebarkan selebaran berisi propaganda anti-Pancasila dan melontarkan ujaran kebencian provokatif yang menghasut warga di ruang tunggu agar memberontak kepada pemerintah yang sah. Respon sigap Anda adalah...',
    explanation: `**Indikator: Kesiapsiagaan Krisis Kamtibmas & Netralisasi Ancaman Radikalisme (BerAKHLAK: Loyal)**

**Rubrik Penilaian:**
- **Skor 5 (B):** Berkoordinasi cepat dengan petugas keamanan untuk mengamankan pelaku dan selebaran serta menenangkan warga di ruang lobi.
- **Skor 4 (E):** Meminta petugas keamanan segera mengamankan selebaran serta mengarahkan tamu tersebut menuju pos penjagaan kantor.
- **Skor 3 (A):** Mendatangi tamu tersebut di ruang lobi untuk berdialog langsung guna membantah isi selebaran yang dibagikannya.
- **Skor 2 (D):** Mengarahkan warga di ruang tunggu untuk segera menjauh dari area lobi hingga tamu tersebut selesai menyampaikan orasi.
- **Skor 1 (C):** Meminta petugas resepsionis menutup sementara akses pintu masuk ruangan kerja agar aktivitas staf tidak terganggu.`,
    options: [
      { key: 'A', text: 'Mendatangi tamu tersebut di ruang lobi untuk berdialog langsung guna membantah isi selebaran yang dibagikannya', score: 3 },
      { key: 'B', text: 'Berkoordinasi cepat dengan petugas keamanan untuk mengamankan pelaku dan selebaran serta menenangkan warga di lobi', score: 5 },
      { key: 'C', text: 'Meminta petugas resepsionis menutup sementara akses pintu masuk ruangan kerja agar aktivitas staf tidak terganggu', score: 1 },
      { key: 'D', text: 'Mengarahkan warga di ruang tunggu untuk segera menjauh dari area lobi hingga tamu tersebut selesai menyampaikan orasi', score: 2 },
      { key: 'E', text: 'Meminta petugas keamanan segera mengamankan selebaran serta mengarahkan tamu tersebut menuju pos penjagaan kantor', score: 4 },
    ],
  },
  {
    orderNumber: 109,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Dalam grup percakapan internal pegawai instansi, seorang staf senior mengirimkan opini tulisan panjang yang mengkritisi keabsahan dasar negara Pancasila dan berargumen bahwa bencana alam di Indonesia hanya akan berhenti apabila NKRI diubah menjadi negara berasaskan teokrasi keagamaan radikal tertentu. Tanggapan profesional Anda di grup tersebut adalah...',
    explanation: `**Indikator: Menjaga Netralitas Media Internal & Keteguhan Ideologi NKRI (BerAKHLAK: Loyal)**

**Rubrik Penilaian:**
- **Skor 5 (E):** Mengingatkan fungsi grup dinas, menegaskan konsensus final Pancasila, serta melaporkannya ke pengawas etika ASN untuk pembinaan.
- **Skor 4 (B):** Mengingatkan secara terbuka di grup bahwa kanal komunikasi dinas terikat kode etik dan netralitas ideologi ASN.
- **Skor 3 (A):** Mengalihkan percakapan grup dengan membagikan informasi agenda dinas agar pesan tersebut segera tertimbun ke atas.
- **Skor 2 (C):** Menyampaikan ketidaksetujuan dengan nada emosional di grup agar staf senior tersebut segera menarik kembali pesannya.
- **Skor 1 (D):** Menganggap opini tersebut sebatas wacana diskusi konseptual yang tidak akan memengaruhi pelaksanaan tugas dinas.`,
    options: [
      { key: 'A', text: 'Mengalihkan percakapan grup dengan membagikan informasi agenda dinas agar pesan tersebut segera tertimbun ke atas', score: 3 },
      { key: 'B', text: 'Mengingatkan secara terbuka di grup bahwa kanal komunikasi dinas terikat kode etik dan netralitas ideologi ASN', score: 4 },
      { key: 'C', text: 'Menyampaikan ketidaksetujuan dengan nada emosional di grup agar staf senior tersebut segera menarik kembali pesannya', score: 2 },
      { key: 'D', text: 'Menganggap opini tersebut sebatas wacana diskusi konseptual yang tidak akan memengaruhi pelaksanaan tugas dinas', score: 1 },
      { key: 'E', text: 'Mengingatkan fungsi grup dinas, menegaskan konsensus final Pancasila, serta melaporkannya ke pengawas etika ASN', score: 5 },
    ],
  },
  {
    orderNumber: 110,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Sebagai seorang ASN muda yang aktif di organisasi kemasyarakatan pemuda, Anda mendapati fenomena banyak remaja di lingkungan sekitar yang rentan terpapar narasi intoleransi dan ujaran kebencian di media sosial akibat minimnya pemahaman moderasi beragama dan wawasan kebangsaan. Peran inisiatif yang dapat Anda kembangkan adalah...',
    explanation: `**Indikator: Kontribusi Aktif Penguatan Moderasi & Ketahanan Ideologi Generasi Muda (BerAKHLAK: Loyal, Kolaboratif)**

**Rubrik Penilaian:**
- **Skor 5 (A):** Menginisiasi workshop literasi digital serta kampanye konten moderasi beragama bersama komunitas dan tokoh lintas agama secara berkelanjutan.
- **Skor 4 (C):** Menyelenggarakan forum diskusi kepemudaan berkala di balai warga guna membedah bahaya hoaks dan narasi intoleran.
- **Skor 3 (D):** Membagikan bahan bacaan ringkas mengenai nilai-nilai kebangsaan kepada para remaja di lingkungan tempat tinggal.
- **Skor 2 (B):** Mengusulkan pembatasan akses konten media sosial di balai pemuda melalui pengawasan pengurus lingkungan setempat.
- **Skor 1 (E):** Menyarankan orang tua dan pihak sekolah memperketat pengawasan penggunaan gawai pada jam belajar remaja di rumah.`,
    options: [
      { key: 'A', text: 'Menginisiasi workshop literasi digital serta kampanye konten moderasi beragama bersama komunitas dan tokoh lintas agama', score: 5 },
      { key: 'B', text: 'Mengusulkan pembatasan akses konten media sosial di balai pemuda melalui pengawasan pengurus lingkungan setempat', score: 2 },
      { key: 'C', text: 'Menyelenggarakan forum diskusi kepemudaan berkala di balai warga guna membedah bahaya hoaks dan narasi intoleran', score: 4 },
      { key: 'D', text: 'Membagikan bahan bacaan ringkas mengenai nilai-nilai kebangsaan kepada para remaja di lingkungan tempat tinggal', score: 3 },
      { key: 'E', text: 'Menyarankan orang tua dan pihak sekolah memperketat pengawasan penggunaan gawai pada jam belajar remaja di rumah', score: 1 },
    ],
  },
];
