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
      'Aspek Pelayanan Publik: Opsi C (5) menangani krisis secara tuntas sekaligus menjamin hak warga: pertolongan medis cepat untuk kelompok rentan, penjelasan transparan mengenai gangguan server, serta penerbitan nomor antrean cadangan agar hak warga tetap aman. Opsi A (4) menolong ibu hamil dan menenangkan warga melalui pengeras suara namun belum memastikan mekanisme jaminan antrean lanjutan. Opsi D (3) menertibkan barisan sambil menunggu sistem pulih. Opsi B (2) menjadwalkan ulang hari berikutnya. Opsi E (1) hanya mengimbau penghentian siaran langsung.',
    options: [
      { key: 'A', text: 'Memberi pertolongan pertama kepada ibu hamil di ruang berpendingin lalu menenangkan warga lewat pengeras suara.', score: 4 },
      { key: 'B', text: 'Menutup loket sementara dan menjadwalkan pencairan ulang pada hari kerja berikutnya demi ketertiban halaman.', score: 2 },
      { key: 'C', text: 'Menangani medis ibu hamil, menjelaskan kendala server terbuka, dan memberi nomor antrean cadangan.', score: 5 },
      { key: 'D', text: 'Meminta petugas keamanan mengatur barisan pemohon di luar gedung sambil menunggu sistem pusat kembali normal.', score: 3 },
      { key: 'E', text: 'Mengimbau warga menghentikan siaran langsung agar proses pelayanan dan privasi pemohon lain tidak terganggu.', score: 1 },
    ],
  },
  {
    orderNumber: 67,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang pemohon datang mengadukan bahwa permohonan izin lingkungannya ditolak tiga kali berturut-turut tanpa alasan teknis yang jelas melalui sistem daring, sehingga ia mengalami kerugian operasional usaha. Saat Anda periksa, ternyata penolakan itu disebabkan oleh tafsir aturan internal baru yang belum pernah disosialisasikan ke publik oleh tim verifikator teknis. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi E (5) menyelesaikan masalah pemohon sekaligus membenahi akar masalah sistemik dengan menjembatani klarifikasi langsung bersama verifikator teknis dan memperbarui panduan syarat di portal publik. Opsi B (4) membantu merincikan poin syarat tambahan namun belum membenahi ketiadaan panduan terbuka. Opsi D (3) mengarahkan pemohon bersurat resmi. Opsi A (2) meminta mengulang pengajuan baru. Opsi C (1) membela hasil penolakan sistem.',
    options: [
      { key: 'A', text: 'Meminta pemohon mengunggah ulang pengajuan baru mengikuti daftar persyaratan internal terbaru yang berlaku.', score: 2 },
      { key: 'B', text: 'Memeriksa berkas bersama pemohon dan merincikan satu per satu poin tambahan yang diminta tim verifikator.', score: 4 },
      { key: 'C', text: 'Menyampaikan bahwa keputusan penolakan sudah sesuai hasil telaah sistem teknis yang menjadi kewenangan tim.', score: 1 },
      { key: 'D', text: 'Mengarahkan pemohon menyampaikan surat permohonan klarifikasi tertulis agar ditindaklanjuti pimpinan unit.', score: 3 },
      { key: 'E', text: 'Menjembatani klarifikasi dengan verifikator teknis dan memperbarui panduan syarat di portal.', score: 5 },
    ],
  },
  {
    orderNumber: 68,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Instansi Anda baru meluncurkan inovasi layanan pengantaran dokumen kependudukan gratis ke rumah warga sakit dan penyandang disabilitas berat. Namun setelah sebulan berjalan, muncul oknum kurir mitra yang diam-diam meminta "uang bensin sukarela" dari penerima layanan dengan alasan jarak tempuh jauh. Sebagai penanggung jawab program layanan, tindakan Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi A (5) melindungi hak warga tanpa pungutan secara tuntas dan preventif: memverifikasi temuan, menindak mitra sesuai klausul kontrak, serta mencantumkan keterangan resmi bebas biaya pada pesan konfirmasi warga. Opsi D (4) menegur koordinator mitra agar pengantaran bersih dari pungutan. Opsi C (3) mengalihkan pengambilan ke kelurahan. Opsi B (2) sekadar mengingatkan etika tanpa menindak pungutan sukarela. Opsi E (1) mengevaluasi penghentian program.',
    options: [
      { key: 'A', text: 'Memverifikasi temuan, menindak mitra sesuai kontrak, dan mencantumkan info bebas biaya di pesan warga.', score: 5 },
      { key: 'B', text: 'Mengingatkan mitra secara umum agar tetap menjaga etika tanpa mempermasalahkan tanda terima kasih sukarela warga.', score: 2 },
      { key: 'C', text: 'Mengalihkan pengambilan dokumen ke kantor kelurahan terdekat untuk sementara guna menghindari gesekan di lapangan.', score: 3 },
      { key: 'D', text: 'Memanggil koordinator mitra kurir untuk memberi teguran tegas agar pengantaran kembali bersih dari pungutan apa pun.', score: 4 },
      { key: 'E', text: 'Mengevaluasi penghentian sementara layanan antar rumah sampai mekanisme pengawasan anggaran operasional memadai.', score: 1 },
    ],
  },
  {
    orderNumber: 69,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang perwakilan perusahaan besar mendatangi kantor pelayanan Anda dan menawarkan hibah perangkat tablet serta pendingin ruangan mewah khusus untuk ruang loket unit Anda dengan syarat perusahaan tersebut mendapat jalur meja konsultasi khusus setiap hari Jumat tanpa antre. Sikap Anda sebagai kepala unit pelayanan adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi D (5) menolak keistimewaan antrean secara tegas demi keadilan layanan publik sekaligus tetap mengarahkan perusahaan memakai kanal konsultasi resmi yang terbuka setara bagi semua pelaku usaha. Opsi B (4) menolak hibah bersyarat dengan santun. Opsi C (3) menerima hibah tanpa memberi jalur khusus. Opsi E (2) mengonsultasikan skema CSR ke pimpinan. Opsi A (1) mempertimbangkan demi kenyamanan ruang tunggu.',
    options: [
      { key: 'A', text: 'Mempertimbangkan kerja sama fasilitas ruang tunggu tersebut karena turut meningkatkan kenyamanan pemohon lainnya.', score: 1 },
      { key: 'B', text: 'Menolak hibah bersyarat itu secara santun karena berpotensi melanggar prinsip kesetaraan antrean layanan publik.', score: 4 },
      { key: 'C', text: 'Menerima hibah perangkat sebagai inventaris resmi kantor namun tetap mewajibkan perusahaan mengambil antrean umum.', score: 3 },
      { key: 'D', text: 'Menolak keistimewaan antrean secara tegas dan mengarahkan perusahaan memakai jadwal konsultasi terbuka bagi semua.', score: 5 },
      { key: 'E', text: 'Mengonsultasikan tawaran tersebut kepada pimpinan apakah dapat dicatat melalui skema tanggung jawab sosial resmi.', score: 2 },
    ],
  },
  {
    orderNumber: 70,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Anda mendapati bahwa tingkat pengaduan masyarakat di wilayah pinggiran hampir nol dalam laporan tahunan, sehingga pimpinan sempat menganggap layanan publik di wilayah tersebut sudah sempurna. Padahal saat Anda turun langsung ke lapangan, warga sebenarnya banyak mengalami kendala tetapi tidak tahu cara melapor karena tidak paham kanal pengaduan daring dan takut dipersulit jika mengadu. Tindakan Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi B (5) mengatasi ilusi nol pengaduan dengan menyampaikan fakta objektif ke pimpinan serta membuka kanal aduan luring yang mudah diakses dan menjamin kerahasiaan pelapor. Opsi E (4) melaporkan kondisi lapangan dan mengusulkan sosialisasi aplikasi ke desa. Opsi A (3) membagikan kuesioner cetak saat kunjungan. Opsi C (2) tetap memakai angka sistem dengan catatan kaki. Opsi D (1) menyimpulkan sosialisasi sudah memadai.',
    options: [
      { key: 'A', text: 'Membagikan kuesioner cetak langsung kepada warga yang ditemui saat kunjungan agar masukan tetap terdokumentasi.', score: 3 },
      { key: 'B', text: 'Melaporkan kesenjangan akses aduan ke pimpinan dan membuka kanal luring sederhana yang menjamin kerahasiaan warga.', score: 5 },
      { key: 'C', text: 'Mencatat angka pengaduan sesuai data sistem resmi sambil memberi catatan tambahan mengenai kondisi literasi warga.', score: 2 },
      { key: 'D', text: 'Menyimpulkan bahwa sosialisasi kanal pengaduan daring sudah memadai karena tidak ada laporan kendala yang masuk.', score: 1 },
      { key: 'E', text: 'Melaporkan temuan lapangan kepada pimpinan dan mengusulkan sosialisasi cara melapor melalui perangkat desa setempat.', score: 4 },
    ],
  },
  {
    orderNumber: 71,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang warga datang dengan membawa surat kuasa dari ibunya yang sedang dirawat intensif di rumah sakit untuk mengurus pencairan klaim santunan sosial. Namun terdapat satu perbedaan huruf antara ejaan nama ibu di KTP elektronik dan di buku tabungan bank lama, sehingga aturan sistem menolak pencairan otomatis. Warga tersebut sudah panik karena membutuhkan dana untuk biaya perawatan hari ini juga. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi C (5) memadukan empati cepat dengan akuntabilitas hukum: memverifikasi data melalui basis data Dukcapil dan memproses berita acara verifikasi sah sesuai SOP darurat agar santunan cair tepat waktu. Opsi A (4) menjelaskan surat keterangan beda nama dari kelurahan yang harus dilengkapi pemohon. Opsi D (3) menyarankan perbaikan ke bank terlebih dahulu. Opsi B (2) menahan pencairan sampai ejaan identik. Opsi E (1) menyelaraskan ejaan secara manual tanpa berita acara.',
    options: [
      { key: 'A', text: 'Menjelaskan kendala sistem dengan empati dan merincikan surat keterangan beda nama yang perlu segera dilampirkan.', score: 4 },
      { key: 'B', text: 'Menahan pencairan dana sementara waktu karena aturan sistem tidak mengizinkan perbedaan ejaan identitas penerima.', score: 2 },
      { key: 'C', text: 'Memverifikasi data kependudukan lewat basis data Dukcapil dan memproses berita acara sah sesuai SOP darurat.', score: 5 },
      { key: 'D', text: 'Menyarankan keluarga meminta pembaruan ejaan buku tabungan ke bank penerbit terlebih dahulu agar data selaras.', score: 3 },
      { key: 'E', text: 'Meminta petugas loket menyelaraskan ejaan di formulir aplikasi sementara demi mempercepat bantuan biaya rumah sakit.', score: 1 },
    ],
  },
  {
    orderNumber: 72,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Dalam sebuah lokakarya perbaikan layanan publik, Anda melihat bahwa rata-rata waktu penyelesaian berkas di instansi Anda secara statistik sudah memenuhi standar 3 hari kerja. Namun keluhan terbesar masyarakat ternyata datang dari ketidakpastian status berkas selama 3 hari tersebut karena pemohon tidak tahu apakah berkasnya sedang diverifikasi, kurang lengkap, atau menunggu tanda tangan. Solusi layanan paling tepat yang Anda gagas adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi E (5) menyelesaikan akar masalah ketidakpastian secara sistemik melalui pelacakan status berkas mandiri berbasis kode resi dan notifikasi otomatis pada setiap tahapan. Opsi B (4) menugaskan petugas informasi untuk menjawab pertanyaan telepon warga. Opsi A (3) mempercepat target kerja menjadi dua hari. Opsi D (2) mengarahkan warga datang di hari ketiga sore. Opsi C (1) mempertahankan alur lama karena sudah memenuhi SLA.',
    options: [
      { key: 'A', text: 'Mengajak tim bekerja lebih cepat agar rata-rata waktu penyelesaian berkas terpangkas menjadi dua hari kerja saja.', score: 3 },
      { key: 'B', text: 'Menunjuk satu petugas informasi khusus yang siap melayani pengecekan status berkas saat pemohon menghubungi kantor.', score: 4 },
      { key: 'C', text: 'Mempertahankan alur kerja berjalan karena capaian waktu penyelesaian secara statistik telah memenuhi standar layanan.', score: 1 },
      { key: 'D', text: 'Menginformasikan kepada pemohon agar menghubungi kembali loket pengambilan pada sore hari ketiga sesuai jadwal.', score: 2 },
      { key: 'E', text: 'Merancang pelacakan status berkas mandiri berbasis kode resi dan notifikasi otomatis pada setiap tahapan verifikasi.', score: 5 },
    ],
  },
  {
    orderNumber: 73,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang pembuat konten media sosial mendatangi loket pelayanan publik sambil merekam video secara diam-diam dan sengaja memancing petugas berdebat dengan pertanyaan provokatif mengenai lamanya pengurusan izin. Kebetulan Anda yang sedang bertugas melayani orang tersebut. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi D (5) menjaga ketenangan, akuntabilitas pelayanan sesuai SOP hingga tuntas, serta tetap melindungi privasi data pribadi warga lain di sekitar loket agar tidak ikut terekam. Opsi A (4) tetap ramah melayani sesuai prosedur hingga selesai. Opsi B (3) meminta perekaman dihentikan sementara demi ketertiban. Opsi C (2) mengalihkan ke rekan senior. Opsi E (1) mengandalkan syarat izin tertulis dokumentasi.',
    options: [
      { key: 'A', text: 'Tetap bersikap ramah, menjawab pertanyaan sesuai prosedur resmi, dan memproses berkas pemohon hingga selesai.', score: 4 },
      { key: 'B', text: 'Meminta pemohon menghentikan perekaman sementara terlebih dahulu demi ketertiban ruang layanan sebelum diproses.', score: 3 },
      { key: 'C', text: 'Mempersilakan rekan senior atau kepala seksi melayani langsung agar penjelasan kebijakan terdengar lebih otoritatif.', score: 2 },
      { key: 'D', text: 'Tetap tenang melayani sesuai SOP hingga tuntas sambil santun menjaga agar data pemohon lain tidak ikut terekam.', score: 5 },
      { key: 'E', text: 'Mengingatkan bahwa pengambilan gambar di area pelayanan wajib mengantongi surat izin dokumentasi dari pimpinan.', score: 1 },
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
      'Aspek Jejaring Kerja: Opsi C (5) menjaga kolaborasi lintas sektor tetap berjalan sekaligus mencari solusi operasional cepat: berdialog dengan koordinator dinas mitra, menata ulang jadwal lintas tim, dan melibatkan kader lokal agar 8 desa tetap terlayani. Opsi A (4) melapor ke pimpinan instansi untuk negosiasi antarpimpinan. Opsi E (3) mengurangi frekuensi kunjungan desa. Opsi B (2) mengirim nota evaluasi. Opsi D (1) menangguhkan jadwal penyuluhan.',
    options: [
      { key: 'A', text: 'Melaporkan kekurangan personel tersebut kepada pimpinan instansi Anda untuk dibahas di tingkat pimpinan dinas.', score: 4 },
      { key: 'B', text: 'Mengirimkan nota dinas evaluasi kepada dinas mitra mengenai dampak penarikan personel terhadap target bersama.', score: 2 },
      { key: 'C', text: 'Berdialog dengan koordinator dinas mitra untuk menyusun jadwal ulang lintas tim serta melibatkan kader desa setempat.', score: 5 },
      { key: 'D', text: 'Menangguhkan sementara jadwal penyuluhan di delapan desa hingga komposisi tim gabungan kembali lengkap seperti awal.', score: 1 },
      { key: 'E', text: 'Menyesuaikan frekuensi kunjungan penyuluhan di delapan desa mengikuti kapasitas personel internal yang masih tersedia.', score: 3 },
    ],
  },
  {
    orderNumber: 75,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda ditugaskan berkoordinasi dengan perwakilan asosiasi pedagang pasar tradisional, organisasi pengelola lingkungan, dan tim tata kota untuk merelokasi ratusan pedagang ke pasar penampungan sementara selama renovasi pasar induk. Pada rapat perdana, suasana langsung memanas karena pedagang menolak lokasi penampungan sementara yang dinilai sepi pembeli, sementara tim tata kota bersikeras tidak ada lahan lain. Peran Anda untuk membangun kesepahaman adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi A (5) memfasilitasi dialog setara antarpihak untuk menemukan solusi menang-menang berupa penataan akses angkutan umum dan jaminan tertulis penempatan kembali pedagang. Opsi D (4) mencatat keberatan untuk dikaji ulang bersama tim tata kota dan perhubungan. Opsi B (3) melakukan pemungutan suara antarinstansi. Opsi E (2) menunda relokasi hingga disetujui tertulis. Opsi C (1) menegaskan proyek sudah dilelang.',
    options: [
      { key: 'A', text: 'Memfasilitasi dialog setara antara pedagang dan instansi terkait untuk merumuskan rute angkutan serta jaminan lapak.', score: 5 },
      { key: 'B', text: 'Mengusulkan pengambilan suara di antara perwakilan lembaga pemerintah agar jadwal proyek tetap berjalan sesuai target.', score: 3 },
      { key: 'C', text: 'Menegaskan bahwa tahapan lelang sudah berjalan sehingga seluruh pihak diharapkan menyesuaikan dengan lokasi tersedia.', score: 1 },
      { key: 'D', text: 'Mencatat seluruh keberatan asosiasi pedagang secara rinci untuk dikaji ulang bersama tim tata kota dan perhubungan.', score: 4 },
      { key: 'E', text: 'Menyarankan penundaan jadwal relokasi sementara sampai seluruh perwakilan asosiasi menyampaikan persetujuan tertulis.', score: 2 },
    ],
  },
  {
    orderNumber: 76,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Seorang kolega yang baru bergabung dari instansi lain memiliki etos kerja tinggi, namun gaya penyampaian kritik dalam rapat tim sering terasa sangat tajam dan mempermalukan anggota lain yang berbuat keliru, sehingga perlahan tim menjadi enggan berpendapat dan saling menjauh. Sebagai rekan sejawatnya yang dipercaya di tim, langkah Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi D (5) menjaga kekompakan tim sekaligus menghargai kontribusi kolega dengan berdiskusi empat mata: mengapresiasi ketajaman idenya lalu memberi umpan balik objektif agar gaya penyampaian menjaga psikologis tim. Opsi B (4) menyarankan penggunaan pilihan kata yang lebih halus seusai rapat. Opsi C (3) menengahi di tengah rapat. Opsi A (2) memaklumi selama bermanfaat secara teknis. Opsi E (1) mengusulkan penyesuaian kelompok rapat ke pimpinan.',
    options: [
      { key: 'A', text: 'Menganggap ketajaman kritiknya sebagai hal wajar selama seluruh catatan teknisnya bermanfaat bagi mutu pekerjaan.', score: 2 },
      { key: 'B', text: 'Menemuinya seusai rapat dan menyarankan penggunaan pilihan kata yang lebih halus saat mengoreksi rekan lain.', score: 4 },
      { key: 'C', text: 'Menengahi jalannya diskusi di ruang rapat setiap kali nada penyampaian kritik mulai terdengar menyudutkan tim.', score: 3 },
      { key: 'D', text: 'Berdiskusi empat mata menghargai idenya sekaligus memberi masukan agar koreksi menjaga kenyamanan tim.', score: 5 },
      { key: 'E', text: 'Menyampaikan kepada pimpinan unit agar pembagian kelompok rapat disesuaikan demi menjaga kenyamanan suasana kerja.', score: 1 },
    ],
  },
  {
    orderNumber: 77,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda diminta memimpin tim lintas unit yang seluruh anggotanya bekerja secara jarak jauh (*remote/hybrid*) dari lima kantor cabang berbeda di zona waktu yang berbeda. Pada dua minggu pertama, koordinasi terasa lambat, banyak tugas tumpang tindih, dan beberapa anggota merasa terisolasi. Strategi kepemimpinan jejaring yang Anda terapkan adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi E (5) menjawab masalah koordinasi sekaligus rasa terisolasi tim jarak jauh melalui jam irisan sinkronisasi lintas zona, papan tugas transparan berbatas peran jelas, serta sapaan personal berkala. Opsi B (4) menjadwalkan rapat rutin dan membuat papan tugas bersama. Opsi C (3) mewajibkan laporan harian lewat surel. Opsi A (2) menggelar rapat video harian berdurasi panjang. Opsi D (1) mengambil alih bagian inti di pusat.',
    options: [
      { key: 'A', text: 'Menjadwalkan sesi rapat video harian berdurasi panjang agar seluruh cabang dapat memantau perkembangan secara serempak.', score: 2 },
      { key: 'B', text: 'Menetapkan jadwal rapat daring rutin dan menyediakan papan tugas bersama agar pembagian kerja tim terlihat jelas.', score: 4 },
      { key: 'C', text: 'Mewajibkan setiap perwakilan cabang mengirimkan ringkasan progres tertulis via surel setiap akhir jam kerja harian.', score: 3 },
      { key: 'D', text: 'Mengambil alih penyusunan bagian inti laporan di pusat dan hanya meminta data mentah dari cabang menjelang tenggat.', score: 1 },
      { key: 'E', text: 'Menyepakati jam irisan sinkronisasi, papan tugas transparan berbatas peran jelas, serta sapaan berkala bagi tim cabang.', score: 5 },
    ],
  },
  {
    orderNumber: 78,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Dalam sebuah proyek penelitian bersama antara instansi Anda dan lembaga swadaya masyarakat (LSM) lingkungan, salah satu anggota LSM membocorkan temuan awal yang masih mentah dan belum diverifikasi ke media lokal disertai komentar yang menyudutkan dinas Anda, sehingga menimbulkan kegaduhan. Sebagai penghubung proyek dari pihak instansi, sikap Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi B (5) merespons krisis kemitraan dengan tenang, berbasis bukti faktual yang berimbang, serta berdialog langsung dengan koordinator LSM untuk menegakkan protokol rilis data agar kerja sama riset tetap sehat. Opsi D (4) meminta klarifikasi koordinator LSM dan melapor ke pimpinan. Opsi A (3) membatasi akses dokumen sementara. Opsi C (2) menerbitkan bantahan sepihak di media. Opsi E (1) diam tanpa menanggapi polemik.',
    options: [
      { key: 'A', text: 'Membatasi sementara akses dokumen proyek bagi anggota LSM tersebut sampai klarifikasi pemberitaan resmi disepakati.', score: 3 },
      { key: 'B', text: 'Menyiapkan klarifikasi faktual berimbang dan berdialog dengan koordinator LSM untuk menegakkan protokol rilis data.', score: 5 },
      { key: 'C', text: 'Menerbitkan siaran pers terpisah dari instansi guna membantah kesimpulan awal yang dinilai belum teruji secara ilmiah.', score: 2 },
      { key: 'D', text: 'Menghubungi koordinator LSM untuk meminta klarifikasi pembocoran data mentah dan melaporkannya kepada pimpinan dinas.', score: 4 },
      { key: 'E', text: 'Memilih tidak memperpanjang polemik di media agar perhatian publik tidak teralihkan dari fokus penyelesaian riset.', score: 1 },
    ],
  },
  {
    orderNumber: 79,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda mengetahui bahwa tim dari bidang lain di instansi yang sama sedang kesulitan menuntaskan aplikasi pelaporan karena kekurangan tenaga analisis uji coba, sementara tim Anda kebetulan sudah menyelesaikan target triwulan dua hari lebih cepat. Namun pimpinan bidang Anda pernah berpesan agar fokus menjaga pencapaian internal bidang sendiri. Langkah Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi C (5) memadukan loyalitas struktural kepada pimpinan bidang dengan semangat kolaborasi lintas unit demi kinerja organisasi secara utuh. Opsi A (4) meminta izin membantu secara pribadi setelah tugas unit beres. Opsi E (3) memberi masukan seperlunya saat ditanya. Opsi D (2) memakai sisa waktu meninjau ulang arsip internal. Opsi B (1) hanya fokus pada capaian unit sendiri.',
    options: [
      { key: 'A', text: 'Meminta izin atasan untuk membantu menguji aplikasi bidang sebelah setelah seluruh dokumen unit Anda rampung.', score: 4 },
      { key: 'B', text: 'Tetap memfokuskan tim pada penguatan arsip internal bidang sendiri agar capaian evaluasi unit tidak terganggu.', score: 1 },
      { key: 'C', text: 'Melapor ke atasan bahwa target unit tuntas dan menawarkan bantuan bagi bidang sebelah demi instansi.', score: 5 },
      { key: 'D', text: 'Menggunakan dua hari tersisa untuk meninjau ulang ketelitian laporan internal mengikuti arahan awal pimpinan bidang.', score: 2 },
      { key: 'E', text: 'Memberikan masukan teknis seperlunya apabila ada rekan dari bidang sebelah yang datang berkonsultasi ke ruangan Anda.', score: 3 },
    ],
  },
  {
    orderNumber: 80,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Seorang mitra kerja dari perusahaan teknologi yang pernah membantu proyek digitalisasi kantor Anda mengundang Anda makan malam pribadi dan menawarkan beasiswa kursus sertifikasi mahal di luar negeri dengan kuota khusus dari perusahaan mereka, padahal dua bulan lagi instansi Anda akan membuka tender pemeliharaan sistem yang akan diikuti oleh perusahaan tersebut. Sikap Anda untuk menjaga jejaring kerja yang sehat dan berintegritas adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi A (5) menolak kedua tawaran secara santun demi objektivitas tender sekaligus tetap menjaga komunikasi kemitraan profesional dalam koridor tata kelola yang adil. Opsi D (4) menolak dengan alasan aturan pengendalian gratifikasi. Opsi B (3) menghadiri makan malam saja tanpa menerima beasiswa. Opsi E (2) menerima kursus lalu mundur dari panitia tender. Opsi C (1) mempertimbangkan tawaran karena diberikan sebelum masa tender.',
    options: [
      { key: 'A', text: 'Menolak undangan dan beasiswa secara santun demi objektivitas tender sambil menjaga kemitraan kerja.', score: 5 },
      { key: 'B', text: 'Tetap menghadiri makan malam untuk menjaga hubungan baik antarmitra namun menolak dengan halus tawaran beasiswanya.', score: 3 },
      { key: 'C', text: 'Mempertimbangkan tawaran beasiswa tersebut karena diberikan di luar masa tender resmi untuk pengembangan kompetensi.', score: 1 },
      { key: 'D', text: 'Menolak kedua tawaran tersebut secara sopan dengan alasan kepatuhan pada aturan pengendalian gratifikasi di instansi.', score: 4 },
      { key: 'E', text: 'Menerima peluang kursus peningkatan kapasitas tersebut lalu berencana mengajukan pengunduran diri dari panitia tender.', score: 2 },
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
      'Aspek Sosial Budaya: Opsi D (5) menyentuh akar kecemburuan ekonomi sekaligus membangun rekonsiliasi sosial melalui dialog tokoh kedua kelompok, penataan akses ekonomi yang adil, serta pembentukan kelompok usaha kolaboratif. Opsi B (4) menyelenggarakan festival bersama untuk mencairkan suasana. Opsi E (3) memisahkan zona pelatihan agar tidak bergesekan. Opsi A (2) mengandalkan patroli pengamanan. Opsi C (1) memprioritaskan satu kelompok saja.',
    options: [
      { key: 'A', text: 'Berkoordinasi dengan aparat kewilayahan untuk meningkatkan patroli pengamanan di titik perbatasan kedua permukiman.', score: 2 },
      { key: 'B', text: 'Mengadakan festival seni dan olahraga daerah bersama guna mencairkan ketegangan antara warga asli dan pendatang.', score: 4 },
      { key: 'C', text: 'Memprioritaskan penyaluran bantuan tahap awal kepada kelompok yang paling terdampak agar gejolak sosial cepat reda.', score: 1 },
      { key: 'D', text: 'Memfasilitasi dialog tokoh kedua pihak untuk menata akses ekonomi yang adil serta membentuk kelompok usaha kolaboratif.', score: 5 },
      { key: 'E', text: 'Membagi lokasi pelatihan dan wilayah kerja proyek secara terpisah untuk meminimalkan potensi gesekan langsung warga.', score: 3 },
    ],
  },
  {
    orderNumber: 82,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Di kantor Anda, seorang pegawai baru penyandang disabilitas penglihatan (*low vision*) sering kesulitan mengakses dokumen pengumuman internal yang biasanya dicetak kecil atau dikirim dalam format gambar hasil pindaian (*scan*) tanpa teks terbaca pembaca layar. Sementara beberapa rekan menganggap hal itu merepotkan jika format harus diubah. Sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi E (5) menggabungkan bantuan langsung dengan perubahan budaya kerja inklusif melalui standar dokumen teks yang ramah pembaca layar bagi seluruh komunikasi internal. Opsi B (4) membantu membacakan atau menyalin teks secara sukarela. Opsi A (3) mengusulkan penunjukan satu pendamping khusus ke bagian kepegawaian. Opsi C (2) menyarankan aplikasi pembesar layar pribadi. Opsi D (1) mempertahankan format gambar pindaian.',
    options: [
      { key: 'A', text: 'Mengusulkan kepada bagian kepegawaian agar menunjuk satu pendamping khusus guna membacakan surat dinas baginya.', score: 3 },
      { key: 'B', text: 'Secara sukarela membantu menyalin teks atau membacakan setiap pengumuman penting yang baru diterbitkan oleh kantor.', score: 4 },
      { key: 'C', text: 'Menyarankan rekan tersebut memasang aplikasi pembesar tampilan pribadi agar tetap mandiri membaca dokumen kantor.', score: 2 },
      { key: 'D', text: 'Tetap mengikuti format pindaian gambar yang berlaku karena dinilai paling cepat menjaga keaslian tanda tangan surat.', score: 1 },
      { key: 'E', text: 'Membantunya langsung serta menginisiasi standar dokumen teks ramah pembaca layar di kantor.', score: 5 },
    ],
  },
  {
    orderNumber: 83,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Dalam pelaksanaan program kesehatan ibu dan anak di daerah pedalaman, sebagian masyarakat masih lebih mempercayai dukun beranak tradisional dan ragu memeriksakan kehamilan ke bidan puskesmas karena menganggap prosedur medis bertentangan dengan pantangan adat leluhur. Pendekatan sosial budaya yang paling efektif adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi B (5) menerapkan kemitraan kultural dengan merangkul tokoh adat dan dukun sebagai mitra pendamping sosial-budaya agar pemeriksaan kehamilan dan persalinan medis tetap ditangani bidan secara aman. Opsi D (4) mengintensifkan penyuluhan risiko persalinan bersama kader kesehatan. Opsi C (3) mengaitkan syarat pemeriksaan puskesmas dengan bantuan sosial desa. Opsi A (2) mendorong larangan bersalin nonmedis lewat peraturan desa. Opsi E (1) menunggu kondisi darurat.',
    options: [
      { key: 'A', text: 'Mendorong pemerintah desa menerbitkan aturan kewajiban bersalin di fasilitas kesehatan demi menekan angka risiko medis.', score: 2 },
      { key: 'B', text: 'Merangkul tokoh adat dan dukun sebagai mitra pendamping kultural agar pemeriksaan serta persalinan tetap ditangani bidan.', score: 5 },
      { key: 'C', text: 'Menjadikan bukti pemeriksaan kehamilan di puskesmas sebagai salah satu syarat pelengkap penyaluran bantuan sosial desa.', score: 3 },
      { key: 'D', text: 'Menyelenggarakan penyuluhan rutin bersama kader kesehatan desa tentang keselamatan persalinan medis bagi para ibu hamil.', score: 4 },
      { key: 'E', text: 'Menghormati pilihan tradisi warga setempat sambil menyiagakan petugas medis hanya ketika muncul kondisi gawat darurat.', score: 1 },
    ],
  },
  {
    orderNumber: 84,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Anda mendapati bahwa pada pembagian jadwal libur dan tugas jaga (piket) hari besar keagamaan di kantor, pegawai dari kelompok minoritas tertentu ternyata sudah dua tahun berturut-turut selalu mendapat giliran piket tepat pada hari raya keagamaannya karena penjadwalan dilakukan dengan pemungutan suara mayoritas di grup unit. Sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi C (5) memperbaiki ketidakadilan struktural dengan mengusulkan sistem rotasi berkeadilan yang menghormati hari besar agama masing-masing pegawai secara setara. Opsi A (4) menawarkan diri secara sukarela bertukar jadwal piket pada hari raya rekan tersebut. Opsi E (3) memberi catatan pribadi kepada penyusun jadwal untuk tahun depan. Opsi B (2) mengikuti hasil pemungutan suara mayoritas. Opsi D (1) tidak berkomentar karena sudah menjadi kesepakatan rutin.',
    options: [
      { key: 'A', text: 'Menawarkan diri secara sukarela bertukar jadwal piket untuk menggantikan rekan tersebut saat hari besar keagamaannya.', score: 4 },
      { key: 'B', text: 'Mengikuti ketetapan jadwal hasil pemungutan suara tim karena mekanisme terbanyak dinilai paling objektif disepakati.', score: 2 },
      { key: 'C', text: 'Mengusulkan sistem rotasi adil yang membebaskan piket saat hari raya agama masing-masing pegawai.', score: 5 },
      { key: 'D', text: 'Menjaga sikap netral tanpa berkomentar karena mekanisme penentuan jadwal sudah menjadi kesepakatan rutin unit kerja.', score: 1 },
      { key: 'E', text: 'Menyampaikan catatan pribadi kepada koordinator jadwal agar mempertimbangkan giliran rekan tersebut pada tahun depan.', score: 3 },
    ],
  },
  {
    orderNumber: 85,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Saat rapat pembahasan penamaan jalan baru dan monumen kota, dua kelompok komunitas sejarah setempat berdebat keras karena masing-masing menuntut tokoh dari golongan/etnisnya yang diabadikan, hingga muncul aksi saling boikot dalam forum konsultasi publik. Sebagai pejabat perencana tata kota yang memimpin forum tersebut, sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi A (5) membangun kesepakatan inklusif melalui dialog setara bersama budayawan netral guna menyusun kriteria historis objektif dan penamaan yang merepresentasikan keragaman elemen kota. Opsi D (4) menunda keputusan dan menyerahkan kajian kepada tim sejarawan independen. Opsi C (3) mengganti menjadi nama flora atau angka. Opsi B (2) memilih berdasarkan dukungan tertulis terbanyak. Opsi E (1) memakai nama administratif awal.',
    options: [
      { key: 'A', text: 'Membuka ruang dialog setara bersama budayawan netral untuk menyepakati kriteria objektif dan penamaan yang representatif.', score: 5 },
      { key: 'B', text: 'Menentukan pilihan nama tokoh berdasarkan dukungan aspirasi tertulis terbanyak yang masuk dari warga kota setempat.', score: 2 },
      { key: 'C', text: 'Mengganti usulan penamaan tokoh menjadi nama flora khas daerah atau urutan angka guna menghindari perdebatan antarkelompok.', score: 3 },
      { key: 'D', text: 'Menunda penetapan nama dalam forum tersebut dan menyerahkan kajian historisnya kepada tim sejarawan independen daerah.', score: 4 },
      { key: 'E', text: 'Menggunakan usulan nama administratif yang telah disiapkan pemerintah daerah sejak awal agar proyek tidak tertunda lama.', score: 1 },
    ],
  },
  {
    orderNumber: 86,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Anda menerima keluhan dari seorang mahasiswi magang di kantor Anda bahwa ia merasa tidak nyaman karena salah seorang pegawai senior kerap melontarkan komentar mengenai penampilan fisik dan status lajangnya dengan dalih "candaan akrab antar-keluarga kantor". Sikap Anda sebagai pejabat yang berwenang di unit tersebut adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi E (5) menegakkan lingkungan kerja yang aman, bermartabat, dan bebas dari pelecehan verbal: melindungi kerahasiaan pelapor, membina tegas pegawai senior terkait etika, serta menegaskan standar perilaku saling menghormati di unit kerja. Opsi B (4) mendengarkan keluhan dan memperingatkan pegawai senior. Opsi A (3) memindahkan meja kerja mahasiswi magang. Opsi D (2) menjelaskan karakter bercanda senior sambil memantau. Opsi C (1) mengimbau kedua pihak menjaga keakraban.',
    options: [
      { key: 'A', text: 'Menyesuaikan penempatan meja kerja mahasiswi magang tersebut ke ruang subbagian lain yang lebih kondusif bagi dirinya.', score: 3 },
      { key: 'B', text: 'Mendengarkan keluhan mahasiswi dengan empati dan mengingatkan pegawai senior agar menghentikan candaan soal fisik.', score: 4 },
      { key: 'C', text: 'Menyampaikan kepada kedua pihak agar saling menjaga keakraban kerja selama tidak ada niat buruk di balik perkataan.', score: 1 },
      { key: 'D', text: 'Menjelaskan kepada mahasiswi magang mengenai karakter pergaulan pegawai senior sambil memantau situasinya lebih lanjut.', score: 2 },
      { key: 'E', text: 'Melindungi kerahasiaan pelapor, membina tegas pegawai senior terkait etika, dan menegaskan standar ruang kerja bermartabat.', score: 5 },
    ],
  },
  {
    orderNumber: 87,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Ketika Anda bertugas di daerah dengan tradisi pemberian bingkisan hasil bumi dari warga desa kepada setiap pejabat tamu sebagai bentuk penghormatan adat, seorang kepala desa memaksa meletakkan sekarung beras organik dan buah-buahan ke bagasi mobil dinas Anda setelah acara penyuluhan selesai, dan menyatakan penolakan akan dianggap menghina adat mereka. Sikap Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi D (5) menyelesaikan dilema antara penghormatan adat dan integritas ASN secara paling bijaksana: berterima kasih dengan tulus lalu mengajak agar hasil bumi dinikmati bersama dalam kenduri warga desa. Opsi E (4) menerima sementara demi menjaga perasaan adat lalu melaporkannya ke Unit Pengendalian Gratifikasi. Opsi A (3) mengeluarkan langsung dari bagasi sambil menjelaskan larangan. Opsi B (2) membagikan ke petugas kebersihan di kantor. Opsi C (1) menerima sebagai bentuk penghormatan adat.',
    options: [
      { key: 'A', text: 'Mengeluarkan bingkisan dari bagasi dengan sopan sambil menjelaskan aturan larangan penerimaan terkait jabatan ASN.', score: 3 },
      { key: 'B', text: 'Membawa hasil bumi tersebut ke kantor untuk dibagikan merata kepada petugas kebersihan agar tidak membebani diri sendiri.', score: 2 },
      { key: 'C', text: 'Menghargai niat tulus warga desa dengan menerima produk lokal bernilai sederhana itu sebagai bentuk penghormatan adat.', score: 1 },
      { key: 'D', text: 'Berterima kasih tulus lalu mengajak agar hasil bumi dinikmati bersama dalam kenduri warga desa.', score: 5 },
      { key: 'E', text: 'Menerima sementara demi menjaga kehormatan adat tuan rumah lalu segera melaporkannya ke Unit Pengendalian Gratifikasi.', score: 4 },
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
      'Aspek TIK: Opsi B (5) mengikuti prosedur respons insiden siber lengkap: mengisolasi komputer terinfeksi dan jaringan server agar serangan tidak menyebar, melapor ke tim CSIRT tanpa menghapus jejak forensik, serta menyiapkan pemulihan dari cadangan aman. Opsi D (4) memutus jaringan komputer tersebut lalu menghubungi admin TI pusat. Opsi A (3) mencari alat dekripsi resmi. Opsi E (2) meminta pegawai menutup dokumen dan memuat ulang perangkat. Opsi C (1) mendokumentasikan layar sambil menunggu arahan pimpinan.',
    options: [
      { key: 'A', text: 'Mencari informasi jenis ransomware tersebut untuk melihat apakah tersedia alat pemulih resmi dari lembaga keamanan siber.', score: 3 },
      { key: 'B', text: 'Mengisolasi komputer terinfeksi dari jaringan server, melapor ke tim CSIRT tanpa menghapus jejak, dan menyiapkan backup aman.', score: 5 },
      { key: 'C', text: 'Mendokumentasikan pesan tebusan di layar terlebih dahulu sambil menunggu arahan pimpinan mengenai langkah pemulihan data.', score: 1 },
      { key: 'D', text: 'Memutus sambungan jaringan pada komputer yang menampilkan pesan tebusan lalu segera menghubungi admin TI instansi pusat.', score: 4 },
      { key: 'E', text: 'Meminta pegawai menutup seluruh dokumen jaringan dan melakukan muat ulang perangkat sambil menunggu pemeriksaan teknis.', score: 2 },
    ],
  },
  {
    orderNumber: 89,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Sebuah lembaga riset swasta meminta instansi Anda membagikan salinan pangkalan data penerima bantuan sosial lengkap beserta NIK, alamat rumah, dan nomor telepon warga untuk keperluan penelitian sosial, dan berjanji akan menjaga kerahasiaannya secara lisan. Sebagai pengelola sistem data dinas, sikap Anda adalah...',
    explanation:
      'Aspek TIK: Opsi A (5) menegakkan UU Pelindungan Data Pribadi sekaligus tetap mendukung riset melalui jalur legal: menolak pemberian data pribadi mentah dan mengarahkan permohonan resmi guna penyediaan data statistik agregat atau teranonimisasi. Opsi C (4) menolak karena NIK dan nomor telepon merupakan data pribadi dilindungi hukum. Opsi E (3) meminta bersurat resmi ke kepala dinas. Opsi D (2) menghapus kolom NIK saja. Opsi B (1) memberikan data setelah ada perjanjian kerahasiaan.',
    options: [
      { key: 'A', text: 'Menolak pemberian data pribadi mentah sesuai UU PDP dan mengarahkan ke prosedur resmi penyediaan data teranonimisasi.', score: 5 },
      { key: 'B', text: 'Menyiapkan salinan data sesuai kebutuhan riset setelah lembaga tersebut menandatangani surat perjanjian kerahasiaan.', score: 1 },
      { key: 'C', text: 'Menolak permintaan tersebut karena NIK dan nomor telepon warga termasuk data pribadi yang dilindungi undang-undang.', score: 4 },
      { key: 'D', text: 'Membagikan data alamat wilayah dan nomor kontak saja tanpa menyertakan kolom NIK guna meminimalkan risiko kebocoran.', score: 2 },
      { key: 'E', text: 'Meminta lembaga riset mengajukan surat permohonan resmi kepada kepala dinas lalu menunggu disposisi kebijakan pimpinan.', score: 3 },
    ],
  },
  {
    orderNumber: 90,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat rapat koordinasi nasional, seorang narasumber menampilkan data grafik beresolusi rendah yang mengklaim keberhasilan drastis sebuah aplikasi layanan baru di daerah lain. Beberapa rekan di kantor Anda langsung terburu-buru mengusulkan agar instansi Anda membeli aplikasi berlisensi mahal serupa tanpa kajian teknis. Sikap kritis berbasis literasi TIK Anda adalah...',
    explanation:
      'Aspek TIK: Opsi D (5) menerapkan pengambilan keputusan TI berbasis bukti dan tata kelola SPBE: menguji kecocokan arsitektur, efisiensi biaya jangka panjang, serta mengecek ketersediaan aplikasi umum berbagi pakai pemerintah sebelum pengadaan. Opsi B (4) mengusulkan studi banding dan uji coba terbatas terlebih dahulu. Opsi A (3) mengundang vendor paparan produk. Opsi E (2) mengoptimalkan sistem lama karena adaptasi pegawai. Opsi C (1) mendukung pembelian demi target modernisasi.',
    options: [
      { key: 'A', text: 'Mengundang penyedia aplikasi tersebut melakukan paparan demonstrasi produk dan estimasi pembiayaan di hadapan tim kerja.', score: 3 },
      { key: 'B', text: 'Mengusulkan studi banding teknis ke daerah percontohan dan uji coba terbatas terlebih dahulu sebelum pengadaan lisensi.', score: 4 },
      { key: 'C', text: 'Mendukung pengajuan anggaran pembelian lisensi agar unit kerja cepat memenuhi target modernisasi layanan digital daerah.', score: 1 },
      { key: 'D', text: 'Mengajak tim menguji kecocokan arsitektur SPBE, efisiensi biaya, dan opsi aplikasi berbagi pakai sebelum pengadaan.', score: 5 },
      { key: 'E', text: 'Menyarankan optimalisasi aplikasi lama terlebih dahulu mengingat pegawai baru saja beradaptasi dengan alur sistem berjalan.', score: 2 },
    ],
  },
  {
    orderNumber: 91,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda mengetahui bahwa beberapa rekan kerja menggunakan ekstensi peramban (*browser extension*) pihak ketiga tidak resmi dan situs konversi PDF gratis sembarangan di internet untuk mengedit dokumen surat dinas yang berisi data anggaran dan identitas pegawai. Langkah Anda adalah...',
    explanation:
      'Aspek TIK: Opsi C (5) memadukan edukasi keamanan informasi secara santun dengan solusi kerja nyata berupa penyediaan perangkat pengolah PDF luring resmi melalui koordinasi tim TI. Opsi E (4) mengingatkan rekan satu ruangan mengenai dokumen rahasia. Opsi A (3) melaporkan agar akses situs diblokir. Opsi D (2) menghindari pemakaian pribadi tanpa menegur rekan. Opsi B (1) membatasi pemakaian pada dokumen non-rahasia.',
    options: [
      { key: 'A', text: 'Melaporkan temuan tersebut kepada tim pengamanan informasi agar akses situs konversi pihak ketiga diblokir di jaringan.', score: 3 },
      { key: 'B', text: 'Mengimbau penggunaan situs daring seperlunya saja untuk dokumen yang tidak mencantumkan angka anggaran maupun identitas.', score: 1 },
      { key: 'C', text: 'Mengedukasi risiko kebocoran data secara santun dan berkoordinasi dengan tim TI menyediakan pengolah PDF luring resmi.', score: 5 },
      { key: 'D', text: 'Menghindari pemakaian situs tidak resmi pada perangkat kerja pribadi sambil menjaga keharmonisan hubungan dengan rekan unit.', score: 2 },
      { key: 'E', text: 'Mengingatkan rekan satu ruangan agar tidak mengunggah dokumen dinas yang bersifat rahasia ke situs konversi daring gratis.', score: 4 },
    ],
  },
  {
    orderNumber: 92,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Instansi Anda baru saja meluncurkan layanan pengaduan warga melalui chatbot WhatsApp otomatis, tetapi setelah sebulan berjalan warga justru mengeluh karena chatbot hanya memberikan jawaban kaku berulang-ulang dan tidak mampu meneruskan keluhan spesifik ke petugas manusia. Sebagai pengelola kanal digital instansi, perbaikan yang Anda lakukan adalah...',
    explanation:
      'Aspek TIK: Opsi E (5) melakukan pembenahan menyeluruh berorientasi pengguna: mengevaluasi log kegagalan bot, menyempurnakan alur bahasa alami, dan merancang eskalasi mulus (*human handoff*) ke petugas terlatih. Opsi B (4) menambahkan tombol menu penghubung ke petugas layanan. Opsi A (3) menambah daftar kata kunci dan jawaban otomatis. Opsi D (2) menonaktifkan balasan otomatis sementara. Opsi C (1) mengarahkan keluhan khusus ke loket tatap muka.',
    options: [
      { key: 'A', text: 'Memperluas daftar kata kunci pertanyaan beserta variasi jawaban otomatis di dalam basis data skrip percakapan chatbot.', score: 3 },
      { key: 'B', text: 'Menambahkan tombol menu pilihan untuk terhubung langsung dengan petugas layanan pada halaman awal percakapan chatbot.', score: 4 },
      { key: 'C', text: 'Mempertahankan alur chatbot eksisting untuk pertanyaan dasar sembari mengarahkan keluhan khusus ke loket tatap muka.', score: 1 },
      { key: 'D', text: 'Menonaktifkan fitur balasan otomatis sementara waktu dan mengembalikan penanganan aduan melalui panggilan telepon resmi.', score: 2 },
      { key: 'E', text: 'Mengevaluasi log kendala percakapan, memperbaiki alur bahasa alami, dan merancang pengalihan mulus ke petugas terlatih.', score: 5 },
    ],
  },
  {
    orderNumber: 93,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Di media sosial beredar video *deepfake* (rekayasa wajah dan suara berbasis AI) yang sangat meyakinkan seolah-olah Kepala Instansi Anda sedang mengumumkan pembukaan rekrutmen pegawai jalur khusus berbayar. Pesan video tersebut mulai ditanyakan puluhan warga ke nomor layanan informasi kantor. Sebagai petugas humas digital, langkah cepat dan tuntas Anda adalah...',
    explanation:
      'Aspek TIK: Opsi A (5) menjalankan manajemen krisis disinformasi secara cepat dan menyeluruh: mengonfirmasi pimpinan, merilis klarifikasi resmi disertai edukasi publik di semua kanal, serta melaporkan akun pelaku ke otoritas siber. Opsi D (4) memposting teks peringatan penipuan dan menjawab pesan masuk. Opsi C (3) menunggu rapat mingguan untuk video bantahan formal. Opsi B (2) membatasi kolom komentar. Opsi E (1) mengarahkan warga mengecek situs resmi.',
    options: [
      { key: 'A', text: 'Mengonfirmasi pimpinan, merilis klarifikasi resmi di semua kanal disertai edukasi penipuan, dan melapor ke otoritas siber.', score: 5 },
      { key: 'B', text: 'Membatasi sementara kolom komentar pada unggahan terkait agar tautan video palsu tersebut tidak terus menyebar luas.', score: 2 },
      { key: 'C', text: 'Menunggu jadwal rapat pimpinan mingguan untuk menyusun konsep video bantahan resmi yang lebih terstruktur dan formal.', score: 3 },
      { key: 'D', text: 'Segera mempublikasikan pengumuman teks peringatan penipuan di media sosial resmi serta menjawab pertanyaan warga masuk.', score: 4 },
      { key: 'E', text: 'Mengarahkan warga yang bertanya untuk selalu mengecek kebenaran informasi rekrutmen melalui situs web resmi pemerintah.', score: 1 },
    ],
  },
  {
    orderNumber: 94,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat Anda ditugaskan memimpin proyek pengembangan portal data terbuka (*open data*) instansi, tim pengembang menyarankan agar seluruh tabel data langsung dipublikasikan apa adanya agar cepat rilis, sedangkan bagian substansi khawatir data mentah tersebut memicu salah tafsir publik karena belum ada kamus data (*metadata*) maupun penjelasan metodologi. Keputusan Anda adalah...',
    explanation:
      'Aspek TIK: Opsi B (5) menyeimbangkan keterbukaan data dengan akuntabilitas dan perlindungan privasi: mewajibkan penyertaan metadata ringkas yang bebas data sensitif serta merilis bertahap mulai dari dataset paling tervalidasi. Opsi E (4) meminta catatan penjelasan singkat di bawah setiap tabel. Opsi A (3) menunda seluruh rilis hingga ratusan tabel lengkap. Opsi D (2) merilis mentah dengan label indikatif awal. Opsi C (1) mengevaluasi ulang peluncuran portal.',
    options: [
      { key: 'A', text: 'Menunda peluncuran portal sementara hingga seluruh ratusan tabel arsip selesai dilengkapi dokumentasi metodologi penuh.', score: 3 },
      { key: 'B', text: 'Mewajibkan metadata ringkas bebas data pribadi, lalu merilis bertahap mulai dataset tervalidasi.', score: 5 },
      { key: 'C', text: 'Mengevaluasi ulang urgensi peluncuran portal terbuka sampai standar keseragaman tafsir angka antarunit tercapai penuh.', score: 1 },
      { key: 'D', text: 'Mengikuti target rilis cepat tim pengembang sambil menambahkan penyangkalan bahwa data masih bersifat indikatif awal.', score: 2 },
      { key: 'E', text: 'Meminta staf substansi menyusun catatan penjelasan singkat di bawah setiap tabel sebelum portal resmi dipublikasikan.', score: 4 },
    ],
  },
  {
    orderNumber: 95,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda sering bekerja secara *mobile* di lapangan menggunakan laptop dinas melalui jaringan Wi-Fi publik di kafe atau bandara untuk mengirimkan laporan cepat ke server kantor. Kebiasaan keamanan digital paling tepat yang wajib Anda terapkan adalah...',
    explanation:
      'Aspek TIK: Opsi D (5) menerapkan standar keamanan kerja lapangan paling komprehensif: menghindari Wi-Fi publik terbuka dengan mengutamakan tethering seluler pribadi, wajib memakai VPN resmi serta MFA, dan mengaktifkan kunci layar otomatis. Opsi A (4) memakai VPN resmi dan mengunci layar saat beranjak. Opsi C (3) menunda pengiriman hingga kembali ke kantor. Opsi E (2) mengandalkan mode penyamaran peramban. Opsi B (1) memakai Wi-Fi publik ber-kata sandi lokasi.',
    options: [
      { key: 'A', text: 'Menghubungkan laptop lewat VPN resmi instansi sebelum membuka sistem internal dan selalu mengunci layar saat beranjak.', score: 4 },
      { key: 'B', text: 'Mengakses portal kerja memakai Wi-Fi publik terdekat selama jaringan tersebut sudah dilengkapi kata sandi akses lokasi.', score: 1 },
      { key: 'C', text: 'Menunda pengunggahan seluruh berkas laporan kerja hingga tiba kembali di jaringan kabel kantor agar keamanan terjaga.', score: 3 },
      { key: 'D', text: 'Mengutamakan tethering seluler pribadi, mengaktifkan VPN resmi serta autentikasi dua faktor, dan mengunci layar otomatis.', score: 5 },
      { key: 'E', text: 'Mengakses sistem internal kantor melalui Wi-Fi publik dengan mengaktifkan mode penyamaran peramban dan antivirus rutin.', score: 2 },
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
      'Aspek Profesionalisme: Opsi C (5) menegakkan integritas hukum dan tanggung jawab profesi: menolak meneken BAST fiktif, mendokumentasikan hasil uji fungsi secara objektif, dan mengusulkan skema pembayaran/denda sesuai aturan pengadaan. Opsi E (4) menolak meneken dan melaporkan kondisi dua modul ke atasan. Opsi A (3) meminta surat kesanggupan bermeterai sebelum meneken. Opsi D (2) menyerahkan dokumen agar diputuskan pejabat pembuat komitmen. Opsi B (1) meneken demi serapan anggaran.',
    options: [
      { key: 'A', text: 'Meminta penyedia menerbitkan surat kesanggupan penyelesaian bermeterai untuk bulan depan sebelum meneken berita acara.', score: 3 },
      { key: 'B', text: 'Meneken berita acara serah terima berdasarkan komitmen lisan penyedia agar serapan anggaran akhir tahun tidak hangus.', score: 1 },
      { key: 'C', text: 'Menolak meneken BAST fiktif, mencatat uji fungsi secara objektif, dan mengusulkan skema sesuai progres aturan pengadaan.', score: 5 },
      { key: 'D', text: 'Menyerahkan dokumen BAST kepada atasan agar penetapan serah terima diputuskan langsung oleh pejabat pembuat komitmen.', score: 2 },
      { key: 'E', text: 'Menolak menandatangani BAST dan melaporkan langsung kepada atasan bahwa dua modul utama belum dapat berfungsi normal.', score: 4 },
    ],
  },
  {
    orderNumber: 97,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda menerima penugasan mendadak selama enam bulan di kantor unit pelaksana daerah terpencil yang akses transportasinya sulit, jauh dari keluarga, dan fasilitas kerjanya jauh di bawah standar kantor pusat tempat Anda biasa bertugas. Sikap profesional Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi B (5) menunjukkan kesiapan pengabdian ASN sekaligus sikap proaktif membangun layanan: menerima penugasan dengan komitmen penuh, menata transisi keluarga secara matang, dan beradaptasi memaksimalkan kinerja unit daerah. Opsi D (4) menerima ikhlas dan bekerja baik di daerah. Opsi A (3) menjalani tugas sambil menghitung jadwal kembali ke pusat. Opsi E (2) memohon penundaan beberapa pekan. Opsi C (1) mengajukan audiensi terkait kesiapan fasilitas.',
    options: [
      { key: 'A', text: 'Menerima penugasan sementara tersebut sambil menghitung jadwal kepulangan agar kembali bertugas di unit kantor pusat.', score: 3 },
      { key: 'B', text: 'Menerima penugasan dengan komitmen pengabdian, menata transisi keluarga, dan beradaptasi memaksimalkan layanan daerah.', score: 5 },
      { key: 'C', text: 'Mengajukan audiensi kepada pimpinan unit untuk mendiskusikan kesiapan fasilitas kerja di lokasi penugasan sementara itu.', score: 1 },
      { key: 'D', text: 'Menerima keputusan penugasan dengan ikhlas, berpamitan kepada keluarga, serta menjalankan tugas di daerah dengan baik.', score: 4 },
      { key: 'E', text: 'Memohon kelonggaran jadwal keberangkatan beberapa pekan guna menuntaskan persiapan urusan keluarga sebelum bertugas.', score: 2 },
    ],
  },
  {
    orderNumber: 98,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Selama tiga bulan terakhir, Anda dan tim menyusun sistem pengarsipan baru yang sangat Anda banggakan. Namun dalam uji coba lapangan, dua pegawai pelaksana memberikan masukan bahwa fitur unggulan yang Anda rancang justru memperlambat input harian mereka hingga 40%, sementara batas pelaporan proyek tinggal dua minggu lagi. Respons profesional Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi A (5) mendahulukan efektivitas kerja pengguna di atas ego desain pribadi dengan turun langsung mengamati alur input pelaksana untuk menemukan titik hambatan lalu menyederhanakan fitur sebelum batas waktu. Opsi C (4) menerima masukan dan meminta tim teknis memangkas kolom panjang. Opsi B (3) meminta pelaksana lebih banyak berlatih. Opsi D (2) menunda perbaikan ke versi kedua. Opsi E (1) mempertahankan desain awal sesuai paparan konsep.',
    options: [
      { key: 'A', text: 'Meninjau langsung alur input pelaksana untuk menemukan titik hambatan lalu menyederhanakan fitur sebelum batas waktu.', score: 5 },
      { key: 'B', text: 'Meminta pegawai pelaksana berlatih lebih intensif karena penurunan kecepatan di awal uji coba merupakan fase adaptasi.', score: 3 },
      { key: 'C', text: 'Menerima umpan balik tersebut secara terbuka dan meminta tim teknis memangkas beberapa kolom isian yang terlalu panjang.', score: 4 },
      { key: 'D', text: 'Mencatat keluhan operator sebagai bahan penyempurnaan versi kedua agar jadwal peluncuran bulan ini tidak tertunda.', score: 2 },
      { key: 'E', text: 'Mempertahankan desain utama sistem sesuai konsep yang telah disetujui pimpinan sembari menyiapkan panduan ringkasnya.', score: 1 },
    ],
  },
  {
    orderNumber: 99,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Saat Anda ditugaskan menjadi ketua tim audit kinerja pada sebuah dinas kabupaten, kepala dinas yang diaudit ternyata merupakan mantan atasan sekaligus mentor yang sangat berjasa membimbing awal karier Anda. Di tengah audit, tim Anda menemukan ketidakpatuhan pengadaan bernilai signifikan di bawah kendalinya, dan beliau menghubungi Anda secara pribadi meminta kelonggaran agar temuan cukup diselesaikan secara lisan tanpa dicantumkan di laporan resmi. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi D (5) menjaga integritas penuh dan etika profesi auditor: menolak santun penghapusan temuan, mendeklarasikan potensi konflik kepentingan sesuai standar audit, serta memastikan temuan tercatat objektif. Opsi B (4) menolak permintaan secara hormat dan tetap mencantumkan temuan di laporan. Opsi E (3) mengalihkan pemeriksaan berkas ke anggota tim lain. Opsi A (2) memberi tenggat perbaikan sebelum laporan disusun. Opsi C (1) menyelesaikan lewat pembinaan lisan.',
    options: [
      { key: 'A', text: 'Memberikan tenggat waktu perbaikan administratif singkat selama masa pemeriksaan sebelum draf laporan akhir disusun.', score: 2 },
      { key: 'B', text: 'Menolak permintaan tersebut secara hormat dan tetap mencantumkan temuan pengadaan tersebut dalam laporan resmi audit.', score: 4 },
      { key: 'C', text: 'Menyelesaikan temuan administratif secara pembinaan lisan karena mempertimbangkan ketidaksengajaan dan kerja sama baik.', score: 1 },
      { key: 'D', text: 'Menjaga independensi audit dengan menolak hapus temuan, melapor konflik kepentingan, dan mencatat objektif.', score: 5 },
      { key: 'E', text: 'Meminta anggota tim lain mengambil alih pemeriksaan berkas terkait agar posisi pribadi Anda tetap terjaga objektif.', score: 3 },
    ],
  },
  {
    orderNumber: 100,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda menghadapi situasi kerja di mana dua atasan dari unit berbeda (atasan struktural Anda dan ketua gugus tugas lintas bidang yang memimpin proyek khusus Anda) memberikan dua instruksi prioritas yang saling bertentangan untuk diselesaikan pada hari yang sama. Langkah profesional Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi E (5) menyelesaikan konflik prioritas secara proaktif, objektif, dan komunikatif dengan menyinkronkan kedua pimpinan guna menyepakati urutan yang paling menguntungkan organisasi. Opsi C (4) mendahulukan atasan struktural langsung sambil mengabari ketua gugus tugas. Opsi A (3) mengerjakan keduanya paralel meski kurang optimal. Opsi B (2) memilih yang paling cepat selesai dulu. Opsi D (1) menunggu kesepakatan kedua pimpinan tanpa inisiatif.',
    options: [
      { key: 'A', text: 'Berupaya mengerjakan kedua tugas secara paralel semampunya agar kedua pimpinan melihat komitmen penyelesaian dari Anda.', score: 3 },
      { key: 'B', text: 'Menyelesaikan terlebih dahulu instruksi yang paling memungkinkan dirampungkan cepat sebelum beranjak ke tugas lainnya.', score: 2 },
      { key: 'C', text: 'Mendahulukan instruksi atasan struktural langsung sambil mengabari ketua gugus tugas mengenai penyesuaian waktu kerja.', score: 4 },
      { key: 'D', text: 'Menunggu kesepakatan koordinasi di antara kedua pimpinan terlebih dahulu agar eksekusi tugas tidak keliru prioritasnya.', score: 1 },
      { key: 'E', text: 'Memetakan urgensi kedua tugas lalu proaktif menyinkronkan kedua pimpinan untuk menyepakati urutan prioritas organisasi.', score: 5 },
    ],
  },
  {
    orderNumber: 101,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Seorang rekan kerja yang memiliki kinerja biasa-biasa saja mendapat promosi jabatan lebih cepat karena kedekatan personal dengan pejabat berwenang, sedangkan Anda yang selama ini sering diandalkan menangani tugas-tugas tersulit justru belum dipromosikan. Sikap profesional Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi B (5) mencerminkan kematangan emosional dan etos kerja unggul: mengelola kekecewaan secara dewasa, tetap menjaga kinerja terbaik, dan berdiskusi konstruktif dengan atasan mengenai peta pengembangan karier. Opsi D (4) menerima lapang dada sambil menambah sertifikasi. Opsi A (3) bekerja sesuai jam dan uraian jabatan saja. Opsi E (2) membahas transparansi promosi secara informal. Opsi C (1) menurunkan keterlibatan kerja pada batas minimal.',
    options: [
      { key: 'A', text: 'Tetap menjaga kedisiplinan kerja sesuai jam kantor sambil membatasi tugas pada cakupan uraian jabatan yang ditetapkan.', score: 3 },
      { key: 'B', text: 'Mengelola kekecewaan secara dewasa, menjaga kinerja terbaik, dan berdiskusi konstruktif dengan atasan soal jalur karier.', score: 5 },
      { key: 'C', text: 'Menyesuaikan ritme keterlibatan kerja pada batas wajar sambil mengevaluasi kembali keselarasan karier di unit tersebut.', score: 1 },
      { key: 'D', text: 'Berusaha menerima keputusan pimpinan secara lapang dada dan tetap bekerja optimal sambil menambah sertifikasi diri.', score: 4 },
      { key: 'E', text: 'Membagikan pandangan mengenai pentingnya transparansi penilaian promosi secara informal bersama rekan-rekan sejawat.', score: 2 },
    ],
  },
  {
    orderNumber: 102,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Menjelang peluncuran kebijakan baru di sektor perizinan usaha, Anda sebagai penyusun naskah teknis menyadari bahwa masih ada satu celah aturan tumpang tindih dengan peraturan kementerian lain yang berpotensi membingungkan petugas lapangan di daerah, namun pimpinan proyek berharap naskah segera disahkan hari ini agar target triwulan tercapai. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi A (5) mendahulukan kepastian hukum dan kualitas regulasi tanpa menunda tanpa solusi: menyampaikan temuan celah tumpang tindih hari itu juga beserta rumusan harmonisasi siap pakai. Opsi C (4) melaporkan potensi benturan aturan sebelum dokumen disahkan. Opsi D (3) mengesahkan dulu lalu menjadwalkan harmonisasi di evaluasi triwulan. Opsi B (2) menyiapkan petunjuk teknis penyesuaian nanti. Opsi E (1) memercayakan penuh pada telaah sebelumnya.',
    options: [
      { key: 'A', text: 'Menyampaikan temuan tumpang tindih regulasi hari itu juga beserta rumusan harmonisasi siap pakai demi kepastian hukum.', score: 5 },
      { key: 'B', text: 'Mengesahkan naskah sesuai jadwal sambil menyiapkan petunjuk teknis penyesuaian apabila muncul kendala di daerah nanti.', score: 2 },
      { key: 'C', text: 'Melaporkan adanya potensi benturan aturan antar-kementerian tersebut kepada pimpinan proyek sebelum dokumen disahkan.', score: 4 },
      { key: 'D', text: 'Mengusulkan pengesahan dokumen tepat waktu sambil menjadwalkan agenda harmonisasi lanjutan pada masa evaluasi triwulan.', score: 3 },
      { key: 'E', text: 'Mempercayakan kecukupan naskah pada hasil telaah tim hukum sebelumnya agar jadwal peluncuran triwulan tetap terjaga.', score: 1 },
    ],
  },
  {
    orderNumber: 103,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda terbiasa menggunakan perangkat kerja dengan cara konvensional yang selama ini selalu menghasilkan nol kesalahan. Kini pimpinan mewajibkan transisi penuh ke sistem evaluasi kinerja berbasis aplikasi baru yang menuntut pembaruan progres setiap hari dan di awal penerapannya sempat memunculkan beberapa galat teknis (*bug*). Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi D (5) menggabungkan ketangkasan beradaptasi terhadap sistem baru dengan ketelitian kerja: proaktif mempelajari aplikasi, mencatat rinci galat teknis sebagai masukan perbaikan bagi tim TI, serta menjaga cadangan data aman selama masa transisi. Opsi B (4) mengikuti kewajiban penggunaan aplikasi dan melapor saat ada kendala. Opsi E (3) merekap di sistem lama lalu menyalin ulang harian. Opsi A (2) meminta izin memakai pola lama sementara. Opsi C (1) memprioritaskan arsip manual.',
    options: [
      { key: 'A', text: 'Mengajukan izin memakai pola pencatatan lama sementara hingga pembaruan sistem baru dinyatakan stabil oleh tim teknis.', score: 2 },
      { key: 'B', text: 'Mengikuti kewajiban penggunaan aplikasi baru secara penuh dan segera melapor ke tim TI saat menemui kendala teknis.', score: 4 },
      { key: 'C', text: 'Memfokuskan ketelitian pada arsip manual terlebih dahulu agar tidak terjadi kesalahan catatan akibat gangguan sistem baru.', score: 1 },
      { key: 'D', text: 'Proaktif mempelajari aplikasi baru, mencatat rinci galat teknis untuk perbaikan tim TI, dan menjaga cadangan data aman.', score: 5 },
      { key: 'E', text: 'Menyusun rekapitulasi kerja di sistem lama terlebih dahulu lalu menyalin ulang hasilnya ke aplikasi baru tiap akhir hari.', score: 3 },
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
      'Aspek Anti Radikalisme: Opsi C (5) mengambil sikap tegas dan preventif terhadap infiltrasi ideologi anti-konstitusi: menolak pembenturan ajaran moral dengan negara, berdialog meluruskan pemahaman pegawai muda berdasarkan Pancasila, serta melapor ke pembina kepegawaian. Opsi A (4) mengundurkan diri dan mengingatkan pegawai muda. Opsi D (3) berhenti hadir tanpa berdebat. Opsi B (2) tetap mengikuti kegiatan sosialnya saja. Opsi E (1) menganggap sekadar tafsir pribadi.',
    options: [
      { key: 'A', text: 'Mengundurkan diri dari forum tersebut dan mengingatkan pegawai muda agar mewaspadai ajaran yang menentang konstitusi.', score: 4 },
      { key: 'B', text: 'Tetap mengikuti kegiatan sosialnya saja sembari mengambil nilai kebaikan tanpa menanggapi materi bertema kenegaraan.', score: 2 },
      { key: 'C', text: 'Menolak narasi pembenturan ajaran dengan konstitusi, berdialog meneguhkan Pancasila, dan melapor ke pembina kepegawaian.', score: 5 },
      { key: 'D', text: 'Menghentikan kehadiran dalam pertemuan kelompok tersebut secara tenang tanpa memicu perdebatan terbuka di antara rekan.', score: 3 },
      { key: 'E', text: 'Memahami pernyataan pembicara sebagai penafsiran moral pribadi selama tidak memuat ajakan tindakan kekerasan fisik.', score: 1 },
    ],
  },
  {
    orderNumber: 105,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Anda bertugas memverifikasi berkas pengajuan izin pendirian lembaga pendidikan nonformal masyarakat. Secara administratif seluruh syarat dokumen lengkap, tetapi hasil penelusuran rekam jejak resmi menunjukkan pengurus intinya pernah berafiliasi aktif dengan organisasi terlarang yang menentang dasar negara Pancasila dan masih mempromosikan kurikulum intoleransi di kanal publik mereka. Langkah profesional dan kebangsaan Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi E (5) menggabungkan ketegasan menjaga ketahanan ideologi negara dengan prosedur hukum tata usaha yang akuntabel: menangguhkan izin secara prosedural, mendokumentasikan bukti objektif, dan berkoordinasi dengan pengawas lintas instansi. Opsi B (4) menahan izin dan menyerahkan temuan ke pimpinan. Opsi D (3) meluluskan bersyarat dengan pakta integritas. Opsi C (2) mengembalikan berkas secara lisan. Opsi A (1) memproses normatif sesuai kelengkapan kertas.',
    options: [
      { key: 'A', text: 'Memproses penerbitan izin operasional secara normatif karena seluruh persyaratan kelengkapan berkas telah terpenuhi.', score: 1 },
      { key: 'B', text: 'Menahan proses penerbitan izin dan segera menyerahkan temuan rekam jejak pengurus lembaga tersebut kepada pimpinan.', score: 4 },
      { key: 'C', text: 'Mengembalikan berkas secara lisan dengan meminta pemohon melengkapi surat keterangan rekam jejak pengurus terlebih dulu.', score: 2 },
      { key: 'D', text: 'Meluluskan izin bersyarat setelah seluruh pengurus menandatangani pakta integritas kesetiaan terhadap Pancasila dan NKRI.', score: 3 },
      { key: 'E', text: 'Menangguhkan izin prosedural, mendokumentasikan bukti rekam jejak, dan berkoordinasi dengan pengawas lintas instansi.', score: 5 },
    ],
  },
  {
    orderNumber: 106,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Di media sosial, seorang warga mengunggah kritik sangat keras terhadap kinerja pemerintah, lalu di kolom komentar muncul akun-akun lain yang membelokkan kritik tersebut menjadi ajakan melakukan perusakan fasilitas umum dan penolakan pajak massal sebagai "perlawanan suci". Anda yang aktif sebagai ASN pembina komunitas pemuda di wilayah tersebut sebaiknya bersikap...',
    explanation:
      'Aspek Anti Radikalisme: Opsi A (5) membedakan secara jernih antara kritik demokratis yang sah dengan hasutan anarkis: mengedukasi pemuda agar menyalurkan aspirasi secara damai sekaligus melaporkan akun penyebar provokasi kekerasan. Opsi D (4) mengingatkan pemuda binaan agar tidak terprovokasi ajakan anarkis. Opsi B (3) memilih bersikap netral tidak berkomentar. Opsi C (2) meminta unggahan utama ditutup. Opsi E (1) memaklumi kemarahan kolom komentar.',
    options: [
      { key: 'A', text: 'Membedakan kritik sah dari hasutan anarkis, mengedukasi pemuda menyalurkan aspirasi damai, dan melapor akun penghasut.', score: 5 },
      { key: 'B', text: 'Menjaga sikap netral di media sosial dengan tidak mengomentari perdebatan guna menghindari salah tafsir sebagai aparatur.', score: 3 },
      { key: 'C', text: 'Meminta pengelola akun melaporkan unggahan utama serta kolom komentarnya agar seluruh diskusi pemicu ketegangan ditutup.', score: 2 },
      { key: 'D', text: 'Mengingatkan para pemuda binaan di grup komunitas agar tidak terprovokasi oleh ajakan anarkis merusak fasilitas umum.', score: 4 },
      { key: 'E', text: 'Memahami kemarahan warga di kolom komentar sebagai dinamika wajar kebebasan berekspresi terhadap kinerja birokrasi.', score: 1 },
    ],
  },
  {
    orderNumber: 107,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Ketika Anda menjadi panitia penerimaan peserta didik atau beasiswa daerah, salah satu kandidat yang memiliki nilai akademik sangat tinggi diketahui menyisipkan kutipan manifesto kelompok ekstremis anti-kebinekaan secara halus dalam esai motivasinya dengan membingkainya sebagai "semangat pembaruan radikal demi keadilan". Langkah Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi B (5) menangani indikasi radikalisme terselubung secara objektif dan berprosedur: menelaah rujukan kutipan bersama panel penguji wawasan kebangsaan untuk memastikan integritas anti-ekstremisme ditegakkan secara adil. Opsi E (4) menandai paragraf dan merekomendasikan pengguguran dalam rapat tim. Opsi C (3) memaklumi istilah radikal dalam arti berpikir kritis mendalam. Opsi A (2) menilai berdasar skor akademik saja. Opsi D (1) meminta revisi redaksional saat wawancara.',
    options: [
      { key: 'A', text: 'Tetap menilai kandidat berdasarkan skor akademik objektif karena bagian esai motivasi hanya berfungsi sebagai pelengkap.', score: 2 },
      { key: 'B', text: 'Menelaah rujukan kutipan bersama panel penguji wawasan kebangsaan untuk memastikan integritas anti-ekstremisme objektif.', score: 5 },
      { key: 'C', text: 'Memahami penggunaan istilah radikal dalam konteks esai akademik sebagai ungkapan berpikir kritis mendalam hingga ke akar.', score: 3 },
      { key: 'D', text: 'Memberikan catatan perbaikan redaksional kepada kandidat saat tahap wawancara agar gagasan esainya tidak disalahpahami.', score: 1 },
      { key: 'E', text: 'Menandai paragraf mencurigakan tersebut dan merekomendasikan dalam rapat tim agar kandidat digugurkan dari seleksi.', score: 4 },
    ],
  },
  {
    orderNumber: 108,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Di lingkungan tempat tinggal Anda, seorang mantan narapidana kasus terorisme yang telah menyelesaikan pembinaan deradikalisasi resmi dan berikrar setia kepada NKRI baru saja kembali bermukim bersama keluarganya. Sebagian warga menuntut pengusiran keluarga tersebut dari kampung karena rasa takut dan stigma, yang justru berpotensi membuatnya terisolasi kembali. Sebagai ASN dan warga setempat, sikap Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi D (5) mendukung keberhasilan reintegrasi sosial berbasis kewaspadaan terukur: menolak pengusiran sepihak serta bersinergi dengan pengurus RT dan pembina deradikalisasi mengedukasi warga mengenai pemantauan resmi. Opsi A (4) menyarankan Ketua RT mengundang aparat kewilayahan dan pembina deradikalisasi. Opsi E (3) tidak meneken petisi sambil tetap waspada. Opsi B (2) mengusulkan penempatan transisi luar kampung. Opsi C (1) mengusulkan pembatasan aktivitas sosial.',
    options: [
      { key: 'A', text: 'Menyarankan Ketua RT mengundang aparat kewilayahan dan petugas pembina deradikalisasi untuk memberi penjelasan ke warga.', score: 4 },
      { key: 'B', text: 'Mengusulkan penempatan sementara keluarga tersebut di lokasi transisi luar kampung sampai suasana lingkungan kondusif.', score: 2 },
      { key: 'C', text: 'Menghormati kekhawatiran warga setempat dengan mengusulkan musyawarah pembatasan aktivitas sosial keluarga baru tersebut.', score: 1 },
      { key: 'D', text: 'Menolak pengusiran sepihak dan bersinergi dengan RT serta pembina deradikalisasi mengedukasi reintegrasi yang terpantau.', score: 5 },
      { key: 'E', text: 'Memilih tidak menandatangani petisi penolakan sambil tetap bersikap wajar dan menjaga kewaspadaan di lingkungan sekitar.', score: 3 },
    ],
  },
  {
    orderNumber: 109,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Seorang rekan kerja di bidang kepegawaian menyarankan agar dalam kegiatan pembinaan mental pegawai rutin bulanan, narasumber yang diundang adalah penceramah populer yang terkenal sering melontarkan sindiran keras terhadap kelompok keyakinan berbeda dan mengkritik prinsip toleransi sebagai "kelemahan ideologi", dengan alasan gaya ceramahnya menarik perhatian pegawai yang sering mengantuk. Sikap Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi C (5) menjaga ruang pembinaan mental ASN tetap moderat dan inklusif dengan menolak santun figur intoleran sekaligus mengusulkan alternatif narasumber berwawasan kebangsaan yang tetap komunikatif dan menarik. Opsi B (4) menolak usulan secara sopan dalam rapat karena berisiko menyinggung keragaman. Opsi E (3) mengajukan alternatif tanpa mengomentari usulan rekan. Opsi A (2) memberi kerangka topik tertulis. Opsi D (1) mendukung demi antusiasme kehadiran.',
    options: [
      { key: 'A', text: 'Tetap menyetujui undangan tersebut dengan memberikan kerangka acuan topik tertulis agar penyampaian tidak menyinggung.', score: 2 },
      { key: 'B', text: 'Menolak usulan tersebut secara sopan dalam rapat karena gaya ceramahnya berisiko menyinggung keragaman pegawai kantor.', score: 4 },
      { key: 'C', text: 'Menolak santun figur intoleran demi moderasi ASN sekaligus mengusulkan narasumber kebangsaan yang tetap segar dan menarik.', score: 5 },
      { key: 'D', text: 'Mendukung usulan rekan demi meningkatkan antusiasme kehadiran pegawai selama isi ceramah berfokus pada etos kerja.', score: 1 },
      { key: 'E', text: 'Mengajukan beberapa nama pembicara alternatif lain dalam rapat panitia tanpa mengomentari langsung usulan rekan Anda.', score: 3 },
    ],
  },
  {
    orderNumber: 110,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Anda tergabung dalam tim penyusun strategi komunikasi publik penanggulangan ekstremisme di tingkat pemerintah daerah. Data survei menunjukkan bahwa generasi muda justru semakin antipati ketika disuguhi kampanye anti-radikalisme yang bernada menggurui, kaku, dan penuh ancaman hukum. Rekomendasi inovatif dan efektif yang Anda ajukan adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi E (5) merancang strategi kontra-narasi partisipatif yang relevan bagi generasi muda melalui kolaborasi kreatif, literasi kritis hoaks, dan dialog lintas identitas yang setara. Opsi B (4) mengganti acara menjadi kompetisi konten kreatif bertema toleransi. Opsi D (3) memperbanyak infografis ketentuan hukum dan literasi digital. Opsi A (2) memperkuat ujian wawasan kebangsaan di sekolah. Opsi C (1) mengalihkan fokus ke orang tua dan guru.',
    options: [
      { key: 'A', text: 'Memperkuat kurikulum ujian wawasan kebangsaan di sekolah menengah agar pemahaman dasar ideologi negara lebih tertanam.', score: 2 },
      { key: 'B', text: 'Mengubah format acara menjadi kompetisi konten kreatif dan film pendek bertema toleransi bagi pelajar dan mahasiswa.', score: 4 },
      { key: 'C', text: 'Mengalihkan fokus sosialisasi ke kelompok tokoh orang tua dan guru agar pesan pencegahan disampaikan melalui lingkungan rumah.', score: 1 },
      { key: 'D', text: 'Memperbanyak materi infografis mengenai ketentuan hukum ujaran kebencian serta literasi digital di media sosial resmi.', score: 3 },
      { key: 'E', text: 'Menggeser pendekatan menjadi kolaborasi kreatif anak muda, literasi kritis hoaks, dan dialog lintas identitas yang setara.', score: 5 },
    ],
  },
];
