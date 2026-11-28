import { SeedQuestion } from './data-skd2-twk';

export const tkpQuestionsHard: SeedQuestion[] = [
  // ==========================================
  // PELAYANAN PUBLIK (Soal 66 - 73)
  // ==========================================
  {
    orderNumber: 66,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Pada hari terakhir pencairan bantuan modal usaha mikro, sistem verifikasi kependudukan pusat mengalami perlambatan parah sehingga ratusan pemohon mengantre sejak subuh di halaman kantor dinas. Di tengah terik siang, seorang ibu hamil tua pingsan sementara sebagian warga mulai meneriakkan dugaan ketidakadilan alokasi kuota secara emosional dan merekamnya secara siaran langsung (*live*) ke media sosial. Sebagai koordinator pelayanan di lokasi, langkah paling komprehensif Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi C (5) menangani krisis berlapis secara simultan dan terukur: pertolongan medis prioritas untuk kelompok rentan, membuka komunikasi terbuka yang transparan mengenai kendala sistem pusat dan jaminan kuota/mekanisme antrean cadangan agar warga tidak panik, serta menata ruang tunggu teduh. Opsi A (4) segera menolong ibu hamil tersebut dan menenangkan warga melalui pengeras suara agar bersabar menunggu server pulih. Opsi D (3) mengamankan pintu masuk bersama satpam agar massa tidak mendesak ke loket. Opsi B (2) membatalkan layanan hari itu dan menjadwalkan ulang minggu depan. Opsi E (1) melarang warga merekam demi menjaga citra kantor.',
    options: [
      { key: 'A', text: 'Segera memberikan pertolongan pertama kepada ibu hamil tersebut, memindahkannya ke ruang berpendingin, lalu mengumumkan melalui pengeras suara agar warga tetap tenang menunggu perbaikan jaringan', score: 4 },
      { key: 'B', text: 'Menghentikan seluruh proses pencairan hari itu dan mengumumkan penjadwalan ulang secara sepihak minggu depan demi mencegah kerumunan', score: 2 },
      { key: 'C', text: 'Memastikan penanganan medis cepat serta ruang prioritas teduh bagi kelompok rentan, tampil tenang memberikan penjelasan transparan mengenai kendala server pusat beserta jaminan hak antrean tertulis/tiket jadwal lanjutan yang pasti agar tidak ada hak warga yang hangus, sekaligus mengaktifkan jalur pencatatan manual terverifikasi', score: 5 },
      { key: 'D', text: 'Meminta petugas keamanan menutup pagar kantor sementara agar warga yang berkerumun tidak memaksa masuk ke ruang loket', score: 3 },
      { key: 'E', text: 'Melarang warga melakukan siaran langsung di halaman kantor karena berpotensi mencoreng reputasi pelayanan instansi di media sosial', score: 1 },
    ],
  },
  {
    orderNumber: 67,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang pemohon datang mengadukan bahwa permohonan izin lingkungannya ditolak tiga kali berturut-turut tanpa alasan teknis yang jelas melalui sistem daring, sehingga ia mengalami kerugian operasional usaha. Saat Anda periksa, ternyata penolakan itu disebabkan oleh tafsir aturan internal baru yang belum pernah disosialisasikan ke publik oleh tim verifikator teknis. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi E (5) menggabungkan empati tuntas bagi pemohon, transparansi alasan penolakan berbasis aturan tertulis, koordinasi perbaikan di tingkat tim teknis agar pemohon tidak dirugikan ulang, serta pembaruan informasi publik di portal. Opsi B (4) menjelaskan poin kekurangan berkas secara rinci agar pemohon dapat melengkapinya untuk pengajuan keempat. Opsi D (3) menyarankan pemohon mengajukan surat keberatan resmi kepada kepala dinas. Opsi A (2) meminta pemohon mengulang proses dari awal sesuai aturan baru tanpa kompensasi penjelasan. Opsi C (1) membela keputusan sistem.',
    options: [
      { key: 'A', text: 'Meminta pemohon mengajukan permohonan baru dari awal mengikuti aturan internal terbaru yang kini sedang berlaku', score: 2 },
      { key: 'B', text: 'Memeriksa berkas pemohon bersama-sama dan merincikan satu per satu syarat tambahan yang diminta tim verifikator teknis', score: 4 },
      { key: 'C', text: 'Menyampaikan bahwa setiap penolakan sistem merupakan kewenangan mutlak tim teknis yang tidak dapat diganggu gugat petugas layanan', score: 1 },
      { key: 'D', text: 'Mengarahkan pemohon menuliskan surat pengaduan keberatan resmi ke kotak saran agar ditelaah pimpinan', score: 3 },
      { key: 'E', text: 'Meminta maaf atas kurangnya sosialisasi perubahan aturan, menjembatani pertemuan klarifikasi singkat dengan verifikator teknis agar pemohon mendapat daftar koreksi spesifik yang tuntas sekali jalan, serta mengusulkan pembaruan panduan syarat secara terbuka di portal daring', score: 5 },
    ],
  },
  {
    orderNumber: 68,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Instansi Anda baru meluncurkan inovasi layanan pengantaran dokumen kependudukan gratis ke rumah warga sakit dan penyandang disabilitas berat. Namun setelah sebulan berjalan, muncul oknum kurir mitra yang diam-diam meminta "uang bensin sukarela" dari penerima layanan dengan alasan jarak tempuh jauh. Sebagai penanggung jawab program layanan, tindakan Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi A (5) melindungi hak warga tanpa pungutan liar secara sistemik: melakukan investigasi objektif dan penindakan tegas sesuai kontrak mitra, mengembalikan hak warga bila terbukti ada pungutan, memasang notifikasi tarif Rp0 di SMS/WA konfirmasi warga serta kanal aduan cepat. Opsi D (4) menegur keras vendor mitra kurir dan mengingatkan bahwa layanan harus bebas biaya. Opsi C (3) mengganti mekanisme pengantaran menjadi pengambilan di kantor kecamatan saja. Opsi B (2) memaklumi selama tidak ada laporan polisi. Opsi E (1) menghentikan program inovasi gratis tersebut.',
    options: [
      { key: 'A', text: 'Segera memverifikasi temuan lapangan, menindak tegas oknum serta mengevaluasi mitra sesuai klausul kontrak nol pungli, menambahkan keterangan resmi bebas biaya beserta kanal aduan langsung di setiap pesan konfirmasi penerima, serta memperketat audit acak kepuasan penerima', score: 5 },
      { key: 'B', text: 'Memaklumi pemberian sukarela warga tersebut sepanjang besarannya tidak memberatkan dan dokumen tetap sampai tepat waktu', score: 2 },
      { key: 'C', text: 'Menghentikan pengantaran ke alamat rumah dan menggantinya dengan pengambilan di kantor kelurahan atau kecamatan', score: 3 },
      { key: 'D', text: 'Memanggil koordinator mitra kurir untuk memberikan teguran lisan agar tidak lagi menerima imbalan dari warga', score: 4 },
      { key: 'E', text: 'Menghapus program inovasi pengantaran gratis karena dinilai berisiko menimbulkan penyalahgunaan di lapangan', score: 1 },
    ],
  },
  {
    orderNumber: 69,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang perwakilan perusahaan besar mendatangi kantor pelayanan Anda dan menawarkan hibah perangkat tablet serta pendingin ruangan mewah khusus untuk ruang loket unit Anda dengan syarat perusahaan tersebut mendapat jalur meja konsultasi khusus setiap hari Jumat tanpa antre. Sikap Anda sebagai kepala unit pelayanan adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi D (5) menjaga prinsip keadilan layanan publik (non-diskriminasi) dan integritas anti-suap/gratifikasi: menolak tegas syarat keistimewaan antrean meski dibungkus fasilitas kantor, mengedepankan pengadaan sarana melalui APBN/APBD yang akuntabel, dan tetap melayani perusahaan sesuai kanal layanan standar/konsultasi terjadwal terbuka bagi semua pelaku usaha. Opsi B (4) menolak tawaran tersebut karena tidak etis memberikan jalur khusus berimbalan fasilitas. Opsi C (3) menerima hibah barang tanpa memberikan jalur khusus yang diminta. Opsi E (2) melaporkan tawaran ke atasan sambil menunggu izin menerima fasilitas. Opsi A (1) menyetujui demi perbaikan kenyamanan ruang tunggu warga lain.',
    options: [
      { key: 'A', text: 'Menyetujui kerja sama tersebut karena fasilitas pendingin ruangan dan tablet akan turut dinikmati oleh seluruh warga yang mengantre', score: 1 },
      { key: 'B', text: 'Menolak tawaran hibah bersyarat tersebut dengan sopan karena melanggar prinsip kesetaraan antrean pelayanan publik', score: 4 },
      { key: 'C', text: 'Menerima hibah perangkat tersebut sebagai aset kantor namun tetap meminta perusahaan tersebut mengambil nomor antrean biasa', score: 3 },
      { key: 'D', text: 'Menolak tegas pemberian bersyarat keistimewaan antrean tersebut karena mencederai asas keadilan pelayanan dan rawan benturan kepentingan, mengarahkan perusahaan menggunakan jadwal konsultasi resmi yang terbuka setara bagi seluruh pelaku usaha, serta mengusulkan perbaikan sarana loket lewat anggaran resmi', score: 5 },
      { key: 'E', text: 'Menanyakan terlebih dahulu kepada pimpinan apakah penerimaan hibah tersebut dapat dicatat sebagai program tanggung jawab sosial perusahaan', score: 2 },
    ],
  },
  {
    orderNumber: 70,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Anda mendapati bahwa tingkat pengaduan masyarakat di wilayah pinggiran hampir nol dalam laporan tahunan, sehingga pimpinan sempat menganggap layanan publik di wilayah tersebut sudah sempurna. Padahal saat Anda turun langsung ke lapangan, warga sebenarnya banyak mengalami kendala tetapi tidak tahu cara melapor karena tidak paham kanal pengaduan daring dan takut dipersulit jika mengadu. Tindakan Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi B (5) tidak tertipu angka statistik semu (*zero-complaint illusion*): menyajikan temuan lapangan objektif kepada pimpinan, membuka kanal pengaduan ramah warga (kotak pengaduan fisik, layanan tatap muka berkala, atau WhatsApp sederhana) dengan jaminan kerahasiaan pelapor tanpa retaliasi, serta memperbaiki masalah riil di lapangan. Opsi E (4) melaporkan kondisi sebenarnya kepada pimpinan dan mengusulkan penyebaran brosur cara melapor ke desa-desa. Opsi A (3) mengajak warga mengisi formulir survei kepuasan langsung saat Anda berkunjung. Opsi C (2) tetap melaporkan angka nol pengaduan sesuai data sistem resmi. Opsi D (1) menyalahkan warga karena pasif.',
    options: [
      { key: 'A', text: 'Membagikan kuesioner cetak langsung kepada warga yang Anda temui saat kunjungan agar keluhan mereka terekam secara manual', score: 3 },
      { key: 'B', text: 'Menyampaikan temuan kesenjangan akses aduan secara objektif kepada pimpinan, merancang kanal pengaduan luring dan daring yang sederhana serta aman dari rasa takut diintimidasi, dan melakukan jemput bola penyelesaian keluhan dasar warga', score: 5 },
      { key: 'C', text: 'Tetap mencantumkan angka nol pengaduan dalam laporan resmi karena memang tidak ada tiket masuk di sistem aplikasi pusat', score: 2 },
      { key: 'D', text: 'Menyimpulkan bahwa warga pinggiran memang pasif dan kurang peduli terhadap perbaikan kualitas pelayanan pemerintah', score: 1 },
      { key: 'E', text: 'Melaporkan temuan tersebut kepada pimpinan dan mengusulkan sosialisasi tata cara penggunaan aplikasi pengaduan ke kantor-kantor desa', score: 4 },
    ],
  },
  {
    orderNumber: 71,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang warga datang dengan membawa surat kuasa dari ibunya yang sedang dirawat intensif di rumah sakit untuk mengurus pencairan klaim santunan sosial. Namun terdapat satu perbedaan huruf antara ejaan nama ibu di KTP elektronik dan di buku tabungan bank lama, sehingga aturan sistem menolak pencairan otomatis. Warga tersebut sudah panik karena membutuhkan dana untuk biaya perawatan hari ini juga. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi C (5) menggabungkan kepatuhan hukum kehati-hatian dokumen dengan solusi kemanusiaan cepat: memverifikasi keabsahan identitas lewat basis data Dukcapil, membantu menerbitkan atau memandu surat keterangan beda nama/berita acara verifikasi sah sesuai SOP kondisi darurat agar pencairan tetap aman secara hukum dan cepat membantu pasien. Opsi A (4) menjelaskan dokumen pendukung yang harus dimintakan dari kelurahan dan bank untuk mengatasi perbedaan ejaan nama. Opsi D (3) menyarankan keluarga mengurus perubahan buku tabungan ke bank dulu. Opsi B (2) menolak tegas sampai seluruh dokumen identik. Opsi E (1) mengabaikan perbedaan nama dan langsung mencairkan tanpa verifikasi berita acara.',
    options: [
      { key: 'A', text: 'Menjelaskan dengan empati penyebab penolakan sistem dan merincikan surat keterangan beda nama dari kelurahan yang perlu dilampirkan segera', score: 4 },
      { key: 'B', text: 'Menolak pengajuan tersebut secara mutlak karena sistem tidak menerima perbedaan satu huruf pun pada identitas penerima dana', score: 2 },
      { key: 'C', text: 'Menunjukkan empati tinggi, segera melakukan verifikasi silang kependudukan melalui data otoritatif Dukcapil dan dokumen medis pendukung, serta memfasilitasi pembuatan berita acara verifikasi atau surat keterangan penyamaan data yang sah sesuai SOP darurat agar hak santunan cair tepat waktu tanpa melanggar akuntabilitas', score: 5 },
      { key: 'D', text: 'Meminta warga tersebut mengurus perbaikan data buku tabungan ke bank terlebih dahulu baru kembali minggu depan', score: 3 },
      { key: 'E', text: 'Mengubah ejaan nama secara manual di formulir sistem tanpa berita acara verifikasi demi mempercepat pencairan dana', score: 1 },
    ],
  },
  {
    orderNumber: 72,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Dalam sebuah lokakarya perbaikan layanan publik, Anda melihat bahwa rata-rata waktu penyelesaian berkas di instansi Anda secara statistik sudah memenuhi standar 3 hari kerja. Namun keluhan terbesar masyarakat ternyata datang dari ketidakpastian status berkas selama 3 hari tersebut karena pemohon tidak tahu apakah berkasnya sedang diverifikasi, kurang lengkap, atau menunggu tanda tangan. Solusi layanan paling tepat yang Anda gagas adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi E (5) menyelesaikan akar masalah persepsi ketidakpastian melalui transparansi proses secara *real-time* (fitur pelacakan progres mandiri berbasis nomor resi/QR dan notifikasi otomatis tiap pergantian tahap beserta tindak lanjut jika ada kekurangan). Opsi B (4) menyarankan petugas pusat panggilan aktif menginformasikan perkembangan jika pemohon menelepon. Opsi A (3) mempercepat target penyelesaian menjadi 2 hari tanpa sistem pelacakan. Opsi D (2) memajang nomor telepon meja layanan di ruang tunggu. Opsi C (1) menganggap keluhan wajar karena masih dalam batas SLA 3 hari.',
    options: [
      { key: 'A', text: 'Mendorong seluruh tim bekerja lembur agar target penyelesaian dipercepat menjadi dua hari kerja', score: 3 },
      { key: 'B', text: 'Menugaskan satu petugas layanan telepon khusus untuk menjawab pertanyaan warga mengenai status berkas mereka', score: 4 },
      { key: 'C', text: 'Mengabaikan keluhan tersebut karena secara faktual rata-rata penyelesaian masih berada di bawah batas maksimal tiga hari', score: 1 },
      { key: 'D', text: 'Meminta warga datang langsung pada hari ketiga sore untuk menanyakan apakah berkasnya sudah selesai atau belum', score: 2 },
      { key: 'E', text: 'Mengusulkan dan merancang mekanisme pelacakan status berkas secara real-time (melalui resi/kode QR dan notifikasi pesan otomatis pada setiap tahapan proses) agar pemohon memperoleh kepastian transparan sejak awal', score: 5 },
    ],
  },
  {
    orderNumber: 73,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang pembuat konten media sosial mendatangi loket pelayanan publik sambil merekam video secara diam-diam dan sengaja memancing petugas berdebat dengan pertanyaan provokatif mengenai lamanya pengurusan izin. Kebetulan Anda yang sedang bertugas melayani orang tersebut. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi D (5) tetap tenang, profesional, transparan sesuai fakta SOP, tidak terpancing emosi oleh provokasi kamera, memberikan pelayanan terbaik yang tuntas, serta mengingatkan aturan etika perekaman terhadap privasi pemohon lain di sekitar loket bila mengganggu kerahasiaan data warga lain. Opsi A (4) tetap tersenyum ramah, menjawab pertanyaan sesuai prosedur resmi, dan memproses berkasnya seperti biasa. Opsi B (3) meminta yang bersangkutan mematikan kamera dulu sebelum dilayani. Opsi C (2) mengalihkannya kepada atasan untuk menghadapi kamera. Opsi E (1) berdebat keras atau merampas ponselnya.',
    options: [
      { key: 'A', text: 'Tetap bersikap ramah, tenang, dan melayani permohonannya secara profesional sesuai standar prosedur tanpa terpancing emosi', score: 4 },
      { key: 'B', text: 'Menolak melayani sebelum orang tersebut mematikan rekaman kameranya dan menghapus video yang sudah diambil', score: 3 },
      { key: 'C', text: 'Menghindar dari kamera dengan memanggil rekan lain atau petugas keamanan untuk mengambil alih meja pelayanan', score: 2 },
      { key: 'D', text: 'Tetap menjaga ketenangan, keramahan, dan akuntabilitas penjelasan berbasis SOP resmi hingga keperluannya tuntas terlayani, sambil secara santun menjaga privasi data pribadi warga lain di sekitar loket agar tidak ikut terekam', score: 5 },
      { key: 'E', text: 'Menegur dengan nada tinggi dan meminta petugas keamanan menyita ponselnya karena merekam tanpa izin tertulis', score: 1 },
    ],
  },

  // ==========================================
  // JEJARING KERJA (Soal 74 - 80)
  // ==========================================
  {
    orderNumber: 74,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Instansi Anda dan dua dinas mitra berkolaborasi menjalankan program penanggulangan tengkes (*stunting*) terpadu. Di pertengahan tahun, kepala salah satu dinas mitra mendadak menarik sebagian tenaga penyuluhnya dari tim gabungan karena fokus pada proyek internal dinas mereka sendiri tanpa pemberitahuan sebelumnya, sehingga jadwal penyuluhan di 8 desa terancam terbengkalai. Sebagai koordinator operasional lintas dinas, langkah Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi C (5) menjaga kelangsungan program lintas sektor secara diplomatis namun tegas berbasis kesepakatan: segera berkomunikasi dengan perwakilan dinas mitra untuk memahami urgensi penarikan SDM, merancang skema penyesuaian jadwal/dukungan lintas tim yang disepakati bersama pimpinan lintas dinas, dan mencegah desa sasaran kehilangan layanan. Opsi A (4) melaporkan kekosongan petugas tersebut ke pimpinan instansi Anda untuk bernegosiasi ulang dengan dinas mitra. Opsi E (3) mengurangi frekuensi penyuluhan desa menyesuaikan jumlah petugas yang tersisa. Opsi B (2) mengirim surat teguran keras kepada dinas mitra. Opsi D (1) menghentikan kerja sama.',
    options: [
      { key: 'A', text: 'Melaporkan penarikan sepihak tersebut kepada pimpinan instansi Anda agar dilakukan komunikasi antarpimpinan dinas', score: 4 },
      { key: 'B', text: 'Mengirimkan surat teguran resmi bernada keras bahwa dinas mitra telah melanggar kesepakatan kerja sama daerah', score: 2 },
      { key: 'C', text: 'Segera menjalin dialog konstruktif dengan koordinator dinas mitra untuk memetakan kendala kapasitas mereka, menggalang penjadwalan ulang serta distribusi peran lintas tim termasuk pelibatan kader lokal agar 8 desa tetap terlayani, serta memperkuat komitmen tertulis bersama pimpinan lintas instansi', score: 5 },
      { key: 'D', text: 'Membubarkan tim gabungan dan membatalkan jadwal penyuluhan di delapan desa tersebut hingga dinas mitra mengembalikan personelnya', score: 1 },
      { key: 'E', text: 'Mengurangi jumlah desa sasaran menjadi separuhnya mengikuti ketersediaan personel tim internal Anda sendiri', score: 3 },
    ],
  },
  {
    orderNumber: 75,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda ditugaskan berkoordinasi dengan perwakilan asosiasi pedagang pasar tradisional, organisasi pengelola lingkungan, dan tim tata kota untuk merelokasi ratusan pedagang ke pasar penampungan sementara selama renovasi pasar induk. Pada rapat perdana, suasana langsung memanas karena pedagang menolak lokasi penampungan sementara yang dinilai sepi pembeli, sementara tim tata kota bersikeras tidak ada lahan lain. Peran Anda untuk membangun kesepahaman adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi A (5) memfasilitasi pemecahan masalah kolaboratif (*win-win solution*): mendengarkan kekhawatiran riil pedagang secara empatik, mengajak seluruh unsur mengidentifikasi faktor penyebab kekhawatiran (akses transportasi/parkir/promosi), dan merancang paket solusi bersama (rute angkutan umum sementara, penataan zonasi adil, serta jadwal pengembalian terjamin ke pasar baru). Opsi D (4) mencatat seluruh keberatan pedagang dan meminta tim tata kota mempresentasikan ulang keunggulan lokasi baru. Opsi B (3) melakukan pemungutan suara di antara pejabat instansi. Opsi E (2) menunda renovasi tanpa batas waktu. Opsi C (1) menegaskan proyek tetap berjalan paksa.',
    options: [
      { key: 'A', text: 'Memfasilitasi dialog terbuka yang setara dengan mendengarkan kekhawatiran riil pedagang, lalu mengajak tim tata kota, dinas perhubungan, dan perwakilan pedagang merumuskan paket solusi bersama berupa penataan akses angkutan, zonasi lapak transparan, serta jaminan tertulis penempatan kembali setelah renovasi', score: 5 },
      { key: 'B', text: 'Mengadakan pemungutan suara di antara unsur pemerintah yang hadir agar keputusan relokasi segera disahkan', score: 3 },
      { key: 'C', text: 'Menegaskan kepada perwakilan pedagang bahwa proyek sudah dilelang sehingga relokasi wajib diikuti tanpa syarat tambahan', score: 1 },
      { key: 'D', text: 'Mencatat seluruh keluhan asosiasi pedagang untuk disampaikan kepada tim tata kota agar lokasi dikaji ulang kembali', score: 4 },
      { key: 'E', text: 'Mengusulkan penundaan total proyek renovasi pasar hingga seluruh pedagang menyetujui relokasi tanpa keberatan', score: 2 },
    ],
  },
  {
    orderNumber: 76,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Seorang kolega yang baru bergabung dari instansi lain memiliki etos kerja tinggi, namun gaya penyampaian kritik dalam rapat tim sering terasa sangat tajam dan mempermalukan anggota lain yang berbuat keliru, sehingga perlahan tim menjadi enggan berpendapat dan saling menjauh. Sebagai rekan sejawatnya yang dipercaya di tim, langkah Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi D (5) menjaga kohesi tim sekaligus menghargai niat baik kritik kolega tersebut melalui dialog empat mata yang konstruktif: mengapresiasi ketajaman analisisnya lalu memberi umpan balik jujur mengenai dampak psikologis penyampaian terhadap keterbukaan tim. Opsi B (4) mengajaknya minum kopi berdua dan menyarankan cara menyampaikan masukan secara lebih lembut di forum. Opsi C (3) menengahi di tengah rapat setiap kali nada bicaranya mulai tajam. Opsi A (2) membiarkannya selama idenya benar. Opsi E (1) mengusulkan ke atasan agar ia dikeluarkan dari tim.',
    options: [
      { key: 'A', text: 'Membiarkannya saja karena kritik tajam lebih baik bagi kualitas kinerja tim daripada diskusi yang terlalu basa-basi', score: 2 },
      { key: 'B', text: 'Menemuinya secara pribadi seusai rapat dan menyarankan agar ia memperhalus pilihan kata saat mengoreksi rekan lain', score: 4 },
      { key: 'C', text: 'Langsung memotong pembicaraannya di tengah rapat setiap kali komentarnya terdengar menyudutkan rekan lain', score: 3 },
      { key: 'D', text: 'Mengajaknya berdiskusi empat mata secara hangat: mengapresiasi kepedulian serta ketajaman analisisnya, lalu berbagi umpan balik objektif bahwa cara penyampaian yang menghargai rekan akan membuat masukan briliannya jauh lebih mudah diterima dan menjaga psikologis tim tetap kolaboratif', score: 5 },
      { key: 'E', text: 'Menggalang dukungan rekan tim lain untuk meminta pimpinan memindahkan kolega baru tersebut ke tim lain', score: 1 },
    ],
  },
  {
    orderNumber: 77,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda diminta memimpin tim lintas unit yang seluruh anggotanya bekerja secara jarak jauh (*remote/hybrid*) dari lima kantor cabang berbeda di zona waktu yang berbeda. Pada dua minggu pertama, koordinasi terasa lambat, banyak tugas tumpang tindih, dan beberapa anggota merasa terisolasi. Strategi kepemimpinan jejaring yang Anda terapkan adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi E (5) membangun tata kelola kolaborasi jarak jauh yang efektif dan manusiawi: menyepakati jam irisan sinkronisasi lintas zona waktu, papan tugas transparan (*shared tracker*) untuk kejelasan pemilik tugas, komunikasi asinkron terstruktur, dan ruang cek kondisi informal singkat agar keterikatan tim terjaga. Opsi B (4) membuat jadwal rapat daring rutin setiap pagi dan papan tugas bersama. Opsi C (3) mewajibkan laporan aktivitas harian dikirim tiap sore via surel. Opsi A (2) memperbanyak rapat video berjam-jam tiap hari. Opsi D (1) bekerja sendiri pada bagian tersulit lalu meminta cabang mengirim hasil akhir saja.',
    options: [
      { key: 'A', text: 'Mewajibkan seluruh anggota menyalakan kamera rapat video selama jam kerja penuh agar koordinasi terasa seperti di satu ruangan', score: 2 },
      { key: 'B', text: 'Menetapkan jadwal rapat koordinasi daring rutin dan menggunakan papan tugas bersama agar pembagian kerja terlihat jelas', score: 4 },
      { key: 'C', text: 'Meminta setiap anggota cabang mengirimkan laporan perkembangan tertulis melalui surel setiap pukul 17.00 waktu setempat', score: 3 },
      { key: 'D', text: 'Mengerjakan sendiri seluruh komponen inti laporan dan hanya meminta kantor cabang mengirimkan data mentah di akhir minggu', score: 1 },
      { key: 'E', text: 'Menyepakati jam irisan komunikasi lintas zona waktu, membangun papan kerja kolaboratif transparan dengan batas peran dan tenggat jelas, serta mengombinasikan koordinasi singkat terjadwal dengan sapaan personal berkala guna menjaga kepercayaan tim', score: 5 },
    ],
  },
  {
    orderNumber: 78,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Dalam sebuah proyek penelitian bersama antara instansi Anda dan lembaga swadaya masyarakat (LSM) lingkungan, salah satu anggota LSM membocorkan temuan awal yang masih mentah dan belum diverifikasi ke media lokal disertai komentar yang menyudutkan dinas Anda, sehingga menimbulkan kegaduhan. Sebagai penghubung proyek dari pihak instansi, sikap Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi B (5) merespons krisis kemitraan secara profesional dan berbasis fakta: tidak memutus hubungan emosional atau menyerang balik secara liar, segera mengklarifikasi data faktual yang masih tahap verifikasi secara terbuka, mengundang pimpinan LSM berdialog mengevaluasi protokol rilis data bersama, dan melanjutkan riset dengan koridor tata kelola yang diperketat. Opsi D (4) menghubungi koordinator LSM tersebut untuk meminta klarifikasi dan meluruskan fakta ke media bersama pimpinan. Opsi A (3) langsung menghentikan seluruh akses data instansi kepada anggota LSM tersebut. Opsi C (2) membantah keras di media dan menyebut LSM tidak kredibel. Opsi E (1) diam saja tanpa mengklarifikasi.',
    options: [
      { key: 'A', text: 'Segera menutup akses seluruh dokumen proyek bagi tim LSM tersebut hingga mereka mencabut pernyataannya di media', score: 3 },
      { key: 'B', text: 'Menahan reaksi emosional, menyiapkan penjelasan faktual berimbang mengenai status data awal yang masih dalam verifikasi ilmiah, segera berkomunikasi dengan koordinator LSM untuk menyepakati ralat bersama serta menegakkan protokol komunikasi publik dalam perjanjian kemitraan agar riset bermanfaat tetap berjalan', score: 5 },
      { key: 'C', text: 'Mengeluarkan siaran pers tandingan yang menuduh lembaga mitra tersebut sengaja menyebarkan kebohongan untuk kepentingan politis', score: 2 },
      { key: 'D', text: 'Menghubungi koordinator LSM untuk menanyakan alasan pembocoran data mentah tersebut dan melaporkannya kepada pimpinan instansi', score: 4 },
      { key: 'E', text: 'Memilih tidak menanggapi berita media tersebut sama sekali agar isu cepat tenggelam dengan sendirinya', score: 1 },
    ],
  },
  {
    orderNumber: 79,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda mengetahui bahwa tim dari bidang lain di instansi yang sama sedang kesulitan menuntaskan aplikasi pelaporan karena kekurangan tenaga analisis uji coba, sementara tim Anda kebetulan sudah menyelesaikan target triwulan dua hari lebih cepat. Namun pimpinan bidang Anda pernah berpesan agar fokus menjaga pencapaian internal bidang sendiri. Langkah Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi C (5) menempatkan tujuan organisasi secara utuh di atas ego silo bidang (*whole-of-government*): meminta izin/berkomunikasi dengan pimpinan bidang Anda secara santun untuk menawarkan dukungan sukarela tim Anda kepada bidang sebelah guna menyukseskan target instansi bersama. Opsi A (4) menawarkan bantuan secara pribadi di sela waktu luang setelah melapor ke atasan. Opsi E (3) memberikan masukan teknis singkat saat berpapasan di lorong kantor. Opsi D (2) beristirahat santai menunggu periode triwulan berikutnya. Opsi B (1) merasa senang bidang lain tertinggal agar peringkat bidang Anda paling tinggi.',
    options: [
      { key: 'A', text: 'Meminta izin atasan untuk membantu menguji aplikasi bidang sebelah secara pribadi setelah seluruh tugas bidang Anda beres', score: 4 },
      { key: 'B', text: 'Membiarkan mereka kesulitan karena keberhasilan bidang Anda akan terlihat semakin menonjol dalam evaluasi pimpinan puncak', score: 1 },
      { key: 'C', text: 'Menyampaikan kepada pimpinan bidang bahwa target unit sudah tuntas lebih awal dan mengusulkan agar tim Anda diperbantukan sementara mendukung uji coba bidang sebelah demi keberhasilan instansi secara keseluruhan', score: 5 },
      { key: 'D', text: 'Memanfaatkan dua hari sisa sebelum akhir triwulan untuk beristirahat santai mengikuti pesan awal pimpinan agar fokus ke dalam', score: 2 },
      { key: 'E', text: 'Memberikan beberapa saran umum jika ada anggota tim bidang sebelah yang datang langsung bertanya ke meja Anda', score: 3 },
    ],
  },
  {
    orderNumber: 80,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Seorang mitra kerja dari perusahaan teknologi yang pernah membantu proyek digitalisasi kantor Anda mengundang Anda makan malam pribadi dan menawarkan beasiswa kursus sertifikasi mahal di luar negeri dengan kuota khusus dari perusahaan mereka, padahal dua bulan lagi instansi Anda akan membuka tender pemeliharaan sistem yang akan diikuti oleh perusahaan tersebut. Sikap Anda untuk menjaga jejaring kerja yang sehat dan berintegritas adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi A (5) memisahkan secara tegas hubungan profesional kemitraan yang baik dengan gratifikasi/benturan kepentingan menjelang tender: menolak secara santun namun tegas, menjaga komunikasi kerja yang setara dan profesional dengan semua calon vendor, serta mengikuti pengembangan kompetensi melalui jalur resmi instansi. Opsi D (4) menolak tawaran kursus dan makan malam tersebut dengan alasan kesibukan dinas. Opsi B (3) tetap ikut makan malam namun menolak beasiswanya agar menjaga hubungan baik. Opsi E (2) menerima kursus tersebut dengan janji mengundurkan diri dari panitia tender nanti. Opsi C (1) menerimanya karena dianggap hadiah persahabatan.',
    options: [
      { key: 'A', text: 'Menolak undangan makan malam pribadi maupun tawaran beasiswa tersebut secara santun dan tegas demi menjaga objektivitas menjelang proses pengadaan, sekaligus menjelaskan bahwa Anda tetap menghargai kemitraan profesional dalam koridor tata kelola yang adil bagi seluruh calon penyedia', score: 5 },
      { key: 'B', text: 'Menghadiri undangan makan malam untuk menjaga silaturahmi baik namun menolak halus tawaran beasiswanya', score: 3 },
      { key: 'C', text: 'Menerima tawaran beasiswa tersebut karena diberikan sebelum proses tender dibuka dan bermanfaat meningkatkan kompetensi kerja', score: 1 },
      { key: 'D', text: 'Menolak kedua tawaran tersebut secara sopan dengan alasan memiliki agenda keluarga dan aturan internal kantor', score: 4 },
      { key: 'E', text: 'Menerima beasiswa kursus tersebut lalu berencana mengajukan pengunduran diri dari panitia lelang pada bulan depan', score: 2 },
    ],
  },

  // ==========================================
  // SOSIAL BUDAYA (Soal 81 - 87)
  // ==========================================
  {
    orderNumber: 81,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Anda ditugaskan sebagai fasilitator program transmigrasi lokal dan pemberdayaan ekonomi di sebuah wilayah yang sempat mengalami ketegangan sosial akibat kecemburuan antara penduduk asli setempat dan warga pendatang mengenai akses lahan garapan serta kesempatan kerja proyek daerah. Langkah strategis dan berkelanjutan yang Anda tempuh adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi D (5) membangun rekonsiliasi sosial berbasis keadilan ekonomi dan kolaborasi budaya: memfasilitasi forum dialog tokoh kedua kelompok, merancang skema kemitraan ekonomi yang melibatkan kedua belah pihak secara adil dan transparan, serta menghidupkan ruang interaksi budaya bersama. Opsi B (4) mengadakan festival budaya bersama sambil mengimbau kedua kelompok menjaga kedamaian. Opsi E (3) memisahkan zona proyek khusus penduduk asli dan khusus pendatang agar tidak bertemu. Opsi A (2) menyerahkan pengamanan kepada aparat kepolisian tanpa program pembauran. Opsi C (1) mengutamakan salah satu kelompok saja.',
    options: [
      { key: 'A', text: 'Meminta aparat keamanan memperketat patroli rutin di wilayah perbatasan permukiman kedua kelompok setiap hari', score: 2 },
      { key: 'B', text: 'Menyelenggarakan kegiatan lomba dan festival seni daerah bersama untuk mencairkan suasana antara warga asli dan pendatang', score: 4 },
      { key: 'C', text: 'Memprioritaskan seluruh bantuan modal dan tenaga kerja proyek hanya kepada satu kelompok agar gejolak cepat mereda', score: 1 },
      { key: 'D', text: 'Menggelar dialog partisipatif bersama tokoh adat penduduk asli dan perwakilan pendatang guna menata akses ekonomi secara adil dan transparan, membentuk kelompok usaha kolaboratif lintas warga, serta membuka ruang perjumpaan sosial budaya rutin', score: 5 },
      { key: 'E', text: 'Membagi lokasi pelatihan dan wilayah proyek secara terpisah antara penduduk asli dan pendatang supaya tidak bergesekan', score: 3 },
    ],
  },
  {
    orderNumber: 82,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Di kantor Anda, seorang pegawai baru penyandang disabilitas penglihatan (*low vision*) sering kesulitan mengakses dokumen pengumuman internal yang biasanya dicetak kecil atau dikirim dalam format gambar hasil pindaian (*scan*) tanpa teks terbaca pembaca layar. Sementara beberapa rekan menganggap hal itu merepotkan jika format harus diubah. Sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi E (5) menegakkan inklusivitas dan kesetaraan akses kerja bagi rekan difabel melalui solusi sistemik: membantu langsung di awal sekaligus menginisiasi standar format dokumen aksesibel (PDF teks/alt-text/font jelas) bagi seluruh komunikasi internal kantor serta mengedukasi rekan sejawat dengan empati. Opsi B (4) secara rutin membacakan atau mengetikkan ulang isi pengumuman penting bagi rekan tersebut. Opsi A (3) meminta bagian SDM menugaskan satu staf khusus membantunya. Opsi C (2) menyarankan rekan tersebut membeli alat pembesar layar pribadi yang lebih canggih. Opsi D (1) menganggap format gambar sudah menjadi kebiasaan kantor.',
    options: [
      { key: 'A', text: 'Mengusulkan kepada bagian kepegawaian agar menugaskan satu orang pendamping khusus untuk membacakan surat baginya setiap hari', score: 3 },
      { key: 'B', text: 'Secara sukarela membantu menyalin teks atau membacakan pengumuman penting setiap kali ada surat edaran baru terbit', score: 4 },
      { key: 'C', text: 'Menyarankan rekan tersebut memperbesar tampilan gambar di layar ponsel atau membeli perangkat lunak pembaca khusus pribadi', score: 2 },
      { key: 'D', text: 'Tetap mengirim format gambar pindaian seperti biasa karena mayoritas pegawai di kantor merasa cara itu paling praktis', score: 1 },
      { key: 'E', text: 'Membantu aksesibilitasnya secara langsung sekaligus menginisiasi standar dokumen digital ramah pembaca layar (format teks terstruktur dan kontras jelas) untuk seluruh pengumuman internal serta mengajak tim memahami pentingnya lingkungan kerja inklusif', score: 5 },
    ],
  },
  {
    orderNumber: 83,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Dalam pelaksanaan program kesehatan ibu dan anak di daerah pedalaman, sebagian masyarakat masih lebih mempercayai dukun beranak tradisional dan ragu memeriksakan kehamilan ke bidan puskesmas karena menganggap prosedur medis bertentangan dengan pantangan adat leluhur. Pendekatan sosial budaya yang paling efektif adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi B (5) menerapkan strategi kemitraan kultural yang terbukti efektif dalam kesehatan masyarakat: menggandeng dukun beranak dan tokoh adat dalam peran pendampingan budaya/doa/perawatan non-medis sambil mengedukasi keselamatan ibu-bayi secara hormat sehingga pemeriksaan dan persalinan medis tetap ditangani tenaga kesehatan terlatih. Opsi D (4) rutin melakukan penyuluhan di balai desa bersama kader PKK menjelaskan bahaya persalinan tanpa tenaga medis. Opsi C (3) mewajibkan surat periksa puskesmas sebagai syarat bantuan sosial desa. Opsi A (2) melarang keras praktik dukun beranak melalui peraturan desa. Opsi E (1) menunggu warga datang sendiri saat kondisi gawat.',
    options: [
      { key: 'A', text: 'Mendesak kepala desa menerbitkan larangan keras dan sanksi denda bagi warga yang masih mendatangi dukun tradisional', score: 2 },
      { key: 'B', text: 'Merangkul tokoh adat serta dukun tradisional sebagai mitra pendamping sosial-kultural (misalnya pendampingan doa dan perawatan pascamelahirkan yang aman), sambil membangun kepercayaan ibu hamil melalui dialog santun agar persalinan dan pemeriksaan medis tetap ditangani bidan terlatih', score: 5 },
      { key: 'C', text: 'Mewajibkan bukti pemeriksaan puskesmas sebagai syarat mutlak pencairan seluruh bantuan tunai warga di desa tersebut', score: 3 },
      { key: 'D', text: 'Mengadakan penyuluhan kesehatan rutin di balai desa tentang risiko medis persalinan tradisional kepada para ibu hamil', score: 4 },
      { key: 'E', text: 'Membiarkan pilihan warga sesuai kepercayaan adat mereka dan hanya bertindak apabila terjadi kasus darurat medis', score: 1 },
    ],
  },
  {
    orderNumber: 84,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Anda mendapati bahwa pada pembagian jadwal libur dan tugas jaga (piket) hari besar keagamaan di kantor, pegawai dari kelompok minoritas tertentu ternyata sudah dua tahun berturut-turut selalu mendapat giliran piket tepat pada hari raya keagamaannya karena penjadwalan dilakukan dengan pemungutan suara mayoritas di grup unit. Sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi C (5) membela keadilan dan kesetaraan hak beribadah bagi kelompok minoritas dengan mengusulkan perbaikan sistem penjadwalan rotasi yang adil dan sensitif kalender hari besar seluruh agama yang dianut pegawai, bukan voting mayoritas. Opsi A (4) menawarkan diri secara sukarela menggantikan jadwal piket rekan minoritas tersebut pada hari rayanya. Opsi E (3) mengingatkan atasan bahwa jadwal tahun lalu sudah menempatkan rekan tersebut piket di hari rayanya. Opsi B (2) mengikuti hasil voting mayoritas karena dianggap demokratis. Opsi D (1) diam saja.',
    options: [
      { key: 'A', text: 'Menawarkan diri secara sukarela bertukar jadwal piket untuk menggantikan rekan tersebut saat hari besar keagamaannya tiba', score: 4 },
      { key: 'B', text: 'Mengikuti hasil pemungutan suara mayoritas tim karena mekanisme voting dianggap paling objektif', score: 2 },
      { key: 'C', text: 'Mengusulkan perubahan mekanisme penjadwalan dari voting mayoritas menjadi sistem rotasi berkeadilan yang memprioritaskan pembebasan tugas piket bagi pegawai yang sedang merayakan hari besar keagamaannya masing-masing, sekaligus bersedia membantu mengisi jadwal jaga bila diperlukan', score: 5 },
      { key: 'D', text: 'Tidak berkomentar karena Anda tidak termasuk dalam kelompok pegawai yang mendapat jadwal piket pada hari raya tersebut', score: 1 },
      { key: 'E', text: 'Menyampaikan secara pribadi kepada penyusun jadwal agar tahun depan mempertimbangkan giliran rekan tersebut', score: 3 },
    ],
  },
  {
    orderNumber: 85,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Saat rapat pembahasan penamaan jalan baru dan monumen kota, dua kelompok komunitas sejarah setempat berdebat keras karena masing-masing menuntut tokoh dari golongan/etnisnya yang diabadikan, hingga muncul aksi saling boikot dalam forum konsultasi publik. Sebagai pejabat perencana tata kota yang memimpin forum tersebut, sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi A (5) mengelola keberagaman secara inklusif dan objektif: meredam ketegangan dengan membuka ruang aspirasi setara, menyepakati kriteria historis yang objektif dan transparan bersama budayawan netral, serta mencari solusi representatif (misalnya pengabadian kontribusi tokoh lintas unsur di beberapa ruas/zona atau nama pemersatu). Opsi D (4) menunda penetapan nama dan membentuk tim sejarawan independen untuk memberi rekomendasi. Opsi C (3) menggunakan nama flora-fauna atau angka agar tidak menyebut tokoh mana pun. Opsi B (2) memilih tokoh berdasarkan petisi tanda tangan terbanyak. Opsi E (1) mengabaikan forum dan menetapkan nama sendiri.',
    options: [
      { key: 'A', text: 'Meredam ketegangan dengan memberi ruang bicara setara, mengajak perwakilan kedua kelompok serta budayawan independen menyepakati kriteria historis yang objektif, dan merumuskan solusi representatif yang mengakui kontribusi lintas elemen masyarakat secara adil', score: 5 },
      { key: 'B', text: 'Memutuskan nama jalan berdasarkan jumlah petisi tanda tangan warga yang paling banyak dikumpulkan masing-masing kelompok', score: 2 },
      { key: 'C', text: 'Membatalkan seluruh usulan nama tokoh dan langsung menggantinya dengan nama bunga atau nomor urut jalan', score: 3 },
      { key: 'D', text: 'Menunda keputusan rapat dan menyerahkan kajian penamaan sepenuhnya kepada tim ahli sejarah daerah', score: 4 },
      { key: 'E', text: 'Menutup rapat konsultasi publik dan menetapkan langsung usulan nama yang sudah disiapkan pemerintah daerah sejak awal', score: 1 },
    ],
  },
  {
    orderNumber: 86,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Anda menerima keluhan dari seorang mahasiswi magang di kantor Anda bahwa ia merasa tidak nyaman karena salah seorang pegawai senior kerap melontarkan komentar mengenai penampilan fisik dan status lajangnya dengan dalih "candaan akrab antar-keluarga kantor". Sikap Anda sebagai pejabat yang berwenang di unit tersebut adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi E (5) menegakkan lingkungan kerja yang aman, bermartabat, dan bebas dari pelecehan verbal maupun bias gender: mendengarkan dan melindungi kenyamanan pelapor secara rahasia, menegur serta membina pegawai senior secara tegas namun bermartabat agar menghentikan perilaku tersebut, dan memperkuat sosialisasi standar etika ruang kerja yang saling menghormati. Opsi B (4) menenangkan mahasiswi magang tersebut dan memperingatkan pegawai senior agar tidak lagi melontarkan candaan fisik. Opsi A (3) memindahkan meja kerja mahasiswi magang menjauh dari pegawai senior itu. Opsi D (2) menasihati mahasiswi agar tidak terlalu sensitif terhadap gaya bercanda orang lama. Opsi C (1) membiarkan karena dianggap candaan biasa.',
    options: [
      { key: 'A', text: 'Memindahkan lokasi penempatan meja kerja mahasiswi magang tersebut ke ruangan lain yang berbeda lantai', score: 3 },
      { key: 'B', text: 'Mendengarkan keluhan mahasiswi tersebut dan segera memperingatkan pegawai senior agar menghentikan candaan soal fisik', score: 4 },
      { key: 'C', text: 'Menganggap hal itu wajar dalam pergaulan kantor yang santai selama pegawai senior tidak bermaksud jahat', score: 1 },
      { key: 'D', text: 'Menjelaskan kepada mahasiswi magang bahwa budaya bercanda pegawai senior memang ceplas-ceplos sehingga tidak perlu diambil hati', score: 2 },
      { key: 'E', text: 'Merespons keluhan tersebut secara serius dengan melindungi rasa aman dan kerahasiaan pelapor, melakukan pembinaan tegas kepada pegawai senior bahwa komentar fisik merendahkan melanggar etika kerja profesional, serta menegaskan standar budaya kerja saling menghormati di seluruh unit', score: 5 },
    ],
  },
  {
    orderNumber: 87,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Ketika Anda bertugas di daerah dengan tradisi pemberian bingkisan hasil bumi dari warga desa kepada setiap pejabat tamu sebagai bentuk penghormatan adat, seorang kepala desa memaksa meletakkan sekarung beras organik dan buah-buahan ke bagasi mobil dinas Anda setelah acara penyuluhan selesai, dan menyatakan penolakan akan dianggap menghina adat mereka. Sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi D (5) menyelesaikan dilema antara penghormatan adat dan integritas anti-gratifikasi secara paling bijak: menghargai ketulusan tuan rumah sekaligus mengalihkan bingkisan hasil bumi secara santun untuk dinikmati bersama dalam kenduri desa atau disalurkan bagi lansia setempat sehingga marwah adat terjaga tanpa membawa pulang pemberian terkait jabatan. Opsi E (4) menerima sementara demi menjaga kehormatan tuan rumah lalu melaporkannya ke Unit Pengendalian Gratifikasi (UPG). Opsi A (3) mengembalikan langsung sambil menegur keras kepala desa. Opsi B (2) membawa pulang lalu diam-diam membagikannya di kota. Opsi C (1) menerima begitu saja.',
    options: [
      { key: 'A', text: 'Mengeluarkan kembali karung tersebut dari bagasi dan menegur kepala desa bahwa tindakan itu termasuk percobaan penyuapan pejabat', score: 3 },
      { key: 'B', text: 'Membawa pulang hasil bumi tersebut agar kepala desa senang lalu membagikannya secara diam-diam kepada tetangga di kota', score: 2 },
      { key: 'C', text: 'Menerima hasil bumi tersebut sebagai rezeki perjalanan dinas karena merupakan produk lokal bernilai tidak seberapa', score: 1 },
      { key: 'D', text: 'Menyampaikan rasa hormat dan terima kasih yang tulus atas kemurahan hati warga, lalu dengan bahasa yang sangat santun mengajak agar hasil bumi tersebut dinikmati bersama dalam kenduri warga atau disalurkan bagi lansia kurang mampu di desa tersebut sehingga adat penghormatan tetap terjaga tanpa melanggar aturan integritas ASN', score: 5 },
      { key: 'E', text: 'Menerima sementara demi menjaga perasaan adat setempat namun segera melaporkannya kepada Unit Pengendalian Gratifikasi instansi setibanya di kantor', score: 4 },
    ],
  },

  // ==========================================
  // TEKNOLOGI INFORMASI & KOMUNIKASI (Soal 88 - 95)
  // ==========================================
  {
    orderNumber: 88,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Pada Senin pagi pukul 08.15 WIB, sejumlah pegawai di unit Anda mengeluh tidak dapat membuka berkas kerja di server bersama karena ekstensi seluruh file mendadak berubah dan muncul pesan permintaan tebusan (*ransomware*) di salah satu komputer administrasi. Sebagai penanggung jawab TI unit kerja, tindakan tanggap darurat pertama yang paling tepat Anda lakukan adalah...',
    explanation:
      'Aspek TIK: Opsi B (5) mengikuti protokol respons insiden siber (*incident response*): segera mengisolasi komputer terinfeksi dan memutus koneksi jaringan/server terdampak agar enkripsi tidak menyebar ke perangkat lain, melapor ke CSIRT/tim keamanan siber pusat, menjaga bukti forensik tanpa mematikan paksa sistem yang dibutuhkan investigasi, dan menyiapkan pemulihan dari cadangan (*backup*) luring yang bersih. Opsi D (4) segera mencabut kabel jaringan komputer yang terinfeksi lalu melapor ke pusat data kementerian. Opsi A (3) mencoba mengunduh aplikasi dekripsi gratis dari internet untuk memulihkan file. Opsi E (2) memerintahkan seluruh pegawai me-restart komputer masing-masing. Opsi C (1) menghubungi alamat peretas untuk menawar tebusan.',
    options: [
      { key: 'A', text: 'Segera mencari dan mengunduh perangkat lunak dekripsi gratis di internet untuk mencoba membuka kembali file yang terkunci', score: 3 },
      { key: 'B', text: 'Segera mengisolasi komputer terdampak dan memutus akses jaringan server bersama agar infeksi tidak meluas, menginstruksikan pegawai berhenti membuka file jaringan, melapor ke tim keamanan siber resmi (CSIRT/BSSN) tanpa menghapus jejak forensik, dan menyiapkan pemulihan dari backup terisolasi yang aman', score: 5 },
      { key: 'C', text: 'Mengontak alamat surel peretas yang tertera pada layar untuk menegosiasikan pembayaran tebusan agar layanan kantor cepat pulih', score: 1 },
      { key: 'D', text: 'Langsung mencabut kabel jaringan komputer yang menampilkan pesan tebusan dan menghubungi admin TI pusat', score: 4 },
      { key: 'E', text: 'Meminta seluruh pegawai segera melakukan restart ulang komputer masing-masing supaya sistem kembali normal', score: 2 },
    ],
  },
  {
    orderNumber: 89,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Sebuah lembaga riset swasta meminta instansi Anda membagikan salinan pangkalan data penerima bantuan sosial lengkap beserta NIK, alamat rumah, dan nomor telepon warga untuk keperluan penelitian sosial, dan berjanji akan menjaga kerahasiaannya secara lisan. Sebagai pengelola sistem data dinas, sikap Anda adalah...',
    explanation:
      'Aspek TIK: Opsi A (5) menegakkan UU Pelindungan Data Pribadi (UU PDP): tidak menyerahkan data pribadi mentah tanpa dasar hukum dan perjanjian pemrosesan data resmi; apabila kerja sama penelitian sah disetujui pimpinan, hanya menyediakan data agregat atau teranonimisasi (*anonymized/de-identified*) melalui prosedur permintaan data resmi. Opsi C (4) menolak permintaan tersebut karena NIK dan nomor telepon merupakan data pribadi warga yang dilindungi undang-undang. Opsi E (3) meminta mereka mengajukan surat permohonan resmi ke kepala dinas terlebih dahulu. Opsi D (2) membagikan alamat dan nomor telepon saja tanpa NIK. Opsi B (1) memberikan data mentah setelah mereka menandatangani kuitansi serah terima.',
    options: [
      { key: 'A', text: 'Menolak pemberian data pribadi mentah secara tegas namun santun sesuai UU Pelindungan Data Pribadi, menjelaskan mekanisme permohonan data penelitian resmi, serta hanya dapat menyediakan data statistik agregat atau data teranonimisasi apabila disetujui secara hukum oleh pimpinan berwenang', score: 5 },
      { key: 'B', text: 'Memberikan salinan tabel data lengkap tersebut setelah pihak peneliti menandatangani surat pernyataan tidak akan menyebarluaskannya', score: 1 },
      { key: 'C', text: 'Menolak permintaan tersebut karena seluruh data penerima bantuan mengandung informasi pribadi sensitif yang dilarang dibagikan ke pihak luar', score: 4 },
      { key: 'D', text: 'Membagikan data nama, alamat rumah, dan nomor telepon saja sambil menghapus kolom NIK agar lebih aman', score: 2 },
      { key: 'E', text: 'Meminta lembaga riset tersebut mengirimkan surat resmi kepada kepala dinas lalu mengikuti apa pun disposisi pimpinan', score: 3 },
    ],
  },
  {
    orderNumber: 90,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat rapat koordinasi nasional, seorang narasumber menampilkan data grafik beresolusi rendah yang mengklaim keberhasilan drastis sebuah aplikasi layanan baru di daerah lain. Beberapa rekan di kantor Anda langsung terburu-buru mengusulkan agar instansi Anda membeli aplikasi berlisensi mahal serupa tanpa kajian teknis. Sikap kritis berbasis literasi TIK Anda adalah...',
    explanation:
      'Aspek TIK: Opsi D (5) menerapkan pengambilan keputusan teknologi berbasis kebutuhan nyata dan bukti teknis (*evidence-based IT procurement*): mengapresiasi referensi tersebut namun mengajak tim melakukan uji kelayakan objektif, mengecek kecocokan arsitektur SPBE dan integrasi sistem eksisting, membandingkan total biaya kepemilikan (*TCO*), serta mengutamakan pemanfaatan aplikasi umum berbagi pakai pemerintah jika tersedia. Opsi B (4) mengusulkan studi banding dan uji coba terlebih dahulu sebelum membeli lisensi. Opsi A (3) meminta vendor aplikasi tersebut melakukan presentasi penawaran harga di kantor. Opsi E (2) menolak pembaruan sistem karena sistem lama masih berjalan. Opsi C (1) langsung menyetujui pembelian agar terlihat progresif.',
    options: [
      { key: 'A', text: 'Mengundang vendor pengembang aplikasi tersebut untuk mempresentasikan demonstrasi produk dan rincian biayanya di kantor', score: 3 },
      { key: 'B', text: 'Mengusulkan agar tim melakukan studi banding langsung ke daerah tersebut dan menguji coba sistemnya terlebih dahulu sebelum memutuskan pembelian', score: 4 },
      { key: 'C', text: 'Mendukung pembelian lisensi aplikasi tersebut secepatnya agar instansi Anda segera meraih penghargaan inovasi digital', score: 1 },
      { key: 'D', text: 'Mengapresiasi gagasan tersebut sambil mengajak tim melakukan kajian kebutuhan riil, kesesuaian arsitektur Sistem Pemerintahan Berbasis Elektronik (SPBE), efisiensi biaya jangka panjang, serta mengecek ketersediaan aplikasi berbagi pakai pemerintah sebelum mengambil keputusan pengadaan', score: 5 },
      { key: 'E', text: 'Menolak usulan digitalisasi baru tersebut karena pegawai baru saja terbiasa menggunakan aplikasi versi lama', score: 2 },
    ],
  },
  {
    orderNumber: 91,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda mengetahui bahwa beberapa rekan kerja menggunakan ekstensi peramban (*browser extension*) pihak ketiga tidak resmi dan situs konversi PDF gratis sembarangan di internet untuk mengedit dokumen surat dinas yang berisi data anggaran dan identitas pegawai. Langkah Anda adalah...',
    explanation:
      'Aspek TIK: Opsi C (5) memadukan edukasi keamanan data secara santun dan penyediaan solusi praktis aman: menjelaskan risiko pengunggahan dokumen dinas ke server pihak ketiga tak dikenal, menghentikan praktik tersebut bersama tim, serta menyiapkan alat pengolahan PDF luring (*offline*) atau resmi berlisensi di jaringan kantor. Opsi E (4) mengingatkan rekan kerja agar tidak mengunggah dokumen rahasia kantor ke situs pengubah format PDF daring. Opsi A (3) melaporkan kebiasaan rekan-rekan tersebut kepada tim pengamanan siber kantor. Opsi D (2) Anda sendiri tidak memakainya namun membiarkan rekan lain memakainya. Opsi B (1) ikut memakainya untuk dokumen yang tidak terlalu panjang.',
    options: [
      { key: 'A', text: 'Melaporkan kebiasaan rekan-rekan tersebut kepada unit pengamanan informasi agar akses situs konversi daring langsung diblokir', score: 3 },
      { key: 'B', text: 'Tetap menggunakan situs gratis tersebut sesekali selama dokumennya segera dihapus setelah diunduh kembali', score: 1 },
      { key: 'C', text: 'Mengedukasi rekan kerja secara santun mengenai risiko kebocoran data ketika mengunggah berkas dinas ke layanan daring tak terpercaya, sekaligus berkoordinasi dengan tim TI untuk menyediakan perangkat lunak pengolah PDF luring atau resmi di setiap komputer kerja', score: 5 },
      { key: 'D', text: 'Menghindari pemakaian situs sembarangan pada komputer Anda sendiri tanpa menegur rekan kerja lain supaya tidak dianggap sok tahu', score: 2 },
      { key: 'E', text: 'Mengingatkan rekan kerja di ruangan agar tidak menggunakan situs konversi daring gratisan untuk dokumen yang bersifat rahasia', score: 4 },
    ],
  },
  {
    orderNumber: 92,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Instansi Anda baru saja meluncurkan layanan pengaduan warga melalui chatbot WhatsApp otomatis, tetapi setelah sebulan berjalan warga justru mengeluh karena chatbot hanya memberikan jawaban kaku berulang-ulang dan tidak mampu meneruskan keluhan spesifik ke petugas manusia. Sebagai pengelola kanal digital instansi, perbaikan yang Anda lakukan adalah...',
    explanation:
      'Aspek TIK: Opsi E (5) memahami prinsip desain layanan digital berpusat pada pengguna (*human-centered design*): menganalisis log pertanyaan yang gagal dijawab bot, memperluas basis pengetahuan dengan bahasa alami warga, dan wajib menyediakan jalur eskalasi mulus (*human handoff*) ke petugas layanan manusia untuk kasus kompleks/darurat. Opsi B (4) menambahkan tombol opsi "Hubungi Petugas" di menu chatbot agar warga dapat terhubung ke admin. Opsi A (3) memperbanyak daftar jawaban otomatis di dalam bot saja. Opsi D (2) menonaktifkan chatbot dan kembali ke nomor telepon biasa. Opsi C (1) membiarkan saja karena chatbot memang punya keterbatasan.',
    options: [
      { key: 'A', text: 'Menambahkan lebih banyak daftar kata kunci pertanyaan dan jawaban teks otomatis pada skrip chatbot tersebut', score: 3 },
      { key: 'B', text: 'Menambahkan satu menu pilihan "Bicara dengan Admin" pada tampilan awal chatbot agar warga bisa dialihkan ke petugas', score: 4 },
      { key: 'C', text: 'Memaklumi keterbatasan teknologi otomatis karena fungsi chatbot memang hanya untuk menjawab pertanyaan paling dasar', score: 1 },
      { key: 'D', text: 'Menghapus layanan WhatsApp otomatis sepenuhnya dan mengarahkan warga menelepon kantor pada jam kerja saja', score: 2 },
      { key: 'E', text: 'Mengevaluasi log interaksi yang gagal ditangani bot, menyempurnakan alur percakapan dengan bahasa yang lebih adaptif, dan merancang mekanisme eskalasi otomatis yang mulus (human handoff) ke petugas terlatih beserta batas waktu respons jelas untuk kasus spesifik', score: 5 },
    ],
  },
  {
    orderNumber: 93,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Di media sosial beredar video *deepfake* (rekayasa wajah dan suara berbasis AI) yang sangat meyakinkan seolah-olah Kepala Instansi Anda sedang mengumumkan pembukaan rekrutmen pegawai jalur khusus berbayar. Pesan video tersebut mulai ditanyakan puluhan warga ke nomor layanan informasi kantor. Sebagai petugas humas digital, langkah cepat dan tuntas Anda adalah...',
    explanation:
      'Aspek TIK: Opsi A (5) menjalankan manajemen krisis disinformasi digital yang cepat, faktual, dan lintas kanal: segera berkoordinasi dengan pimpinan memverifikasi hoaks, menerbitkan klarifikasi resmi berlabel "HOAKS / PENIPUAN" di seluruh kanal resmi dengan ciri penanda rekayasa AI agar publik teredukasi, melaporkan akun penyebar ke platform serta aparat siber/Komdigi, dan menyiagakan jawaban cepat di loket maupun medsos. Opsi D (4) segera mengunggah pengumuman bantahan singkat di Instagram resmi instansi dan menjawab pesan warga yang masuk. Opsi C (3) meminta pimpinan membuat video bantahan baru minggu depan. Opsi B (2) memblokir komentar warga yang menanyakan video itu. Opsi E (1) mengabaikan karena masyarakat seharusnya sadar itu penipuan.',
    options: [
      { key: 'A', text: 'Segera mengonfirmasi ke pimpinan, menerbitkan konten klarifikasi resmi anti-hoaks di seluruh kanal media sosial dan situs web instansi disertai edukasi cara mengenali penipuan rekrutmen serta ciri manipulasi AI, melaporkan akun pelaku ke platform dan otoritas siber berwenang, serta membekali seluruh petugas layanan dengan skrip jawaban cepat', score: 5 },
      { key: 'B', text: 'Menutup kolom komentar akun resmi instansi sementara waktu agar tautan video palsu tersebut tidak semakin menyebar', score: 2 },
      { key: 'C', text: 'Menunggu rapat pimpinan mingguan untuk merencanakan pembuatan video klarifikasi tandingan yang lebih formal', score: 3 },
      { key: 'D', text: 'Segera memposting pengumuman teks "Hati-hati Penipuan" di media sosial resmi instansi dan menjawab pertanyaan warga satu per satu', score: 4 },
      { key: 'E', text: 'Tidak perlu membuat pengumuman karena pengumuman resmi instansi seharusnya hanya dicari di situs web pemerintah', score: 1 },
    ],
  },
  {
    orderNumber: 94,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat Anda ditugaskan memimpin proyek pengembangan portal data terbuka (*open data*) instansi, tim pengembang menyarankan agar seluruh tabel data langsung dipublikasikan apa adanya agar cepat rilis, sedangkan bagian substansi khawatir data mentah tersebut memicu salah tafsir publik karena belum ada kamus data (*metadata*) maupun penjelasan metodologi. Keputusan Anda adalah...',
    explanation:
      'Aspek TIK: Opsi B (5) menyeimbangkan keterbukaan informasi dengan kualitas dan akuntabilitas data: mewajibkan penyusunan metadata ringkas, definisi indikator, satuan, dan periode pembaruan sebelum publikasi, serta melakukan rilis bertahap mulai dari dataset prioritas yang paling siap agar akurat dan bermakna bagi publik. Opsi E (4) meminta bagian substansi menyiapkan catatan kaki penjelasan singkat di setiap tabel sebelum portal dirilis. Opsi A (3) menunda seluruh peluncuran portal sampai seluruh ratusan dataset sempurna 100%. Opsi D (2) merilis semua data mentah dulu sesuai saran pengembang. Opsi C (1) membatalkan portal data terbuka.',
    options: [
      { key: 'A', text: 'Menunda peluncuran portal tanpa batas waktu hingga seluruh ratusan tabel arsip lama selesai dilengkapi dokumentasi teknis penuh', score: 3 },
      { key: 'B', text: 'Mewajibkan penyertaan metadata, definisi variabel, serta catatan metodologi yang jernih dan bebas data pribadi sensitif, lalu meluncurkan portal secara bertahap dimulai dari kumpulan data prioritas yang paling tervalidasi agar publik memperoleh informasi terbuka sekaligus akurat', score: 5 },
      { key: 'C', text: 'Membatalkan proyek portal data terbuka karena berisiko menimbulkan perdebatan publik atas penafsiran angka', score: 1 },
      { key: 'D', text: 'Mengikuti saran tim pengembang merilis seluruh tabel mentah seketika agar target waktu peluncuran proyek tercapai lebih cepat', score: 2 },
      { key: 'E', text: 'Meminta staf substansi menuliskan keterangan paragraf singkat di bawah tiap tabel data sebelum tombol publikasi diaktifkan', score: 4 },
    ],
  },
  {
    orderNumber: 95,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda sering bekerja secara *mobile* di lapangan menggunakan laptop dinas melalui jaringan Wi-Fi publik di kafe atau bandara untuk mengirimkan laporan cepat ke server kantor. Kebiasaan keamanan digital paling tepat yang wajib Anda terapkan adalah...',
    explanation:
      'Aspek TIK: Opsi D (5) menerapkan praktik *mobile security* terbaik: menghindari Wi-Fi publik terbuka untuk akses sistem sensitif dengan mengutamakan tethering seluler pribadi/modem terenkripsi atau VPN resmi instansi, mengaktifkan autentikasi dua faktor (2FA), mengunci layar otomatis, dan memastikan enkripsi cakram aktif. Opsi A (4) mengaktifkan VPN kantor dan mengunci layar laptop setiap kali meninggalkan meja. Opsi C (3) hanya membuka dokumen tidak penting dan menunda pengiriman laporan saat sudah di kantor. Opsi E (2) menggunakan Wi-Fi publik dengan memakai mode penyamaran (*incognito*) peramban. Opsi B (1) langsung mengakses portal internal lewat Wi-Fi gratis terdekat.',
    options: [
      { key: 'A', text: 'Menghubungkan laptop melalui jaringan VPN resmi instansi sebelum mengakses portal kerja dan selalu mengunci layar saat beranjak', score: 4 },
      { key: 'B', text: 'Langsung mengakses sistem kantor lewat Wi-Fi publik terdekat selama jaringan tidak meminta kata sandi yang rumit', score: 1 },
      { key: 'C', text: 'Menunda pengiriman seluruh laporan lapangan hingga Anda kembali tiba di jaringan kabel kantor meskipun melewati tenggat jam', score: 3 },
      { key: 'D', text: 'Mengutamakan koneksi seluler pribadi (tethering) daripada Wi-Fi publik terbuka, wajib menggunakan VPN resmi instansi saat mengakses sistem internal, mengaktifkan autentikasi multifaktor (MFA), serta menjaga layar terkunci otomatis', score: 5 },
      { key: 'E', text: 'Mengakses sistem internal kantor melalui Wi-Fi publik dengan menggunakan fitur mode penyamaran (incognito) pada peramban', score: 2 },
    ],
  },

  // ==========================================
  // PROFESIONALISME (Soal 96 - 103)
  // ==========================================
  {
    orderNumber: 96,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Atasan langsung Anda meminta Anda menandatangani berita acara serah terima hasil pekerjaan (BAST) pengadaan perangkat lunak senilai ratusan juta rupiah hari ini agar pencairan pembayaran vendor tidak tertunda melampaui batas akhir tahun anggaran. Namun saat Anda memeriksa langsung, dua modul utama yang tercantum dalam kontrak ternyata belum berfungsi dan baru dijanjikan vendor akan diselesaikan bulan depan. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi C (5) menegakkan akuntabilitas hukum dan profesionalisme pengadaan secara mutlak: menolak menandatangani BAST fiktif yang menyatakan pekerjaan selesai 100%, mencatat secara objektif poin kontrak yang belum terpenuhi dalam berita acara pemeriksaan, serta menyarankan mekanisme pembayaran termin sesuai progres riil atau perpanjangan/denda sesuai kontrak sah. Opsi E (4) menolak menandatangani BAST tersebut dan melaporkan kekurangan dua modul kepada atasan. Opsi A (3) meminta vendor membuat surat pernyataan bermeterai janji penyelesaian bulan depan sebelum meneken BAST. Opsi D (2) meminta atasan sendiri yang meneken BAST. Opsi B (1) meneken saja agar anggaran terserap.',
    options: [
      { key: 'A', text: 'Meminta vendor menandatangani surat pernyataan janji penyelesaian bermeterai untuk bulan depan lalu meneken BAST hari ini', score: 3 },
      { key: 'B', text: 'Menandatangani BAST tersebut demi menyelamatkan pencairan anggaran akhir tahun karena vendor sudah berjanji menyelesaikannya', score: 1 },
      { key: 'C', text: 'Menolak menandatangani BAST penyelesaian penuh karena bertentangan dengan fakta kontrak dan berisiko pidana kerugian negara, mendokumentasikan hasil uji fungsi secara objektif, serta menyampaikan kepada atasan opsi penyelesaian berbasis aturan pengadaan (pembayaran sesuai progres sah atau mekanisme pemberian kesempatan dengan denda)', score: 5 },
      { key: 'D', text: 'Menyerahkan berkas BAST tersebut kepada atasan agar beliau sendiri yang menandatangani jika memang sangat mendesak', score: 2 },
      { key: 'E', text: 'Menolak menandatangani BAST dan melaporkan langsung kepada atasan bahwa dua modul utama belum dapat berfungsi', score: 4 },
    ],
  },
  {
    orderNumber: 97,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda menerima penugasan mendadak selama enam bulan di kantor unit pelaksana daerah terpencil yang akses transportasinya sulit, jauh dari keluarga, dan fasilitas kerjanya jauh di bawah standar kantor pusat tempat Anda biasa bertugas. Sikap profesional Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi B (5) mencerminkan kesiapan pengabdian ASN (*siap ditempatkan di seluruh wilayah NKRI*) disertai sikap proaktif adaptif: mempersiapkan transisi keluarga dengan matang, memetakan kondisi sumber daya lokal, memaksimalkan kinerja dengan sarana yang ada sambil berinovasi membangun kapasitas unit daerah. Opsi D (4) menerima penugasan dengan ikhlas, mengatur komunikasi keluarga, dan bekerja sebaik mungkin di lokasi baru. Opsi A (3) menerima tugas tersebut sambil berharap bisa segera kembali ke pusat tepat setelah enam bulan berakhir. Opsi E (2) mengajukan penundaan keberangkatan beberapa minggu. Opsi C (1) melobi atasan untuk membatalkan mutasi sementara.',
    options: [
      { key: 'A', text: 'Menerima penugasan sementara tersebut sambil menghitung hari agar dapat segera kembali ke fasilitas nyaman kantor pusat', score: 3 },
      { key: 'B', text: 'Menerima penugasan dengan penuh komitmen pengabdian ASN, menata komunikasi dan persiapan keluarga dengan baik, serta segera beradaptasi memaksimalkan potensi sumber daya daerah untuk meningkatkan mutu layanan di unit terpencil tersebut', score: 5 },
      { key: 'C', text: 'Menemui pimpinan untuk memohon peninjauan ulang surat tugas dengan alasan kondisi fasilitas kantor daerah kurang memadai', score: 1 },
      { key: 'D', text: 'Menerima keputusan penugasan dengan ikhlas, pamit kepada keluarga, dan menjalankan seluruh tugas rutin di daerah dengan baik', score: 4 },
      { key: 'E', text: 'Meminta penundaan waktu keberangkatan selama satu bulan sambil mencari rekan lain yang bersedia bertukar lokasi penugasan', score: 2 },
    ],
  },
  {
    orderNumber: 98,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Selama tiga bulan terakhir, Anda dan tim menyusun sistem pengarsipan baru yang sangat Anda banggakan. Namun dalam uji coba lapangan, dua pegawai pelaksana memberikan masukan bahwa fitur unggulan yang Anda rancang justru memperlambat input harian mereka hingga 40%, sementara batas pelaporan proyek tinggal dua minggu lagi. Respons profesional Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi A (5) menempatkan efektivitas pengguna di atas ego pribadi (*humble ownership*): segera meninjau langsung proses input pelaksana di lapangan, memverifikasi hambatan teknisnya, dan merampingkan alur fitur secara cepat sebelum rilis agar sistem benar-benar mempercepat kinerja organisasi. Opsi C (4) menerima masukan tersebut dan berdiskusi dengan tim pengembang untuk menyederhanakan langkah input yang lambat. Opsi B (3) meminta pegawai pelaksana berlatih lebih sering karena merasa lambat hanya di masa adaptasi awal. Opsi D (2) mencatat masukan tersebut untuk revisi tahun depan saja. Opsi E (1) mempertahankan desain awal.',
    options: [
      { key: 'A', text: 'Menanggalkan ego pribadi, turun langsung mengamati alur kerja pelaksana saat menginput data untuk mengidentifikasi titik perlambatan, dan segera menyederhanakan alur fitur bersama tim sebelum batas akhir dua minggu agar sistem benar-benar produktif', score: 5 },
      { key: 'B', text: 'Meminta pegawai pelaksana lebih banyak berlatih karena perlambatan di awal uji coba merupakan hal wajar saat adaptasi fitur baru', score: 3 },
      { key: 'C', text: 'Menerima umpan balik tersebut secara terbuka dan meminta tim teknis memangkas beberapa kolom isian yang dianggap terlalu panjang', score: 4 },
      { key: 'D', text: 'Mencatat keluhan tersebut sebagai bahan evaluasi perbaikan versi kedua tahun depan agar jadwal penyelesaian saat ini tidak terganggu', score: 2 },
      { key: 'E', text: 'Mempertahankan rancangan awal karena fitur unggulan tersebut telah mendapat pujian pimpinan saat paparan konsep', score: 1 },
    ],
  },
  {
    orderNumber: 99,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Saat Anda ditugaskan menjadi ketua tim audit kinerja pada sebuah dinas kabupaten, kepala dinas yang diaudit ternyata merupakan mantan atasan sekaligus mentor yang sangat berjasa membimbing awal karier Anda. Di tengah audit, tim Anda menemukan ketidakpatuhan pengadaan bernilai signifikan di bawah kendalinya, dan beliau menghubungi Anda secara pribadi meminta kelonggaran agar temuan cukup diselesaikan secara lisan tanpa dicantumkan di laporan resmi. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi D (5) menjaga integritas profesi dan independensi auditor di atas hubungan pribadi: menghormati jasa mentor secara personal namun menolak tegas permintaan penghapusan temuan, segera mendeklarasikan potensi benturan kepentingan bila dinilai mengganggu independensi (atau tetap menjaga objektivitas bukti dengan supervisi penjenjangan), serta memastikan seluruh temuan tercatat sesuai standar audit disertai rekomendasi perbaikan yang adil. Opsi B (4) menolak permintaan tersebut secara hormat dan tetap mencantumkan temuan dalam laporan audit. Opsi E (3) menyerahkan penulisan bagian temuan tersebut kepada anggota tim lain tanpa melapor potensi benturan kepentingan. Opsi A (2) memberi waktu dua minggu menyelesaikan diam-diam sebelum laporan diketik. Opsi C (1) memenuhi permintaan mentor demi balas budi.',
    options: [
      { key: 'A', text: 'Memberinya kelonggaran waktu dua minggu untuk memperbaiki berkas secara diam-diam asalkan sebelum laporan resmi dicetak', score: 2 },
      { key: 'B', text: 'Menolak permohonan tersebut secara sopan namun tegas dan tetap menuliskan temuan pengadaan tersebut dalam laporan resmi audit', score: 4 },
      { key: 'C', text: 'Menyelesaikan temuan tersebut secara lisan di luar laporan sebagai bentuk penghormatan atas jasa besar beliau pada awal karier Anda', score: 1 },
      { key: 'D', text: 'Menjaga batas tegas antara rasa hormat pribadi dan independensi profesi dengan menolak santun permintaan penghapusan temuan, mendeklarasikan potensi konflik kepentingan kepada pimpinan tim audit sesuai standar etika auditor, dan memastikan temuan faktual tercatat objektif beserta rekomendasi perbaikan resmi', score: 5 },
      { key: 'E', text: 'Meminta anggota tim audit lain yang menangani berkas pengadaan tersebut supaya Anda tidak berhadapan langsung dengannya', score: 3 },
    ],
  },
  {
    orderNumber: 100,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda menghadapi situasi kerja di mana dua atasan dari unit berbeda (atasan struktural Anda dan ketua gugus tugas lintas bidang yang memimpin proyek khusus Anda) memberikan dua instruksi prioritas yang saling bertentangan untuk diselesaikan pada hari yang sama. Langkah profesional Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi E (5) menyelesaikan konflik komando secara proaktif, transparan, dan berorientasi solusi: memetakan urgensi serta dampak kedua tugas, segera berkomunikasi terbuka dengan kedua pimpinan (atau memfasilitasi sinkronisasi singkat antara keduanya) untuk menyepakati urutan prioritas dan dukungan kerja agar tidak ada pihak yang dirugikan sepihak. Opsi C (4) mendahulukan instruksi atasan struktural langsung sambil memberi tahu ketua gugus tugas mengenai keterlambatan tugas proyek. Opsi A (3) mengerjakan keduanya setengah-setengah agar keduanya melihat usaha Anda. Opsi B (2) memilih tugas yang paling mudah selesai. Opsi D (1) menunda keduanya hingga kedua atasan berdamai sendiri.',
    options: [
      { key: 'A', text: 'Mencoba mengerjakan kedua instruksi secara bersamaan meskipun berisiko kedua hasilnya selesai kurang optimal', score: 3 },
      { key: 'B', text: 'Memilih mengerjakan tugas yang paling cepat selesai dan paling ringan tekanannya terlebih dahulu', score: 2 },
      { key: 'C', text: 'Memprioritaskan instruksi atasan struktural langsung lalu menginformasikan kepada ketua gugus tugas mengenai penyesuaian waktu tugas proyek', score: 4 },
      { key: 'D', text: 'Menghentikan pengerjaan kedua tugas sementara waktu hingga kedua atasan tersebut menyepakati satu perintah tunggal', score: 1 },
      { key: 'E', text: 'Memetakan tenggat waktu serta dampak masing-masing instruksi secara objektif, lalu proaktif menghubungi dan menyinkronkan kedua pimpinan secara santun untuk menyepakati urutan prioritas yang paling mendukung kepentingan organisasi', score: 5 },
    ],
  },
  {
    orderNumber: 101,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Seorang rekan kerja yang memiliki kinerja biasa-biasa saja mendapat promosi jabatan lebih cepat karena kedekatan personal dengan pejabat berwenang, sedangkan Anda yang selama ini sering diandalkan menangani tugas-tugas tersulit justru belum dipromosikan. Sikap profesional Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi B (5) menjaga kematangan emosi dan etos kerja unggul: tidak membiarkan kekecewaan menurunkan kualitas layanan kepada masyarakat, tetap bekerja profesional penuh integritas, melakukan refleksi objektif pengembangan portofolio kompetensi, serta menyampaikan aspirasi pengembangan karier melalui jalur evaluasi kinerja resmi yang konstruktif. Opsi D (4) tetap menjaga profesionalisme kerja seperti biasa sambil fokus meningkatkan sertifikasi kompetensi Anda. Opsi A (3) bekerja sesuai standar minimal uraian tugas saja tanpa berinisiatif lebih. Opsi E (2) mengeluhkan ketidakadilan itu kepada rekan-rekan lain saat istirahat. Opsi C (1) menurunkan kualitas kerja sebagai bentuk protes diam.',
    options: [
      { key: 'A', text: 'Tetap masuk kerja tepat waktu namun mulai membatasi diri mengerjakan tugas sesuai uraian jabatan standar tanpa mengambil beban tambahan', score: 3 },
      { key: 'B', text: 'Mengelola kekecewaan secara dewasa, tetap menjaga standar kinerja serta integritas pelayanan terbaik bagi publik, terus mengasah kompetensi terukur, dan berdiskusi secara konstruktif dengan atasan mengenai peta pengembangan karier serta target kinerja ke depan', score: 5 },
      { key: 'C', text: 'Mengurangi kecepatan dan ketelitian kerja sebagai sinyal ketidakpuasan kepada pimpinan atas keputusan promosi tersebut', score: 1 },
      { key: 'D', text: 'Berusaha ikhlas menerima keputusan pimpinan dan tetap bekerja optimal sambil mengikuti pelatihan pengembangan diri', score: 4 },
      { key: 'E', text: 'Sering menyindir ketidakadilan sistem penilaian promosi tersebut dalam obrolan santai bersama rekan sekantor', score: 2 },
    ],
  },
  {
    orderNumber: 102,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Menjelang peluncuran kebijakan baru di sektor perizinan usaha, Anda sebagai penyusun naskah teknis menyadari bahwa masih ada satu celah aturan tumpang tindih dengan peraturan kementerian lain yang berpotensi membingungkan petugas lapangan di daerah, namun pimpinan proyek berharap naskah segera disahkan hari ini agar target triwulan tercapai. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi A (5) mendahulukan kualitas kebijakan dan kepastian hukum di atas sekadar mengejar jadwal seremonial: segera mengkomunikasikan temuan celah tumpang tindih tersebut beserta usulan redaksional harmonisasi konkret kepada pimpinan hari itu juga agar aturan yang terbit sah, jelas, dan siap pakai tanpa memicu maladministrasi di daerah. Opsi C (4) melaporkan potensi tumpang tindih tersebut kepada pimpinan proyek sebelum dokumen ditandatangani. Opsi D (3) tetap menyetujui pengesahan hari ini sambil berniat mengusulkan revisi edaran teknis bulan depan. Opsi B (2) membiarkan petugas daerah menafsirkan sendiri di lapangan. Opsi E (1) diam saja agar target triwulan tim aman.',
    options: [
      { key: 'A', text: 'Segera menyampaikan temuan celah tumpang tindih regulasi tersebut kepada pimpinan proyek dengan membawa alternatif rumusan harmonisasi yang siap pakai hari itu juga agar kebijakan yang disahkan memiliki kepastian hukum dan tidak menyulitkan pelaksana di daerah', score: 5 },
      { key: 'B', text: 'Tetap mengesahkan naskah hari ini dan menyerahkan penafsiran teknisnya kepada kebijakan kepala dinas di masing-masing daerah', score: 2 },
      { key: 'C', text: 'Melaporkan adanya potensi benturan aturan antar-kementerian tersebut kepada pimpinan sebelum naskah ditandatangani', score: 4 },
      { key: 'D', text: 'Membiarkan naskah disahkan tepat waktu demi target triwulan lalu mencatatnya untuk direvisi pada perubahan peraturan tahun depan', score: 3 },
      { key: 'E', text: 'Memilih diam agar seluruh tim tidak perlu bekerja lembur melakukan penyelarasan ulang naskah dengan kementerian lain', score: 1 },
    ],
  },
  {
    orderNumber: 103,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda terbiasa menggunakan perangkat kerja dengan cara konvensional yang selama ini selalu menghasilkan nol kesalahan. Kini pimpinan mewajibkan transisi penuh ke sistem evaluasi kinerja berbasis aplikasi baru yang menuntut pembaruan progres setiap hari dan di awal penerapannya sempat memunculkan beberapa galat teknis (*bug*). Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi D (5) memadukan keterbukaan terhadap perubahan sistem (*change agility*) dengan ketelitian kerja: aktif mempelajari alur aplikasi baru, mencatat bukti galat teknis secara terstruktur untuk dilaporkan ke tim pengembang, serta menjaga cadangan catatan kerja sementara selama masa transisi agar produktivitas dan akurasi tetap nol kesalahan. Opsi B (4) tetap menggunakan aplikasi baru sesuai arahan pimpinan dan langsung melapor bila menemukan galat. Opsi E (3) mengerjakan di sistem lama dulu lalu menyalinnya ke aplikasi baru setiap sore. Opsi A (2) meminta pengecualian memakai cara lama hingga aplikasi stabil sempurna. Opsi C (1) menolak memakai aplikasi baru sampai tidak ada galat sama sekali.',
    options: [
      { key: 'A', text: 'Mengajukan permohonan izin kepada atasan untuk tetap menggunakan cara konvensional hingga aplikasi baru terbukti bebas kendala', score: 2 },
      { key: 'B', text: 'Mengikuti kewajiban penggunaan aplikasi baru dengan sungguh-sungguh dan segera melapor ke tim TI apabila menemui kendala teknis', score: 4 },
      { key: 'C', text: 'Menunda pengisian di aplikasi baru dan tetap mengumpulkan laporan konvensional karena berisiko merusak catatan kinerja', score: 1 },
      { key: 'D', text: 'Beradaptasi proaktif mempelajari aplikasi baru, mendokumentasikan setiap galat teknis secara rinci sebagai umpan balik perbaikan bagi tim pengembang, sambil menjaga cadangan verifikasi data sementara selama masa transisi agar akurasi kerja tetap terjaga', score: 5 },
      { key: 'E', text: 'Mengisi catatan kerja di sistem konvensional terlebih dahulu lalu menyalin ulang hasilnya ke aplikasi baru pada akhir pekan', score: 3 },
    ],
  },

  // ==========================================
  // ANTI RADIKALISME (Soal 104 - 110)
  // ==========================================
  {
    orderNumber: 104,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Sebuah kelompok diskusi kepegawaian informal di luar jam kerja yang awalnya membahas kegiatan sosial mulai disusupi narasi terselubung dari pembicara tamu bahwa "ASN yang sejati harus tunduk pada aturan kelompok kami terlebih dahulu sebelum menaati aturan pemerintah yang dianggap buatan manusia sekuler." Sejumlah pegawai muda tampak mulai terpengaruh oleh argumen moral tersebut. Sikap Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi C (5) mengambil sikap tegas dan cerdas menghadapi infiltrasi radikalisme terselubung: menolak doktrin loyalitas ganda yang membenturkan moral/agama dengan konstitusi negara, berdialog konstruktif meluruskan pemahaman pegawai muda mengenai keselarasan nilai luhur agama dengan Pancasila dan sumpah ASN, serta melaporkan indikasi penyusupan paham anti-konstitusi tersebut melalui jalur pengawasan resmi/pembina kepegawaian. Opsi A (4) keluar dari kelompok tersebut dan mengingatkan pegawai muda agar mewaspadai ajaran yang mempertentangkan negara dengan agama. Opsi D (3) berhenti menghadiri pertemuan kelompok itu tanpa berkomentar. Opsi B (2) tetap hadir untuk mendengarkan sisi positif sosialnya saja. Opsi E (1) menganggap pembicara hanya menyampaikan tafsir moral pribadi.',
    options: [
      { key: 'A', text: 'Mengundurkan diri dari forum diskusi tersebut dan menasihati pegawai muda agar tidak mengikuti ajaran yang menentang ketaatan pada konstitusi', score: 4 },
      { key: 'B', text: 'Tetap mengikuti kegiatan sosial kelompok tersebut sambil mengabaikan bagian ceramah yang menyinggung aturan pemerintah', score: 2 },
      { key: 'C', text: 'Menolak tegas narasi pembenturan ajaran moral dengan konstitusi negara, aktif berdialog dengan pegawai muda untuk meneguhkan keselarasan nilai keagamaan moderat dengan Pancasila dan sumpah setia ASN, serta melaporkan indikasi infiltrasi paham anti-NKRI tersebut kepada pembina kepegawaian dan aparat pengawas berwenang', score: 5 },
      { key: 'D', text: 'Berhenti menghadiri pertemuan kelompok tersebut secara diam-diam tanpa membahas alasannya dengan siapa pun', score: 3 },
      { key: 'E', text: 'Memaklumi pernyataan pembicara tersebut sebagai pendapat moral pribadi selama belum mengajak melakukan kekerasan fisik', score: 1 },
    ],
  },
  {
    orderNumber: 105,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Anda bertugas memverifikasi berkas pengajuan izin pendirian lembaga pendidikan nonformal masyarakat. Secara administratif seluruh syarat dokumen lengkap, tetapi hasil penelusuran rekam jejak resmi menunjukkan pengurus intinya pernah berafiliasi aktif dengan organisasi terlarang yang menentang dasar negara Pancasila dan masih mempromosikan kurikulum intoleransi di kanal publik mereka. Langkah profesional dan kebangsaan Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi E (5) menggabungkan ketegasan menjaga ketahanan ideologi negara dengan kehati-hatian prosedur hukum tata usaha negara: mendokumentasikan bukti objektif rekam jejak terverifikasi, tidak langsung meluluskan izin secara otomatis, berkoordinasi dengan tim pengawas lintas instansi (Kesbangpol/Densus/BNPT/Kementerian pembina) untuk klarifikasi dan asesmen ideologi resmi sebagai dasar keputusan hukum yang akuntabel. Opsi B (4) menahan berkas permohonan dan melaporkan temuan tersebut kepada pimpinan dinas. Opsi D (3) meluluskan izin terlebih dahulu sambil memberi syarat surat pernyataan setia Pancasila. Opsi C (2) menolak secara lisan di loket tanpa berita acara. Opsi A (1) meluluskan karena syarat kertas sudah lengkap.',
    options: [
      { key: 'A', text: 'Tetap menerbitkan izin operasionalnya karena seluruh dokumen administratif yang disyaratkan peraturan perizinan telah lengkap', score: 1 },
      { key: 'B', text: 'Menahan proses penerbitan izin dan langsung menyerahkan temuan rekam jejak digital pengurus lembaga tersebut kepada pimpinan', score: 4 },
      { key: 'C', text: 'Menolak berkas secara langsung di meja layanan tanpa membuat berita acara pemeriksaan agar proses cepat selesai', score: 2 },
      { key: 'D', text: 'Meluluskan izin sementara asalkan pengurus yayasan bersedia menandatangani surat pernyataan bermeterai setia kepada NKRI', score: 3 },
      { key: 'E', text: 'Menangguhkan penerbitan izin secara prosedural, mendokumentasikan seluruh bukti objektif rekam jejak yang terverifikasi, dan berkoordinasi resmi dengan pimpinan serta instansi terkait (Kesbangpol/aparat pengawas pembina) untuk verifikasi substantif guna memastikan lembaga pendidikan bebas dari ideologi terlarang dan intoleransi', score: 5 },
    ],
  },
  {
    orderNumber: 106,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Di media sosial, seorang warga mengunggah kritik sangat keras terhadap kinerja pemerintah, lalu di kolom komentar muncul akun-akun lain yang membelokkan kritik tersebut menjadi ajakan melakukan perusakan fasilitas umum dan penolakan pajak massal sebagai "perlawanan suci". Anda yang aktif sebagai ASN pembina komunitas pemuda di wilayah tersebut sebaiknya bersikap...',
    explanation:
      'Aspek Anti Radikalisme: Opsi A (5) membedakan secara jernih antara kritik demokratis yang sah dengan hasutan anarkis/radikalisme: menghargai hak warga menyampaikan kritik pelayanan secara konstruktif, meluruskan serta menolak tegas ajakan anarkis perusakan fasilitas publik, memfasilitasi kanal aspirasi resmi yang damai bagi pemuda, dan melaporkan akun penghasut kekerasan ke saluran penindakan konten ilegal. Opsi D (4) mengingatkan anggota komunitas pemuda agar tidak terpancing ajakan perusakan fasilitas umum dan menyalurkan kritik lewat jalur resmi. Opsi B (3) diam saja dan tidak ikut berkomentar di media sosial. Opsi C (2) memblokir warga yang pertama kali mengkritik pemerintah. Opsi E (1) memaklumi kemarahan massa sebagai ekspresi kritik.',
    options: [
      { key: 'A', text: 'Membedakan secara jernih antara kritik layanan publik yang sah dan hasutan anarkis: merespons aspirasi perbaikan secara konstruktif lewat jalur resmi, menolak tegas serta mengedukasi komunitas pemuda tentang bahaya provokasi perusakan fasilitas publik, dan melaporkan akun penyebar ajakan kekerasan ke kanal pengaduan siber resmi', score: 5 },
      { key: 'B', text: 'Tidak menanggapi unggahan maupun komentar apa pun di media sosial demi menjaga posisi netral sebagai pegawai negeri', score: 3 },
      { key: 'C', text: 'Menuduh warga pembuat unggahan kritik awal sebagai provokator radikal dan meminta akunnya segera diblokir', score: 2 },
      { key: 'D', text: 'Mengingatkan para pemuda binaan di grup komunitas agar tidak terprovokasi ajakan anarkis merusak fasilitas umum', score: 4 },
      { key: 'E', text: 'Memaklumi ajakan boikot dan perusakan tersebut sebagai bentuk luapan kekecewaan wajar masyarakat terhadap birokrasi', score: 1 },
    ],
  },
  {
    orderNumber: 107,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Ketika Anda menjadi panitia penerimaan peserta didik atau beasiswa daerah, salah satu kandidat yang memiliki nilai akademik sangat tinggi diketahui menyisipkan kutipan manifesto kelompok ekstremis anti-kebinekaan secara halus dalam esai motivasinya dengan membingkainya sebagai "semangat pembaruan radikal demi keadilan". Langkah Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi B (5) cermat mendeteksi radikalisme terselubung (*dog-whistle*) meski dibungkus retorika intelektual: menelaah rujukan teks dan makna esai secara mendalam bersama tim penilai/ahli wawasan kebangsaan, menggali klarifikasi dalam wawancara terstruktur bila perlu atau menggugurkan berdasarkan kriteria integritas kebangsaan sesuai pedoman seleksi yang objektif dan transparan. Opsi E (4) menandai esai tersebut dan mengusulkan kepada ketua panitia agar kandidat tidak diluluskan karena mengandung paham ekstremis. Opsi C (3) menganggap kata "radikal" hanya berarti berpikir mendalam sampai ke akar dalam esai akademik. Opsi A (2) tetap meluluskan karena nilai akademiknya paling tinggi. Opsi D (1) mengubah sendiri kalimat esainya agar kandidat tetap lolos.',
    options: [
      { key: 'A', text: 'Tetap meluluskannya karena seleksi beasiswa daerah seharusnya mengutamakan kecerdasan akademik di atas isi opini esai', score: 2 },
      { key: 'B', text: 'Menelaah sumber rujukan dan konteks kutipan tersebut secara cermat, membawanya ke rapat panel tim penilai bersama penguji kebangsaan untuk verifikasi mendalam, dan memastikan kriteria kesetiaan pada Pancasila serta nilai anti-ekstremisme ditegakkan secara objektif dalam keputusan kelulusan', score: 5 },
      { key: 'C', text: 'Memaklumi penggunaan kata tersebut karena istilah radikal sering dipakai dalam esai ilmiah untuk bermakna berpikir kritis mendalam', score: 3 },
      { key: 'D', text: 'Meminta kandidat tersebut merevisi paragraf esainya secara diam-diam agar tidak dipermasalahkan anggota panitia lainnya', score: 1 },
      { key: 'E', text: 'Menandai paragraf mencurigakan tersebut dan merekomendasikan dalam rapat tim agar kandidat digugurkan dari seleksi', score: 4 },
    ],
  },
  {
    orderNumber: 108,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Di lingkungan tempat tinggal Anda, seorang mantan narapidana kasus terorisme yang telah menyelesaikan pembinaan deradikalisasi resmi dan berikrar setia kepada NKRI baru saja kembali bermukim bersama keluarganya. Sebagian warga menuntut pengusiran keluarga tersebut dari kampung karena rasa takut dan stigma, yang justru berpotensi membuatnya terisolasi kembali. Sebagai ASN dan warga setempat, sikap Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi D (5) mendukung keberhasilan reintegrasi sosial berbasis kewaspadaan terukur dan kemanusiaan: mengedukasi warga agar tidak mengucilkan keluarga tersebut secara sepihak yang justru berisiko memicu residivisme, berkoordinasi dengan BNPT/Densus/Babinsa/RT dalam pemantauan pendampingan resmi, serta membuka ruang penerimaan sosial wajar yang konstruktif. Opsi A (4) mengajak pengurus RT berkoordinasi dengan aparat keamanan dan petugas pembina deradikalisasi agar warga tenang. Opsi E (3) tidak ikut menandatangani petisi pengusiran dan menyapa seperlunya. Opsi B (2) menyarankan keluarga tersebut tinggal di tempat lain sementara waktu. Opsi C (1) ikut mendukung pengusiran demi ketenangan kampung.',
    options: [
      { key: 'A', text: 'Menyarankan Ketua RT mengundang aparat kewilayahan dan petugas pembina deradikalisasi untuk menjelaskan status hukumnya kepada warga', score: 4 },
      { key: 'B', text: 'Mengusulkan agar yang bersangkutan dipindahkan sementara ke rumah susun luar wilayah sampai warga benar-benar siap', score: 2 },
      { key: 'C', text: 'Mendukung tuntutan warga mengusir keluarga tersebut demi mencegah potensi bahaya di lingkungan perumahan', score: 1 },
      { key: 'D', text: 'Menolak tindakan pengusiran main hakim sendiri, bersinergi dengan pengurus RT, tokoh masyarakat, dan aparat pembina deradikalisasi resmi untuk mengedukasi warga mengenai proses reintegrasi yang diawasi, serta mendorong penerimaan sosial yang manusiawi namun tetap waspada agar tidak terjerumus kembali', score: 5 },
      { key: 'E', text: 'Memilih bersikap pasif tidak menandatangani tuntutan pengusiran namun juga membatasi komunikasi dengan keluarga tersebut', score: 3 },
    ],
  },
  {
    orderNumber: 109,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Seorang rekan kerja di bidang kepegawaian menyarankan agar dalam kegiatan pembinaan mental pegawai rutin bulanan, narasumber yang diundang adalah penceramah populer yang terkenal sering melontarkan sindiran keras terhadap kelompok keyakinan berbeda dan mengkritik prinsip toleransi sebagai "kelemahan ideologi", dengan alasan gaya ceramahnya menarik perhatian pegawai yang sering mengantuk. Sikap Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi C (5) menjaga ruang pembinaan mental ASN tetap sejuk, moderat, dan merekatkan persatuan: menolak santun pengundangan penceramah intoleran meski populer, menjelaskan risiko perpecahan di lingkungan kerja yang majemuk, serta merekomendasikan narasumber moderat yang komunikatif, inspiratif, dan memperkuat nilai BerAKHLAK serta wawasan kebangsaan. Opsi B (4) menolak usulan tersebut dalam rapat panitia karena dikhawatirkan menyinggung pegawai dari latar belakang lain. Opsi E (3) mengusulkan penceramah lain yang lebih netral tanpa memberi alasan khusus. Opsi A (2) tetap mengundang namun memberi batasan topik tertulis. Opsi D (1) menyetujui demi meramaikan acara.',
    options: [
      { key: 'A', text: 'Tetap mengundang penceramah tersebut namun panitia memberikan daftar topik batasan agar tidak menyinggung kelompok lain', score: 2 },
      { key: 'B', text: 'Menolak usulan tersebut secara sopan dalam rapat karena gaya ceramahnya berpotensi menyinggung keragaman pegawai kantor', score: 4 },
      { key: 'C', text: 'Menolak santun usulan pengundangan figur intoleran tersebut dengan argumen konstruktif bahwa pembinaan ASN harus menumbuhkan moderasi, persatuan, dan penghormatan keberagaman, sekaligus mengusulkan alternatif narasumber berwawasan kebangsaan yang tetap segar, menarik, dan menyejukkan', score: 5 },
      { key: 'D', text: 'Menyetujui usulan rekan tersebut karena acara pembinaan bulanan memang membutuhkan pembicara yang berapi-api dan viral', score: 1 },
      { key: 'E', text: 'Mengajukan beberapa nama pembicara alternatif lain dalam rapat tanpa mengomentari usulan rekan Anda tersebut', score: 3 },
    ],
  },
  {
    orderNumber: 110,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Anda tergabung dalam tim penyusun strategi komunikasi publik penanggulangan ekstremisme di tingkat pemerintah daerah. Data survei menunjukkan bahwa generasi muda justru semakin antipati ketika disuguhi kampanye anti-radikalisme yang bernada menggurui, kaku, dan penuh ancaman hukum. Rekomendasi inovatif dan efektif yang Anda ajukan adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi E (5) merancang strategi kontra-narasi yang relevan dan berdampak bagi generasi muda: pendekatan dialogis partisipatif melalui ekosistem kreatif (kolaborasi kreator muda, olahraga, literasi kritis media digital, ruang aktualisasi bakat, dan keteladanan toleransi nyata) bukan sekadar ceramah satu arah. Opsi B (4) mengganti format seminar menjadi lomba video pendek bertema toleransi dan kebangsaan bagi pelajar. Opsi D (3) memperbanyak unggahan poster kutipan hukum pidana terorisme di akun media sosial pemerintah daerah. Opsi A (2) mewajibkan siswa menghafal materi empat pilar sebagai syarat kelulusan sekolah. Opsi C (1) menghentikan kampanye karena dianggap tidak efektif.',
    options: [
      { key: 'A', text: 'Mewajibkan seluruh sekolah menggelar ujian hafalan materi wawasan kebangsaan setiap akhir semester sebagai syarat kenaikan kelas', score: 2 },
      { key: 'B', text: 'Mengubah format acara menjadi kompetisi konten kreatif dan film pendek bertema toleransi bagi kalangan pelajar dan mahasiswa', score: 4 },
      { key: 'C', text: 'Menghentikan sementara seluruh kampanye anti-radikalisme karena kelompok usia muda sulit menerima pesan dari pemerintah', score: 1 },
      { key: 'D', text: 'Memperbanyak publikasi grafis pasal-pasal sanksi hukum terhadap ujaran kebencian dan terorisme di media sosial resmi daerah', score: 3 },
      { key: 'E', text: 'Menggeser pendekatan dari ceramah satu arah menuju ruang kolaborasi partisipatif kaum muda melalui komunitas hobi, literasi digital kritis melawan hoaks, dialog lintas identitas yang setara, serta dukungan aktualisasi bakat produktif yang membumikan nilai Pancasila secara alami', score: 5 },
    ],
  },
];
