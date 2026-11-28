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
      'Aspek Pelayanan Publik: Opsi C (5) menunjukkan empati, kesiapan melayani prima meski mendekati waktu istirahat, serta solusi konkret memandu verifikasi alternatif digital/koordinasi puskesmas. Opsi A (4) membantu memberi petunjuk prosedur lengkap terlebih dahulu. Opsi D (3) mengarahkan ke petugas jaga lain. Opsi B (2) meminta menunggu jam istirahat selesai. Opsi E (1) menolak secara kaku.',
    options: [
      { key: 'A', text: 'Menjelaskan dengan ramah seluruh daftar berkas yang kurang dan meminta keluarga pasien menghubungkan pihak puskesmas agar dapat kembali mengurus setelah jam istirahat', score: 4 },
      { key: 'B', text: 'Meminta keluarga pasien menunggu di ruang tunggu sampai jam pelayanan dibuka kembali pukul 13.00 WIB', score: 2 },
      { key: 'C', text: 'Menunda istirahat sejenak, mendengarkan kendalanya dengan empati, membantu mengecek status kepesertaan serta rujukan elektronik pada sistem, dan memandu langkah tercepat penyelesaiannya', score: 5 },
      { key: 'D', text: 'Mengarahkan keluarga pasien untuk bertanya kepada petugas keamanan atau loket pendaftaran darurat agar Anda bisa beristirahat', score: 3 },
      { key: 'E', text: 'Menyampaikan bahwa permohonan tidak dapat diproses tanpa surat fisik asli dan menutup loket tepat waktu', score: 1 },
    ],
  },
  {
    orderNumber: 67,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang pemohon layanan perizinan mengeluh dengan nada tinggi di depan loket karena merasa dipingpong antar-meja akibat informasi persyaratan yang berbeda antara situs web instansi dan petugas jaga kemarin. Tindakan Anda yang paling tepat adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi D (5) menenangkan pemohon, meminta maaf atas ketidaksinkronan informasi, menyelesaikan pemeriksaan berkas secara tuntas, serta melaporkan pembaruan konten web agar kasus serupa tidak terulang. Opsi B (4) menenangkan dan memproses sesuai ketentuan berlaku. Opsi A (3) meminta maaf dan melimpahkan ke kepala seksi. Opsi E (2) menyalahkan petugas sebelumnya. Opsi C (1) membalas dengan nada tinggi.',
    options: [
      { key: 'A', text: 'Meminta maaf kepada pemohon lalu mengantarnya langsung menemui kepala seksi untuk menjelaskan keluhannya', score: 3 },
      { key: 'B', text: 'Tetap tenang, mendengarkan keluhannya hingga selesai, meminta maaf atas ketidaknyamanan, dan langsung memeriksa berkasnya sesuai aturan terbaru', score: 4 },
      { key: 'C', text: 'Menegur pemohon agar menurunkan suaranya karena berteriak di ruang pelayanan mengganggu ketertiban umum', score: 1 },
      { key: 'D', text: 'Menyambut dengan tenang dan empati, meminta maaf atas ketidaksinkronan informasi, membantu menyelesaikan pengurusan berkasnya secara tuntas, lalu mencatat temuan tersebut untuk segera menyinkronkan informasi di situs web', score: 5 },
      { key: 'E', text: 'Menjelaskan bahwa petugas kemarin mungkin keliru membaca aturan dan meminta pemohon mengikuti aturan yang ada di loket Anda', score: 2 },
    ],
  },
  {
    orderNumber: 68,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Di kantor pelayanan pajak daerah tempat Anda bekerja, sistem antrean daring tiba-tiba mengalami gangguan sehingga puluhan wajib pajak menumpuk di ruang tunggu dan mulai gelisah. Sebagai koordinator pelayanan harian, langkah pertama dan paling efektif yang Anda ambil adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi A (5) menggabungkan komunikasi krisis terbuka kepada warga, pengalihan cepat ke mekanisme antrean manual tertib, dan koordinasi tim teknis/IT agar layanan tidak berhenti. Opsi E (4) membuka antrean manual sambil menunggu IT. Opsi C (3) menginformasikan gangguan dan menyarankan pulang/datang besok. Opsi B (2) menunggu tim IT memperbaiki sistem tanpa memberi kepastian. Opsi D (1) menutup pelayanan sementara.',
    options: [
      { key: 'A', text: 'Segera menyampaikan informasi terbuka dengan pengeras suara mengenai kendala sistem, memberlakukan nomor antrean manual sementara agar pelayanan tetap berjalan tertib, serta berkoordinasi intensif dengan tim TI untuk pemulihan', score: 5 },
      { key: 'B', text: 'Segera menelepon tim TI dan meminta seluruh wajib pajak bersabar menunggu di kursi masing-masing hingga sistem normal kembali', score: 2 },
      { key: 'C', text: 'Mengumumkan adanya gangguan jaringan nasional dan menyarankan wajib pajak kembali esok hari jika tidak mendesak', score: 3 },
      { key: 'D', text: 'Menutup loket sementara sampai jaringan pulih sepenuhnya agar tidak terjadi kekeliruan input data', score: 1 },
      { key: 'E', text: 'Membagikan nomor antrean kertas secara manual sambil berkoordinasi dengan petugas TI agar proses pencatatan tetap berjalan', score: 4 },
    ],
  },
  {
    orderNumber: 69,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Anda mendapati bahwa formulir pengajuan bantuan sosial di instansi Anda terlalu rumit dan menggunakan istilah hukum yang sulit dipahami warga lanjut usia maupun masyarakat berpendidikan dasar. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi B (5) menunjukkan inisiatif perbaikan berkelanjutan (continuous improvement) dengan mengusulkan penyederhanaan formulir/panduan visual sekaligus mendampingi warga secara langsung. Opsi D (4) mendampingi warga mengisi formulir dengan sabar. Opsi C (3) membuat catatan ringkas di meja loket. Opsi A (2) menyarankan warga membawa pendamping keluarga. Opsi E (1) tetap memakai formulir apa adanya karena sudah standar resmi.',
    options: [
      { key: 'A', text: 'Menyarankan warga lanjut usia agar datang bersama anggota keluarga yang lebih muda untuk membantu mengisi formulir', score: 2 },
      { key: 'B', text: 'Mendampingi warga mengisi formulir dengan sabar sekaligus menyusun usulan penyederhanaan bahasa formulir dan panduan bergambar kepada pimpinan untuk meningkatkan aksesibilitas layanan', score: 5 },
      { key: 'C', text: 'Menempelkan contoh pengisian formulir di papan pengumuman ruang tunggu agar warga dapat mencontoh sendiri', score: 3 },
      { key: 'D', text: 'Membantu membacakan dan menuliskan isian formulir bagi warga yang kesulitan setiap kali mereka datang ke loket', score: 4 },
      { key: 'E', text: 'Tetap menggunakan formulir baku tersebut tanpa perubahan karena formatnya sudah ditetapkan sejak lama', score: 1 },
    ],
  },
  {
    orderNumber: 70,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang kenalan dekat masa kuliah datang ke kantor Anda untuk mengurus surat keterangan usaha. Ia meminta tolong agar berkasnya didahulukan melewati puluhan warga lain yang sudah mengantre sejak pagi karena ia terburu-buru ada urusan bisnis. Respon Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi E (5) menjunjung keadilan pelayanan tanpa diskriminasi dengan menolak permintaan mendahului antrean secara santun dan tetap memberikan informasi estimasi waktu layanan yang jelas. Opsi C (4) menolak dengan sopan dan memintanya mengambil nomor antrean. Opsi A (3) membantu mengecek kelengkapan berkas terlebih dahulu agar tidak ditolak saat gilirannya tiba, namun tetap sesuai antrean. Opsi D (2) mempertimbangkan jika antrean sepi. Opsi B (1) melanggar asas keadilan dengan mendahulukannya.',
    options: [
      { key: 'A', text: 'Mengecek kelengkapan dokumennya sebentar agar tidak bolak-balik, lalu memintanya tetap menunggu sesuai nomor antrean', score: 3 },
      { key: 'B', text: 'Membantu memproses berkasnya terlebih dahulu di sela-sela waktu agar hubungan pertemanan tetap terjaga baik', score: 1 },
      { key: 'C', text: 'Menolak permintaan tersebut secara halus karena seluruh pemohon wajib mengikuti urutan antrean yang berlaku', score: 4 },
      { key: 'D', text: 'Memintanya menunggu sampai antrean agak longgar baru kemudian berkasnya didahulukan sebelum jam tutup', score: 2 },
      { key: 'E', text: 'Menolak dengan santun namun tegas, menjelaskan komitmen instansi terhadap keadilan antrean bagi seluruh warga, serta menginformasikan estimasi waktu tunggu dan opsi layanan daring jika tersedia', score: 5 },
    ],
  },
  {
    orderNumber: 71,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Instansi Anda baru saja meluncurkan survei kepuasan masyarakat berbasis kode QR di setiap loket. Namun pada minggu pertama, banyak warga yang mengabaikannya dan muncul beberapa masukan kritis mengenai waktu tunggu yang masih lama. Sebagai penanggung jawab layanan, tindakan Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi A (5) aktif mengajak umpan balik secara santun, menelaah akar penyebab lamanya waktu tunggu, dan mengeksekusi perbaikan alur layanan. Opsi D (4) mengapresiasi kritik dan melaporkannya dalam rapat evaluasi bulanan. Opsi C (3) mewajibkan petugas meminta warga memindai kode QR di akhir layanan. Opsi B (2) memaklumi kritik karena sistem baru berjalan. Opsi E (1) mengabaikan atau menyembunyikan ulasan negatif.',
    options: [
      { key: 'A', text: 'Mengajak pemohon memberikan penilaian secara sukarela dengan sopan, menganalisis titik sumbatan antrean penyebab waktu tunggu lama, dan menindaklanjuti perbaikan alur layanan bersama tim', score: 5 },
      { key: 'B', text: 'Memaklumi keluhan tersebut karena setiap masa transisi layanan pasti memicu penyesuaian di lapangan', score: 2 },
      { key: 'C', text: 'Menginstruksikan seluruh petugas loket agar mengingatkan setiap warga memindai kode QR setelah berkas diserahkan', score: 3 },
      { key: 'D', text: 'Menampung seluruh kritik tersebut sebagai bahan laporan evaluasi rutin kepada pimpinan pada akhir bulan', score: 4 },
      { key: 'E', text: 'Menyarankan agar hasil survei yang bernilai rendah tidak dipublikasikan dulu sampai layanan membaik', score: 1 },
    ],
  },
  {
    orderNumber: 72,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang penyandang tunarungu datang ke meja pelayanan Anda untuk mengurus dokumen kependudukan tanpa didampingi penerjemah bahasa isyarat. Anda sendiri tidak menguasai bahasa isyarat. Langkah terbaik yang Anda lakukan adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi B (5) kreatif, empatik, dan solutif memastikan komunikasi berjalan setara dan bermartabat (tulisan jelas / teks digital / aplikasi speech-to-text) hingga pelayanan tuntas. Opsi D (4) berkomunikasi melalui kertas tulis secara ramah. Opsi A (3) memanggil rekan kerja yang mungkin lebih paham. Opsi C (2) menyarankan datang kembali membawa pendamping. Opsi E (1) menunda layanan.',
    options: [
      { key: 'A', text: 'Mencari rekan kerja di ruangan lain yang barangkali memahami bahasa isyarat untuk menggantikan Anda melayani', score: 3 },
      { key: 'B', text: 'Menyambut dengan senyum ramah, segera berkomunikasi menggunakan media tulisan atau aplikasi teks di layar komputer/gawai secara sabar dan jelas hingga permohonannya selesai tuntas', score: 5 },
      { key: 'C', text: 'Menulis pesan singkat agar ia datang kembali besok bersama anggota keluarga yang dapat menerjemahkan', score: 2 },
      { key: 'D', text: 'Menyiapkan kertas dan pulpen untuk berkomunikasi secara tertulis mengenai keperluan dokumennya', score: 4 },
      { key: 'E', text: 'Menunda pengurusan berkasnya sampai pihak kantor menyediakan petugas pendamping disabilitas khusus', score: 1 },
    ],
  },
  {
    orderNumber: 73,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Setelah berkas permohonan izin seorang warga selesai Anda cetak dan serahkan, satu jam kemudian Anda baru menyadari ada kesalahan pengetikan nomor induk pada dokumen tersebut akibat kekeliruan input Anda sendiri. Sementara warga tersebut sudah pulang ke rumahnya yang berjarak 20 km. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi C (5) menunjukkan akuntabilitas penuh dan pelayanan proaktif: mengakui kesalahan, segera menghubungi warga, mencetak dokumen perbaikan tanpa biaya/antre, serta mencarikan solusi pengantaran atau pengambilan paling mudah bagi warga. Opsi A (4) segera menelepon dan meminta maaf serta menyiapkan cetakan baru agar tinggal diambil tanpa antre. Opsi E (3) mengirim pesan teks agar warga datang lagi kapan sempat. Opsi D (2) menunggu apakah warga menyadari kesalahannya. Opsi B (1) menutupi kesalahan.',
    options: [
      { key: 'A', text: 'Segera menghubungi warga tersebut melalui telepon, meminta maaf dengan tulus, dan langsung mencetak ulang dokumen yang benar agar ia dapat mengambilnya tanpa perlu mengantre lagi', score: 4 },
      { key: 'B', text: 'Membiarkannya saja karena kesalahan satu digit jarang diperhatikan apabila dokumen tersebut tidak diaudit', score: 1 },
      { key: 'C', text: 'Segera menghubungi warga untuk memohon maaf atas kekeliruan, menyiapkan dokumen perbaikan yang akurat, dan mengupayakan solusi pengantaran atau pengambilan yang paling tidak merepotkan warga tersebut', score: 5 },
      { key: 'D', text: 'Menunggu hingga warga tersebut menghubungi kantor jika suatu saat ia menyadari ada kesalahan cetak', score: 2 },
      { key: 'E', text: 'Mengirimkan pesan singkat agar warga tersebut datang kembali minggu depan untuk mengganti dokumen tanpa menjelaskan alasannya', score: 3 },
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
      'Aspek Jejaring Kerja: Opsi D (5) membangun komunikasi interpersonal secara persuasif dan konstruktif untuk menggali kendala riil rekan tersebut serta menyepakati solusi konkret bersama sebelum eskalasi. Opsi A (4) mengajak berdiskusi dan membagi ulang tugas agar tenggat tercapai. Opsi B (3) mengingatkan lewat grup kerja dengan tegas. Opsi E (2) langsung melaporkan ke atasannya tanpa komunikasi personal. Opsi C (1) mengambil alih pekerjaannya diam-diam.',
    options: [
      { key: 'A', text: 'Menemuinya secara langsung untuk menanyakan kesibukannya dan menawarkan bantuan penyesuaian porsi tugas agar laporan selesai tepat waktu', score: 4 },
      { key: 'B', text: 'Mengingatkan secara terbuka di grup koordinasi tim bahwa keterlambatan satu orang akan merugikan seluruh anggota', score: 3 },
      { key: 'C', text: 'Mengerjakan sendiri bagian data bidang tersebut menggunakan perkiraan agar target jadwal tetap tercapai', score: 1 },
      { key: 'D', text: 'Menginisiasi komunikasi personal secara empatik untuk memahami kendala teknis yang dihadapinya, lalu menyepakati target harian dan pola pendampingan bersama demi kelancaran tim', score: 5 },
      { key: 'E', text: 'Langsung mengirimkan surat keluhan resmi kepada kepala bidangnya agar pegawai tersebut diberi teguran disiplin', score: 2 },
    ],
  },
  {
    orderNumber: 75,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Dalam rapat koordinasi antar-instansi daerah mengenai penanganan banjir, terjadi perdebatan sengit antara dinas pekerjaan umum dan dinas lingkungan hidup karena masing-masing merasa kewenangan pemeliharaan drainase berada di pihak lain. Sebagai perwakilan instansi Anda yang bertindak sebagai peserta rapat, peran konstruktif yang Anda ambil adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi B (5) menjadi jembatan kolaborasi lintas sektor yang berorientasi solusi bersama dengan merujuk pada peta tugas pokok serta mendorong kesepakatan rencana aksi terpadu. Opsi E (4) mengusulkan rapat lanjutan khusus pemetaan kewenangan. Opsi C (3) mengingatkan forum agar kembali fokus ke agenda utama. Opsi A (2) diam menyimak agar tidak ikut terlibat konflik. Opsi D (1) memihak salah satu dinas.',
    options: [
      { key: 'A', text: 'Diam menyimak perdebatan hingga pimpinan rapat memutuskan pihak mana yang paling bertanggung jawab', score: 2 },
      { key: 'B', text: 'Mengajak kedua pihak menurunkan tensi, memetakan titik irisan kewenangan secara objektif berdasarkan regulasi, dan mengusulkan skema kerja kolaboratif terpadu dengan pembagian peran yang jelas', score: 5 },
      { key: 'C', text: 'Mengingatkan peserta rapat bahwa perdebatan berkepanjangan hanya membuang waktu dan sebaiknya segera voting', score: 3 },
      { key: 'D', text: 'Mendukung argumen dinas yang paling dekat hubungan kerjanya dengan instansi Anda agar koordinasi internal mudah', score: 1 },
      { key: 'E', text: 'Mengusulkan pembentukan tim kecil gabungan di luar rapat untuk merumuskan ulang batasan tanggung jawab kedua dinas', score: 4 },
    ],
  },
  {
    orderNumber: 76,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda baru saja dimutasi ke unit kerja baru yang seluruh pegawainya sudah lama bekerja bersama dan memiliki pola komunikasi yang sangat akrab namun tertutup terhadap ide baru. Langkah awal Anda untuk membangun jejaring kerja yang sehat adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi C (5) menunjukkan kecerdasan sosial dan adaptasi: membangun kepercayaan melalui sikap rendah hati, mendengarkan budaya kerja eksisting, membuktikan kontribusi nyata, lalu memperkenalkan ide perbaikan secara kolaboratif. Opsi A (4) aktif memperkenalkan diri dan menawarkan bantuan pada tugas harian tim. Opsi D (3) bekerja sebaik mungkin secara mandiri agar rekan lain menghargai. Opsi B (2) langsung mengkritik alur kerja lama yang kurang efisien. Opsi E (1) menjaga jarak dan hanya berbicara seperlunya.',
    options: [
      { key: 'A', text: 'Aktif memperkenalkan diri dengan hangat dan menawarkan bantuan pada pekerjaan tim agar cepat diterima dalam pergaulan kantor', score: 4 },
      { key: 'B', text: 'Langsung menyampaikan kritik terhadap kebiasaan kerja lama pada rapat mingguan pertama agar terlihat inovatif', score: 2 },
      { key: 'C', text: 'Menjalin keakraban secara tulus, mempelajari budaya serta alur kerja yang ada dengan rendah hati, menunjukkan kinerja kolaboratif, lalu mendiskusikan gagasan perbaikan secara bertahap', score: 5 },
      { key: 'D', text: 'Fokus menuntaskan seluruh tugas pribadi dengan hasil sempurna sambil menunggu rekan lain mengajak bekerja sama', score: 3 },
      { key: 'E', text: 'Menjaga jarak profesional dan hanya berkomunikasi sebatas urusan formal dengan atasan langsung', score: 1 },
    ],
  },
  {
    orderNumber: 77,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Instansi Anda hendak menjalin kemitraan strategis dengan universitas lokal dan komunitas UMKM untuk program pendampingan digitalisasi pasar tradisional. Agar kemitraan tersebut berjalan berkelanjutan dan tidak berhenti setelah acara seremonial penandatanganan MoU, usulan Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi E (5) berorientasi pada keberlanjutan jejaring dan hasil nyata melalui rencana aksi terukur, pembagian peran lintas pihak (pentahelix), serta evaluasi berkala. Opsi B (4) membentuk grup komunikasi rutin antarperwakilan mitra. Opsi C (3) memastikan klausul MoU mencantumkan durasi kerja sama yang panjang. Opsi A (2) menyerahkan tindak lanjut kepada bagian humas. Opsi D (1) cukup membuat publikasi media massa saat penandatanganan.',
    options: [
      { key: 'A', text: 'Menyerahkan seluruh tindak lanjut pelaksanaan program kepada subbagian kerja sama dan humas setelah MoU ditandatangani', score: 2 },
      { key: 'B', text: 'Membentuk forum komunikasi rutin antarperwakilan instansi, kampus, dan UMKM untuk memantau perkembangan kegiatan', score: 4 },
      { key: 'C', text: 'Memastikan dokumen nota kesepahaman mencantumkan masa berlaku minimal lima tahun agar kemitraan sah secara hukum', score: 3 },
      { key: 'D', text: 'Mengundang media massa saat penandatanganan agar kegiatan kemitraan mendapat sorotan luas masyarakat', score: 1 },
      { key: 'E', text: 'Menyusun perjanjian kerja sama operasional yang dilengkapi target terukur, pembagian peran tiap pihak, jadwal pendampingan lapangan, dan evaluasi berkala bersama', score: 5 },
    ],
  },
  {
    orderNumber: 78,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Seorang rekan satu tim yang memiliki kemampuan analisis sangat baik ternyata sering merasa kurang percaya diri saat mempresentasikan gagasan di hadapan pimpinan, sehingga ide cemerlangnya kerap terabaikan. Sebagai rekan kerja dalam satu tim, sikap Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi A (5) menunjukkan kepedulian tim, pemberdayaan rekan kerja, dan sinergi kolaboratif tanpa mengambil kredit ide orang lain. Opsi D (4) menyemangatinya sebelum rapat dan mendukung argumennya saat presentasi. Opsi B (3) mengusulkan agar ia cukup menuliskan ide dan Anda yang mempresentasikan. Opsi C (2) membiarkannya berlatih sendiri agar mandiri. Opsi E (1) menyampaikan idenya seolah ide Anda sendiri.',
    options: [
      { key: 'A', text: 'Mengajaknya berlatih simulasi presentasi bersama sebelum rapat, membantu menyusun poin visual yang kuat, dan memberinya ruang serta dukungan di forum sambil tetap mengapresiasi kontribusinya secara terbuka', score: 5 },
      { key: 'B', text: 'Menawarkan diri untuk mempresentasikan seluruh gagasannya di depan pimpinan agar tidak gagal tersampaikan', score: 3 },
      { key: 'C', text: 'Membiarkannya belajar mengatasi rasa gugup sendiri karena kemampuan komunikasi merupakan tanggung jawab pribadi tiap pegawai', score: 2 },
      { key: 'D', text: 'Memberikan semangat sebelum rapat dimulai dan turut menimpali dengan dukungan positif saat ia berbicara di forum', score: 4 },
      { key: 'E', text: 'Mengambil alih gagasannya untuk disampaikan dalam rapat tanpa perlu menyebut sumber idenya agar pimpinan langsung setuju', score: 1 },
    ],
  },
  {
    orderNumber: 79,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Saat mengerjakan proyek strategis bersama konsultan eksternal, terjadi perbedaan pendapat teknis yang tajam antara tim internal Anda dan pihak konsultan mengenai metode pengolahan data. Sikap Anda untuk menjaga sinergi kerja adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi D (5) mengutamakan dialog berbasis bukti/data objektif dan sasaran proyek bersama tanpa ego sektoral maupun tunduk membabi buta. Opsi C (4) memfasilitasi uji coba kecil kedua metode untuk melihat hasil terbaik. Opsi B (3) meminta keputusan penengah dari pejabat pembuat komitmen. Opsi E (2) mengikuti sepenuhnya metode konsultan agar tidak repot. Opsi A (1) menolak masukan konsultan karena menganggap tim internal lebih berpengalaman.',
    options: [
      { key: 'A', text: 'Mempertahankan metode tim internal secara mutlak karena ASN lebih memahami kondisi lapangan instansi sendiri', score: 1 },
      { key: 'B', text: 'Menyerahkan sepenuhnya keputusan metode kepada pimpinan proyek tanpa perlu berdiskusi lebih lanjut', score: 3 },
      { key: 'C', text: 'Mengusulkan uji coba komparatif sederhana terhadap kedua metode agar terlihat mana yang paling akurat', score: 4 },
      { key: 'D', text: 'Mengajak pihak konsultan dan tim internal duduk bersama membedah kelebihan serta risiko tiap metode secara objektif berbasis data demi mencapai kualitas hasil terbaik', score: 5 },
      { key: 'E', text: 'Mengikuti seluruh metode konsultan tanpa koreksi karena mereka dibayar secara profesional untuk proyek ini', score: 2 },
    ],
  },
  {
    orderNumber: 80,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Rekan kerja di sebelah meja Anda sedang mengalami musibah keluarga mendadak sehingga harus izin pulang di tengah hari, padahal berkas rekapitulasi anggarannya harus diserahkan sore itu juga ke bagian keuangan. Sikap Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi B (5) menunjukkan solidaritas tim dan tanggung jawab kolektif: menenangkan rekan, berkoordinasi dengan atasan, dan membantu menuntaskan pengiriman berkas secara akurat. Opsi E (4) menawarkan bantuan melanjutkan pengerjaan setelah mendapat izin atasan. Opsi A (3) membantu memindahkan tenggat keesokan hari dengan melapor ke atasan. Opsi D (2) menyampaikan simpati tanpa membantu pekerjaan. Opsi C (1) menolak membantu karena bukan uraian tugas Anda.',
    options: [
      { key: 'A', text: 'Melapor kepada atasan mengenai kondisi rekan tersebut dan meminta perpanjangan batas waktu penyerahan berkas hingga besok', score: 3 },
      { key: 'B', text: 'Menyampaikan empati agar ia tenang mengurus keluarganya, lalu atas sepengetahuan atasan segera berkoordinasi mengambil alih penyelesaian serta pengiriman berkas tepat waktu', score: 5 },
      { key: 'C', text: 'Menolak membantunya karena khawatir disalahkan apabila terjadi kekeliruan angka dalam berkas anggaran orang lain', score: 1 },
      { key: 'D', text: 'Mengucapkan turut prihatin dan mendoakan urusan keluarganya lancar sebelum ia meninggalkan kantor', score: 2 },
      { key: 'E', text: 'Menawarkan diri membantu meneruskan pekerjaannya apabila atasan memberikan penugasan tertulis kepada Anda', score: 4 },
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
      'Aspek Sosial Budaya: Opsi C (5) menghormati kearifan lokal sekaligus memastikan program pembangunan dipahami dan didukung secara partisipatif oleh warga dan tokoh adat. Opsi A (4) mengundang tokoh adat menghadiri sosialisasi resmi di kantor kecamatan. Opsi D (3) memulai survei teknis terlebih dahulu sambil memberi tahu kepala desa. Opsi B (2) menyerahkan sosialisasi sepenuhnya ke perangkat desa. Opsi E (1) memaksakan pembangunan tanpa dialog karena anggaran sudah disahkan.',
    options: [
      { key: 'A', text: 'Mengundang para tokoh adat dan kepala desa ke kantor kecamatan untuk menerima paparan resmi mengenai jadwal proyek', score: 4 },
      { key: 'B', text: 'Meminta aparat desa menyampaikan pengumuman pembangunan kepada warga melalui papan informasi balai desa', score: 2 },
      { key: 'C', text: 'Mendatangi tokoh adat serta pemuka masyarakat setempat dengan santun, mengikuti forum rembuk warga, dan menjelaskan manfaat program dengan menghargai tata nilai budaya lokal', score: 5 },
      { key: 'D', text: 'Langsung menurunkan tim survei pengukuran lahan sambil mengirim surat pemberitahuan kepada pemerintah desa', score: 3 },
      { key: 'E', text: 'Segera melaksanakan konstruksi tanpa melibatkan forum adat karena proyek tersebut sudah berizin resmi dari pusat', score: 1 },
    ],
  },
  {
    orderNumber: 82,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Dalam lingkungan kantor Anda, terdapat seorang rekan kerja baru dari daerah lain yang cara berbicara dan logatnya terdengar keras dan lugas, sehingga beberapa rekan lain menganggapnya kasar dan mulai menjauhinya. Sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi E (5) menjadi penengah yang inklusif dengan memahami keberagaman ekspresi budaya Nusantara, menjalin pertemanan dengan rekan baru, sekaligus meluruskan kesalahpahaman antarkolega secara halus. Opsi B (4) tetap akrab dengan rekan baru tersebut tanpa ikut mengucilkannya. Opsi D (3) memberi tahu rekan baru secara pribadi agar lebih melembutkan nada bicaranya. Opsi A (2) bersikap netral dan tidak ikut campur. Opsi C (1) ikut menjaga jarak.',
    options: [
      { key: 'A', text: 'Bersikap netral dan tidak mencampuri urusan penerimaan sosial antarpegawai di kantor', score: 2 },
      { key: 'B', text: 'Tetap berkomunikasi baik dan bekerja sama secara profesional dengan rekan baru tersebut', score: 4 },
      { key: 'C', text: 'Ikut menjaga jarak karena merasa kurang nyaman dengan gaya bicaranya yang terdengar keras', score: 1 },
      { key: 'D', text: 'Menasihati rekan baru tersebut agar langsung mengubah gaya bicaranya mengikuti kebiasaan mayoritas pegawai di kantor', score: 3 },
      { key: 'E', text: 'Merangkul rekan baru tersebut dalam pergaulan kerja, memahami gaya komunikasinya sebagai keragaman budaya daerah, serta membantu menjembatani kesalahpahaman dengan rekan lain secara bijak', score: 5 },
    ],
  },
  {
    orderNumber: 83,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Di lingkungan tempat tinggal Anda yang beragam suku dan agama, panitia warga berencana mengadakan acara kerja bakti dan makan bersama menyambut hari kemerdekaan. Sebagian warga mengusulkan menu makanan yang mengandung bahan pantangan bagi keyakinan kelompok warga minoritas. Sikap Anda sebagai warga sekaligus ASN adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi A (5) menjunjung inklusivitas dan toleransi aktif agar seluruh lapisan warga merasa dihormati dan dapat berpartisipasi penuh dalam perayaan bersama. Opsi C (4) mengusulkan pemisahan meja atau penyediaan menu alternatif yang aman bagi semua. Opsi D (3) menyarankan konsumsi diganti makanan ringan kemasan saja. Opsi B (2) mengikuti suara terbanyak warga. Opsi E (1) tidak ikut menghadiri acara.',
    options: [
      { key: 'A', text: 'Mengusulkan secara santun dalam musyawarah warga agar menu konsumsi bersama dipilih yang halal dan dapat dinikmati seluruh warga tanpa terkecuali demi menjaga kebersamaan yang inklusif', score: 5 },
      { key: 'B', text: 'Mengikuti keputusan suara terbanyak dalam rapat panitia demi menghormati prinsip demokrasi mayoritas', score: 2 },
      { key: 'C', text: 'Menyarankan panitia menyediakan dua jenis hidangan berbeda pada meja terpisah agar semua warga tetap dapat makan', score: 4 },
      { key: 'D', text: 'Mengusulkan agar acara makan bersama ditiadakan dan diganti pembagian minuman kemasan saja', score: 3 },
      { key: 'E', text: 'Memilih tidak hadir pada sesi makan bersama agar tidak terlibat dalam perdebatan menu konsumsi', score: 1 },
    ],
  },
  {
    orderNumber: 84,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Saat menjalankan tugas pembinaan di desa terpencil, kepala dusun menyuguhkan makanan tradisional khas daerah yang belum pernah Anda cicipi dan aromanya terasa cukup asing bagi Anda. Sikap Anda yang mencerminkan kepekaan sosial budaya adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi B (5) menghargai keramahan tuan rumah dan kekayaan budaya lokal secara tulus tanpa menyinggung perasaan warga. Opsi D (4) mencicipi sedikit dengan sopan sebagai bentuk penghormatan. Opsi A (3) meminta maaf secara halus dengan alasan kondisi perut sedang sensitif. Opsi C (2) hanya meminum air putih sambil membiarkan makanannya utuh. Opsi E (1) menolak dengan ekspresi tidak suka.',
    options: [
      { key: 'A', text: 'Menolak secara sopan dengan alasan dokter melarang Anda mengonsumsi makanan bersantan atau berbumbu kuat', score: 3 },
      { key: 'B', text: 'Menerima suguhan tersebut dengan senyum tulus, mencicipinya sebagai wujud penghormatan atas keramahan tuan rumah, serta mengapresiasi kekayaan kuliner lokal', score: 5 },
      { key: 'C', text: 'Hanya meminum teh yang disediakan dan membiarkan hidangan utamanya tidak tersentuh hingga acara selesai', score: 2 },
      { key: 'D', text: 'Mencicipi sedikit bagian yang paling Anda kenali agar tuan rumah tidak merasa tersinggung', score: 4 },
      { key: 'E', text: 'Mengatakan terus terang bahwa Anda tidak terbiasa dengan aroma makanan kampung sehingga memilih makan bekal sendiri', score: 1 },
    ],
  },
  {
    orderNumber: 85,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Dalam sebuah rapat perencanaan kegiatan kantor, tanggal pelaksanaan yang diusulkan pimpinan bertepatan dengan hari besar keagamaan salah satu golongan pegawai di kantor tersebut, meskipun bukan tanggal merah libur nasional. Sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi D (5) menunjukkan kepedulian toleransi beragama di tempat kerja dengan mengingatkan pimpinan secara santun dan mengusulkan penjadwalan ulang atau penyesuaian peran agar hak beribadah rekan sejawat dihormati. Opsi B (4) menyampaikan informasi tersebut dan mengusulkan izin khusus bagi rekan yang merayakan. Opsi E (3) menanyakan langsung kepada rekan yang bersangkutan apakah ia berkeberatan. Opsi C (2) tetap mengikuti jadwal pimpinan karena bukan libur nasional. Opsi A (1) diam saja.',
    options: [
      { key: 'A', text: 'Diam saja karena agenda sudah disusun pimpinan dan bukan merupakan hari libur nasional resmi', score: 1 },
      { key: 'B', text: 'Menginformasikan kepada pimpinan mengenai hari besar keagamaan tersebut dan mengusulkan dispensasi bagi pegawai yang merayakan', score: 4 },
      { key: 'C', text: 'Mendukung jadwal pimpinan karena kegiatan dinas lebih diprioritaskan pada hari kerja efektif', score: 2 },
      { key: 'D', text: 'Mengingatkan pimpinan secara santun mengenai bertepatannya tanggal tersebut dengan hari besar keagamaan rekan kerja dan mengusulkan opsi penjadwalan ulang agar seluruh pegawai dapat berpartisipasi tanpa mengganggu ibadahnya', score: 5 },
      { key: 'E', text: 'Menanyakan diam-diam kepada pegawai yang merayakan apakah ia bersedia tetap masuk kerja pada hari tersebut', score: 3 },
    ],
  },
  {
    orderNumber: 86,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Media sosial sedang diramaikan oleh tren lelucon yang menstereotipkan logat dan karakter masyarakat dari suku tertentu. Beberapa rekan kerja di ruang istirahat ikut tertawa dan membagikan konten tersebut di grup percakapan santai kantor. Tindakan Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi C (5) berani mengambil sikap anti-diskriminasi secara santun dan edukatif untuk memutus normalisasi stereotip etnis di lingkungan kerja. Opsi A (4) tidak ikut membagikan dan mengalihkan pembicaraan secara halus. Opsi B (3) diam saja dan tidak merespons unggahan tersebut. Opsi E (2) ikut tertawa seperlunya demi menjaga suasana santai meski tidak setuju dalam hati. Opsi D (1) ikut menyebarkan lelucon tersebut.',
    options: [
      { key: 'A', text: 'Tidak ikut tertawa maupun menyebarkan konten tersebut serta berupaya mengalihkan topik pembicaraan ke hal lain', score: 4 },
      { key: 'B', text: 'Memilih diam dan mengabaikan obrolan grup karena menganggapnya hanya candaan sesaat', score: 3 },
      { key: 'C', text: 'Tidak ikut menyebarkan serta mengingatkan rekan kerja secara bijak dan santun bahwa candaan berbasis stereotip suku dapat melukai martabat sesama dan merusak persatuan', score: 5 },
      { key: 'D', text: 'Ikut membagikan konten serupa agar suasana di grup kerja terasa cair dan akrab', score: 1 },
      { key: 'E', text: 'Ikut tersenyum seperlunya agar tidak dianggap kaku oleh rekan kerja meskipun dalam hati kurang setuju', score: 2 },
    ],
  },
  {
    orderNumber: 87,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Instansi Anda merekrut tenaga magang dari berbagai latar belakang wilayah, termasuk daerah 3T, yang tampak masih canggung beradaptasi dengan ritme kerja dan fasilitas kota besar. Sebagai pegawai senior di ruangan tersebut, sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi E (5) menghadirkan lingkungan kerja yang hangat, inklusif, dan membimbing secara setara tanpa merendahkan asal daerahnya. Opsi B (4) bersikap ramah dan menjawab pertanyaannya kapan pun dibutuhkan. Opsi C (3) memberikan buku panduan standar operasional kantor untuk dipelajari mandiri. Opsi A (2) membiarkannya belajar sendiri dari pengalaman lapangan. Opsi D (1) meremehkan kemampuannya karena berasal dari daerah tertinggal.',
    options: [
      { key: 'A', text: 'Membiarkannya beradaptasi sendiri secara alami karena setiap pendatang memang harus tangguh menghadapi lingkungan baru', score: 2 },
      { key: 'B', text: 'Menyapanya dengan ramah dan siap menjelaskan apabila ia datang bertanya tentang pekerjaan', score: 4 },
      { key: 'C', text: 'Memberikan dokumen SOP lengkap agar ia membacanya sendiri sehingga cepat memahami ritme kantor', score: 3 },
      { key: 'D', text: 'Memberinya tugas-tugas ringan saja karena khawatir ia belum mampu mengikuti standar kerja perkotaan', score: 1 },
      { key: 'E', text: 'Menyambutnya dengan hangat, aktif mengenalkannya pada lingkungan serta budaya kerja tim secara setara, dan membimbingnya dengan sabar hingga ia percaya diri berkontribusi', score: 5 },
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
      'Aspek TIK: Opsi A (5) menunjukkan adaptasi teknologi yang cepat sekaligus semangat berbagi pengetahuan (peer mentoring) dan membuat panduan praktis agar seluruh tim sukses bertransformasi digital. Opsi C (4) membantu pegawai senior setiap kali mereka meminta tolong mengetik di e-Office. Opsi B (3) mengusulkan ke pimpinan agar diadakan pelatihan formal ulang. Opsi D (2) fokus memakai e-Office untuk pekerjaan sendiri saja. Opsi E (1) ikut memakai disposisi kertas agar tidak merepotkan senior.',
    options: [
      { key: 'A', text: 'Mempelajari aplikasi e-Office hingga mahir, membuat panduan ringkas langkah demi langkah yang mudah diikuti, dan dengan sabar mendampingi rekan senior berlatih menggunakannya', score: 5 },
      { key: 'B', text: 'Mengusulkan kepada bagian kepegawaian agar seluruh pegawai senior wajib mengikuti bimbingan teknis tambahan', score: 3 },
      { key: 'C', text: 'Membantu menginputkan surat ke dalam aplikasi e-Office setiap kali rekan senior meminta bantuan Anda', score: 4 },
      { key: 'D', text: 'Menggunakan e-Office secara tertib untuk tugas Anda sendiri dan membiarkan rekan senior menyesuaikan diri secara bertahap', score: 2 },
      { key: 'E', text: 'Tetap menggunakan disposisi kertas bersama rekan senior agar alur kerja mereka tidak terganggu', score: 1 },
    ],
  },
  {
    orderNumber: 89,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda menerima pesan surel yang mengatasnamakan admin sistem kepegawaian pusat berisi tautan pembaruan kata sandi akun SSO ASN yang meminta Anda segera memasukkan NIP dan kata sandi lama dalam waktu 2 jam sebelum akun diblokir. Sikap Anda adalah...',
    explanation:
      'Aspek TIK: Opsi D (5) mencerminkan kesadaran keamanan siber (cybersecurity awareness): tidak mengklik tautan mencurigakan (phishing), memverifikasi keaslian alamat pengirim ke admin TI resmi, serta memperingatkan rekan kerja agar tidak menjadi korban. Opsi B (4) mengabaikan dan menghapus surel tersebut setelah mengecek domain pengirim tidak resmi. Opsi A (3) menanyakan ke grup rekan kerja apakah mereka juga menerima pesan serupa. Opsi C (2) membuka tautan tersebut terlebih dahulu untuk melihat tampilannya tanpa mengisi data. Opsi E (1) langsung mengisi data karena takut akun diblokir.',
    options: [
      { key: 'A', text: 'Bertanya di grup percakapan kantor apakah rekan-rekan lain juga menerima surel peringatan pemblokiran akun tersebut', score: 3 },
      { key: 'B', text: 'Memeriksa alamat domain pengirim dan langsung menghapus surel tersebut karena terindikasi penipuan daring', score: 4 },
      { key: 'C', text: 'Mengklik tautan tersebut untuk memastikan apakah halaman formulirnya benar-benar menggunakan logo resmi instansi', score: 2 },
      { key: 'D', text: 'Tidak mengklik tautan maupun membagikan kredensial, segera memverifikasi keaslian surel kepada tim TI resmi, serta melaporkan temuan indikasi phishing agar pegawai lain waspada', score: 5 },
      { key: 'E', text: 'Segera mengisi NIP dan kata sandi melalui tautan tersebut agar akses akun kepegawaian tidak terblokir', score: 1 },
    ],
  },
  {
    orderNumber: 90,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Dalam proses rekapitulasi laporan bulanan dari 30 unit daerah, setiap unit selama ini mengirimkan data tabel melalui lampiran file berbeda-beda sehingga tim Anda menghabiskan waktu berhari-hari menyalin ulang secara manual. Sebagai staf yang melek teknologi, inisiatif Anda adalah...',
    explanation:
      'Aspek TIK: Opsi B (5) menunjukkan inovasi pemanfaatan TIK untuk efisiensi organisasi: merancang templat/formulir daring terstruktur yang otomatis terhubung ke dasbor rekapitulasi, disertai sosialisasi dan uji coba. Opsi E (4) membuat templat spreadsheet standar dengan rumus otomatis untuk dikirimkan ke tiap unit. Opsi C (3) meminta setiap unit mengirim dalam format PDF rapi agar lebih mudah dibaca. Opsi D (2) membagi tugas penyalinan manual bersama rekan seruangan. Opsi A (1) tetap menyalin manual seperti kebiasaan sebelumnya.',
    options: [
      { key: 'A', text: 'Tetap menyalin satu per satu secara manual seperti prosedur tahun-tahun sebelumnya agar tidak mengubah kebiasaan daerah', score: 1 },
      { key: 'B', text: 'Mengusulkan dan merancang formulir input daring terstandar atau lembar kerja kolaboratif terintegrasi yang otomatis merekap data secara real-time, lengkap dengan panduan penggunaannya bagi seluruh unit', score: 5 },
      { key: 'C', text: 'Meminta seluruh unit mengirimkan data dalam format PDF seragam agar tampilannya tidak berubah saat dibuka', score: 3 },
      { key: 'D', text: 'Mengajak seluruh staf seruangan bergotong royong menyalin data manual selama akhir pekan agar selesai cepat', score: 2 },
      { key: 'E', text: 'Membuat satu templat spreadsheet baku dengan formula penjumlahan otomatis lalu mengirimkannya via surel kepada tiap unit', score: 4 },
    ],
  },
  {
    orderNumber: 91,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat sedang rapat evaluasi anggaran melalui konferensi video (daring) dari ruang kerja terbuka, layar presentasi Anda yang sedang dibagikan (share screen) tidak sengaja menampilkan notifikasi pesan masuk yang memuat dokumen rahasia kepegawaian. Tindakan cepat dan tepat yang Anda lakukan adalah...',
    explanation:
      'Aspek TIK: Opsi C (5) bertindak tanggap melindungi kerahasiaan data, meminta maaf secara profesional, mematikan notifikasi/mode Do Not Disturb, serta hanya membagikan jendela aplikasi presentasi spesifik—bukan seluruh layar. Opsi A (4) segera menghentikan share screen dan beralih membagikan jendela file presentasi saja. Opsi D (3) cepat-cepat menutup jendela notifikasi lalu melanjutkan presentasi seolah tidak terjadi apa-apa. Opsi E (2) tetap melanjutkan penjelasan sampai selesai baru menutup notifikasi. Opsi B (1) membiarkannya karena menganggap peserta rapat adalah sesama pegawai.',
    options: [
      { key: 'A', text: 'Segera menghentikan fitur berbagi layar, meminta maaf sejenak, lalu membagikan ulang khusus jendela aplikasi presentasi saja', score: 4 },
      { key: 'B', text: 'Melanjutkan presentasi seperti biasa karena peserta rapat sebagian besar adalah rekan internal instansi', score: 1 },
      { key: 'C', text: 'Segera menghentikan berbagi layar, mengaktifkan mode jangan ganggu (Do Not Disturb) untuk memblokir notifikasi, membagikan khusus jendela slide presentasi, serta memastikan tidak ada kebocoran data lebih lanjut', score: 5 },
      { key: 'D', text: 'Mengklik silang pada notifikasi pesan yang muncul dengan cepat lalu melanjutkan paparan tanpa komentar', score: 3 },
      { key: 'E', text: 'Menyelesaikan penjelasan pada slide tersebut terlebih dahulu sebelum menutup jendela notifikasi di sudut layar', score: 2 },
    ],
  },
  {
    orderNumber: 92,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda diminta menyiapkan materi sosialisasi kebijakan baru bagi masyarakat luas di media sosial resmi instansi. Agar pesan regulasi yang rumit dapat dipahami dengan cepat dan akurat oleh masyarakat awam di era digital, strategi pemanfaatan TIK yang Anda pilih adalah...',
    explanation:
      'Aspek TIK: Opsi E (5) mengoptimalkan multimedia digital (infografis visual ringkas, video pendek dengan takarir aksesibel, bahasa sederhana, serta tautan resmi dokumen lengkap). Opsi B (4) membuat infografis ringkas poin-poin penting untuk diunggah ke media sosial. Opsi D (3) memposting siaran pers teks ringkas disertai gambar sampul. Opsi A (2) mengunggah langsung dokumen salinan PDF regulasi setebal 40 halaman. Opsi C (1) membagikan tautan situs berita eksternal saja.',
    options: [
      { key: 'A', text: 'Mengunggah langsung berkas PDF peraturan lengkap agar masyarakat membaca sendiri pasal demi pasal secara utuh', score: 2 },
      { key: 'B', text: 'Merangkum poin-poin penting peraturan menjadi beberapa gambar infografis yang menarik untuk diunggah di Instagram resmi', score: 4 },
      { key: 'C', text: 'Membagikan tautan berita media daring yang sudah mengulas peraturan tersebut ke akun media sosial kantor', score: 1 },
      { key: 'D', text: 'Menulis takarir teks narasi resmi yang ringkas disertai foto pimpinan saat mensosialisasikan aturan tersebut', score: 3 },
      { key: 'E', text: 'Mengemas substansi aturan ke dalam infografis visual dan video pendek ber-takarir dengan bahasa lugas, menyertakan contoh praktis serta tautan dokumen resmi untuk rujukan detail', score: 5 },
    ],
  },
  {
    orderNumber: 93,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Perangkat lunak analisis data terbaru yang diwajibkan kantor pusat memiliki antarmuka berbahasa Inggris dan fitur otomasi baru yang belum pernah Anda pelajari sebelumnya, sementara tenggat olah data tinggal 5 hari lagi. Sikap Anda adalah...',
    explanation:
      'Aspek TIK: Opsi A (5) menunjukkan kemandirian belajar digital (agile learner): memanfaatkan dokumentasi resmi, tutorial terpercaya, berlatih pada data uji coba, dan berdiskusi dengan tim teknis hingga target selesai tepat waktu. Opsi C (4) meluangkan waktu lembur mempelajari tutorial dasar agar tugas selesai tepat waktu. Opsi D (3) meminta bantuan rekan yang sudah paham untuk mengerjakan bagian tersulitnya. Opsi B (2) meminta kelonggaran tenggat waktu kepada pimpinan. Opsi E (1) mengolah data dengan perangkat lunak lama.',
    options: [
      { key: 'A', text: 'Segera mempelajari dokumentasi resmi serta tutorial penggunaan perangkat lunak tersebut secara mandiri, berlatih menggunakan sampel data, dan berkonsultasi dengan tim teknis bila ada kendala agar pekerjaan rampung akurat tepat waktu', score: 5 },
      { key: 'B', text: 'Mengajukan permohonan perpanjangan tenggat waktu laporan karena belum pernah mengikuti diklat aplikasi tersebut', score: 2 },
      { key: 'C', text: 'Menonton video tutorial di waktu luang sepulang kerja agar tetap mampu menyelesaikan pengolahan data sebelum hari kelima', score: 4 },
      { key: 'D', text: 'Meminta rekan yang lebih mahir mengolah data terlebih dahulu sambil Anda mengamati proses pengerjaannya', score: 3 },
      { key: 'E', text: 'Tetap mengolah data dengan program lama lalu memindahkan hasilnya secara manual agar tidak mengambil risiko salah', score: 1 },
    ],
  },
  {
    orderNumber: 94,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat sedang mencari referensi data pendukung untuk laporan resmi kantor, Anda menemukan sebuah situs blog tidak resmi yang menyajikan tabel statistik menarik namun tidak mencantumkan sumber primer maupun metodologi survei. Tindakan Anda adalah...',
    explanation:
      'Aspek TIK: Opsi B (5) menerapkan literasi data dan etika informasi digital: memverifikasi data ke sumber resmi primer (seperti BPS, kementerian terkait, atau jurnal terakreditasi) dan tidak mengutip sumber yang tidak valid. Opsi E (4) menelusuri apakah ada sumber resmi yang memuat angka serupa sebelum memakainya. Opsi C (3) tetap mencantumkannya namun diberi catatan bahwa data bersifat sekunder. Opsi D (2) menggunakan angka tersebut karena tampak logis. Opsi A (1) langsung menyalin tabel tanpa mencantumkan sumber.',
    options: [
      { key: 'A', text: 'Langsung menyalin tabel tersebut ke dalam laporan tanpa menuliskan tautan blog agar terlihat seperti olahan internal', score: 1 },
      { key: 'B', text: 'Tidak serta-merta mengutipnya, melainkan menelusuri dan memvalidasi data langsung dari rilis resmi lembaga berwenang seperti BPS atau kementerian terkait demi menjamin akurasi laporan', score: 5 },
      { key: 'C', text: 'Tetap memasukkan data tersebut ke lampiran dengan memberikan catatan kaki bahwa sumber berasal dari blog publik', score: 3 },
      { key: 'D', text: 'Menggunakan tabel tersebut selama angkanya terlihat selaras dengan argumen yang sedang disusun dalam laporan', score: 2 },
      { key: 'E', text: 'Mencari berita pembanding di mesin pencari untuk melihat apakah angka tersebut juga dikutip media lain', score: 4 },
    ],
  },
  {
    orderNumber: 95,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda menyimpan arsip kerja penting berupa data transaksi layanan masyarakat di komputer kantor. Suatu pagi rekan kerja meminta meminjam laptop/komputer kerja Anda untuk membuka dokumen pribadinya menggunakan flashdisk yang tidak jelas asalnya. Sikap Anda adalah...',
    explanation:
      'Aspek TIK: Opsi D (5) menjaga prinsip keamanan informasi dan kebersihan perangkat dinas (cyber hygiene) dengan menolak penyambungan perangkat eksternal berisiko secara sopan sambil menawarkan alternatif aman (kirim via cloud/surel atau gunakan komputer tamu/printer terpisah). Opsi A (4) menolak meminjamkan komputer kerja dengan alasan kebijakan keamanan data instansi. Opsi C (3) membolehkan pemakaian setelah memindai flashdisk dengan antivirus. Opsi E (2) mendampingi saat ia mencolokkan flashdisk sebentar. Opsi B (1) meminjamkan begitu saja.',
    options: [
      { key: 'A', text: 'Menolak dengan sopan karena komputer dinas berisi data sensitif masyarakat yang tidak boleh diakses pihak lain', score: 4 },
      { key: 'B', text: 'Langsung mengizinkannya memakai komputer Anda agar hubungan pertemanan tetap terjaga baik', score: 1 },
      { key: 'C', text: 'Mengizinkannya menyambungkan flashdisk asalkan terlebih dahulu dipindai menggunakan antivirus kantor', score: 3 },
      { key: 'D', text: 'Menolak penggunaan perangkat penyimpanan eksternal tak dikenal pada komputer kerja secara santun demi melindungi data dinas dari malware, dan menawarkan solusi aman seperti mengirim dokumen melalui surel ke komputer layanan umum', score: 5 },
      { key: 'E', text: 'Mengizinkannya membuka dokumen sebentar sambil Anda awasi di samping layar sampai selesai', score: 2 },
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
      'Aspek Profesionalisme: Opsi C (5) menempatkan tanggung jawab profesional dan ketuntasan kerja di atas kenyamanan pribadi, sambil berkomunikasi baik dengan keluarga serta mengerjakan revisi secara cermat hingga tuntas. Opsi A (4) menyelesaikan revisi terlebih dahulu meski sedikit menunda keberangkatan keluarga. Opsi E (3) memulai revisi di kantor dan menyelesaikannya dari perjalanan jika diizinkan. Opsi B (2) meminta rekan lain mengerjakan revisi karena Anda sudah punya agenda keluarga. Opsi D (1) menolak dan menundanya hingga Senin.',
    options: [
      { key: 'A', text: 'Menghubungi keluarga untuk meminta izin menunda waktu keberangkatan sejenak lalu menyelesaikan revisi laporan sebelum pulang', score: 4 },
      { key: 'B', text: 'Meminta tolong rekan satu ruangan yang belum pulang untuk menggantikan Anda merevisi angka laporan tersebut', score: 2 },
      { key: 'C', text: 'Menerima tugas dengan penuh tanggung jawab, segera mengomunikasikan penundaan jadwal kepada keluarga secara baik-baik, dan fokus meneliti serta memperbaiki laporan hingga terkirim akurat sebelum pulang', score: 5 },
      { key: 'D', text: 'Menyampaikan kepada atasan bahwa Anda memiliki agenda keluarga penting sehingga revisi baru dapat dikerjakan Senin pagi', score: 1 },
      { key: 'E', text: 'Membawa salinan berkas tersebut agar dapat Anda revisi melalui laptop selama di perjalanan menuju luar kota', score: 3 },
    ],
  },
  {
    orderNumber: 97,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Hasil evaluasi kinerja triwulanan menunjukkan bahwa capaian ketepatan waktu Anda masuk kategori sangat baik, namun pimpinan memberikan catatan bahwa ketelitian penulisan naskah dinas Anda masih perlu ditingkatkan karena beberapa kali ditemukan salah ketik. Respon Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi B (5) mencerminkan pola pikir bertumbuh (growth mindset): menerima kritik secara lapang dada, menyusun langkah perbaikan sistematis (checklist swa-sunting), dan meminta umpan balik lanjutan. Opsi D (4) berterima kasih atas masukan dan berusaha lebih teliti ke depannya. Opsi A (3) memeriksa ulang dokumen jika waktunya longgar. Opsi C (2) berdalih kesalahan terjadi karena beban kerja terlalu banyak. Opsi E (1) merasa tersinggung karena ketepatan waktu sudah maksimal.',
    options: [
      { key: 'A', text: 'Berusaha membaca ulang dokumen lebih teliti apabila waktu pengerjaannya tidak terlalu mepet tenggat', score: 3 },
      { key: 'B', text: 'Menerima masukan dengan terbuka dan berterima kasih, segera menyusun daftar periksa (checklist) pemeriksaan mandiri sebelum naskah dikirim, serta memantau penurunan kesalahan pada periode berikutnya', score: 5 },
      { key: 'C', text: 'Menjelaskan kepada pimpinan bahwa salah ketik tersebut wajar terjadi karena volume pekerjaan yang sangat padat', score: 2 },
      { key: 'D', text: 'Mencatat kritik tersebut sebagai bahan refleksi dan berupaya lebih berhati-hati saat mengetik naskah dinas berikutnya', score: 4 },
      { key: 'E', text: 'Merasa kecewa karena pimpinan kurang menghargai kecepatan kerja Anda yang selalu selesai paling awal', score: 1 },
    ],
  },
  {
    orderNumber: 98,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda menerima tiga penugasan sekaligus dengan tenggat waktu yang saling berdekatan: satu laporan rutin mingguan, satu analisis data mendadak dari kepala dinas untuk rapat besok pagi, dan satu verifikasi berkas pengajuan rutin. Cara Anda mengelola beban kerja tersebut adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi E (5) menunjukkan manajemen prioritas berbasis matriks urgensi-kepentingan (Eisenhower), komunikasi proaktif dengan pemberi tugas, serta eksekusi terstruktur sehingga seluruh tugas tuntas berkualitas. Opsi B (4) mengerjakan tugas kepala dinas terlebih dahulu lalu menyusul dua tugas lainnya. Opsi A (3) mengerjakan tugas yang paling cepat selesai dulu agar daftar tugas berkurang. Opsi D (2) mengerjakan bergantian secara acak. Opsi C (1) langsung menolak tugas tambahan.',
    options: [
      { key: 'A', text: 'Menyelesaikan verifikasi berkas dan laporan mingguan terlebih dahulu karena lebih mudah agar tanggungan segera berkurang', score: 3 },
      { key: 'B', text: 'Memprioritaskan analisis data untuk kepala dinas agar siap sebelum rapat besok pagi, lalu melanjutkan dua tugas rutin lainnya', score: 4 },
      { key: 'C', text: 'Menyampaikan kepada kepala dinas bahwa Anda tidak sanggup mengerjakan analisis mendadak karena sudah ada jadwal rutin', score: 1 },
      { key: 'D', text: 'Mengerjakan ketiganya secara bergantian setiap satu jam tanpa menyusun jadwal urutan prioritas', score: 2 },
      { key: 'E', text: 'Memetakan tingkat urgensi dan tenggat waktu masing-masing tugas, memprioritaskan analisis data untuk rapat besok pagi, mengomunikasikan estimasi waktu tugas lain bila perlu, lalu menyelesaikan ketiganya secara terjadwal dan cermat', score: 5 },
    ],
  },
  {
    orderNumber: 99,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Saat Anda ditugaskan menjadi panitia seleksi pengadaan jasa di kantor, salah satu peserta yang merupakan sahabat lama Anda menghubungi secara pribadi untuk menanyakan kisi-kisi penilaian teknis agar ia bisa mempersiapkan penawaran lebih unggul. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi A (5) menjaga kerahasiaan jabatan dan integritas proses pengadaan secara tegas namun santun, serta mengarahkan peserta mengakses dokumen pengadaan resmi secara setara. Opsi D (4) menolak memberikan informasi apa pun demi aturan. Opsi C (3) tidak membalas pesan tersebut agar tidak disalahartikan. Opsi B (2) memberi gambaran umum saja. Opsi E (1) membocorkan kisi-kisi penilaian.',
    options: [
      { key: 'A', text: 'Menolak permintaan tersebut secara tegas dan santun demi menjunjung integritas serta keadilan kompetisi, serta mempersilakan dirinya merujuk dokumen lelang resmi yang terbuka bagi seluruh peserta', score: 5 },
      { key: 'B', text: 'Memberikan gambaran umum mengenai poin penilaian tanpa membocorkan bobot angkanya agar tetap aman', score: 2 },
      { key: 'C', text: 'Memilih tidak membalas pesan dan tidak mengangkat telepon sahabat tersebut hingga proses pengadaan selesai', score: 3 },
      { key: 'D', text: 'Menolak memberikan informasi apa pun karena bertentangan dengan peraturan pengadaan barang dan jasa pemerintah', score: 4 },
      { key: 'E', text: 'Membocorkan poin-poin penilaian penting secara rahasia dengan syarat penawarannya benar-benar berkualitas', score: 1 },
    ],
  },
  {
    orderNumber: 100,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda ditempatkan di bidang perencanaan kebijakan yang menuntut penguasaan regulasi terbaru, namun peraturan menteri terkait sektor tersebut baru saja direvisi bulan ini sehingga banyak prosedur lama tidak berlaku lagi. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi D (5) proaktif memutakhirkan kompetensi, memetakan perubahan aturan lama vs baru secara sistematis, dan memastikan implementasi di unit kerja langsung selaras. Opsi B (4) mengunduh dan membaca peraturan baru tersebut secara menyeluruh. Opsi E (3) menunggu sosialisasi resmi atau surat edaran turunan dari kementerian. Opsi A (2) tetap menggunakan prosedur lama sambil melihat perkembangan. Opsi C (1) mengabaikan revisi karena belum ada teguran.',
    options: [
      { key: 'A', text: 'Tetap menerapkan prosedur lama sambil menunggu apakah ada instansi daerah lain yang sudah berubah', score: 2 },
      { key: 'B', text: 'Segera mengunduh salinan peraturan menteri terbaru dan membacanya hingga memahami poin-poin perubahannya', score: 4 },
      { key: 'C', text: 'Mengabaikan revisi aturan tersebut selama atasan belum memberikan teguran atas dokumen perencanaan yang ada', score: 1 },
      { key: 'D', text: 'Segera mengkaji regulasi terbaru secara mendalam, membuat matriks perbandingan perubahan terhadap aturan lama, dan mendiskusikan penyesuaian SOP di unit kerja agar tidak terjadi maladministrasi', score: 5 },
      { key: 'E', text: 'Menunggu undangan bimbingan teknis atau sosialisasi resmi dari kementerian pembina terlebih dahulu', score: 3 },
    ],
  },
  {
    orderNumber: 101,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Dalam penyusunan laporan akhir program pemberdayaan masyarakat, Anda menemukan bahwa capaian di dua kecamatan ternyata jauh di bawah target akibat kendala cuaca, bukan karena kesalahan tim lapangan. Agar laporan tetap profesional dan akuntabel, tindakan Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi C (5) menegakkan kejujuran data, analisis sebab-akibat berbasis fakta lapangan, dan rekomendasi langkah mitigasi konkret ke depan. Opsi A (4) melaporkan angka apa adanya disertai catatan faktor cuaca. Opsi E (3) meminta pimpinan memutuskan apakah angka perlu disesuaikan. Opsi D (2) hanya menonjolkan kecamatan yang berhasil di ringkasan eksekutif. Opsi B (1) memanipulasi angka capaian.',
    options: [
      { key: 'A', text: 'Menuliskan data capaian riil apa adanya disertai keterangan singkat mengenai kendala cuaca di lapangan', score: 4 },
      { key: 'B', text: 'Menaikkan angka capaian sementara mendekati target agar penilaian kinerja tim tidak anjlok pada evaluasi akhir tahun', score: 1 },
      { key: 'C', text: 'Menyajikan data riil secara objektif dan transparan, menguraikan analisis kendala cuaca dengan bukti pendukung, serta merumuskan rencana mitigasi konkret untuk periode pelaksanaan berikutnya', score: 5 },
      { key: 'D', text: 'Menampilkan grafik kecamatan yang berhasil saja pada ringkasan utama dan menaruh angka dua kecamatan lainnya di lampiran kecil', score: 2 },
      { key: 'E', text: 'Mengonsultasikan kepada atasan apakah data dua kecamatan tersebut perlu ditunda pelaporannya hingga kondisi membaik', score: 3 },
    ],
  },
  {
    orderNumber: 102,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda merasa sangat jenuh karena selama dua tahun berturut-turut mengerjakan tugas pengarsipan dan verifikasi data rutin yang berulang setiap hari tanpa adanya tantangan baru. Sikap profesional yang seharusnya Anda lakukan adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi E (5) mengubah kejenuhan menjadi inovasi produktif di pos tugas saat ini (mempercepat proses kerja, meningkatkan akurasi, dan mengajukan pengembangan proyek peningkatan mutu) tanpa menurunkan kualitas layanan rutin. Opsi B (4) mencari cara baru agar pekerjaan rutin selesai lebih efisien sambil mengikuti pelatihan pengembangan diri. Opsi D (3) tetap bekerja sesuai target standar meski tanpa antusiasme berlebih. Opsi A (2) segera mengajukan pindah bagian tanpa menyelesaikan inovasi apa pun. Opsi C (1) bekerja lambat dan sering menunda tugas.',
    options: [
      { key: 'A', text: 'Segera mengajukan permohonan mutasi ke unit lain karena merasa kompetensi Anda tidak berkembang di posisi sekarang', score: 2 },
      { key: 'B', text: 'Mencari teknik kerja yang lebih cepat dan mengikuti kursus pengembangan kompetensi di luar jam kerja', score: 4 },
      { key: 'C', text: 'Mengerjakan tugas rutin sekadarnya saja selama target minimal harian tidak terlewati', score: 1 },
      { key: 'D', text: 'Menjaga konsistensi penyelesaian pekerjaan rutin sesuai standar waktu yang ditetapkan pimpinan', score: 3 },
      { key: 'E', text: 'Tetap menjaga kualitas kerja rutin sekaligus berinisiatif menciptakan inovasi metode verifikasi yang lebih efisien dan mengajukan ide peningkatan mutu layanan kepada pimpinan', score: 5 },
    ],
  },
  {
    orderNumber: 103,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Atasan Anda harus berangkat mendadak ke rapat tingkat provinsi dan menitipkan kepada Anda kewenangan sementara untuk memfinalisasi draf surat balasan kepada mitra lembaga. Setelah atasan berangkat, Anda menyadari ada poin komitmen anggaran dalam draf tersebut yang belum pernah dibahas dan berpotensi melampaui pagu unit. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi B (5) menunjukkan kehati-hatian profesional, akuntabilitas fiskal, dan komunikasi cepat dengan atasan sebelum surat resmi dikeluarkan. Opsi D (4) menahan pengiriman surat hingga dapat menghubungi atasan terlebih dahulu. Opsi A (3) menghapus poin anggaran tersebut secara sepihak lalu mengirim suratnya. Opsi C (2) menanyakan pendapat rekan sejawat lalu memutuskan sendiri. Opsi E (1) langsung mengirim surat apa adanya sesuai draf awal.',
    options: [
      { key: 'A', text: 'Menghapus sendiri kalimat komitmen anggaran yang meragukan lalu langsung mengirimkan surat balasan tepat waktu', score: 3 },
      { key: 'B', text: 'Menahan penerbitan surat sejenak, segera menghubungi atasan secara cepat untuk mengonfirmasi temuan pagu anggaran tersebut, dan menyarankan revisi redaksional yang aman secara hukum dan fiskal', score: 5 },
      { key: 'C', text: 'Meminta pendapat sesama staf di ruangan lalu menyetujui pengiriman surat jika mayoritas menganggapnya aman', score: 2 },
      { key: 'D', text: 'Menunda pengiriman surat sampai atasan kembali ke kantor keesokan harinya agar tidak salah langkah', score: 4 },
      { key: 'E', text: 'Langsung mencetak dan mengirimkan surat tersebut karena draf awal merupakan tanggung jawab penuh atasan', score: 1 },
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
      'Aspek Anti Radikalisme: Opsi D (5) mengambil sikap tegas menolak paham intoleransi/radikalisme secara elegan, meluruskan dengan narasi kebangsaan berbasis Pancasila, melakukan pendekatan dialogis, serta melaporkan indikasi pelanggaran disiplin/radikalisme ASN sesuai prosedur berjenjang bila terus berlanjut. Opsi A (4) menegur dengan sopan di grup bahwa konten tersebut melanggar netralitas dan etika ASN. Opsi B (3) melaporkan langsung ke bagian kepegawaian tanpa berkomentar di grup. Opsi E (2) menghapus pesan dari layar sendiri dan diam saja. Opsi C (1) ikut membaca dan meneruskan karena penasaran.',
    options: [
      { key: 'A', text: 'Mengingatkannya secara sopan agar tidak membagikan konten bermuatan kebencian dan bertentangan dengan kode etik ASN di grup kerja', score: 4 },
      { key: 'B', text: 'Mengambil tangkapan layar dan langsung melaporkannya ke inspektorat tanpa berkomunikasi sama sekali', score: 3 },
      { key: 'C', text: 'Menyimpan tautan tersebut dan meneruskannya ke grup lain untuk menanyakan kebenaran isinya kepada teman luar kantor', score: 1 },
      { key: 'D', text: 'Menyatakan ketidaksetujuan secara santun namun tegas dengan meneguhkan komitmen kesetiaan ASN pada Pancasila dan NKRI, mengajak berdiskusi secara sehat, serta melaporkan melalui mekanisme pengawasan internal apabila aktivitas penyebaran paham radikal berlanjut', score: 5 },
      { key: 'E', text: 'Mengabaikan pesan tersebut dan mematikan notifikasi grup agar tidak mengganggu pekerjaan Anda', score: 2 },
    ],
  },
  {
    orderNumber: 105,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Sebagai pengelola program pembinaan generasi muda di dinas setempat, Anda mendengar adanya komunitas pelajar yang mulai terpapar paham eksklusif anti-toleransi melalui kajian tertutup daring yang melarang anggotanya berteman dengan pemeluk keyakinan lain. Langkah pencegahan strategis yang Anda lakukan adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi A (5) menggabungkan edukasi literasi digital kritis, penguatan wawasan kebangsaan yang inklusif dan menarik bagi generasi muda, serta sinergi lintas pihak (sekolah, tokoh masyarakat, BNPT/Kesbangpol). Opsi C (4) menyelenggarakan seminar moderasi dan wawasan kebangsaan di sekolah-sekolah. Opsi B (3) mengimbau orang tua agar melarang anaknya mengakses internet tanpa pengawasan. Opsi D (2) menyerahkan sepenuhnya ke pihak kepolisian. Opsi E (1) menganggapnya urusan pribadi pelajar.',
    options: [
      { key: 'A', text: 'Merancang program literasi digital dan dialog kebangsaan lintas iman yang menarik bagi pelajar bersama sekolah, tokoh agama moderat, dan instansi terkait untuk membangun ketahanan ideologi Pancasila', score: 5 },
      { key: 'B', text: 'Mengeluarkan surat edaran agar orang tua melarang anaknya menggunakan gawai untuk mengikuti kegiatan daring apa pun', score: 3 },
      { key: 'C', text: 'Mengadakan seminar wajib mengenai bahaya radikalisme dan pentingnya toleransi di beberapa sekolah menengah', score: 4 },
      { key: 'D', text: 'Menyerahkan penanganan isu tersebut sepenuhnya kepada aparat penegak hukum karena di luar tugas rutin dinas Anda', score: 2 },
      { key: 'E', text: 'Tidak mencampuri pilihan pergaulan para pelajar tersebut selama mereka belum melakukan tindakan kekerasan fisik', score: 1 },
    ],
  },
  {
    orderNumber: 106,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Saat upacara peringatan Hari Kesaktian Pancasila di instansi Anda, seorang pegawai baru di sebelah Anda menolak ikut menghormat kepada bendera Merah Putih dengan alasan keyakinan pribadinya menganggap penghormatan bendera sebagai bentuk penyembahan yang dilarang. Sikap Anda setelah upacara selesai adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi C (5) melakukan pendekatan dialogis persuasif untuk meluruskan pemahaman bahwa penghormatan bendera adalah simbol penghormatan kebangsaan (bukan penyembahan), meneguhkan kewajiban loyalitas ASN terhadap simbol negara, serta berkoordinasi dengan pembina kepegawaian jika perlu pembinaan ideologi. Opsi B (4) mengajaknya berdiskusi santai mengenai makna simbol negara dalam peraturan ASN. Opsi D (3) langsung melaporkannya kepada atasan. Opsi E (2) menegurnya dengan keras di hadapan pegawai lain. Opsi A (1) membiarkan dan memakluminya.',
    options: [
      { key: 'A', text: 'Memaklumi sikapnya sebagai wujud kebebasan berpendapat pribadi selama ia tetap hadir di lapangan upacara', score: 1 },
      { key: 'B', text: 'Mengajaknya berbicara empat mata untuk menjelaskan perbedaan antara penghormatan simbol kedaulatan negara dan ibadah keagamaan', score: 4 },
      { key: 'C', text: 'Mendekatinya secara persuasif dan penuh respek setelah upacara untuk meluruskan makna kebangsaan dari penghormatan bendera Merah Putih serta mengingatkan komitmen sumpah ASN terhadap NKRI, dan berkoordinasi dengan pembina kepegawaian untuk pembinaan lebih lanjut bila diperlukan', score: 5 },
      { key: 'D', text: 'Langsung melaporkan kejadian tersebut secara tertulis kepada kepala bagian kepegawaian agar ia segera diberi sanksi', score: 3 },
      { key: 'E', text: 'Memarahinya di depan barisan upacara agar pegawai lain tidak meniru sikap pembangkangan tersebut', score: 2 },
    ],
  },
  {
    orderNumber: 107,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Anda mengetahui bahwa di lingkungan tempat tinggal Anda terdapat seorang pendatang yang sangat tertutup, menolak berinteraksi dalam kegiatan RT, dan sesekali kedatangan tamu asing pada larut malam dengan membawa kotak-kotak mencurigakan yang berbau bahan kimia menyengat. Sikap Anda sebagai warga dan ASN yang waspada adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi B (5) menyeimbangkan deteksi dini kewaspadaan lingkungan, pelaporan cepat melalui jalur resmi (Ketua RT, Babinsa/Bhabinkamtibmas/Polri), serta menghindari aksi main hakim sendiri atau penyebaran kepanikan. Opsi E (4) melapor kepada Ketua RT setempat agar melakukan pendataan penghuni. Opsi A (3) memantau dari jauh sambil menanyakan ke tetangga sekitar. Opsi C (2) mengajak beberapa pemuda menggerebek rumah tersebut malam itu juga. Opsi D (1) acuh tak acuh.',
    options: [
      { key: 'A', text: 'Mengamati aktivitas rumah tersebut dari jauh dan menanyakan kepada tetangga sebelah apakah mereka mengenali pendatang itu', score: 3 },
      { key: 'B', text: 'Tetap tenang tanpa menyebarkan spekulasi liar, mencatat fakta kejadian secara objektif, dan segera melaporkan kondisi mencurigakan tersebut kepada Ketua RT serta aparat keamanan setempat (Bhabinkamtibmas/Babinsa) untuk ditindaklanjuti sesuai prosedur', score: 5 },
      { key: 'C', text: 'Mengajak beberapa warga sekitar mendatangi dan memeriksa paksa isi rumah tersebut pada malam hari', score: 2 },
      { key: 'D', text: 'Tidak mau tahu karena hal itu merupakan urusan pribadi tetangga selama tidak mengganggu halaman rumah Anda', score: 1 },
      { key: 'E', text: 'Menyampaikan kekhawatiran tersebut kepada Ketua RT agar segera dilakukan pendataan identitas warga baru', score: 4 },
    ],
  },
  {
    orderNumber: 108,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Seorang teman lama mengajak Anda bergabung dalam sebuah forum diskusi daring bertajuk "Pemurnian Kepemimpinan". Setelah menyimak dua sesi awal, Anda menyadari bahwa materi yang disampaikan secara sistematis menanamkan kebencian terhadap konstitusi UUD 1945 dan membenarkan tindakan anarkis sebagai jalan perubahan. Tindakan Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi E (5) keluar secara tegas dari paparan ekstremisme, mengingatkan teman lama tersebut agar tidak terjerumus, serta melaporkan kanal/jaringan penyebar radikalisme tersebut melalui kanal pengaduan resmi (seperti Aduan Konten Komdigi / BNPT). Opsi C (4) langsung keluar dari forum dan menasihati teman agar berhati-hati. Opsi A (3) keluar diam-diam dari grup dan memblokir kontaknya. Opsi D (2) tetap bertahan di forum sebagai pengamat pasif. Opsi B (1) mengikuti diskusi karena hanya bersifat teoretis.',
    options: [
      { key: 'A', text: 'Langsung meninggalkan forum diskusi tersebut secara diam-diam tanpa memberi komentar apa pun', score: 3 },
      { key: 'B', text: 'Tetap mengikuti diskusi tersebut karena merasa hanya berupa wacana pemikiran dan belum ada aksi nyata', score: 1 },
      { key: 'C', text: 'Keluar dari forum dan mengingatkan teman lama Anda secara pribadi mengenai bahaya paham yang membenarkan kekerasan anti-konstitusi', score: 4 },
      { key: 'D', text: 'Tetap berada dalam grup tersebut untuk sekadar memantau perkembangan topik pembicaraan mereka', score: 2 },
      { key: 'E', text: 'Segera keluar dan menolak paham tersebut secara tegas, memperingatkan teman Anda agar menjauhi jaringan ekstremisme, serta melaporkan kanal diskusi berbahaya tersebut kepada otoritas pengaduan konten resmi', score: 5 },
    ],
  },
  {
    orderNumber: 109,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Dalam proses seleksi penerimaan pegawai non-ASN di instansi tempat Anda bertugas, seorang pelamar yang memiliki skor tes teknis tertinggi ternyata di rekam jejak media sosial publiknya aktif menyebarkan propaganda kelompok terlarang yang menentang ideologi Pancasila dan mempromosikan kekerasan. Sebagai anggota tim penilai, sikap Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi A (5) menempatkan kesetiaan ideologi Pancasila dan integritas keamanan institusi negara sebagai syarat mutlak pelayan publik melalui verifikasi fakta objektif dan koordinasi resmi tim seleksi. Opsi D (4) mengusulkan dalam rapat tim agar pelamar tersebut tidak diluluskan berdasarkan temuan rekam jejak digital. Opsi C (3) memanggil pelamar untuk mengklarifikasi unggahannya. Opsi E (2) meluluskannya dengan masa percobaan karena nilai teknisnya paling tinggi. Opsi B (1) mengabaikan media sosial karena di luar aspek ujian tertulis.',
    options: [
      { key: 'A', text: 'Mendokumentasikan bukti rekam jejak digital secara objektif dan memverifikasi keabsahannya, lalu merekomendasikan pengguguran pelamar dalam rapat tim seleksi karena syarat mutlak aparatur negara adalah setia pada Pancasila, UUD 1945, dan NKRI', score: 5 },
      { key: 'B', text: 'Mengabaikan aktivitas media sosialnya karena penilaian seleksi seharusnya murni didasarkan pada nilai tes teknis tertulis', score: 1 },
      { key: 'C', text: 'Memanggil pelamar tersebut untuk menanyakan alasan ia mengunggah konten tersebut sebelum mengambil keputusan', score: 3 },
      { key: 'D', text: 'Menyampaikan temuan rekam jejak digital tersebut kepada ketua panitia seleksi agar dipertimbangkan untuk tidak diluluskan', score: 4 },
      { key: 'E', text: 'Tetap meluluskannya dengan status masa percobaan khusus selama ia berjanji menghapus seluruh unggahan lamanya', score: 2 },
    ],
  },
  {
    orderNumber: 110,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Pasca-terjadinya aksi perusakan rumah ibadah di sebuah daerah lain, beredar pesan berantai provokatif yang mengajak warga di kota Anda melakukan aksi balasan terhadap kelompok tertentu demi solidaritas. Sebagai seorang ASN yang aktif dalam komunitas warga, langkah cepat Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi C (5) memutus rantai disinformasi provokatif, mengajak warga tetap tenang dan percaya pada penegakan hukum negara, serta bersinergi dengan tokoh lintas elemen menjaga kondusivitas wilayah. Opsi B (4) mengimbau warga di grup agar tidak terprovokasi dan menyerahkan kasus ke kepolisian. Opsi E (3) tidak meneruskan pesan berantai tersebut. Opsi A (2) meminta klarifikasi kebenaran berita di grup sebelum bersikap. Opsi D (1) ikut meneruskan pesan untuk meningkatkan kewaspadaan warga.',
    options: [
      { key: 'A', text: 'Menanyakan terlebih dahulu di grup warga apakah kabar aksi balasan tersebut benar-benar akan dilaksanakan', score: 2 },
      { key: 'B', text: 'Mengingatkan anggota grup warga agar menahan diri, tidak terhasut ajakan balasan, dan mempercayakan proses hukum kepada polisi', score: 4 },
      { key: 'C', text: 'Menghentikan penyebaran pesan provokatif, mengajak warga tetap tenang dan menolak segala bentuk kekerasan main hakim sendiri, serta berkoordinasi dengan tokoh masyarakat dan aparat guna menjaga kerukunan wilayah', score: 5 },
      { key: 'D', text: 'Meneruskan pesan tersebut ke grup keluarga dengan tambahan pesan agar berhati-hati saat keluar rumah', score: 1 },
      { key: 'E', text: 'Menghapus pesan berantai tersebut dari ponsel Anda dan tidak ikut berkomentar di grup warga', score: 3 },
    ],
  },
];
