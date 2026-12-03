import { SeedQuestion } from './data-skd2-twk';

export const tkpQuestionsPaket1: SeedQuestion[] = [
  // ==========================================
  // PELAYANAN PUBLIK (Soal 66 - 73)
  // ==========================================
  {
    orderNumber: 66,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Anda bertugas di bagian layanan informasi publik rumah sakit daerah. Saat jam istirahat siang tinggal 5 menit lagi, datang seorang anggota keluarga pasien dari luar kota yang kebingungan mengurus persyaratan administrasi penjaminan BPJS Kesehatan karena berkas rujukan dari puskesmas tertinggal. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi C (5) menunda istirahat sejenak untuk membantu pengecekan rujukan elektronik sehingga kendala warga langsung tertangani. Opsi A (4) memberi panduan lengkap dan opsi layanan daring agar segera diurus setelah istirahat. Opsi D (3) mengarahkan ke petugas piket layanan darurat. Opsi B (2) meminta menunggu jam layanan dibuka kembali sesuai jadwal. Opsi E (1) berpegang kaku pada berkas fisik dan batas jam istirahat.',
    options: [
      { key: 'A', text: 'Menjelaskan rincian berkas yang diperlukan dengan ramah serta memberi kontak layanan puskesmas untuk verifikasi cepat', score: 4 },
      { key: 'B', text: 'Mempersilakan keluarga pasien menunggu di ruang tunggu hingga loket layanan dibuka kembali pada pukul 13.00 WIB', score: 2 },
      { key: 'C', text: 'Menunda istirahat sejenak untuk mengecek status rujukan elektronik di sistem agar penjaminan dapat diproses segera', score: 5 },
      { key: 'D', text: 'Mengarahkan keluarga pasien ke loket petugas piket darurat agar keperluannya tetap terlayani selama jam istirahat', score: 3 },
      { key: 'E', text: 'Menjelaskan secara sopan bahwa verifikasi hanya dapat diproses setelah berkas rujukan fisik asli diserahkan di loket', score: 1 },
    ],
  },
  {
    orderNumber: 67,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang pemohon layanan perizinan mengeluh dengan nada tinggi di depan loket karena merasa dipingpong antar-meja akibat informasi persyaratan yang berbeda antara situs web instansi dan petugas jaga kemarin. Tindakan Anda yang paling tepat adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi D (5) menenangkan pemohon, menuntaskan verifikasi berkasnya sesuai aturan terbaru, sekaligus mengusulkan pembaruan konten web agar akar masalah tidak berulang. Opsi B (4) bersikap tenang, meminta maaf, dan langsung memproses berkasnya. Opsi A (3) mengantar pemohon menemui kepala seksi untuk klarifikasi aturan. Opsi E (2) menjelaskan perbedaan pemahaman petugas kemarin dan meminta mengikuti ketentuan loket. Opsi C (1) meminta pemohon menurunkan suara demi ketertiban ruang tunggu.',
    options: [
      { key: 'A', text: 'Memohon maaf atas ketidaknyamanan lalu mengantar pemohon menemui kepala seksi untuk mendapatkan penjelasan aturan', score: 3 },
      { key: 'B', text: 'Menenangkan pemohon dengan empati, meminta maaf, lalu langsung memeriksa kelengkapan berkasnya sesuai ketentuan berlaku', score: 4 },
      { key: 'C', text: 'Mengingatkan pemohon secara sopan agar menjaga volume suara demi kenyamanan dan ketertiban pemohon lain di ruang tunggu', score: 1 },
      { key: 'D', text: 'Meminta maaf, menuntaskan verifikasi berkasnya sesuai aturan terbaru, dan mencatat temuan guna memperbarui info situs web', score: 5 },
      { key: 'E', text: 'Menjelaskan kemungkinan kekeliruan informasi petugas sebelumnya dan meminta pemohon melengkapi syarat sesuai loket Anda', score: 2 },
    ],
  },
  {
    orderNumber: 68,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Di kantor pelayanan pajak daerah tempat Anda bekerja, sistem antrean daring tiba-tiba mengalami gangguan sehingga puluhan wajib pajak menumpuk di ruang tunggu dan mulai gelisah. Sebagai koordinator pelayanan harian, langkah pertama dan paling efektif yang Anda ambil adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi A (5) menyampaikan informasi terbuka, langsung mengaktifkan antrean manual agar layanan tetap jalan, dan berkoordinasi dengan tim TI. Opsi E (4) membagikan nomor antrean manual sambil menunggu konfirmasi pemulihan TI. Opsi C (3) menginformasikan gangguan dan membuka layanan penjadwalan ulang bagi yang tidak mendesak. Opsi B (2) segera menghubungi tim TI dan meminta warga menunggu hingga sistem normal. Opsi D (1) menunda pencatatan sementara guna mencegah kekeliruan data.',
    options: [
      { key: 'A', text: 'Mengumumkan kendala secara terbuka, memberlakukan antrean manual agar layanan tetap jalan, dan menghubungi tim TI', score: 5 },
      { key: 'B', text: 'Segera menghubungi tim TI dan meminta seluruh wajib pajak menunggu dengan tenang hingga sistem antrean kembali pulih', score: 2 },
      { key: 'C', text: 'Menginformasikan gangguan sistem kepada wajib pajak serta menawarkan opsi penjadwalan ulang bagi yang tidak mendesak', score: 3 },
      { key: 'D', text: 'Menunda pencatatan berkas sementara waktu sampai jaringan stabil kembali agar tidak terjadi risiko kesalahan input data', score: 1 },
      { key: 'E', text: 'Membagikan nomor antrean kertas secara manual di ruang tunggu sambil memantau perkembangan perbaikan dari petugas TI', score: 4 },
    ],
  },
  {
    orderNumber: 69,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Anda mendapati bahwa formulir pengajuan bantuan sosial di instansi Anda terlalu rumit dan menggunakan istilah hukum yang sulit dipahami warga lanjut usia maupun masyarakat berpendidikan dasar. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi B (5) tidak hanya membantu warga di loket, tetapi juga menyusun usulan perbaikan bahasa formulir agar akar kendala aksesibilitas teratasi. Opsi D (4) membantu membacakan dan menuliskan isian formulir warga secara langsung. Opsi C (3) memasang contoh panduan pengisian di papan ruang tunggu. Opsi A (2) menyarankan warga lanjut usia datang bersama pendamping keluarga. Opsi E (1) mempertahankan formulir baku sesuai tata naskah dinas yang berlaku.',
    options: [
      { key: 'A', text: 'Menyarankan pemohon lanjut usia agar hadir bersama anggota keluarga yang lebih paham guna menghindari salah isi berkas', score: 2 },
      { key: 'B', text: 'Mendampingi warga mengisi formulir dengan sabar sekaligus mengusulkan penyederhanaan bahasa formulir kepada pimpinan', score: 5 },
      { key: 'C', text: 'Menempelkan contoh pengisian formulir berhuruf besar di papan informasi ruang tunggu agar mudah ditiru oleh warga', score: 3 },
      { key: 'D', text: 'Membantu membacakan dan menuliskan isian formulir bagi setiap warga yang kesulitan saat berada di meja layanan', score: 4 },
      { key: 'E', text: 'Tetap menggunakan format formulir baku instansi karena penyusunan redaksinya mengacu pada pedoman tata naskah resmi', score: 1 },
    ],
  },
  {
    orderNumber: 70,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang kenalan dekat masa kuliah datang ke kantor Anda untuk mengurus surat keterangan usaha. Ia meminta tolong agar berkasnya didahulukan melewati puluhan warga lain yang sudah mengantre sejak pagi karena ia terburu-buru ada urusan bisnis. Respon Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi E (5) menolak secara santun demi keadilan antrean sekaligus memberi informasi estimasi waktu atau opsi layanan daring. Opsi C (4) menolak dengan sopan dan memintanya mengikuti urutan nomor antrean. Opsi A (3) membantu mengecek kelengkapan berkas terlebih dahulu agar tidak tertolak saat gilirannya tiba, tetap sesuai antrean. Opsi D (2) memintanya menunggu hingga antrean lebih lenggar sebelum dilayani. Opsi B (1) memproses berkasnya di sela waktu istirahat sebagai bentuk perhatian kepada kenalan.',
    options: [
      { key: 'A', text: 'Membantu memeriksa kelengkapan berkasnya sebentar agar tidak bolak-balik, lalu memintanya tetap sesuai nomor antrean', score: 3 },
      { key: 'B', text: 'Membantu memproses berkasnya secara cepat di sela waktu istirahat pribadi agar tidak mengganggu hak antrean warga lain', score: 1 },
      { key: 'C', text: 'Menolak permintaan tersebut dengan sopan karena seluruh pemohon wajib dilayani berdasarkan urutan nomor antrean resmi', score: 4 },
      { key: 'D', text: 'Memintanya menunggu di ruang tunggu hingga antrean utama mulai berkurang agar proses layanannya dapat segera dibantu', score: 2 },
      { key: 'E', text: 'Menolak santun demi keadilan antrean bagi seluruh warga serta menginformasikan estimasi tunggu dan opsi layanan daring', score: 5 },
    ],
  },
  {
    orderNumber: 71,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Instansi Anda baru saja meluncurkan survei kepuasan masyarakat berbasis kode QR di setiap loket. Namun pada minggu pertama, banyak warga yang mengabaikannya dan muncul beberapa masukan kritis mengenai waktu tunggu yang masih lama. Sebagai penanggung jawab layanan, tindakan Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi A (5) menelusuri titik sumbatan antrean dan menindaklanjuti perbaikan alur layanan sambil tetap menjaga partisipasi survei secara santun. Opsi D (4) menghimpun seluruh masukan kritis untuk dibahas dalam rapat evaluasi rutin bulanan. Opsi C (3) mengarahkan petugas loket mengingatkan pemohon memindai kode QR di akhir layanan. Opsi B (2) memaklumi kritik minggu pertama sebagai bagian dari masa transisi. Opsi E (1) menunda publikasi skor sementara hingga kondisi layanan stabil.',
    options: [
      { key: 'A', text: 'Mengajak warga mengisi survei secara santun lalu menelaah titik sumbatan antrean untuk memperbaiki alur layanan tim', score: 5 },
      { key: 'B', text: 'Memahami masukan tersebut sebagai dinamika wajar masa transisi sebelum melakukan perubahan prosedur di minggu awal', score: 2 },
      { key: 'C', text: 'Menginstruksikan seluruh petugas loket agar selalu mengingatkan pemohon memindai kode QR sesudah berkas diterima', score: 3 },
      { key: 'D', text: 'Mendokumentasikan seluruh kritik warga tersebut untuk disampaikan sebagai bahan agenda rapat evaluasi rutin bulanan', score: 4 },
      { key: 'E', text: 'Mengusulkan penundaan publikasi skor minggu pertama kepada pimpinan sampai seluruh kendala teknis loket selesai dibenahi', score: 1 },
    ],
  },
  {
    orderNumber: 72,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang penyandang tunarungu datang ke meja pelayanan Anda untuk mengurus dokumen kependudukan tanpa didampingi penerjemah bahasa isyarat. Anda sendiri tidak menguasai bahasa isyarat. Langkah terbaik yang Anda lakukan adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi B (5) langsung menuntaskan pelayanan menggunakan aplikasi teks atau media visual digital secara ramah tanpa membuat warga menunggu atau pulang. Opsi D (4) menyiapkan kertas dan alat tulis untuk melayani keperluannya secara tertulis. Opsi A (3) menanyakan rekan di ruangan lain yang mungkin menguasai bahasa isyarat. Opsi C (2) menyarankan penjadwalan ulang dengan pendamping agar komunikasi lebih akurat. Opsi E (1) berkoordinasi dengan unit umum terkait ketersediaan juru bahasa isyarat terlebih dahulu.',
    options: [
      { key: 'A', text: 'Meminta bantuan rekan di ruangan lain yang barangkali memahami bahasa isyarat untuk ikut mendampingi proses layanan', score: 3 },
      { key: 'B', text: 'Menyambut hangat lalu melayani lewat aplikasi teks pada layar gawai atau komputer hingga dokumennya selesai tuntas', score: 5 },
      { key: 'C', text: 'Menuliskan pesan singkat yang menyarankan ia kembali bersama pendamping agar tidak terjadi salah paham data dokumen', score: 2 },
      { key: 'D', text: 'Menyiapkan kertas dan pulpen di meja loket untuk berkomunikasi secara tertulis mengenai seluruh keperluan dokumennya', score: 4 },
      { key: 'E', text: 'Berkonsultasi dengan kepala subbagian umum mengenai prosedur penyediaan pendamping disabilitas sebelum memproses berkas', score: 1 },
    ],
  },
  {
    orderNumber: 73,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Setelah berkas permohonan izin seorang warga selesai Anda cetak dan serahkan, satu jam kemudian Anda baru menyadari ada kesalahan pengetikan nomor induk pada dokumen tersebut akibat kekeliruan input Anda sendiri. Sementara warga tersebut sudah pulang ke rumahnya yang berjarak 20 km. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi C (5) mengakui kekeliruan secara proaktif, langsung mencetak perbaikan, dan mengupayakan solusi pengantaran atau pengambilan paling mudah bagi warga. Opsi A (4) segera menelepon warga, meminta maaf, dan mencetak ulang dokumen agar dapat diambil tanpa mengantre. Opsi E (3) mengirim pesan agar warga datang kembali menukar dokumen di loket khusus. Opsi D (2) mencatat nomor kontak warga sambil menunggu konfirmasi apabila dokumen perlu direvisi. Opsi B (1) melapor ke atasan terlebih dahulu sebelum menghubungi pemohon untuk menunggu arahan prosedur.',
    options: [
      { key: 'A', text: 'Segera menelepon warga tersebut, memohon maaf, dan mencetak ulang dokumen yang benar untuk diambil tanpa mengantre', score: 4 },
      { key: 'B', text: 'Melaporkan kekeliruan input tersebut kepada atasan terlebih dahulu guna meminta arahan prosedur penarikan dokumen resmi', score: 1 },
      { key: 'C', text: 'Segera menghubungi warga untuk memohon maaf, mencetak perbaikan akurat, dan mengupayakan pengantaran agar tidak merepotkan', score: 5 },
      { key: 'D', text: 'Mencatat nomor telepon pemohon dalam daftar perbaikan berkas sambil menunggu konfirmasi apabila warga datang melapor', score: 2 },
      { key: 'E', text: 'Mengirimkan pesan pemberitahuan agar warga menukar dokumen yang keliru di loket pelayanan pada kunjungan berikutnya', score: 3 },
    ],
  },

  // ==========================================
  // JEJARING KERJA (Soal 74 - 80)
  // ==========================================
  {
    orderNumber: 74,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda ditugaskan menjadi ketua tim lintas bidang untuk menyusun laporan integrasi data tahunan. Salah satu anggota dari bidang lain sangat pasif, jarang membalas pesan koordinasi, dan terlambat mengirimkan data bagiannya sehingga jadwal tim terancam molor. Sikap Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi D (5) membuka komunikasi personal secara empatik untuk menggali akar kendala teknis dan menyepakati target pendampingan bersama. Opsi A (4) menemui langsung untuk menanyakan kesibukannya dan menawarkan penyesuaian porsi tugas. Opsi B (3) mengingatkan tenggat secara terbuka di grup koordinasi tim. Opsi E (2) melaporkan keterlambatan ke kepala bidang terkait agar ada pembinaan struktural. Opsi C (1) menyusun data sementara berdasarkan arsip tahun lalu agar jadwal tidak tertahan.',
    options: [
      { key: 'A', text: 'Menemuinya secara langsung untuk menanyakan kendala kesibukannya dan menawarkan penyesuaian pembagian tugas tim', score: 4 },
      { key: 'B', text: 'Mengingatkan secara terbuka di grup koordinasi tim mengenai dampak keterlambatan satu bagian terhadap jadwal bersama', score: 3 },
      { key: 'C', text: 'Mengisi draf sementara bagian data tersebut menggunakan acuan arsip tahun lalu sambil menunggu kiriman data terbaru', score: 1 },
      { key: 'D', text: 'Mengajak bicara secara personal dengan empati guna menggali kendala teknis dan menyepakati target pengiriman bersama', score: 5 },
      { key: 'E', text: 'Menyampaikan laporan keterlambatan data kepada kepala bidang asalnya agar yang bersangkutan mendapat arahan langsung', score: 2 },
    ],
  },
  {
    orderNumber: 75,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Dalam rapat koordinasi antar-instansi daerah mengenai penanganan banjir, terjadi perdebatan sengit antara dinas pekerjaan umum dan dinas lingkungan hidup karena masing-masing merasa kewenangan pemeliharaan drainase berada di pihak lain. Sebagai perwakilan instansi Anda yang bertindak sebagai peserta rapat, peran konstruktif yang Anda ambil adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi B (5) meredakan ketegangan secara objektif dengan memetakan irisan kewenangan regulasi dan mendorong pembagian peran kolaboratif. Opsi E (4) mengusulkan tim kecil gabungan di luar rapat untuk merumuskan ulang batasan tanggung jawab. Opsi C (3) mengingatkan forum agar kembali fokus pada agenda dan mengambil keputusan bersama. Opsi A (2) menyimak perdebatan hingga pimpinan rapat menetapkan pihak penanggung jawab. Opsi D (1) mendukung pandangan instansi yang memiliki kedekatan fungsi dengan unit Anda.',
    options: [
      { key: 'A', text: 'Menyimak argumen kedua pihak dengan saksama hingga pimpinan rapat menetapkan keputusan pembagian tugas resmi', score: 2 },
      { key: 'B', text: 'Meredakan tensi forum dengan memetakan irisan kewenangan regulasi serta mengusulkan skema kerja kolaboratif terpadu', score: 5 },
      { key: 'C', text: 'Mengingatkan peserta forum agar kembali fokus pada solusi darurat banjir serta menempuh pemungutan suara apabila buntu', score: 3 },
      { key: 'D', text: 'Mendukung argumen dinas yang prosedur teknisnya paling selaras dengan tugas instansi Anda agar koordinasi lebih mudah', score: 1 },
      { key: 'E', text: 'Mengusulkan pembentukan tim kecil gabungan seusai rapat untuk menyusun ulang batas kewenangan kedua dinas tersebut', score: 4 },
    ],
  },
  {
    orderNumber: 76,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda baru saja dimutasi ke unit kerja baru yang seluruh pegawainya sudah lama bekerja bersama dan memiliki pola komunikasi yang sangat akrab namun tertutup terhadap ide baru. Langkah awal Anda untuk membangun jejaring kerja yang sehat adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi C (5) membangun kepercayaan terlebih dahulu dengan mempelajari budaya kerja secara rendah hati lalu memperkenalkan ide perbaikan secara bertahap. Opsi A (4) aktif memperkenalkan diri dan menawarkan bantuan pada tugas harian tim. Opsi D (3) fokus menuntaskan tugas pribadi dengan hasil baik agar mendapat respek rekan. Opsi B (2) langsung menyampaikan usulan pembaruan alur kerja pada rapat perdana. Opsi E (1) membatasi komunikasi hanya pada koordinasi formal tugas dengan atasan.',
    options: [
      { key: 'A', text: 'Aktif memperkenalkan diri dengan hangat dan menawarkan bantuan pada pekerjaan tim agar cepat diterima di lingkungan baru', score: 4 },
      { key: 'B', text: 'Langsung menyampaikan sejumlah gagasan pembaruan alur kerja pada rapat mingguan pertama sebagai wujud kontribusi awal', score: 2 },
      { key: 'C', text: 'Mempelajari budaya kerja eksisting dengan rendah hati, membuktikan kinerja tim, lalu mendiskusikan perbaikan bertahap', score: 5 },
      { key: 'D', text: 'Berfokus menuntaskan seluruh tugas pribadi secara rapi sambil menunggu rekan kerja mengajak berkolaborasi lebih jauh', score: 3 },
      { key: 'E', text: 'Menjaga batas komunikasi profesional dengan berbicara seperlunya sesuai arahan tugas formal dari pimpinan unit baru', score: 1 },
    ],
  },
  {
    orderNumber: 77,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Instansi Anda hendak menjalin kemitraan strategis dengan universitas lokal dan komunitas UMKM untuk program pendampingan digitalisasi pasar tradisional. Agar kemitraan tersebut berjalan berkelanjutan dan tidak berhenti setelah acara seremonial penandatanganan MoU, usulan Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi E (5) menjamin keberlanjutan kemitraan lewat perjanjian operasional yang memuat target terukur, pembagian peran, dan evaluasi berkala. Opsi B (4) membentuk forum komunikasi rutin antarperwakilan mitra untuk memantau kegiatan. Opsi C (3) memastikan masa berlaku MoU cukup panjang dalam dokumen hukum. Opsi A (2) menyerahkan tindak lanjut program ke subbagian kerja sama setelah MoU diteken. Opsi D (1) mengundang media massa agar kemitraan mendapat dukungan publik luas.',
    options: [
      { key: 'A', text: 'Menyerahkan seluruh tindak lanjut pelaksanaan program kepada subbagian kerja sama dan humas setelah MoU ditandatangani', score: 2 },
      { key: 'B', text: 'Membentuk forum komunikasi rutin antarperwakilan instansi, kampus, dan UMKM untuk memantau perkembangan kegiatan', score: 4 },
      { key: 'C', text: 'Memastikan dokumen nota kesepahaman mencantumkan masa berlaku minimal lima tahun agar kemitraan memiliki dasar kuat', score: 3 },
      { key: 'D', text: 'Mengundang media massa saat penandatanganan agar program kemitraan memperoleh perhatian dan dukungan publik yang luas', score: 1 },
      { key: 'E', text: 'Menyusun rencana kerja operasional berisi target terukur, pembagian peran mitra, dan jadwal evaluasi berkala bersama', score: 5 },
    ],
  },
  {
    orderNumber: 78,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Seorang rekan satu tim yang memiliki kemampuan analisis sangat baik ternyata sering merasa kurang percaya diri saat mempresentasikan gagasan di hadapan pimpinan, sehingga ide cemerlangnya kerap terabaikan. Sebagai rekan kerja dalam satu tim, sikap Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi A (5) memberdayakan rekan melalui latihan bersama dan dukungan di forum dengan tetap mengakui kontribusi gagasannya secara terbuka. Opsi D (4) memberi semangat sebelum rapat dan memperkuat argumennya saat sesi diskusi. Opsi B (3) menawarkan diri menjadi penyaji sementara ia menyusun bahan analisis. Opsi C (2) memberinya ruang belajar mandiri karena keterampilan presentasi berkembang lewat pengalaman pribadi. Opsi E (1) menyampaikan ringkasan idenya dalam rapat agar gagasan tersebut tetap lolos.',
    options: [
      { key: 'A', text: 'Mengajaknya latihan presentasi sebelum rapat serta mendukungnya di forum dengan tetap mengakui sumber gagasannya', score: 5 },
      { key: 'B', text: 'Menawarkan diri membawakan paparan utama di hadapan pimpinan sementara rekan tersebut menyiapkan pendalaman materi', score: 3 },
      { key: 'C', text: 'Memberinya kesempatan melatih kepercayaan diri secara mandiri agar keterampilan komunikasinya berkembang alami', score: 2 },
      { key: 'D', text: 'Memberikan dukungan moral sebelum rapat dimulai dan turut menimpali poin penguat saat ia memaparkan gagasannya', score: 4 },
      { key: 'E', text: 'Menyampaikan langsung poin gagasannya dalam rapat pimpinan supaya usulan analisis yang bagus tersebut tidak terlewat', score: 1 },
    ],
  },
  {
    orderNumber: 79,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Saat mengerjakan proyek strategis bersama konsultan eksternal, terjadi perbedaan pendapat teknis yang tajam antara tim internal Anda dan pihak konsultan mengenai metode pengolahan data. Sikap Anda untuk menjaga sinergi kerja adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi D (5) memfasilitasi dialog objektif berbasis data guna membandingkan kelebihan dan risiko kedua metode demi hasil terbaik. Opsi C (4) mengusulkan uji coba komparatif sederhana untuk membuktikan akurasi kedua metode. Opsi B (3) menyerahkan keputusan metode kepada pejabat pembuat komitmen proyek. Opsi E (2) mengikuti metode konsultan sesuai kerangka acuan kontrak profesional mereka. Opsi A (1) mempertahankan metode internal karena lebih memahami konteks data instansi.',
    options: [
      { key: 'A', text: 'Mempertahankan metode tim internal secara konsisten karena pegawai instansi lebih memahami karakteristik data lokal', score: 1 },
      { key: 'B', text: 'Menyerahkan keputusan pemilihan metode sepenuhnya kepada pimpinan proyek supaya jadwal pelaksanaan tetap terkendali', score: 3 },
      { key: 'C', text: 'Mengusulkan uji coba komparatif sederhana terhadap kedua metode guna melihat langsung metode mana yang lebih akurat', score: 4 },
      { key: 'D', text: 'Mengajak konsultan dan tim internal membedah keunggulan serta risiko tiap metode secara objektif berbasis data proyek', score: 5 },
      { key: 'E', text: 'Mengikuti metode pengolahan dari pihak konsultan karena mereka dikontrak secara profesional untuk menangani proyek ini', score: 2 },
    ],
  },
  {
    orderNumber: 80,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Rekan kerja di sebelah meja Anda sedang mengalami musibah keluarga mendadak sehingga harus izin pulang di tengah hari, padahal berkas rekapitulasi anggarannya harus diserahkan sore itu juga ke bagian keuangan. Sikap Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi B (5) menunjukkan solidaritas kerja dengan menenangkan rekan, melapor/berkoordinasi dengan atasan, dan menuntaskan pengiriman berkas tepat waktu. Opsi E (4) menawarkan bantuan meneruskan pekerjaannya apabila mendapat penugasan resmi atasan. Opsi A (3) melapor ke atasan dan mengusulkan perpanjangan tenggat penyerahan hingga besok. Opsi D (2) menyampaikan empati dan menanyakan apakah ada bagian ringan yang perlu dititipkan. Opsi C (1) berhati-hati tidak mengambil alih berkas anggaran orang lain karena kendala akuntabilitas.',
    options: [
      { key: 'A', text: 'Melapor kepada atasan mengenai kondisi rekan tersebut dan meminta kelonggaran batas waktu penyerahan hingga besok pagi', score: 3 },
      { key: 'B', text: 'Menenangkan rekan agar fokus mengurus keluarga, lalu berkoordinasi dengan atasan untuk menuntaskan berkas tepat waktu', score: 5 },
      { key: 'C', text: 'Menjaga batas tanggung jawab dengan tidak mengubah berkas anggaran rekan lain demi menghindari risiko salah angka', score: 1 },
      { key: 'D', text: 'Menyampaikan rasa prihatin yang mendalam serta mendoakan urusan keluarganya segera tertangani sebelum ia meninggalkan ruang', score: 2 },
      { key: 'E', text: 'Menawarkan diri untuk membantu meneruskan penyusunan berkas tersebut apabila atasan memberikan penugasan secara resmi', score: 4 },
    ],
  },

  // ==========================================
  // SOSIAL BUDAYA (Soal 81 - 87)
  // ==========================================
  {
    orderNumber: 81,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Anda ditempatkan di daerah baru yang mayoritas penduduknya memiliki tradisi musyawarah adat yang kuat sebelum menerima program pembangunan pemerintah. Ketika instansi Anda hendak membangun fasilitas sanitasi umum di desa tersebut, pendekatan sosial budaya yang paling tepat adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi C (5) menghormati mekanisme musyawarah adat setempat dan membangun dukungan partisipatif warga secara langsung. Opsi A (4) mengundang tokoh adat menghadiri paparan resmi program di kantor kecamatan. Opsi D (3) menurunkan tim survei awal sembari mengirim surat pemberitahuan resmi ke pemerintah desa. Opsi B (2) meminta perangkat desa menyosialisasikan jadwal pembangunan melalui papan pengumuman balai desa. Opsi E (1) menjalankan jadwal konstruksi sesuai rencana pusat karena perizinan anggaran sudah ditetapkan.',
    options: [
      { key: 'A', text: 'Mengundang para tokoh adat dan kepala desa ke kantor kecamatan untuk menerima paparan resmi mengenai jadwal proyek', score: 4 },
      { key: 'B', text: 'Meminta aparat desa menyampaikan pengumuman rencana pembangunan sanitasi melalui papan informasi di balai desa', score: 2 },
      { key: 'C', text: 'Mendatangi tokoh adat dengan santun, mengikuti rembuk warga, dan menjelaskan manfaat program selaras nilai lokal', score: 5 },
      { key: 'D', text: 'Menurunkan tim survei pengukuran lokasi sambil mengirimkan surat pemberitahuan resmi kepada pemerintah desa setempat', score: 3 },
      { key: 'E', text: 'Menjalankan tahapan konstruksi sesuai jadwal pengadaan resmi karena anggaran program telah disahkan pemerintah pusat', score: 1 },
    ],
  },
  {
    orderNumber: 82,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Dalam lingkungan kantor Anda, terdapat seorang rekan kerja baru dari daerah lain yang cara berbicara dan logatnya terdengar keras dan lugas, sehingga beberapa rekan lain menganggapnya kasar dan mulai menjauhinya. Sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi E (5) merangkul rekan baru dalam kerja sehari-hari sekaligus menjembatani pemahaman lintas budaya dengan rekan lain. Opsi B (4) tetap berkomunikasi baik dan bekerja sama secara profesional tanpa ikut menjauh. Opsi D (3) memberi masukan pribadi secara halus agar rekan baru menyesuaikan intonasi di kantor. Opsi A (2) bersikap netral agar tidak memperkeruh dinamika sosial antarkolega. Opsi C (1) membatasi interaksi seperlunya guna menjaga kenyamanan suasana kerja pribadi.',
    options: [
      { key: 'A', text: 'Bersikap netral dan tidak mencampuri dinamika penerimaan sosial antarpegawai selama tugas kantor tetap berjalan', score: 2 },
      { key: 'B', text: 'Tetap berkomunikasi hangat dan menjalin kerja sama tim yang profesional dengan rekan baru tersebut setiap hari', score: 4 },
      { key: 'C', text: 'Membatasi interaksi hanya pada urusan kedinasan tertulis agar terhindar dari rasa kurang nyaman akibat perbedaan gaya', score: 1 },
      { key: 'D', text: 'Memberikan saran pribadi secara halus agar rekan baru tersebut menyesuaikan intonasi bicaranya dengan budaya kantor', score: 3 },
      { key: 'E', text: 'Merangkul rekan baru dalam pergaulan kerja serta meluruskan kesalahpahaman gaya komunikasi daerah kepada kolega lain', score: 5 },
    ],
  },
  {
    orderNumber: 83,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Di lingkungan tempat tinggal Anda yang beragam suku dan agama, panitia warga berencana mengadakan acara kerja bakti dan makan bersama menyambut hari kemerdekaan. Sebagian warga mengusulkan menu makanan yang mengandung bahan pantangan bagi keyakinan kelompok warga minoritas. Sikap Anda sebagai warga sekaligus ASN adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi A (5) mengusulkan secara santun menu bersama yang dapat dinikmati seluruh warga tanpa terkecuali demi menjaga kebersamaan inklusif. Opsi C (4) menyarankan penyediaan dua pilihan menu terpisah agar semua warga tetap bisa makan bersama. Opsi D (3) mengusulkan konsumsi diganti makanan ringan kemasan agar praktis dan aman. Opsi B (2) menghormati hasil suara terbanyak forum panitia warga. Opsi E (1) menghadiri sesi kerja bakti saja tanpa ikut makan bersama untuk menghindari polemik.',
    options: [
      { key: 'A', text: 'Mengusulkan santun dalam rapat warga agar menu bersama dipilih yang dapat dinikmati seluruh warga tanpa terkecuali', score: 5 },
      { key: 'B', text: 'Mengikuti keputusan suara terbanyak dalam rapat panitia demi menghormati kesepakatan musyawarah mayoritas warga', score: 2 },
      { key: 'C', text: 'Menyarankan panitia menyediakan dua pilihan hidangan pada meja terpisah sehingga seluruh warga tetap dapat makan bersama', score: 4 },
      { key: 'D', text: 'Mengusulkan agar sesi makan bersama diganti pembagian makanan ringan kemasan supaya aman bagi seluruh keyakinan warga', score: 3 },
      { key: 'E', text: 'Berpartisipasi penuh pada kegiatan kerja bakti pagi lalu berpamitan sebelum sesi makan bersama demi menjaga suasana', score: 1 },
    ],
  },
  {
    orderNumber: 84,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Saat menjalankan tugas pembinaan di desa terpencil, kepala dusun menyuguhkan makanan tradisional khas daerah yang belum pernah Anda cicipi dan aromanya terasa cukup asing bagi Anda. Sikap Anda yang mencerminkan kepekaan sosial budaya adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi B (5) menerima dengan senyum tulus, mencicipi hidangan dengan penuh hormat, dan mengapresiasi budaya kuliner tuan rumah. Opsi D (4) mencicipi sebagian kecil hidangan yang paling mudah diterima agar tuan rumah dihargai. Opsi A (3) menolak secara halus dengan alasan pantangan kesehatan tertentu. Opsi C (2) hanya meminum teh sambil tetap bercengkerama akrab dengan tuan rumah. Opsi E (1) menyampaikan secara terus terang belum terbiasa dengan aroma hidangan tersebut dan memilih air mineral.',
    options: [
      { key: 'A', text: 'Menolak secara sopan sambil memohon maaf dengan alasan lambung Anda sedang sensitif terhadap bumbu tradisional kuat', score: 3 },
      { key: 'B', text: 'Menerima suguhan dengan senyum tulus, mencicipinya sebagai bentuk hormat, dan mengapresiasi kuliner khas masyarakat lokal', score: 5 },
      { key: 'C', text: 'Meminum teh hangat yang tersedia sambil tetap berbincang akrab tanpa menyentuh hidangan utama hingga pertemuan usai', score: 2 },
      { key: 'D', text: 'Mencicipi sedikit bagian hidangan yang paling familiar bagi Anda supaya tuan rumah tetap merasa dihargai kehadirannya', score: 4 },
      { key: 'E', text: 'Menyampaikan secara jujur bahwa Anda belum terbiasa dengan aroma makanan tersebut dan memilih menikmati minuman saja', score: 1 },
    ],
  },
  {
    orderNumber: 85,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Dalam sebuah rapat perencanaan kegiatan kantor, tanggal pelaksanaan yang diusulkan pimpinan bertepatan dengan hari besar keagamaan salah satu golongan pegawai di kantor tersebut, meskipun bukan tanggal merah libur nasional. Sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi D (5) mengingatkan pimpinan secara santun dan mengusulkan penjadwalan ulang agar seluruh pegawai dapat berpartisipasi tanpa terganggu ibadahnya. Opsi B (4) menginformasikan situasi tersebut kepada pimpinan sambil mengusulkan dispensasi bagi pegawai yang merayakan. Opsi E (3) mengonfirmasi langsung kesediaan rekan yang bersangkutan sebelum menyampaikan masukan. Opsi C (2) mengikuti jadwal usulan pimpinan karena bukan merupakan hari libur nasional. Opsi A (1) tidak mengajukan keberatan selama pegawai bersangkutan tidak menyampaikan keberatan resmi.',
    options: [
      { key: 'A', text: 'Mengikuti alur pembahasan rapat karena pegawai yang merayakan tidak mengajukan keberatan resmi atas jadwal tersebut', score: 1 },
      { key: 'B', text: 'Menginformasikan hari besar keagamaan tersebut kepada pimpinan dan mengusulkan dispensasi bagi pegawai yang merayakan', score: 4 },
      { key: 'C', text: 'Mendukung jadwal pimpinan karena kegiatan dinas lebih mudah dikoordinasikan pada hari kerja efektif non-libur', score: 2 },
      { key: 'D', text: 'Mengingatkan pimpinan dengan santun dan mengusulkan penjadwalan ulang agar hak ibadah seluruh pegawai tetap terjaga', score: 5 },
      { key: 'E', text: 'Menanyakan secara pribadi kepada pegawai yang merayakan apakah ia bersedia tetap hadir pada tanggal kegiatan tersebut', score: 3 },
    ],
  },
  {
    orderNumber: 86,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Media sosial sedang diramaikan oleh tren lelucon yang menstereotipkan logat dan karakter masyarakat dari suku tertentu. Beberapa rekan kerja di ruang istirahat ikut tertawa dan membagikan konten tersebut di grup percakapan santai kantor. Tindakan Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi C (5) bersikap tegas namun santun mengingatkan rekan kerja bahwa stereotip suku dapat melukai martabat sesama dan merusak persatuan. Opsi A (4) tidak ikut menyebarkan serta mengalihkan topik obrolan secara halus. Opsi B (3) memilih tidak merespons unggahan tersebut agar tidak memperpanjang pembahasan. Opsi E (2) menanggapi secukupnya demi menjaga suasana santai meski kurang sependapat. Opsi D (1) menanyakan konteks tren tersebut di grup tanpa menyadari dampak stereotipnya.',
    options: [
      { key: 'A', text: 'Tidak ikut tertawa maupun meneruskan konten tersebut serta berupaya mengalihkan pembicaraan grup ke topik kerja lain', score: 4 },
      { key: 'B', text: 'Memilih tidak berkomentar dan membiarkan obrolan berlalu agar tidak memicu perdebatan di jam istirahat kantor', score: 3 },
      { key: 'C', text: 'Tidak ikut menyebarkan serta mengingatkan secara bijak bahwa candaan stereotip suku berisiko melukai martabat sesama', score: 5 },
      { key: 'D', text: 'Menanggapi sekadarnya dengan menanyakan asal tren tersebut agar tetap terlihat akrab dalam obrolan santai ruangan', score: 1 },
      { key: 'E', text: 'Tersenyum seperlunya supaya tidak terkesan kaku di hadapan kolega meskipun dalam hati kurang menyetujui kontennya', score: 2 },
    ],
  },
  {
    orderNumber: 87,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Instansi Anda merekrut tenaga magang dari berbagai latar belakang wilayah, termasuk daerah 3T, yang tampak masih canggung beradaptasi dengan ritme kerja dan fasilitas kota besar. Sebagai pegawai senior di ruangan tersebut, sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi E (5) menyambut hangat, mengenalkan budaya kerja secara setara, dan membimbing dengan sabar hingga ia percaya diri. Opsi B (4) bersikap ramah dan siap menjawab kapan pun ia bertanya soal pekerjaan. Opsi C (3) membagikan dokumen SOP kerja agar ia mempelajari alur kantor secara mandiri. Opsi A (2) memberi ruang baginya beradaptasi alami melalui pengalaman harian di kantor. Opsi D (1) memberinya tugas awal yang ringan agar tidak terbebani ritme kerja cepat.',
    options: [
      { key: 'A', text: 'Memberinya ruang beradaptasi secara alami agar ia terbiasa membangun ketangguhan menghadapi ritme lingkungan baru', score: 2 },
      { key: 'B', text: 'Menyapanya dengan ramah setiap pagi dan membuka pintu seluasnya apabila ia datang bertanya tentang tugas kantor', score: 4 },
      { key: 'C', text: 'Memberikan dokumen SOP lengkap dan panduan sistem kantor untuk dipelajari secara mandiri pada pekan pertamanya', score: 3 },
      { key: 'D', text: 'Menugaskannya membantu pekerjaan administratif ringan terlebih dahulu supaya tidak kewalahan menyesuaikan ritme kota', score: 1 },
      { key: 'E', text: 'Menyambut hangat, memperkenalkannya ke tim secara setara, serta membimbingnya dengan sabar agar percaya diri bekerja', score: 5 },
    ],
  },

  // ==========================================
  // TEKNOLOGI INFORMASI & KOMUNIKASI (Soal 88 - 95)
  // ==========================================
  {
    orderNumber: 88,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Kantor Anda baru saja beralih dari sistem persuratan kertas ke aplikasi e-Office terintegrasi. Sebagian pegawai senior mengeluh kesulitan mengoperasikannya dan tetap ingin menggunakan disposisi manual di kertas. Sikap Anda yang paling adaptif terhadap TIK adalah...',
    explanation:
      'Aspek TIK: Opsi A (5) menguasai aplikasi lebih dulu, membuat panduan ringkas, dan mendampingi rekan senior sehingga transformasi digital berhasil di seluruh tim. Opsi C (4) membantu menginputkan surat ke e-Office setiap kali rekan senior meminta bantuan. Opsi B (3) mengusulkan bimbingan teknis lanjutan kepada bagian kepegawaian. Opsi D (2) tertib memakai e-Office untuk pekerjaan sendiri sambil membiarkan senior menyesuaikan diri. Opsi E (1) menggunakan disposisi kertas sementara saat berkoordinasi dengan senior agar alur kerja tidak macet.',
    options: [
      { key: 'A', text: 'Menguasai aplikasi e-Office lebih dulu, membuat panduan ringkas praktis, dan sabar mendampingi rekan senior berlatih', score: 5 },
      { key: 'B', text: 'Mengusulkan kepada bagian kepegawaian agar menyelenggarakan bimbingan teknis ulang khusus bagi para pegawai senior', score: 3 },
      { key: 'C', text: 'Membantu menginputkan surat ke dalam sistem e-Office setiap kali rekan senior meminta bantuan teknis kepada Anda', score: 4 },
      { key: 'D', text: 'Menggunakan aplikasi e-Office secara tertib untuk tugas sendiri sambil membiarkan senior beradaptasi sesuai ritmenya', score: 2 },
      { key: 'E', text: 'Tetap melayani disposisi kertas sementara saat berkoordinasi dengan pegawai senior supaya surat penting tidak tertunda', score: 1 },
    ],
  },
  {
    orderNumber: 89,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda menerima pesan surel yang mengatasnamakan admin sistem kepegawaian pusat berisi tautan pembaruan kata sandi akun SSO ASN yang meminta Anda segera memasukkan NIP dan kata sandi lama dalam waktu 2 jam sebelum akun diblokir. Sikap Anda adalah...',
    explanation:
      'Aspek TIK: Opsi D (5) tidak mengklik tautan, memverifikasi ke tim TI resmi, dan mengingatkan rekan lain agar tidak terjebak phishing. Opsi B (4) mengecek domain pengirim lalu langsung menghapus surel terindikasi phishing tersebut. Opsi A (3) menanyakan di grup percakapan kantor apakah rekan lain menerima surel serupa. Opsi C (2) memeriksa alamat URL tautan pada browser terlebih dahulu tanpa mengisi data pribadi. Opsi E (1) segera mengganti sandi melalui portal resmi sambil menyalin tautan surel untuk diperiksa.',
    options: [
      { key: 'A', text: 'Bertanya di grup percakapan kantor apakah rekan kerja lain juga menerima surel peringatan pemblokiran akun tersebut', score: 3 },
      { key: 'B', text: 'Memeriksa alamat domain pengirim lalu segera menghapus surel tersebut karena terindikasi kuat sebagai upaya phishing', score: 4 },
      { key: 'C', text: 'Membuka tautan dari jendela samaran tanpa memasukkan kata sandi untuk melihat apakah logonya mirip portal resmi', score: 2 },
      { key: 'D', text: 'Tidak mengklik tautan, memverifikasi keasliannya ke tim TI resmi, serta mengingatkan pegawai lain agar tetap waspada', score: 5 },
      { key: 'E', text: 'Segera membuka tautan pembaruan tersebut dan memasukkan data dasar guna mencegah akun kepegawaian terblokir mendadak', score: 1 },
    ],
  },
  {
    orderNumber: 90,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Dalam proses rekapitulasi laporan bulanan dari 30 unit daerah, setiap unit selama ini mengirimkan data tabel melalui lampiran file berbeda-beda sehingga tim Anda menghabiskan waktu berhari-hari menyalin ulang secara manual. Sebagai staf yang melek teknologi, inisiatif Anda adalah...',
    explanation:
      'Aspek TIK: Opsi B (5) merancang formulir input daring atau lembar kerja kolaboratif terintegrasi yang otomatis merekap data beserta panduannya. Opsi E (4) membuat templat spreadsheet baku dengan formula otomatis lalu mengirimkannya ke tiap unit. Opsi C (3) menetapkan standar format PDF seragam agar tampilan tabel tidak berubah saat disalin. Opsi D (2) membagi tugas penyalinan manual bersama rekan seruangan agar selesai lebih cepat. Opsi A (1) tetap menyalin manual sesuai prosedur lama sambil mencatat kendala waktu untuk evaluasi.',
    options: [
      { key: 'A', text: 'Melanjutkan penyalinan data secara manual sesuai prosedur berjalan sembari mencatat durasi kerja untuk evaluasi tahunan', score: 1 },
      { key: 'B', text: 'Merancang formulir daring atau lembar kerja kolaboratif terintegrasi yang otomatis merekap data lengkap beserta panduan', score: 5 },
      { key: 'C', text: 'Meminta seluruh unit mengirimkan tabel dalam format PDF baku agar susunan kolomnya tidak bergeser ketika dibuka tim', score: 3 },
      { key: 'D', text: 'Mengajak rekan seruangan membagi rata berkas kiriman tiga puluh unit tersebut agar proses salin manual lebih cepat selesai', score: 2 },
      { key: 'E', text: 'Membuat satu templat spreadsheet standar dengan rumus penjumlahan otomatis lalu mengirimkannya via surel ke tiap unit', score: 4 },
    ],
  },
  {
    orderNumber: 91,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat sedang rapat evaluasi anggaran melalui konferensi video (daring) dari ruang kerja terbuka, layar presentasi Anda yang sedang dibagikan (share screen) tidak sengaja menampilkan notifikasi pesan masuk yang memuat dokumen rahasia kepegawaian. Tindakan cepat dan tepat yang Anda lakukan adalah...',
    explanation:
      'Aspek TIK: Opsi C (5) segera menghentikan berbagi layar, mengaktifkan mode Do Not Disturb, dan hanya membagikan jendela presentasi spesifik untuk mencegah kebocoran lanjutan. Opsi A (4) menghentikan share screen sejenak lalu membagikan ulang khusus jendela aplikasi presentasi. Opsi D (3) segera menutup jendela notifikasi tersebut dan melanjutkan paparan tanpa komentar. Opsi E (2) menyelesaikan penjelasan satu poin pada slide lalu menutup notifikasi secara cepat. Opsi B (1) tetap melanjutkan presentasi karena seluruh peserta rapat adalah rekan internal instansi.',
    options: [
      { key: 'A', text: 'Segera menghentikan fitur berbagi layar, meminta maaf sejenak, lalu membagikan ulang khusus jendela aplikasi presentasi', score: 4 },
      { key: 'B', text: 'Tetap melanjutkan paparan dengan wajar karena seluruh peserta rapat berasal dari unit kepegawaian internal instansi', score: 1 },
      { key: 'C', text: 'Menghentikan berbagi layar, mengaktifkan mode jangan ganggu, lalu membagikan khusus jendela slide demi keamanan data', score: 5 },
      { key: 'D', text: 'Mengklik tutup pada notifikasi pesan yang muncul dengan cepat lalu melanjutkan paparan materi tanpa menarik perhatian', score: 3 },
      { key: 'E', text: 'Menyelesaikan penjelasan pada slide aktif selama beberapa detik terlebih dahulu sebelum menutup notifikasi di sudut layar', score: 2 },
    ],
  },
  {
    orderNumber: 92,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda diminta menyiapkan materi sosialisasi kebijakan baru bagi masyarakat luas di media sosial resmi instansi. Agar pesan regulasi yang rumit dapat dipahami dengan cepat dan akurat oleh masyarakat awam di era digital, strategi pemanfaatan TIK yang Anda pilih adalah...',
    explanation:
      'Aspek TIK: Opsi E (5) mengemas aturan menjadi infografis dan video pendek bertakarir berbahasa lugas disertai tautan dokumen resmi. Opsi B (4) merangkum poin penting peraturan menjadi serial gambar infografis di media sosial. Opsi D (3) menulis ringkasan takarir teks resmi disertai foto kegiatan sosialisasi pimpinan. Opsi A (2) mengunggah berkas PDF peraturan lengkap agar masyarakat mengakses naskah autentik. Opsi C (1) membagikan tautan ulasan media daring nasional yang sudah membahas regulasi tersebut.',
    options: [
      { key: 'A', text: 'Mengunggah langsung berkas PDF peraturan lengkap agar masyarakat dapat membaca sendiri pasal demi pasal secara autentik', score: 2 },
      { key: 'B', text: 'Merangkum poin-poin penting peraturan menjadi beberapa gambar infografis yang menarik untuk diunggah di media sosial resmi', score: 4 },
      { key: 'C', text: 'Membagikan tautan berita media daring terpercaya yang sudah mengulas poin peraturan tersebut ke akun media sosial kantor', score: 1 },
      { key: 'D', text: 'Menulis takarir narasi resmi yang ringkas disertai dokumentasi foto pimpinan saat memberikan sosialisasi aturan tersebut', score: 3 },
      { key: 'E', text: 'Mengemas substansi aturan menjadi infografis dan video pendek bertakarir lugas disertai tautan dokumen resmi instansi', score: 5 },
    ],
  },
  {
    orderNumber: 93,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Perangkat lunak analisis data terbaru yang diwajibkan kantor pusat memiliki antarmuka berbahasa Inggris dan fitur otomasi baru yang belum pernah Anda pelajari sebelumnya, sementara tenggat olah data tinggal 5 hari lagi. Sikap Anda adalah...',
    explanation:
      'Aspek TIK: Opsi A (5) aktif mempelajari dokumentasi resmi, berlatih dengan data uji, dan berkonsultasi ke tim teknis agar tugas selesai tepat waktu dan akurat. Opsi C (4) mempelajari video tutorial di luar jam kerja agar mampu menuntaskan tugas sebelum hari kelima. Opsi D (3) meminta rekan yang lebih mahir mengolah bagian awal sambil Anda mempelajari langkahnya. Opsi B (2) mengajukan kelonggaran tenggat waktu kepada pimpinan sambil menunggu bimbingan teknis. Opsi E (1) mengolah data menggunakan perangkat lunak lama terlebih dahulu lalu memindahkan hasilnya secara manual.',
    options: [
      { key: 'A', text: 'Mempelajari dokumentasi resmi, berlatih memakai sampel data, dan berkonsultasi ke tim teknis agar tugas rampung akurat', score: 5 },
      { key: 'B', text: 'Mengajukan permohonan perpanjangan tenggat waktu laporan karena belum pernah mengikuti pelatihan aplikasi baru tersebut', score: 2 },
      { key: 'C', text: 'Menonton video tutorial di waktu luang sepulang kerja agar tetap mampu menuntaskan pengolahan data sebelum hari kelima', score: 4 },
      { key: 'D', text: 'Meminta rekan yang lebih mahir mengolah data terlebih dahulu sambil Anda mengamati langkah penggunaannya secara langsung', score: 3 },
      { key: 'E', text: 'Mengolah data dengan program lama terlebih dahulu lalu menyalin hasilnya secara manual agar tidak mengambil risiko keliru', score: 1 },
    ],
  },
  {
    orderNumber: 94,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat sedang mencari referensi data pendukung untuk laporan resmi kantor, Anda menemukan sebuah situs blog tidak resmi yang menyajikan tabel statistik menarik namun tidak mencantumkan sumber primer maupun metodologi survei. Tindakan Anda adalah...',
    explanation:
      'Aspek TIK: Opsi B (5) tidak mengutip sumber tak terverifikasi, melainkan menelusuri dan memvalidasi data langsung dari rilis resmi seperti BPS atau kementerian terkait. Opsi E (4) mencari berita pembanding di mesin pencari untuk memastikan keabsahan angka dari sumber tepercaya. Opsi C (3) mencantumkan tabel tersebut di lampiran dengan catatan bahwa data berasal dari sumber sekunder publik. Opsi D (2) memanfaatkan tabel tersebut apabila angkanya selaras dengan data internal unit kerja. Opsi A (1) menggunakan angka ringkasannya sebagai gambaran umum tanpa menautkan alamat situs blog.',
    options: [
      { key: 'A', text: 'Menggunakan angka ringkasannya sebagai ilustrasi umum tanpa menautkan alamat blog tidak resmi ke dalam badan laporan', score: 1 },
      { key: 'B', text: 'Menahan diri dari mengutipnya, lalu memvalidasi angka langsung ke rilis resmi BPS atau kementerian demi akurasi laporan', score: 5 },
      { key: 'C', text: 'Memasukkan data tersebut ke bagian lampiran dengan catatan kaki jelas bahwa sumber berasal dari blog informasi publik', score: 3 },
      { key: 'D', text: 'Menggunakan tabel tersebut selama angkanya terlihat selaras dengan tren data internal yang sedang disusun dalam laporan', score: 2 },
      { key: 'E', text: 'Menelusuri laporan berita atau publikasi pembanding lain untuk memastikan apakah angka tersebut memang dikutip luas media', score: 4 },
    ],
  },
  {
    orderNumber: 95,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda menyimpan arsip kerja penting berupa data transaksi layanan masyarakat di komputer kantor. Suatu pagi rekan kerja meminta meminjam laptop/komputer kerja Anda untuk membuka dokumen pribadinya menggunakan flashdisk yang tidak jelas asalnya. Sikap Anda adalah...',
    explanation:
      'Aspek TIK: Opsi D (5) menolak penyambungan perangkat eksternal tak dikenal secara santun demi melindungi data dari malware sambil menawarkan alternatif aman via surel ke komputer layanan umum. Opsi A (4) menolak dengan sopan karena komputer dinas menyimpan data sensitif masyarakat. Opsi C (3) mengizinkan pemakaian setelah flashdisk dipindai dengan antivirus kantor. Opsi E (2) mendampingi saat ia membuka dokumennya sebentar di layar. Opsi B (1) mempersilakan pemakaian selama ia tidak membuka folder arsip layanan.',
    options: [
      { key: 'A', text: 'Menolak dengan sopan karena komputer dinas menyimpan data sensitif masyarakat yang tidak boleh diakses pihak lain', score: 4 },
      { key: 'B', text: 'Mengizinkannya memakai komputer tersebut sebentar dengan pesan agar tidak membuka folder arsip transaksi pelayanan', score: 1 },
      { key: 'C', text: 'Mempersilakan penyambungan flashdisk tersebut setelah terlebih dahulu dipindai menyeluruh menggunakan antivirus kantor', score: 3 },
      { key: 'D', text: 'Menolak santun penggunaan flashdisk tak dikenal demi cegah malware dan menawarkan kirim file via surel ke komputer umum', score: 5 },
      { key: 'E', text: 'Mengizinkannya membuka dokumen tersebut sebentar sambil Anda awasi langsung di samping meja kerja sampai ia selesai', score: 2 },
    ],
  },

  // ==========================================
  // PROFESIONALISME (Soal 96 - 103)
  // ==========================================
  {
    orderNumber: 96,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Pada hari Jumat sore pukul 15.30 WIB, Anda sudah bersiap pulang karena berjanji mengantar keluarga ke luar kota. Tiba-tiba atasan meminta Anda merevisi laporan evaluasi mendesak yang harus dikirimkan ke kementerian malam itu juga karena ditemukan kekeliruan pada angka realisasi. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi C (5) mengutamakan tanggung jawab profesional hingga laporan terkirim akurat sembari berkomunikasi baik-baik dengan keluarga. Opsi A (4) meminta izin menunda keberangkatan keluarga sejenak lalu menyelesaikan revisi sebelum pulang. Opsi E (3) membawa salinan berkas untuk direvisi melalui laptop selama di perjalanan ke luar kota. Opsi B (2) meminta tolong rekan satu ruangan yang masih ada untuk membantu merevisi laporan. Opsi D (1) melaporkan agenda keluarga kepada atasan dan memohon penyelesaian pada Senin pagi.',
    options: [
      { key: 'A', text: 'Menghubungi keluarga untuk meminta izin menunda waktu keberangkatan sejenak lalu menyelesaikan revisi sebelum pulang', score: 4 },
      { key: 'B', text: 'Meminta tolong rekan satu ruangan yang belum pulang untuk membantu merevisi angka laporan sebelum batas waktu malam ini', score: 2 },
      { key: 'C', text: 'Menerima tugas penuh tanggung jawab, mengabari keluarga dengan baik, dan menuntaskan revisi hingga terkirim akurat', score: 5 },
      { key: 'D', text: 'Menyampaikan adanya agenda keluarga penting kepada atasan dan memohon izin menuntaskan revisi tersebut pada Senin pagi', score: 1 },
      { key: 'E', text: 'Membawa salinan berkas laporan tersebut agar dapat Anda revisi melalui laptop selama dalam perjalanan menuju luar kota', score: 3 },
    ],
  },
  {
    orderNumber: 97,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Hasil evaluasi kinerja triwulanan menunjukkan bahwa capaian ketepatan waktu Anda masuk kategori sangat baik, namun pimpinan memberikan catatan bahwa ketelitian penulisan naskah dinas Anda masih perlu ditingkatkan karena beberapa kali ditemukan salah ketik. Respon Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi B (5) menerima masukan secara terbuka dan menyusun checklist pemeriksaan mandiri sistematis serta memantau perbaikannya. Opsi D (4) mencatat kritik sebagai refleksi dan berupaya lebih berhati-hati mengetik naskah dinas berikutnya. Opsi A (3) berusaha membaca ulang dokumen lebih teliti apabila waktunya tidak terlalu mepet tenggat. Opsi C (2) menjelaskan kondisi volume pekerjaan yang padat sekaligus berjanji memperbaikinya. Opsi E (1) menanyakan standar penilaian ketelitian sambil menyoroti capaian ketepatan waktu.',
    options: [
      { key: 'A', text: 'Berusaha membaca ulang setiap naskah dinas lebih teliti apabila waktu pengerjaannya tidak terlalu mepet batas tenggat', score: 3 },
      { key: 'B', text: 'Menerima masukan dengan terbuka lalu membuat daftar periksa sunting mandiri guna menekan kesalahan di periode depan', score: 5 },
      { key: 'C', text: 'Menjelaskan kepada pimpinan bahwa kepadatan beban kerja harian turut memengaruhi ketelitian namun siap berbenah diri', score: 2 },
      { key: 'D', text: 'Mencatat evaluasi tersebut sebagai bahan refleksi pribadi dan berupaya lebih cermat saat mengetik naskah kedinasan', score: 4 },
      { key: 'E', text: 'Meminta penjelasan bobot penilaian ketelitian karena selama ini seluruh target tenggat waktu selalu tercapai lebih awal', score: 1 },
    ],
  },
  {
    orderNumber: 98,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda menerima tiga penugasan sekaligus dengan tenggat waktu yang saling berdekatan: satu laporan rutin mingguan, satu analisis data mendadak dari kepala dinas untuk rapat besok pagi, dan satu verifikasi berkas pengajuan rutin. Cara Anda mengelola beban kerja tersebut adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi E (5) memetakan urgensi-tenggat, memprioritaskan analisis data rapat besok, mengomunikasikan estimasi tugas lain, dan menuntaskan ketiganya secara terjadwal. Opsi B (4) mendahulukan analisis data kepala dinas lalu melanjutkan dua tugas rutin lainnya. Opsi A (3) menyelesaikan dua tugas rutin yang lebih singkat dulu agar tanggungan berkurang. Opsi D (2) mengerjakan ketiganya bergantian per jam agar progres berjalan beriringan. Opsi C (1) meminta atasan memilihkan satu tugas prioritas karena beban waktu berhimpitan.',
    options: [
      { key: 'A', text: 'Menyelesaikan verifikasi berkas dan laporan mingguan terlebih dahulu karena lebih singkat agar daftar tugas cepat berkurang', score: 3 },
      { key: 'B', text: 'Memprioritaskan analisis data untuk kepala dinas agar siap sebelum rapat besok pagi, lalu melanjutkan dua tugas lainnya', score: 4 },
      { key: 'C', text: 'Melaporkan kepadatan tiga tenggat kepada kepala dinas agar beliau menentukan satu tugas utama yang boleh dikerjakan dulu', score: 1 },
      { key: 'D', text: 'Mengerjakan ketiganya secara bergantian setiap satu jam supaya seluruh pekerjaan memiliki progres yang berjalan beriringan', score: 2 },
      { key: 'E', text: 'Memetakan urgensi tiap tugas, mendahulukan analisis rapat besok, mengomunikasikan estimasi, dan menuntaskan ketiganya', score: 5 },
    ],
  },
  {
    orderNumber: 99,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Saat Anda ditugaskan menjadi panitia seleksi pengadaan jasa di kantor, salah satu peserta yang merupakan sahabat lama Anda menghubungi secara pribadi untuk menanyakan kisi-kisi penilaian teknis agar ia bisa mempersiapkan penawaran lebih unggul. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi A (5) menolak permintaan secara tegas namun santun demi integritas serta mempersilakannya merujuk dokumen pengadaan resmi yang terbuka bagi semua peserta. Opsi D (4) menolak memberikan informasi apa pun demi kepatuhan aturan pengadaan. Opsi C (3) tidak membalas pesan pribadi tersebut untuk mencegah kesalahpahaman. Opsi B (2) mengarahkan secara umum pada standar kualitas layanan publik tanpa menyebut bobot penilaian. Opsi E (1) menyarankan ia membaca ulang bagian umum kerangka acuan kerja sebagai panduan fokus.',
    options: [
      { key: 'A', text: 'Menolak santun demi integritas seleksi serta mengarahkannya merujuk dokumen pengadaan resmi yang terbuka bagi semua pihak', score: 5 },
      { key: 'B', text: 'Memberikan gambaran umum tentang pentingnya kualitas teknis tanpa membocorkan rincian bobot penilaian angka lelang', score: 2 },
      { key: 'C', text: 'Memilih tidak membalas pesan pribadi dan tidak mengangkat teleponnya hingga seluruh tahapan pengadaan selesai resmi', score: 3 },
      { key: 'D', text: 'Menolak memberikan informasi penilaian dalam bentuk apa pun karena bertentangan dengan aturan pengadaan barang dan jasa', score: 4 },
      { key: 'E', text: 'Menunjukkan bagian umum dalam kerangka acuan kerja yang perlu dicermati agar kualitas dokumen penawarannya lebih siap', score: 1 },
    ],
  },
  {
    orderNumber: 100,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda ditempatkan di bidang perencanaan kebijakan yang menuntut penguasaan regulasi terbaru, namun peraturan menteri terkait sektor tersebut baru saja direvisi bulan ini sehingga banyak prosedur lama tidak berlaku lagi. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi D (5) langsung mengkaji regulasi baru, menyusun matriks perubahan, dan mendiskusikan penyesuaian SOP unit kerja guna mencegah maladministrasi. Opsi B (4) mengunduh peraturan terbaru dan membacanya menyeluruh untuk memahami perubahannya. Opsi E (3) menunggu undangan sosialisasi atau surat edaran resmi dari kementerian pembina. Opsi A (2) menerapkan prosedur lama sementara sambil melihat penyesuaian di daerah lain. Opsi C (1) melanjutkan draf perencanaan yang sudah berjalan sambil menunggu arahan revisi pimpinan.',
    options: [
      { key: 'A', text: 'Tetap menerapkan prosedur berjalan sambil memantau bagaimana instansi daerah lain menindaklanjuti revisi aturan tersebut', score: 2 },
      { key: 'B', text: 'Segera mengunduh salinan peraturan menteri terbaru dan mempelajarinya secara menyeluruh hingga memahami poin perubahannya', score: 4 },
      { key: 'C', text: 'Melanjutkan draf perencanaan eksisting yang telah disusun hingga terdapat instruksi revisi tertulis dari pimpinan unit', score: 1 },
      { key: 'D', text: 'Mengkaji regulasi terbaru, membuat matriks perubahan aturan, dan membahas penyesuaian SOP guna mencegah maladministrasi', score: 5 },
      { key: 'E', text: 'Menunggu undangan bimbingan teknis atau surat edaran turunan resmi dari kementerian pembina sebagai pedoman pelaksanaan', score: 3 },
    ],
  },
  {
    orderNumber: 101,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Dalam penyusunan laporan akhir program pemberdayaan masyarakat, Anda menemukan bahwa capaian di dua kecamatan ternyata jauh di bawah target akibat kendala cuaca, bukan karena kesalahan tim lapangan. Agar laporan tetap profesional dan akuntabel, tindakan Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi C (5) menyajikan data riil secara objektif, melampirkan bukti analisis kendala cuaca, serta merumuskan rencana mitigasi konkret periode berikutnya. Opsi A (4) menuliskan capaian riil apa adanya disertai catatan singkat kendala cuaca lapangan. Opsi E (3) berkonsultasi ke atasan mengenai mekanisme pelaporan dua kecamatan yang terdampak cuaca tersebut. Opsi D (2) menyorot capaian wilayah yang berhasil pada ringkasan utama dan menaruh rincian kecamatan terdampak di lampiran. Opsi B (1) mencantumkan angka proyeksi pemulihan sementara dengan catatan evaluasi menyusul.',
    options: [
      { key: 'A', text: 'Menuliskan data capaian riil apa adanya disertai keterangan singkat mengenai faktor kendala cuaca di wilayah lapangan', score: 4 },
      { key: 'B', text: 'Mencantumkan angka proyeksi pemulihan sementara pada laporan akhir sambil menyertakan catatan evaluasi lanjutan menyusul', score: 1 },
      { key: 'C', text: 'Menyajikan data riil objektif, menguraikan bukti kendala cuaca, serta merumuskan rencana mitigasi untuk periode berikutnya', score: 5 },
      { key: 'D', text: 'Menampilkan grafik kecamatan yang sukses di ringkasan utama serta menempatkan data dua kecamatan lain pada bagian lampiran', score: 2 },
      { key: 'E', text: 'Mengonsultasikan kepada atasan apakah pelaporan hasil dua kecamatan tersebut perlu dipisahkan hingga cuaca kembali normal', score: 3 },
    ],
  },
  {
    orderNumber: 102,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda merasa sangat jenuh karena selama dua tahun berturut-turut mengerjakan tugas pengarsipan dan verifikasi data rutin yang berulang setiap hari tanpa adanya tantangan baru. Sikap profesional yang seharusnya Anda lakukan adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi E (5) menjaga mutu kerja rutin sekaligus berinisiatif menciptakan inovasi metode verifikasi dan mengusulkan ide perbaikan layanan kepada pimpinan. Opsi B (4) mencari cara kerja yang lebih cepat dan mengikuti pelatihan pengembangan diri di luar jam kerja. Opsi D (3) tetap menjaga konsistensi penyelesaian tugas rutin sesuai standar waktu pimpinan. Opsi A (2) mengajukan permohonan mutasi ke unit lain demi mengembangkan kompetensi baru. Opsi C (1) menyelesaikan tugas sesuai standar target minimal harian sembari membagi fokus ke minat pribadi.',
    options: [
      { key: 'A', text: 'Mengajukan permohonan rotasi ke unit kerja lain secara resmi agar kompetensi Anda berkembang melalui tantangan tugas baru', score: 2 },
      { key: 'B', text: 'Mencari teknik kerja yang lebih efisien dan mengikuti pelatihan pengembangan kompetensi profesional di luar jam kerja rutin', score: 4 },
      { key: 'C', text: 'Menyelesaikan pekerjaan rutin sesuai batas target minimal harian agar tetap memiliki ruang menjaga keseimbangan energi kerja', score: 1 },
      { key: 'D', text: 'Menjaga konsistensi penyelesaian pekerjaan pengarsipan dan verifikasi data rutin sesuai standar waktu ketetapan pimpinan', score: 3 },
      { key: 'E', text: 'Menjaga mutu kerja rutin sekaligus merancang inovasi metode verifikasi yang lebih efisien untuk diusulkan ke pimpinan', score: 5 },
    ],
  },
  {
    orderNumber: 103,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Atasan Anda harus berangkat mendadak ke rapat tingkat provinsi dan menitipkan kepada Anda kewenangan sementara untuk memfinalisasi draf surat balasan kepada mitra lembaga. Setelah atasan berangkat, Anda menyadari ada poin komitmen anggaran dalam draf tersebut yang belum pernah dibahas dan berpotensi melampaui pagu unit. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi B (5) menahan penerbitan surat sejenak, segera menghubungi atasan untuk konfirmasi pagu, dan menyarankan revisi redaksional yang aman. Opsi D (4) menunda pengiriman surat hingga atasan kembali besok agar tidak mengambil keputusan keliru. Opsi A (3) menghapus kalimat komitmen anggaran yang meragukan sebelum mengirimkan surat tepat waktu. Opsi C (2) berdiskusi dengan rekan staf senior untuk memastikan kesesuaian angka sebelum mengirim surat. Opsi E (1) mengirimkan surat sesuai draf awal karena telah disiapkan atas tanggung jawab pimpinan.',
    options: [
      { key: 'A', text: 'Menghapus bagian komitmen anggaran yang belum terkonfirmasi tersebut lalu mengirimkan surat balasan sesuai jadwal tenggat', score: 3 },
      { key: 'B', text: 'Menahan penerbitan surat sejenak, menghubungi atasan untuk konfirmasi pagu, dan mengusulkan revisi redaksional yang aman', score: 5 },
      { key: 'C', text: 'Meminta pertimbangan sesama staf senior di ruangan sebelum memutuskan apakah surat balasan tersebut aman untuk dikirim', score: 2 },
      { key: 'D', text: 'Menunda pengiriman surat sampai atasan kembali ke kantor keesokan harinya guna mencegah kesalahan komitmen anggaran unit', score: 4 },
      { key: 'E', text: 'Mengirimkan surat tersebut sesuai isi draf awal karena penyusunan substansinya menjadi tanggung jawab pimpinan unit', score: 1 },
    ],
  },

  // ==========================================
  // ANTI RADIKALISME (Soal 104 - 110)
  // ==========================================
  {
    orderNumber: 104,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Seorang rekan kerja di kantor Anda mulai sering membagikan tautan artikel di grup internal yang berisi ujaran kebencian, pengkafiran terhadap kelompok berbeda pandangan, serta seruan bahwa sistem pemerintahan Pancasila saat ini harus diganti secara paksa. Sikap Anda yang paling tepat adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi D (5) menyatakan penolakan santun namun tegas berbasis kesetiaan ASN pada Pancasila/NKRI, mengajak dialog sehat, dan melapor lewat mekanisme internal bila berlanjut. Opsi A (4) mengingatkan secara sopan agar tidak menyebar konten yang melanggar kode etik ASN di grup kerja. Opsi B (3) mendokumentasikan bukti dan langsung melaporkannya ke inspektorat tanpa komunikasi di grup. Opsi E (2) tidak menanggapi unggahan tersebut agar grup kerja tetap fokus pada urusan tugas dinas. Opsi C (1) menanyakan maksud pengiriman tautan tersebut secara pribadi untuk memahami sudut pandangnya.',
    options: [
      { key: 'A', text: 'Mengingatkannya dengan sopan di grup agar tidak membagikan tautan bermuatan kebencian yang melanggar kode etik ASN', score: 4 },
      { key: 'B', text: 'Mengambil tangkapan layar unggahan tersebut lalu langsung melaporkannya kepada inspektorat tanpa berkomentar di grup', score: 3 },
      { key: 'C', text: 'Menghubunginya secara pribadi sekadar menanyakan alasan pembagian artikel tersebut untuk mengetahui sudut pandang dirinya', score: 1 },
      { key: 'D', text: 'Menolak tegas namun santun demi komitmen Pancasila, mengajak dialog sehat, dan melapor internal jika terus berlanjut', score: 5 },
      { key: 'E', text: 'Memilih tidak merespons pesan tersebut dan membisukan notifikasi grup agar fokus penyelesaian pekerjaan tidak terganggu', score: 2 },
    ],
  },
  {
    orderNumber: 105,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Sebagai pengelola program pembinaan generasi muda di dinas setempat, Anda mendengar adanya komunitas pelajar yang mulai terpapar paham eksklusif anti-toleransi melalui kajian tertutup daring yang melarang anggotanya berteman dengan pemeluk keyakinan lain. Langkah pencegahan strategis yang Anda lakukan adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi A (5) merancang program literasi digital dan dialog kebangsaan lintas iman bersama sekolah, tokoh agama moderat, dan instansi terkait. Opsi C (4) menyelenggarakan seminar moderasi dan bahaya radikalisme di beberapa sekolah menengah. Opsi B (3) menerbitkan imbauan kepada orang tua agar mengawasi ketat aktivitas gawai dan kajian daring anak. Opsi D (2) meneruskan informasi temuan tersebut kepada aparat berwenang karena menyangkut ranah pengawasan keamanan. Opsi E (1) memantau perkembangannya melalui laporan sekolah selama belum ada pelanggaran ketertiban.',
    options: [
      { key: 'A', text: 'Merancang program literasi digital serta dialog kebangsaan lintas iman bersama sekolah dan tokoh moderat bagi pelajar', score: 5 },
      { key: 'B', text: 'Menerbitkan surat imbauan agar orang tua lebih ketat mengawasi aktivitas penggunaan gawai dan komunitas daring anak', score: 3 },
      { key: 'C', text: 'Menyelenggarakan seminar wajib mengenai bahaya radikalisme dan pentingnya toleransi di sejumlah sekolah menengah daerah', score: 4 },
      { key: 'D', text: 'Meneruskan informasi indikasi paparan tersebut kepada pihak kepolisian guna penanganan sesuai kewenangan keamanan negara', score: 2 },
      { key: 'E', text: 'Memantau perkembangan isu tersebut melalui laporan pembina OSIS selama belum muncul gangguan ketertiban di sekolah', score: 1 },
    ],
  },
  {
    orderNumber: 106,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Saat upacara peringatan Hari Kesaktian Pancasila di instansi Anda, seorang pegawai baru di sebelah Anda menolak ikut menghormat kepada bendera Merah Putih dengan alasan keyakinan pribadinya menganggap penghormatan bendera sebagai bentuk penyembahan yang dilarang. Sikap Anda setelah upacara selesai adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi C (5) melakukan dialog persuasif tentang makna penghormatan simbol negara serta sumpah ASN terhadap NKRI, dan berkoordinasi dengan pembina kepegawaian bila perlu pembinaan. Opsi B (4) mengajaknya berdiskusi empat mata mengenai perbedaan penghormatan simbol kedaulatan dan ibadah. Opsi D (3) melaporkan kejadian tersebut kepada kepala bagian kepegawaian untuk tindak lanjut pembinaan. Opsi E (2) menegurnya langsung selepas barisan bubar agar tidak memberi contoh buruk bagi peserta lain. Opsi A (1) menghargai sikap pribadinya selama ia tetap hadir mengikuti rangkaian upacara hingga selesai.',
    options: [
      { key: 'A', text: 'Menghormati keyakinan pribadinya selama ia tetap hadir tertib mengikuti seluruh rangkaian upacara hingga acara selesai', score: 1 },
      { key: 'B', text: 'Mengajaknya berbicara empat mata tentang perbedaan penghormatan simbol kedaulatan negara dan ritual ibadah keagamaan', score: 4 },
      { key: 'C', text: 'Meluruskan makna penghormatan bendera dan sumpah ASN secara persuasif serta berkoordinasi dengan pembina kepegawaian', score: 5 },
      { key: 'D', text: 'Melaporkan kejadian tersebut kepada kepala bagian kepegawaian secara tertulis agar segera dilakukan pembinaan disiplin', score: 3 },
      { key: 'E', text: 'Menegurnya secara langsung selepas upacara selesai agar sikap tersebut tidak diikuti oleh pegawai baru lainnya di kantor', score: 2 },
    ],
  },
  {
    orderNumber: 107,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Anda mengetahui bahwa di lingkungan tempat tinggal Anda terdapat seorang pendatang yang sangat tertutup, menolak berinteraksi dalam kegiatan RT, dan sesekali kedatangan tamu asing pada larut malam dengan membawa kotak-kotak mencurigakan yang berbau bahan kimia menyengat. Sikap Anda sebagai warga dan ASN yang waspada adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi B (5) tetap tenang tanpa menyebar spekulasi, mencatat fakta objektif, dan melapor ke Ketua RT serta Bhabinkamtibmas/Babinsa sesuai prosedur. Opsi E (4) menyampaikan kekhawatiran tersebut kepada Ketua RT untuk dilakukan pendataan warga baru. Opsi A (3) mengamati situasi rumah tersebut dan menanyakan kepada tetangga sebelah mengenai identitas pendatang itu. Opsi C (2) mengajak beberapa pengurus ronda malam mendatangi rumah tersebut untuk menanyakan keperluannya secara langsung. Opsi D (1) menjaga privasi warga baru selama belum ada gangguan langsung terhadap keamanan lingkungan.',
    options: [
      { key: 'A', text: 'Mengamati aktivitas rumah tersebut dari jauh dan menanyakan kepada tetangga sekitar apakah mereka mengenal pendatang itu', score: 3 },
      { key: 'B', text: 'Tetap tenang tanpa spekulasi, mencatat fakta objektif, dan melapor ke Ketua RT serta Bhabinkamtibmas sesuai prosedur', score: 5 },
      { key: 'C', text: 'Mengajak beberapa petugas ronda malam mendatangi rumah tersebut untuk menanyakan langsung jenis barang yang dibawa', score: 2 },
      { key: 'D', text: 'Menghargai privasi warga baru tersebut selama aktivitasnya belum menimbulkan gangguan nyata terhadap ketertiban umum', score: 1 },
      { key: 'E', text: 'Menyampaikan kekhawatiran tersebut kepada Ketua RT setempat agar segera dilakukan pendataan resmi penghuni baru', score: 4 },
    ],
  },
  {
    orderNumber: 108,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Seorang teman lama mengajak Anda bergabung dalam sebuah forum diskusi daring bertajuk "Pemurnian Kepemimpinan". Setelah menyimak dua sesi awal, Anda menyadari bahwa materi yang disampaikan secara sistematis menanamkan kebencian terhadap konstitusi UUD 1945 dan membenarkan tindakan anarkis sebagai jalan perubahan. Tindakan Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi E (5) keluar tegas menolak paham ekstremisme, memperingatkan teman agar menjauhi jaringan tersebut, serta melapor ke otoritas pengaduan konten resmi. Opsi C (4) keluar dari forum dan mengingatkan teman lama secara pribadi tentang bahaya paham anti-konstitusi. Opsi A (3) segera meninggalkan forum diskusi tersebut secara diam-diam tanpa komentar lanjutan. Opsi D (2) bertahan sementara sebagai pengamat pasif untuk memahami pola penyebaran materi mereka. Opsi B (1) menyimak sesi lanjutan secara kritis selama forum hanya membahas wacana pemikiran.',
    options: [
      { key: 'A', text: 'Segera meninggalkan grup forum diskusi daring tersebut secara diam-diam tanpa meninggalkan komentar apa pun kepada anggota', score: 3 },
      { key: 'B', text: 'Tetap menyimak diskusi tersebut secara kritis selama materi forumnya masih sebatas wacana pemikiran tanpa aksi nyata', score: 1 },
      { key: 'C', text: 'Keluar dari forum dan mengingatkan teman lama secara pribadi mengenai bahaya paham yang membenarkan cara anarkis', score: 4 },
      { key: 'D', text: 'Bertahan sementara di grup tersebut sebagai pengamat pasif untuk memantau sejauh mana topik pembicaraan mereka mengarah', score: 2 },
      { key: 'E', text: 'Keluar tegas menolak paham itu, memperingatkan teman Anda, dan melaporkan kanal tersebut ke otoritas pengaduan resmi', score: 5 },
    ],
  },
  {
    orderNumber: 109,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Dalam proses seleksi penerimaan pegawai non-ASN di instansi tempat Anda bertugas, seorang pelamar yang memiliki skor tes teknis tertinggi ternyata di rekam jejak media sosial publiknya aktif menyebarkan propaganda kelompok terlarang yang menentang ideologi Pancasila dan mempromosikan kekerasan. Sebagai anggota tim penilai, sikap Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi A (5) mendokumentasikan bukti digital secara objektif dan merekomendasikan pengguguran pelamar karena kesetiaan pada Pancasila, UUD 1945, dan NKRI merupakan syarat mutlak aparatur negara. Opsi D (4) menyampaikan temuan rekam jejak digital tersebut kepada ketua panitia agar dipertimbangkan tidak lulus. Opsi C (3) memanggil pelamar untuk mengklarifikasi unggahan media sosialnya sebelum keputusan final. Opsi E (2) mengusulkan kelulusan bersyarat dengan pengawasan masa percobaan mengingat nilai teknisnya tertinggi. Opsi B (1) menilai kelulusan murni berdasarkan skor tes teknis yang tercantum dalam tata tertib ujian.',
    options: [
      { key: 'A', text: 'Memverifikasi bukti rekam jejak digital lalu merekomendasikan pengguguran pelamar demi syarat kesetiaan Pancasila', score: 5 },
      { key: 'B', text: 'Menilai kelulusan seleksi murni berdasarkan peringkat skor tes teknis tertulis sesuai komponen nilai resmi yang tertera', score: 1 },
      { key: 'C', text: 'Memanggil pelamar yang bersangkutan guna mengklarifikasi latar belakang unggahannya sebelum panitia mengambil keputusan', score: 3 },
      { key: 'D', text: 'Menyampaikan temuan rekam jejak media sosial tersebut kepada ketua panitia seleksi agar dipertimbangkan tidak diluluskan', score: 4 },
      { key: 'E', text: 'Mengusulkan penerimaan dengan status masa percobaan khusus disertai surat pernyataan setia pada ideologi Pancasila', score: 2 },
    ],
  },
  {
    orderNumber: 110,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Pasca-terjadinya aksi perusakan rumah ibadah di sebuah daerah lain, beredar pesan berantai provokatif yang mengajak warga di kota Anda melakukan aksi balasan terhadap kelompok tertentu demi solidaritas. Sebagai seorang ASN yang aktif dalam komunitas warga, langkah cepat Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi C (5) menghentikan penyebaran pesan provokatif, mengajak warga menolak tindakan main hakim sendiri, dan berkoordinasi dengan tokoh serta aparat menjaga kerukunan. Opsi B (4) mengingatkan grup warga agar menahan diri dan mempercayakan proses hukum kepada polisi. Opsi E (3) tidak meneruskan pesan berantai tersebut serta menghapusnya dari perangkat. Opsi A (2) mengonfirmasi terlebih dahulu di grup warga apakah kabar rencana aksi tersebut valid atau hoaks. Opsi D (1) mengingatkan anggota keluarga terdekat agar meningkatkan kewaspadaan saat beraktivitas di luar rumah.',
    options: [
      { key: 'A', text: 'Menanyakan terlebih dahulu di grup warga apakah kabar ajakan aksi solidaritas tersebut terverifikasi atau sekadar hoaks', score: 2 },
      { key: 'B', text: 'Mengingatkan anggota grup warga agar menahan diri, tidak terhasut ajakan balasan, serta menyerahkan proses hukum ke polisi', score: 4 },
      { key: 'C', text: 'Memutus pesan provokatif, mengajak warga menolak main hakim sendiri, dan bersinergi dengan tokoh serta aparat keamanan', score: 5 },
      { key: 'D', text: 'Mengingatkan anggota keluarga terdekat untuk lebih berhati-hati dan membatasi aktivitas di luar rumah demi keselamatan', score: 1 },
      { key: 'E', text: 'Menghapus pesan berantai provokatif tersebut dari ponsel pribadi tanpa meneruskannya ke grup percakapan mana pun', score: 3 },
    ],
  },
];
