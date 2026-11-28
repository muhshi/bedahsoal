import { SeedQuestion } from './data-skd2-twk';

export const tkpQuestionsMedium: SeedQuestion[] = [
  // ==========================================
  // PELAYANAN PUBLIK (Soal 66 - 73)
  // ==========================================
  {
    orderNumber: 66,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Anda bertugas di loket perizinan terpadu. Menjelang penutupan kas harian pukul 15.00 WIB, dua warga datang bersamaan: warga pertama berkasnya kurang satu lembar fotokopi KTP dan meminta Anda menunggu 15 menit sambil ia keluar memfotokopi, sedangkan warga kedua berkasnya sudah lengkap untuk mengurus izin mendesak. Sementara itu, sepuluh menit lagi Anda harus menutup rekapitulasi berkas harian. Tindakan Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi B (5) adil, solutif, dan efisien: melayani warga kedua yang berkasnya lengkap terlebih dahulu, sekaligus menawarkan solusi alternatif (scan KTP langsung di loket/kirim digital jika SOP memungkinkan) atau janji prioritas tanpa mengorbankan penutupan rekap. Opsi D (4) melayani warga kedua dulu dan memberi tahu warga pertama jadwal besok pagi dengan berkas lengkap. Opsi A (3) meminta warga kedua dilayani loket sebelah dan menunggu warga pertama. Opsi C (2) menolak warga pertama karena kurang lengkap dan menutup loket setelah warga kedua. Opsi E (1) menunda pelayanan keduanya hingga esok hari.',
    options: [
      { key: 'A', text: 'Meminta rekan di loket sebelah melayani warga kedua sementara Anda menunggu warga pertama kembali dari tempat fotokopi', score: 3 },
      { key: 'B', text: 'Segera memproses berkas warga kedua yang sudah lengkap terlebih dahulu, sekaligus membantu warga pertama mengecek apakah salinan KTP dapat dipindai di tempat sesuai prosedur atau menjadwalkan loket prioritas esok pagi agar tidak mengantre ulang', score: 5 },
      { key: 'C', text: 'Hanya memproses berkas warga kedua dan menolak warga pertama karena waktu layanan sudah hampir habis', score: 2 },
      { key: 'D', text: 'Melayani warga kedua terlebih dahulu dan meminta warga pertama melengkapi fotokopinya untuk diajukan besok pagi', score: 4 },
      { key: 'E', text: 'Meminta kedua warga tersebut kembali besok pagi karena proses rekapitulasi harian sudah harus dimulai sepuluh menit lagi', score: 1 },
    ],
  },
  {
    orderNumber: 67,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang pemohon layanan bantuan hukum gratis merasa kecewa karena permohonannya ditolak oleh sistem aplikasi berdasarkan kategori penghasilan, padahal menurut pengakuannya ia baru saja terkena PHK minggu lalu dan datanya di dinas sosial belum diperbarui. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi D (5) memadukan kepatuhan regulasi dengan empati proaktif: memverifikasi dokumen bukti PHK/surat keterangan tidak mampu terbaru, memandu mekanisme pembaruan data DTKS/rujukan layanan, sehingga warga mendapat jalan keluar nyata tanpa melanggar aturan. Opsi A (4) menjelaskan penyebab penolakan sistem dan mengarahkannya ke dinas sosial untuk pemutakhiran data. Opsi C (3) menampung berkasnya untuk dilaporkan ke pimpinan rapat mingguan. Opsi E (2) menyampaikan bahwa keputusan sistem sudah final. Opsi B (1) meloloskan berkasnya secara manual tanpa dasar verifikasi.',
    options: [
      { key: 'A', text: 'Menjelaskan penyebab penolakan sistem dengan sopan dan mengarahkannya ke kantor dinas sosial untuk memperbarui status datanya', score: 4 },
      { key: 'B', text: 'Mengubah data penghasilannya secara manual di aplikasi agar permohonannya langsung disetujui hari itu juga', score: 1 },
      { key: 'C', text: 'Mencatat keluhan warga tersebut di buku aduan untuk dibahas pada rapat evaluasi pimpinan bulan depan', score: 3 },
      { key: 'D', text: 'Mendengarkan situasinya dengan empati, memeriksa dokumen bukti PHK yang dibawanya, lalu memandu jalur sanggahan atau pembaruan data terpadu serta menghubungkannya dengan petugas terkait agar hak layanannya tetap terpenuhi sesuai prosedur', score: 5 },
      { key: 'E', text: 'Menyampaikan bahwa keputusan sistem otomatis tidak dapat diganggu gugat oleh petugas loket', score: 2 },
    ],
  },
  {
    orderNumber: 68,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Instansi Anda baru menerapkan layanan pengajuan surat keterangan secara daring 100%, namun masih banyak warga dari wilayah pinggiran yang datang langsung ke kantor karena tidak memiliki ponsel pintar ataupun akses internet. Sebagai petugas garda depan, respons Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi C (5) memastikan transformasi digital tetap inklusif (*no one left behind*): menyediakan/menggunakan perangkat anjungan bantu di kantor untuk membantu pendaftaran daring sekaligus mengusulkan pojok layanan pendampingan digital resmi. Opsi E (4) membantu menginputkan data warga tersebut melalui komputer loket Anda. Opsi A (3) meminta mereka meminjam ponsel anggota keluarganya di rumah. Opsi B (2) tetap menolak layanan tatap muka demi memaksa masyarakat beradaptasi. Opsi D (1) menyuruh mereka menggunakan jasa biro perantara di luar kantor.',
    options: [
      { key: 'A', text: 'Menjelaskan cara pendaftaran daring dan menyarankan mereka meminta bantuan anak atau tetangga di rumah untuk mengunggahnya', score: 3 },
      { key: 'B', text: 'Menegaskan bahwa layanan sudah 100% daring sehingga petugas tidak lagi melayani permohonan yang datang langsung tanpa aplikasi', score: 2 },
      { key: 'C', text: 'Membantu langsung proses penginputan permohonan mereka melalui perangkat layanan di kantor dengan ramah sambil mengedukasi alurnya, serta mengusulkan penyediaan pos pendampingan digital resmi bagi warga non-digital', score: 5 },
      { key: 'D', text: 'Mengarahkan warga tersebut ke kios fotokopi atau jasa pengetikan di seberang jalan yang menyediakan bantuan pendaftaran daring berbayar', score: 1 },
      { key: 'E', text: 'Mengambil alih berkas fisiknya lalu menginputkannya melalui akun komputer kantor Anda ketika antrean sedang senggang', score: 4 },
    ],
  },
  {
    orderNumber: 69,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Saat rapat evaluasi pelayanan, Anda melihat bahwa meskipun waktu tunggu di loket sudah cepat, tingkat kepuasan warga terhadap kejelasan biaya dan estimasi penyelesaian masih rendah karena papan informasi di ruang tunggu sudah usang dan penuh istilah teknis. Usulan dan tindakan nyata Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi A (5) mewujudkan prinsip transparansi standar pelayanan publik (UU No. 25/2009) dengan merancang media informasi maklumat layanan yang lugas, mencantumkan tarif resmi/gratis dan estimasi waktu di lokasi strategis serta kanal digital. Opsi B (4) mengusulkan pembaruan papan informasi dalam rapat dan meminta bagian humas mendesainnya. Opsi D (3) mengingatkan petugas loket untuk selalu menjelaskan biaya secara lisan. Opsi C (2) menganggap warga kurang teliti membaca. Opsi E (1) mempertahankan papan lama.',
    options: [
      { key: 'A', text: 'Mengusulkan dan menyusun draf pembaruan informasi standar pelayanan yang memuat rincian syarat, tarif resmi (atau bebas biaya), serta jangka waktu penyelesaian dengan bahasa sederhana di ruang tunggu dan kanal digital instansi', score: 5 },
      { key: 'B', text: 'Mengusulkan kepada pimpinan agar bagian perlengkapan segera mencetak ulang papan pengumuman ruang tunggu', score: 4 },
      { key: 'C', text: 'Berpendapat bahwa rendahnya skor disebabkan warga jarang membaca papan pengumuman sebelum mengantre', score: 2 },
      { key: 'D', text: 'Meminta setiap petugas loket menambahkan penjelasan lisan tentang estimasi waktu selesai setiap selesai menerima berkas', score: 3 },
      { key: 'E', text: 'Mempertahankan papan informasi lama karena secara hukum komponen dasar standar pelayanan sudah tercantum di dalamnya', score: 1 },
    ],
  },
  {
    orderNumber: 70,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang warga lanjut usia datang mengurus dokumen dengan membawa uang tunai lebih dan memaksa menyelipkannya ke saku Anda sebagai "uang terima kasih" setelah berkasnya selesai sangat cepat. Ia tampak tersinggung ketika Anda menolak dan berkata bahwa itu adalah sedekah tulus dari orang tua kepada anak muda. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi E (5) menggabungkan integritas anti-gratifikasi mutlak dengan komunikasi kultural yang hangat dan menghormati perasaan lansia tanpa melanggar aturan. Opsi B (4) menolak tegas sambil menjelaskan ancaman sanksi hukum bagi penerima. Opsi C (3) menyarankan agar uang tersebut dimasukkan saja ke kotak amal resmi di luar kantor tanpa Anda sentuh. Opsi A (2) menerima sementara lalu menyerahkan ke UPG agar lansia tidak kecewa. Opsi D (1) menerima sebagai rezeki.',
    options: [
      { key: 'A', text: 'Menerima uang tersebut agar beliau tidak kecewa lalu diam-diam memasukkannya ke kotak infak kantor', score: 2 },
      { key: 'B', text: 'Menolak dengan tegas sambil menunjukkan papan larangan gratifikasi dan menjelaskan bahwa ASN dilarang keras menerima uang dari pemohon', score: 4 },
      { key: 'C', text: 'Mengembalikan uangnya dan menyarankan beliau bersedekah langsung kepada warga kurang mampu di luar kantor', score: 3 },
      { key: 'D', text: 'Menerimanya dengan sopan karena diberikan sesudah pelayanan selesai atas dasar keikhlasan tanpa permintaan Anda', score: 1 },
      { key: 'E', text: 'Mengembalikan uang tersebut dengan sangat takzim dan senyum hangat sambil menyampaikan bahwa doa restu beliau sudah lebih dari cukup dan seluruh layanan instansi memang dibiayai negara tanpa pungutan tambahan', score: 5 },
    ],
  },
  {
    orderNumber: 71,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Kantor Anda menerima pengaduan anonim melalui kanal LAPOR! bahwa salah satu rekan di loket pelayanan sering bersikap ketus dan membeda-bedakan layanan berdasarkan penampilan pemohon. Kebetulan Anda adalah koordinator tim loket tersebut. Langkah Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi B (5) merespons aduan secara objektif, menelusuri bukti/rekaman layanan tanpa menghakimi sepihak, melakukan pembinaan langsung serta penguatan standar keramahan tim, lalu menindaklanjuti jawaban aduan sesuai batas waktu SLA. Opsi D (4) memanggil seluruh tim loket untuk mengingatkan kembali etika pelayanan prima tanpa menunjuk hidung. Opsi A (3) menanyakan langsung kepada rekan yang dimaksud apakah aduan itu benar. Opsi C (2) mengabaikan karena pengirimnya anonim. Opsi E (1) membela rekan di sistem balasan aduan.',
    options: [
      { key: 'A', text: 'Menanyakan langsung kepada rekan-rekan loket apakah pernah bersikap ketus kepada pemohon minggu ini', score: 3 },
      { key: 'B', text: 'Menelaah aduan secara objektif melalui pemantauan kualitas layanan atau rekaman kamera pengawas, melakukan pembinaan personal serta penyegaran standar pelayanan prima bagi seluruh tim loket, dan menjawab aduan dengan komitmen perbaikan nyata', score: 5 },
      { key: 'C', text: 'Tidak menindaklanjuti pengaduan tersebut karena identitas pelapor tidak dicantumkan sehingga sulit dikonfirmasi', score: 2 },
      { key: 'D', text: 'Mengadakan pengarahan singkat bagi seluruh petugas loket mengenai pentingnya bersikap ramah kepada semua warga', score: 4 },
      { key: 'E', text: 'Menjawab pengaduan di sistem bahwa seluruh petugas loket sudah bekerja sesuai SOP dan tuduhan tersebut tidak berdasar', score: 1 },
    ],
  },
  {
    orderNumber: 72,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Pada musim pancaroba, ruang tunggu pelayanan kesehatan di puskesmas Anda penuh sesak oleh pasien anak-anak dan ibu hamil, sedangkan pendingin ruangan utama tiba-tiba rusak dan teknisi baru bisa datang keesokan hari. Sebagai kepala tata usaha puskesmas, tindakan cepat Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi C (5) tanggap mencari solusi sementara agar kenyamanan dan kesehatan kelompok rentan terjaga sembari mengawal perbaikan secepatnya. Opsi A (4) memindahkan ruang tunggu sementara ke aula atau koridor yang lebih sejuk dan menyiapkan kipas angin. Opsi D (3) membagikan air minum gratis dan meminta pasien bersabar. Opsi B (2) mempercepat pemanggilan pasien dengan memangkas waktu konsultasi. Opsi E (1) membiarkan kondisi tersebut sampai teknisi datang besok.',
    options: [
      { key: 'A', text: 'Mengalihkan antrean ibu hamil dan anak-anak ke ruangan berpendingin lain atau membuka ventilasi serta memasang kipas angin tambahan sementara', score: 4 },
      { key: 'B', text: 'Meminta dokter mempercepat pemeriksaan setiap pasien menjadi maksimal dua menit agar ruang tunggu cepat kosong', score: 2 },
      { key: 'C', text: 'Segera membuka akses ventilasi alami, menyediakan kipas angin portabel serta air minum, memprioritaskan kenyamanan ruang khusus bagi ibu hamil dan lansia, sekaligus memanggil teknisi cadangan agar pendingin pulih hari itu juga', score: 5 },
      { key: 'D', text: 'Menyampaikan permohonan maaf melalui pengeras suara bahwa pendingin ruangan sedang rusak dan akan diperbaiki besok', score: 3 },
      { key: 'E', text: 'Membiarkan situasi ruang tunggu apa adanya karena kerusakan mendadak di luar kendali manajemen puskesmas', score: 1 },
    ],
  },
  {
    orderNumber: 73,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang pemohon datang dari kecamatan terpencil untuk mengambil surat izin yang dijanjikan terbit hari ini, namun ternyata kepala dinas yang berwenang menandatangani surat tersebut sedang bertugas keluar kota mendadak dan belum mengaktifkan tanda tangan elektronik (TTE). Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi D (5) meminimalkan kerugian waktu/biaya warga dengan berkoordinasi cepat dengan pejabat pelaksana harian atau TTE jarak jauh jika memungkinkan sesuai aturan, serta menawarkan pengiriman digital/kurir resmi agar warga tidak perlu bolak-balik jauh. Opsi B (4) menghubungi sekretaris kepala dinas untuk mencari opsi tanda tangan pejabat yang didelegasikan lalu memberi kabar pasti. Opsi A (3) meminta maaf dan berjanji menelepon warga jika sudah ditandatangani. Opsi C (2) menyuruh warga datang lagi tiga hari ke depan. Opsi E (1) menyalahkan jadwal kepala dinas.',
    options: [
      { key: 'A', text: 'Meminta maaf atas keterlambatan dan mencatat nomor telepon warga agar dapat dihubungi saat surat sudah ditandatangani', score: 3 },
      { key: 'B', text: 'Segera menghubungi sekretaris pimpinan untuk menanyakan pejabat pelaksana harian yang berwenang menandatangani agar warga mendapat kepastian waktu', score: 4 },
      { key: 'C', text: 'Meminta warga tersebut pulang terlebih dahulu dan datang kembali tiga hari lagi ketika kepala dinas sudah berada di kantor', score: 2 },
      { key: 'D', text: 'Meminta maaf dengan tulus, segera berkoordinasi dengan atasan/sekretariat mengenai kewenangan penandatanganan pelaksana harian atau TTE jarak jauh sesuai regulasi, serta memfasilitasi pengiriman dokumen resmi bila belum bisa terbit seketika agar warga tidak menanggung biaya perjalanan ulang', score: 5 },
      { key: 'E', text: 'Menjelaskan bahwa keterlambatan terjadi karena kesibukan kepala dinas di luar kota sehingga di luar tanggung jawab loket', score: 1 },
    ],
  },

  // ==========================================
  // JEJARING KERJA (Soal 74 - 80)
  // ==========================================
  {
    orderNumber: 74,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda ditunjuk mewakili instansi dalam tim kerja gabungan lintas kementerian untuk menyusun pedoman teknis bersama. Pada pertemuan awal, perwakilan dari kementerian lain bersikap dominan dan cenderung mengabaikan masukan teknis dari instansi Anda karena menganggap instansi mereka sebagai *leading sector*. Sikap Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi C (5) menunjukkan asertivitas kolaboratif: menghargai peran koordinator namun menyajikan argumen berbasis data teknis dan irisan dampak lapangan secara konstruktif sehingga kemitraan sejajar terbangun. Opsi A (4) menyampaikan masukan tertulis resmi seusai rapat disertai data pendukung. Opsi E (3) tetap menyimak dan sesekali menyela saat ada kesempatan. Opsi B (2) mengalah sepenuhnya demi menjaga suasana. Opsi D (1) membalas dengan nada konfrontatif atau mengancam keluar dari tim.',
    options: [
      { key: 'A', text: 'Menyusun catatan masukan teknis berbasis data secara rapi seusai rapat untuk dikirimkan ke ketua tim gabungan', score: 4 },
      { key: 'B', text: 'Mengikuti seluruh konsep yang mereka ajukan karena secara struktur mereka memang ditunjuk sebagai koordinator utama', score: 2 },
      { key: 'C', text: 'Menghormati peran mereka sebagai koordinator sekaligus menyampaikan perspektif teknis instansi Anda secara asertif, santun, dan berbasis bukti lapangan agar pedoman yang dihasilkan komprehensif serta mudah diterapkan bersama', score: 5 },
      { key: 'D', text: 'Menghentikan rapat dan menyatakan instansi Anda tidak bersedia menandatangani pedoman jika usulan tidak diakomodasi', score: 1 },
      { key: 'E', text: 'Mendengarkan dominasi pembicaraan mereka sambil menunggu pimpinan instansi Anda turun tangan langsung melobi', score: 3 },
    ],
  },
  {
    orderNumber: 75,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Dua rekan kerja senior di tim Anda sudah berminggu-minggu saling mendiamkan akibat kesalahpahaman pembagian tugas proyek sebelumnya, sehingga alur koordinasi pekerjaan tim saat ini menjadi terhambat. Sebagai anggota tim yang bekerja dengan keduanya, tindakan Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi A (5) bertindak sebagai fasilitator pemulihan hubungan kerja secara bijaksana dan tidak memihak: berbicara personal dengan keduanya, mendorong fokus pada tujuan bersama, dan memfasilitasi dialog profesional. Opsi D (4) menjadi penghubung informasi di antara keduanya sambil mendinginkan suasana. Opsi B (3) melaporkan konflik keduanya kepada atasan langsung agar diselesaikan. Opsi E (2) tidak ikut campur dan fokus bekerja sendiri. Opsi C (1) memihak salah satu yang lebih dekat.',
    options: [
      { key: 'A', text: 'Berbicara secara pribadi dengan masing-masing pihak dengan sikap netral dan penuh hormat, lalu mengajak keduanya berdialog fokus pada kelancaran target tim tanpa mengungkit kesalahan masa lalu', score: 5 },
      { key: 'B', text: 'Melaporkan ketegangan hubungan kerja kedua senior tersebut kepada atasan agar pimpinan segera memindahkan salah satunya', score: 3 },
      { key: 'C', text: 'Mendukung rekan senior yang menurut Anda posisinya paling benar agar koordinasi di sisi Anda tetap berjalan', score: 1 },
      { key: 'D', text: 'Membantu menjembatani penyampaian informasi pekerjaan di antara keduanya sambil perlahan mencairkan suasana kerja', score: 4 },
      { key: 'E', text: 'Tidak mencampuri urusan pribadi mereka dan hanya mengerjakan bagian tugas yang menjadi tanggung jawab Anda saja', score: 2 },
    ],
  },
  {
    orderNumber: 76,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Komunitas relawan literasi daerah mengajukan proposal kerja sama penyediaan pojok baca di ruang tunggu kantor pelayanan Anda tanpa meminta bayaran, namun beberapa rekan internal khawatir kehadiran pihak luar akan mengganggu keamanan ruang kerja. Sebagai pejabat yang berwenang menelaah usulan tersebut, langkah Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi E (5) membuka kolaborasi bermakna dengan mitigasi risiko tata kelola: menyusun kesepakatan batas area publik, jadwal pemeliharaan, dan verifikasi isi koleksi sehingga manfaat publik terwujud dan keamanan kantor tetap terjaga. Opsi B (4) mengajak komunitas berdiskusi untuk menyepakati aturan tata tertib penempatan rak buku di area terbuka. Opsi C (3) menunda keputusan sambil menunggu apakah ada instansi lain yang sudah mencobanya. Opsi A (2) membolehkan tanpa aturan pengawasan. Opsi D (1) menolak mentah-mentah demi menghindari risiko.',
    options: [
      { key: 'A', text: 'Langsung menyetujui pemasangan pojok baca di lobi kantor tanpa perlu membuat aturan pembatasan akses apa pun', score: 2 },
      { key: 'B', text: 'Mengundang perwakilan komunitas berdiskusi mengenai penempatan rak di zona publik serta tata tertib kunjungan relawan', score: 4 },
      { key: 'C', text: 'Menyimpan proposal tersebut sambil menunggu evaluasi apakah kantor dinas lain bersedia menjalin kemitraan serupa', score: 3 },
      { key: 'D', text: 'Menolak usulan kemitraan tersebut sejak awal demi mencegah potensi gangguan keamanan di gedung kantor', score: 1 },
      { key: 'E', text: 'Menyambut baik inisiatif kolaborasi tersebut dengan merancang perjanjian teknis yang mengatur batas zona publik, kurasi koleksi bacaan, serta penanggung jawab bersama agar layanan meningkat tanpa mengganggu keamanan kantor', score: 5 },
    ],
  },
  {
    orderNumber: 77,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Saat menjadi pembicara dalam forum berbagi pengetahuan antarsatuan kerja, seorang peserta dari unit lain mengajukan kritik tajam bahwa data yang disajikan unit Anda selama ini sering tidak sinkron dengan kondisi lapangan mereka. Respons Anda di depan forum adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi D (5) merespons kritik dengan kedewasaan profesional: berterima kasih atas umpan balik lapangan, menjelaskan metodologi secara transparan, serta langsung mengajak berkolaborasi menyelaraskan titik sinkronisasi data seusai forum. Opsi B (4) menerima masukan dengan terbuka dan berjanji mengecek ulang perbedaan data tersebut bersama tim internal. Opsi A (3) menjelaskan bahwa sumber data unit Anda berasal dari laporan resmi sistem pusat. Opsi C (2) menyarankan pembahasan di luar forum karena memakan waktu. Opsi E (1) membantah keras dan menyalahkan unit penanya.',
    options: [
      { key: 'A', text: 'Menjelaskan bahwa angka yang Anda paparkan diambil langsung dari basis data pusat sehingga tanggung jawab input berada di daerah', score: 3 },
      { key: 'B', text: 'Menerima kritik tersebut dengan lapang dada dan mencatatnya untuk ditelusuri ulang bersama tim data unit Anda', score: 4 },
      { key: 'C', text: 'Mengalihkan pembicaraan ke slide berikutnya dan mengatakan perbedaan angka teknis akan dibahas lain waktu', score: 2 },
      { key: 'D', text: 'Mengapresiasi masukan kritis tersebut dengan terbuka, menjelaskan metode pengumpulan data secara objektif, dan mengajak perwakilan unit tersebut duduk bersama seusai acara untuk memetakan akar ketidaksinkronan dan menyepakati kanal rekonsiliasi data', score: 5 },
      { key: 'E', text: 'Menegaskan bahwa data unit Anda sudah tervalidasi secara resmi sehingga kemungkinan unit penanyalah yang kurang tepat membaca lapangan', score: 1 },
    ],
  },
  {
    orderNumber: 78,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda memperoleh kesempatan mengikuti pelatihan manajemen proyek tingkat nasional bersama peserta dari berbagai instansi pemerintah pusat, BUMN, dan swasta. Setelah pelatihan berakhir, cara terbaik Anda memelihara jejaring yang telah terbentuk adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi B (5) menjaga jejaring kerja berkelanjutan yang produktif dan etis: membangun komunitas praktik (berbagi pembaruan regulasi, studi kasus, dan konsultasi lintas instansi) serta menularkan jejaring/ilmu tersebut kepada tim internal kantor. Opsi E (4) tetap menjaga silaturahmi di grup alumni pelatihan dan aktif berdiskusi saat ada isu relevan. Opsi A (3) menyimpan kontak mereka untuk dihubungi hanya ketika butuh bantuan dinas. Opsi C (2) sekadar mengikuti akun media sosial mereka tanpa interaksi. Opsi D (1) mengakhiri komunikasi setelah sertifikat terbit.',
    options: [
      { key: 'A', text: 'Menyimpan daftar kontak para peserta untuk dihubungi sewaktu-waktu apabila instansi Anda membutuhkan bantuan perizinan', score: 3 },
      { key: 'B', text: 'Menginisiasi pertukaran praktik baik (best practices) secara berkala melalui forum alumni lintas sektor serta menghubungkan rekan tim kantor Anda dengan jejaring pakar tersebut untuk kolaborasi peningkatan kinerja', score: 5 },
      { key: 'C', text: 'Saling mengikuti akun media sosial pribadi agar tetap mengetahui kabar karier masing-masing peserta', score: 2 },
      { key: 'D', text: 'Menganggap hubungan selesai setelah pelatihan usai karena tugas utama Anda kembali fokus di instansi sendiri', score: 1 },
      { key: 'E', text: 'Tetap aktif menyapa dan berdiskusi secara konstruktif dalam grup alumni pelatihan ketika ada topik kebijakan yang relevan', score: 4 },
    ],
  },
  {
    orderNumber: 79,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Dalam penyusunan acara seminar nasional instansi, vendor katering mitra langganan menginformasikan tiga jam sebelum acara bahwa kendaraan pengantar makanan mengalami kecelakaan lalu lintas ringan sehingga pengiriman makan siang dipastikan terlambat 90 menit. Sebagai penanggung jawab konsumsi dan kemitraan, tindakan Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi C (5) menggabungkan ketenangan krisis, verifikasi kondisi mitra, aktivasi rencana cadangan cepat (mencari penyedia terdekat/kudapan penyangga sambil menyepakati pembagian tanggung jawab dengan vendor), serta penyesuaian jadwal istirahat bersama panitia acara. Opsi A (4) berkoordinasi dengan panitia untuk memundurkan jadwal istirahat makan siang sambil meminta vendor mengirim armada pengganti. Opsi D (3) mendesak vendor segera menyewa ojek daring untuk mengangkut sebagian makanan dulu. Opsi B (2) memarahi vendor dan memutus kontrak seketika tanpa mencari solusi makan siang peserta. Opsi E (1) membiarkan peserta menunggu lapar.',
    options: [
      { key: 'A', text: 'Segera berkoordinasi dengan ketua panitia untuk menyesuaikan susunan sesi istirahat sambil memantau armada pengganti dari vendor', score: 4 },
      { key: 'B', text: 'Memarahi pimpinan vendor lewat telepon dan langsung membatalkan kerja sama tanpa mencari pasokan makanan pengganti', score: 2 },
      { key: 'C', text: 'Memastikan kondisi keselamatan pengemudi vendor terlebih dahulu, segera mengaktifkan skema cadangan pengadaan kudapan atau mitra penyedia terdekat guna mengantisipasi keterlambatan, serta berkoordinasi dengan panitia menyesuaikan jeda acara agar peserta tetap terlayani nyaman', score: 5 },
      { key: 'D', text: 'Meminta vendor mengirimkan sebagian kotak makanan menggunakan jasa kurir motor seadanya secara bertahap', score: 3 },
      { key: 'E', text: 'Mengumumkan kepada peserta bahwa makan siang ditunda satu setengah jam akibat kelalaian vendor katering', score: 1 },
    ],
  },
  {
    orderNumber: 80,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Seorang rekan kerja di bidang sebelah sering kali enggan membagikan informasi pembaruan jadwal rapat koordinasi yang ia terima lebih awal karena menganggap itu keunggulan informasi unitnya sendiri. Sikap Anda menghadapi pola kerja tertutup tersebut adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi A (5) menyelesaikan silo informasi secara konstruktif: mengajak berdiskusi pentingnya transparansi demi keberhasilan bersama sekaligus mengusulkan sistem kalender/kanal koordinasi terpusat agar seluruh unit mendapat informasi serentak. Opsi D (4) rutin menanyakan perkembangan jadwal kepadanya dengan ramah sambil membiasakan diri berbagi informasi lebih dulu sebagai teladan. Opsi B (3) meminta sekretariat pimpinan langsung mengirim undangan ke semua bidang. Opsi C (2) membalas dengan ikut menyembunyikan informasi dari unit Anda. Opsi E (1) mengeluhkan sikapnya di belakang kepada rekan lain.',
    options: [
      { key: 'A', text: 'Membuka komunikasi hangat dengannya tentang dampak keterlambatan informasi terhadap target bersama, memberi contoh aktif berbagi informasi, serta mengusulkan kanal kalender koordinasi terpadu bagi seluruh bidang', score: 5 },
      { key: 'B', text: 'Meminta bagian tata usaha pimpinan agar selalu mengirimkan salinan jadwal langsung ke surel setiap bidang', score: 3 },
      { key: 'C', text: 'Membalas sikapnya dengan tidak membagikan informasi kegiatan unit Anda agar ia merasakan dampak yang sama', score: 2 },
      { key: 'D', text: 'Lebih proaktif bertanya kepadanya secara ramah setiap pagi sambil tetap terbuka membagikan pembaruan jadwal dari tim Anda', score: 4 },
      { key: 'E', text: 'Membicarakan sifat egoisnya kepada rekan-rekan bidang lain agar mereka berhati-hati saat bekerja sama dengannya', score: 1 },
    ],
  },

  // ==========================================
  // SOSIAL BUDAYA (Soal 81 - 87)
  // ==========================================
  {
    orderNumber: 81,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Anda ditugaskan memimpin proyek pembangunan puskesmas pembantu di sebuah wilayah adat yang masyarakatnya memiliki keyakinan kuat mengenai batas lahan sakral dan hari-hari pantangan menebang pohon. Rencana desain awal dari pusat kebetulan beririsan dengan area batas yang dianggap sakral oleh tetua adat. Langkah Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi D (5) mengedepankan dialog kultural bermartabat sekaligus solusi teknis adaptif tanpa mengorbankan kualitas layanan kesehatan maupun mencederai keyakinan adat warga. Opsi B (4) menunda pengerjaan dan meminta tokoh masyarakat mengusulkan lahan alternatif di desa tersebut. Opsi A (3) meminta aparat kecamatan menegosiasikan kompensasi ganti rugi adat. Opsi E (2) mengikuti sepenuhnya desain pusat namun mengadakan ritual selamatan sesuai adat. Opsi C (1) tetap membangun di titik awal karena lahan berstatus aset negara.',
    options: [
      { key: 'A', text: 'Meminta camat memimpin negosiasi pembayaran kompensasi adat agar lahan sakral tetap dapat dipakai membangun puskesmas', score: 3 },
      { key: 'B', text: 'Menghentikan sementara rencana lokasi dan meminta kepala desa mencarikan lahan pengganti yang sepenuhnya bebas sengketa adat', score: 4 },
      { key: 'C', text: 'Tetap melanjutkan pembangunan sesuai peta koordinat pusat karena tanah tersebut sudah tercatat sebagai aset resmi pemerintah', score: 1 },
      { key: 'D', text: 'Bersilaturahmi dengan para tetua adat, mendengarkan sejarah dan batas nilai sakral wilayah tersebut secara hormat, lalu bersama tim teknis serta warga mengkaji penyesuaian tata letak atau alternatif lahan sekitar yang tetap strategis bagi layanan kesehatan', score: 5 },
      { key: 'E', text: 'Meminta tokoh adat melakukan upacara permohonan izin agar desain bangunan dari pusat tidak perlu diubah sama sekali', score: 2 },
    ],
  },
  {
    orderNumber: 82,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Di kantor Anda yang memiliki pegawai lintas generasi (generasi senior menjelang pensiun dan generasi Z yang baru lulus), sering terjadi ketegangan saat rapat karena perbedaan gaya komunikasi: pegawai muda terbiasa berbicara sangat langsung tanpa basa-basi, sementara pegawai senior merasa hal itu kurang santun. Sebagai anggota tim lintas generasi, peran Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi E (5) menjembatani kesenjangan antargenerasi dengan membangun kesalingpahaman dua arah: mengajak generasi muda mengemas kelugasan dengan etika hormat, serta mengajak generasi senior melihat niat baik dan kecepatan ide pegawai muda. Opsi C (4) mengingatkan rekan muda secara pribadi agar lebih memperhatikan tata krama saat berbicara dengan senior. Opsi A (3) mengusulkan aturan tata tertib berbicara bergiliran dalam rapat. Opsi D (2) menyarankan tim muda dan senior dibagi ke proyek terpisah. Opsi B (1) membela gaya komunikasi satu generasi saja.',
    options: [
      { key: 'A', text: 'Mengusulkan kepada pimpinan rapat agar dibuat aturan waktu dan tata cara penyampaian pendapat yang baku bagi semua peserta', score: 3 },
      { key: 'B', text: 'Mendukung penuh gaya bicara pegawai muda karena di era modern efisiensi gagasan lebih penting daripada kesopanan formal', score: 1 },
      { key: 'C', text: 'Berbicara santai dengan rekan-rekan muda di luar rapat untuk menyarankan penggunaan bahasa yang lebih santun saat berhadapan dengan senior', score: 4 },
      { key: 'D', text: 'Menyarankan agar pegawai muda dan pegawai senior ditempatkan pada tim kerja terpisah supaya tidak sering berselisih', score: 2 },
      { key: 'E', text: 'Menjadi jembatan komunikasi antargenerasi dengan mengajak rekan muda menyalurkan gagasan lugas secara santun dan mengajak rekan senior mengapresiasi antusiasme serta sudut pandang segar pegawai muda', score: 5 },
    ],
  },
  {
    orderNumber: 83,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Pada suatu acara ramah tamah warga perumahan, seorang tetangga melontarkan komentar merendahkan mengenai kebiasaan memasak dan tradisi keluarga pendatang baru yang berasal dari provinsi berbeda karena dianggap berbau menyengat. Sikap Anda yang berada di dekat percakapan tersebut adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi B (5) meredam prasangka kultural secara halus dan membangun empati lintas budaya serta mencari solusi harmonis bila memang ada isu teknis ventilasi lingkungan, tanpa mempermalukan siapa pun. Opsi D (4) mengalihkan pembicaraan ke topik positif tentang keragaman kuliner Nusantara. Opsi A (3) diam saja agar tidak memperpanjang perdebatan di acara santai. Opsi C (2) langsung memarahi tetangga tersebut di depan tamu lain. Opsi E (1) menyetujui komentarnya agar dianggap kompak oleh tetangga lama.',
    options: [
      { key: 'A', text: 'Memilih diam dan segera menjauh dari kelompok percakapan tersebut agar tidak ikut terlibat perdebatan antarwarga', score: 3 },
      { key: 'B', text: 'Menanggapi secara tenang dan bersahabat dengan menjelaskan keunikan kekayaan kuliner daerah Nusantara serta mengajak warga saling mengenal lebih dekat agar perbedaan tidak menjadi sumber prasangka', score: 5 },
      { key: 'C', text: 'Menegur keras tetangga tersebut di hadapan seluruh tamu karena komentarnya bersifat diskriminatif', score: 2 },
      { key: 'D', text: 'Mengalihkan topik obrolan dengan menceritakan pengalaman menyenangkan saat mencicipi makanan khas berbagai daerah', score: 4 },
      { key: 'E', text: 'Ikut mengiyakan keluhan tetangga tersebut supaya dianggap sejalan oleh warga lama kompleks perumahan', score: 1 },
    ],
  },
  {
    orderNumber: 84,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Saat Anda mengikuti program pertukaran pegawai selama tiga bulan di provinsi dengan budaya dan bahasa daerah yang sama sekali berbeda, beberapa rekan kerja di sana kerap berkomunikasi dalam bahasa daerah setempat saat istirahat maupun diskusi ringan sehingga Anda merasa terasing. Sikap adaptif Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi A (5) menunjukkan adaptabilitas sosial budaya tinggi: proaktif belajar kosakata dasar bahasa daerah sebagai bentuk respek, sambil berkomunikasi hangat meminta izin atau penjelasan dalam bahasa Indonesia bila terkait topik pekerjaan bersama. Opsi C (4) meminta rekan kerja menerjemahkan bagian penting diskusi pekerjaan ke dalam bahasa Indonesia secara ramah. Opsi D (3) tersenyum menyimak saja sambil perlahan menangkap artinya. Opsi B (2) mengeluhkan sikap mereka karena tidak memakai bahasa Indonesia di kantor. Opsi E (1) menarik diri dan hanya bergaul dengan sesama perantau.',
    options: [
      { key: 'A', text: 'Berinisiatif mempelajari kosakata serta ungkapan dasar budaya setempat dengan antusias, sambil secara ramah mengajak rekan kerja menggunakan bahasa Indonesia saat membahas substansi pekerjaan bersama', score: 5 },
      { key: 'B', text: 'Menegur rekan kerja tersebut bahwa kantor pemerintah wajib menggunakan bahasa Indonesia setiap saat termasuk saat jam istirahat', score: 2 },
      { key: 'C', text: 'Menyampaikan secara sopan bahwa Anda belum memahami bahasa daerah setempat dan memohon diskusi pekerjaan disampaikan dalam bahasa Indonesia', score: 4 },
      { key: 'D', text: 'Tetap duduk bersama mereka sambil tersenyum dan menebak-nebak topik obrolan tanpa ikut berbicara', score: 3 },
      { key: 'E', text: 'Menghabiskan waktu istirahat sendirian di ruang kerja atau hanya berkumpul dengan pegawai yang berasal dari daerah sama', score: 1 },
    ],
  },
  {
    orderNumber: 85,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Instansi Anda berencana menyelenggarakan kegiatan bakti sosial di panti asuhan dan panti jompo dalam rangka ulang tahun instansi. Sebagian panitia mengusulkan hanya mengunjungi panti yang berafiliasi dengan agama mayoritas pegawai saja agar pembagian donasi lebih praktis. Pendapat dan sikap Anda dalam rapat panitia adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi C (5) menegakkan nilai pelayanan inklusif ASN lintas golongan tanpa diskriminasi, memastikan manfaat bakti sosial menjangkau kelompok rentan lintas latar belakang secara adil dan proporsional. Opsi E (4) mengusulkan membagi donasi ke dua panti berbeda latar belakang agar lebih merata. Opsi B (3) menyarankan mengganti lokasi ke panti milik pemerintah daerah yang bersifat umum. Opsi A (2) mengikuti keputusan mayoritas panitia demi kepraktisan logistik. Opsi D (1) menolak ikut menyumbang jika tidak sesuai kelompok sendiri.',
    options: [
      { key: 'A', text: 'Menyetujui usulan tersebut demi efisiensi transportasi dan keseragaman acara doa bersama di lokasi', score: 2 },
      { key: 'B', text: 'Menyarankan agar bakti sosial dipusatkan saja ke panti sosial milik pemerintah daerah agar netral', score: 3 },
      { key: 'C', text: 'Mengusulkan secara santun agar kegiatan bakti sosial dilaksanakan secara inklusif lintas latar belakang sesuai kebutuhan panti yang paling membutuhkan, mencerminkan semangat ASN sebagai pelayan seluruh elemen masyarakat', score: 5 },
      { key: 'D', text: 'Menarik diri dari kepanitiaan dan menolak menyumbang apabila pilihan lokasi tidak sesuai dengan usulan pribadi Anda', score: 1 },
      { key: 'E', text: 'Mengusulkan agar anggaran donasi dibagi secara proporsional ke beberapa panti dari latar belakang berbeda di wilayah sekitar', score: 4 },
    ],
  },
  {
    orderNumber: 86,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Di lingkungan tempat tinggal Anda, terdapat keluarga penyandang disabilitas mental ringan yang sering dijauhi bahkan dijadikan bahan gunjingan oleh sebagian warga karena kurangnya pemahaman mengenai kondisi kesehatan jiwa. Sebagai warga yang peduli dan aparatur negara, langkah Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi E (5) menggabungkan empati personal, penghentian stigma, serta kolaborasi edukasi kesehatan jiwa bersama RT/puskesmas agar tercipta lingkungan sosial yang suportif dan bermartabat. Opsi B (4) bersikap ramah terhadap keluarga tersebut dan menasihati tetangga terdekat agar tidak menggunjingkan mereka. Opsi A (3) tidak ikut menggunjing dan menyapa seperlunya bila berpapasan. Opsi D (2) menyarankan keluarga tersebut dipindahkan ke panti perawatan khusus. Opsi C (1) ikut membatasi interaksi demi menghindari hal tak terduga.',
    options: [
      { key: 'A', text: 'Tidak ikut menggunjingkan keluarga tersebut dan tetap menyapa mereka secara wajar apabila berpapasan di jalan', score: 3 },
      { key: 'B', text: 'Menunjukkan sikap ramah kepada keluarga tersebut serta meluruskan pandangan tetangga terdekat agar berhenti memberikan stigma negatif', score: 4 },
      { key: 'C', text: 'Ikut menjaga jarak aman dari rumah tersebut agar keluarga Anda merasa lebih tenang', score: 1 },
      { key: 'D', text: 'Mengusulkan kepada Ketua RT agar meminta keluarga tersebut merawat anggotanya di panti rehabilitasi luar kota', score: 2 },
      { key: 'E', text: 'Merangkul keluarga tersebut secara manusiawi, menghentikan stigma di lingkungan sekitar, serta berkoordinasi dengan Ketua RT dan puskesmas setempat untuk memberikan edukasi kesehatan jiwa serta pendampingan sosial yang layak', score: 5 },
    ],
  },
  {
    orderNumber: 87,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Saat mendampingi kunjungan tamu resmi dari luar negeri di museum sejarah daerah, Anda melihat seorang rekan panitia lokal tanpa sengaja bersikap kurang sesuai dengan etiket budaya tamu tersebut terkait cara penyajian jamuan, sehingga tamu tampak sedikit terkejut. Tindakan Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi D (5) sigap memperbaiki situasi dengan elegan tanpa mempermalukan rekan panitia di depan tamu, menyesuaikan jamuan secara ramah, serta menyampaikan catatan etika lintas budaya secara pribadi seusai acara. Opsi A (4) segera mengambil alih penyajian dengan cara yang lebih tepat sambil tersenyum kepada tamu. Opsi B (3) berbisik kepada rekan tersebut di tempat untuk mengubah caranya. Opsi E (2) membiarkannya karena tamu luar negeri harus memahami budaya Indonesia. Opsi C (1) menegur rekan Anda di depan tamu agar tamu tahu pihak Anda profesional.',
    options: [
      { key: 'A', text: 'Segera membantu melayani jamuan tamu dengan tata cara yang sesuai sambil mengalihkan suasana agar kembali cair', score: 4 },
      { key: 'B', text: 'Menarik lengan rekan panitia tersebut dan berbisik cepat memintanya segera mengganti cara penyajiannya', score: 3 },
      { key: 'C', text: 'Menegur kesalahan rekan Anda secara terbuka di hadapan tamu agar tamu melihat ketegasan standar protokol Anda', score: 1 },
      { key: 'D', text: 'Menjaga kehangatan suasana dengan sigap menyesuaikan penyajian secara elegan tanpa mempermalukan rekan Anda, lalu memberikan pemahaman etiket lintas budaya kepada rekan tersebut secara pribadi setelah acara', score: 5 },
      { key: 'E', text: 'Membiarkannya saja karena tamu asinglah yang seharusnya beradaptasi dengan kebiasaan lokal tuan rumah', score: 2 },
    ],
  },

  // ==========================================
  // TEKNOLOGI INFORMASI & KOMUNIKASI (Soal 88 - 95)
  // ==========================================
  {
    orderNumber: 88,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat menguji aplikasi layanan publik baru milik instansi sebelum diluncurkan ke masyarakat, Anda menemukan sebuah celah logika sederhana di mana pengguna dapat melihat data riwayat pengajuan milik pengguna lain hanya dengan mengganti angka ID pada alamat URL peramban. Sementara itu, jadwal peluncuran resmi oleh kepala daerah tinggal dua hari lagi. Sikap Anda adalah...',
    explanation:
      'Aspek TIK: Opsi C (5) memprioritaskan perlindungan data pribadi dan keamanan siber sebelum rilis publik: mendokumentasikan celah (*IDOR*), segera mengeskalasikan ke pimpinan dan tim pengembang dengan rekomendasi perbaikan validasi otorisasi, serta menyarankan penundaan rilis fitur berisiko hingga tertambal. Opsi A (4) langsung melapor kepada tim pengembang TI agar celah tersebut diperbaiki sebelum hari peluncuran. Opsi B (3) menanyakan ke rekan sesama penguji apakah celah itu berbahaya. Opsi D (2) tetap membiarkan rilis berjalan lalu menambalnya setelah peluncuran. Opsi E (1) mempublikasikan temuan celah itu di media sosial.',
    options: [
      { key: 'A', text: 'Segera melaporkan temuan celah URL tersebut kepada tim programmer TI agar segera diperbaiki sebelum peluncuran', score: 4 },
      { key: 'B', text: 'Mendiskusikan temuan tersebut dengan sesama staf penguji untuk memastikan apakah masyarakat umum akan menyadari celah angka ID itu', score: 3 },
      { key: 'C', text: 'Mendokumentasikan bukti celah keamanan data tersebut secara rinci, segera mengeskalasikannya kepada tim pengembang dan pimpinan proyek untuk perbaikan kontrol akses wajib sebelum rilis, serta merekomendasikan penundaan rilis publik bila tambalan keamanan belum terverifikasi', score: 5 },
      { key: 'D', text: 'Tetap melanjutkan acara peluncuran resmi karena jadwal kepala daerah sudah ditetapkan, lalu menambal aplikasi pada pembaruan bulan depan', score: 2 },
      { key: 'E', text: 'Mengunggah temuan celah keamanan tersebut ke forum teknologi publik agar vendor pengembang mendapat tekanan untuk cepat bertindak', score: 1 },
    ],
  },
  {
    orderNumber: 89,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Instansi Anda berencana memanfaatkan kecerdasan buatan generatif (*generative AI*) untuk membantu pegawai menyusun ringkasan draf naskah dinas. Sebagai koordinator transformasi digital unit kerja, langkah pengendalian TIK yang paling tepat Anda usulkan agar penggunaannya aman dan akurat adalah...',
    explanation:
      'Aspek TIK: Opsi A (5) memahami peluang sekaligus risiko AI (kebocoran data rahasia ke server eksternal dan halusinasi fakta): menyusun pedoman larangan mengunggah data sensitif/pribadi, mewajibkan verifikasi fakta oleh manusia (*human-in-the-loop*), dan memberi pelatihan *prompting* yang etis. Opsi D (4) mengingatkan pegawai agar selalu membaca ulang hasil draf AI sebelum ditandatangani. Opsi B (3) membatasi akses AI hanya untuk pejabat eselon tertentu. Opsi E (2) melarang total penggunaan AI apa pun. Opsi C (1) memperbolehkan mengunggah dokumen rahasia apa pun agar ringkasan cepat jadi.',
    options: [
      { key: 'A', text: 'Menyusun pedoman pemanfaatan AI yang melarang pengunggahan data rahasia maupun data pribadi warga ke layanan publik eksternal, mewajibkan verifikasi akurasi oleh pegawai sebelum naskah disahkan, dan menyelenggarakan sosialisasi penggunaannya', score: 5 },
      { key: 'B', text: 'Membatasi penggunaan perangkat AI hanya pada komputer pimpinan dan staf khusus humas', score: 3 },
      { key: 'C', text: 'Mendorong seluruh pegawai mengunggah langsung seluruh dokumen rapat internal ke aplikasi AI gratis agar ringkasan selesai dalam hitungan detik', score: 1 },
      { key: 'D', text: 'Mengingatkan rekan kerja agar selalu memeriksa ulang hasil tulisan AI supaya tidak ada kesalahan ketik', score: 4 },
      { key: 'E', text: 'Melarang keras seluruh pegawai memanfaatkan teknologi kecerdasan buatan dalam pekerjaan administrasi kantor', score: 2 },
    ],
  },
  {
    orderNumber: 90,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda mengamati bahwa tim kerja Anda masih sering bertukar puluhan versi file dokumen perencanaan melalui aplikasi pesan singkat dengan nama file seperti "Laporan_Final_Revisi3_FixBanget.docx", sehingga sering terjadi kesalahan memakai draf lama. Solusi berbasis TIK yang Anda terapkan adalah...',
    explanation:
      'Aspek TIK: Opsi D (5) menata kolaborasi digital berbasis *single source of truth*: memigrasikan dokumen ke ruang kerja *cloud* resmi instansi dengan kontrol versi, hak akses jelas, serta konvensi penamaan baku. Opsi B (4) membuat folder penyimpanan bersama dan menyepakati aturan penamaan file beserta tanggal. Opsi C (3) menunjuk satu staf khusus sebagai pengumpul seluruh revisi file dari rekan lain. Opsi A (2) membatasi pengiriman revisi hanya lewat surel. Opsi E (1) membiarkan pola lama karena sudah terbiasa.',
    options: [
      { key: 'A', text: 'Meminta seluruh anggota tim mengirimkan file revisi hanya melalui surel resmi agar riwayat lampirannya mudah dicari', score: 2 },
      { key: 'B', text: 'Membuat folder penyimpanan bersama dan menyepakati format penamaan berkas yang mencantumkan tanggal serta nomor versi', score: 4 },
      { key: 'C', text: 'Menunjuk satu orang koordinator dokumen yang bertugas menggabungkan seluruh perubahan dari rekan tim secara manual setiap sore', score: 3 },
      { key: 'D', text: 'Menginisiasi penggunaan ruang kerja dokumen kolaboratif berbasis cloud resmi instansi sebagai sumber tunggal (single source of truth) yang dilengkapi riwayat versi, pengaturan hak akses, dan konvensi penamaan baku', score: 5 },
      { key: 'E', text: 'Tetap menggunakan cara pengiriman melalui aplikasi pesan singkat karena paling cepat dibuka dari ponsel masing-masing', score: 1 },
    ],
  },
  {
    orderNumber: 91,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Dalam sebuah grup percakapan resmi kantor, seorang rekan menyebarkan informasi mendadak mengenai perubahan kebijakan tunjangan kinerja dari sebuah situs web berita yang alamat domainnya tampak mencurigakan dan belum ada pengumuman resmi di portal kepegawaian. Tindakan Anda adalah...',
    explanation:
      'Aspek TIK: Opsi B (5) menerapkan verifikasi sumber resmi, mencegah kepanikan/disinformasi internal dengan menenangkan rekan secara santun, dan membagikan rujukan kanal pengumuman resmi instansi. Opsi E (4) mengecek ke portal resmi terlebih dahulu lalu menyampaikan di grup bahwa belum ada edaran resmi. Opsi A (3) diam saja dan tidak meneruskan tautan itu ke siapa pun. Opsi D (2) ikut bertanya apakah ada yang sudah menerima pencairan. Opsi C (1) meneruskan berita tersebut ke grup unit lain.',
    options: [
      { key: 'A', text: 'Tidak membuka tautan tersebut dan memilih diam di grup agar tidak memicu perdebatan dengan pengirim pesan', score: 3 },
      { key: 'B', text: 'Memeriksa langsung ke portal resmi kepegawaian serta kanal regulasi pemerintah, lalu menyampaikan klarifikasi santun di grup beserta rujukan sumber resmi agar rekan kerja tidak terpapar disinformasi atau tautan berbahaya', score: 5 },
      { key: 'C', text: 'Langsung meneruskan tautan berita tersebut ke grup bagian keuangan agar segera dipelajari lebih lanjut', score: 1 },
      { key: 'D', text: 'Ikut berkomentar di grup menanyakan kapan kebijakan baru tersebut mulai berlaku tanpa mengecek sumber aslinya', score: 2 },
      { key: 'E', text: 'Mengecek situs web kepegawaian dan mengabarkan di grup bahwa belum ada pengumuman resmi mengenai hal tersebut', score: 4 },
    ],
  },
  {
    orderNumber: 92,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat Anda harus menyajikan laporan kinerja tahunan di hadapan pimpinan dan pemangku kepentingan, Anda diberikan data mentah berisi ribuan baris tabel transaksi layanan. Agar pemaparan Anda efektif, komunikatif, dan membantu pengambilan keputusan strategis, pemanfaatan TIK yang Anda lakukan adalah...',
    explanation:
      'Aspek TIK: Opsi E (5) mengolah data mentah menjadi visualisasi informatif dan interaktif (grafik tren, anomali, perbandingan target vs realisasi) yang akurat secara statistik beserta ringkasan wawasan (*insights*) yang siap ditindaklanjuti. Opsi C (4) mengolah tabel ringkas di spreadsheet dan membuat grafik batang untuk slide presentasi. Opsi A (3) merangkum rata-rata totalnya saja ke dalam beberapa poin teks di slide. Opsi D (2) menampilkan tangkapan layar tabel Excel mentah ke dalam slide. Opsi B (1) membacakan seluruh baris tabel utama dari dokumen cetak.',
    options: [
      { key: 'A', text: 'Menghitung total keseluruhan saja lalu menuliskannya dalam bentuk poin-poin paragraf pada slide presentasi', score: 3 },
      { key: 'B', text: 'Mencetak seluruh halaman tabel Excel lalu membacakannya satu per satu sesuai urutan bulan', score: 1 },
      { key: 'C', text: 'Meringkas data menggunakan tabel pivot di spreadsheet dan menampilkan beberapa grafik batang utama di slide presentasi', score: 4 },
      { key: 'D', text: 'Menampilkan tangkapan layar langsung dari lembar kerja Excel mentah ke dalam slide agar tampak otentik', score: 2 },
      { key: 'E', text: 'Mengolah dan memvalidasi data mentah menjadi dasbor atau grafik visualisasi yang jernih (menyoroti tren, capaian target, dan titik kendala) serta menyajikannya bersama rekomendasi keputusan berbasis data', score: 5 },
    ],
  },
  {
    orderNumber: 93,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Akun media sosial pribadi seorang rekan kerja Anda yang cukup dikenal publik memuat keluhan emosional mengenai kebijakan internal kantor dan menyebut nama pejabat di instansi Anda secara terbuka. Sebagai teman dekatnya sekaligus sesama ASN, tindakan Anda adalah...',
    explanation:
      'Aspek TIK: Opsi C (5) menjaga etika bermedia sosial ASN dan reputasi instansi secara empatik: menghubungi teman secara pribadi agar segera menghapus unggahan demi kebaikannya, mendengarkan keluhannya, dan mengarahkannya menyampaikan aspirasi melalui mekanisme internal yang sah. Opsi A (4) segera mengirim pesan pribadi menyarankan agar unggahan itu dihapus karena berisiko melanggar disiplin ASN. Opsi D (3) mengingatkan secara umum di obrolan santai tentang aturan bermedia sosial ASN. Opsi E (2) diam saja karena itu akun pribadi di luar jam kerja. Opsi B (1) ikut berkomentar mendukung atau membagikan unggahannya.',
    options: [
      { key: 'A', text: 'Segera mengirim pesan pribadi kepadanya agar menghapus unggahan tersebut sebelum menyebar lebih luas dan menimbulkan sanksi disiplin', score: 4 },
      { key: 'B', text: 'Memberikan tanda suka dan komentar simpati pada unggahan tersebut sebagai bentuk dukungan moral kepada sahabat', score: 1 },
      { key: 'C', text: 'Segera menghubunginya secara pribadi dengan empati untuk mendengarkan masalahnya, menyarankan penghapusan unggahan demi menghindari pelanggaran etika digital ASN, serta membantunya menyalurkan keberatan lewat saluran internal resmi', score: 5 },
      { key: 'D', text: 'Membahas bahaya jejak digital di grup percakapan umum tanpa menyebut langsung unggahan teman Anda tersebut', score: 3 },
      { key: 'E', text: 'Membiarkannya karena setiap warga negara memiliki kebebasan berekspresi di akun media sosial pribadinya masing-masing', score: 2 },
    ],
  },
  {
    orderNumber: 94,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda diminta mengelola ruang penyimpanan komputer kantor yang hampir penuh oleh ribuan berkas foto dokumentasi kegiatan bertahun-tahun dan arsip surat yang berantakan. Langkah penataan arsip digital yang paling efektif dan aman Anda lakukan adalah...',
    explanation:
      'Aspek TIK: Opsi A (5) menerapkan manajemen arsip elektronik yang terstruktur dan aman: melakukan klasifikasi folder berdasarkan tahun/kategori, menghapus duplikat setelah verifikasi, melakukan pencadangan (*backup*) ke penyimpanan resmi/cloud sebelum pembersihan lokal, dan memastikan dokumen penting tetap terlindungi. Opsi D (4) memindahkan file foto lama ke hard disk eksternal kantor agar ruang komputer kembali lega. Opsi C (3) menghapus file yang berukuran paling besar saja. Opsi E (2) mengajukan pembelian komputer baru. Opsi B (1) memformat ulang atau menghapus seluruh folder lama sekaligus tanpa cadangan.',
    options: [
      { key: 'A', text: 'Mengklasifikasikan arsip berdasarkan tahun dan jenis kegiatan, membersihkan berkas duplikat yang terverifikasi, memindahkan arsip inaktif ke media cadangan (backup) resmi instansi sebelum menghapus salinan lokal berlebih, serta mencatat indeks arsipnya', score: 5 },
      { key: 'B', text: 'Menghapus seluruh folder kegiatan lebih dari dua tahun lalu secara sekaligus agar kapasitas penyimpanan segera kosong', score: 1 },
      { key: 'C', text: 'Mencari dan menghapus file video atau foto yang ukurannya paling besar agar pekerjaan hari ini bisa disimpan', score: 3 },
      { key: 'D', text: 'Menyalin semua folder lama ke sebuah hard disk eksternal lalu menghapusnya dari komputer kerja', score: 4 },
      { key: 'E', text: 'Mengajukan pengadaan komputer dengan kapasitas penyimpanan baru tanpa merapikan arsip yang sudah ada', score: 2 },
    ],
  },
  {
    orderNumber: 95,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat instansi melaksanakan sosialisasi program baru secara hibrida (tatap muka dan daring via Zoom), koneksi audio di ruang rapat utama tiba-tiba terputus bagi puluhan peserta daring tepat ketika narasumber utama baru memulai paparan. Sebagai operator TIK acara, tindakan cepat Anda adalah...',
    explanation:
      'Aspek TIK: Opsi B (5) bertindak tenang dan terkoordinasi: memberi tahu peserta daring lewat kolom chat agar tidak keluar ruangan, mengaktifkan perangkat audio/hotspot cadangan seketika, memberi sinyal singkat kepada moderator tanpa membuat panik forum, dan memastikan suara kembali jernih beserta rekaman cadangan berjalan. Opsi E (4) segera memeriksa kabel mikrofon/pengaturan Zoom dan mengaktifkan suara laptop cadangan. Opsi C (3) meminta narasumber berhenti berbicara selama 10 menit sambil memperbaiki jaringan. Opsi A (2) membiarkan peserta daring menyimak lewat slide saja. Opsi D (1) menutup sesi Zoom.',
    options: [
      { key: 'A', text: 'Membiarkan acara terus berjalan untuk peserta tatap muka sementara peserta daring membaca materi slide di layar saja', score: 2 },
      { key: 'B', text: 'Segera menginformasikan kendala teknis singkat melalui kolom obrolan daring agar peserta tetap tenang menunggu, beralih cepat ke perangkat mikrofon/jaringan cadangan, memberi sinyal terkoordinasi kepada moderator, serta memastikan audio dan perekaman kembali normal', score: 5 },
      { key: 'C', text: 'Memotong langsung pembicaraan narasumber dengan suara keras dan meminta acara dihentikan sampai jaringan utama pulih', score: 3 },
      { key: 'D', text: 'Mengakhiri ruang rapat daring lebih awal dan berjanji mengirimkan salinan bahan presentasi PDF setelah acara selesai', score: 1 },
      { key: 'E', text: 'Cepat-cepat mengganti sumber mikrofon pada pengaturan aplikasi ke mikrofon laptop cadangan yang sudah terhubung', score: 4 },
    ],
  },

  // ==========================================
  // PROFESIONALISME (Soal 96 - 103)
  // ==========================================
  {
    orderNumber: 96,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda baru saja menyelesaikan sebuah kajian kebijakan selama dua minggu penuh dengan usaha maksimal. Namun saat dipresentasikan, pimpinan menilai fokus kajian tersebut melenceng dari kebutuhan strategis unit dan meminta Anda merombak hampir seluruh isinya dalam waktu tiga hari. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi D (5) menunjukkan ketangguhan mental (*resilience*) dan profesionalisme: tidak defensif, menggali klarifikasi ekspektasi pimpinan secara tepat agar revisi kedua akurat, lalu mengeksekusi perombakan secara fokus dan tepat waktu. Opsi B (4) menerima evaluasi dengan lapang dada dan langsung lembur merombak naskah sesuai arahan singkat di rapat. Opsi A (3) meminta tambahan waktu seminggu karena perombakan terlalu besar. Opsi E (2) hanya mengubah bagian kesimpulan agar terlihat berbeda. Opsi C (1) bersikeras mempertahankan kajian awal.',
    options: [
      { key: 'A', text: 'Menyampaikan bahwa tiga hari tidak realistis dan meminta perpanjangan batas waktu minimal satu minggu ke depan', score: 3 },
      { key: 'B', text: 'Menerima koreksi pimpinan dengan terbuka dan langsung bekerja ekstra merombak kajian tersebut agar selesai dalam tiga hari', score: 4 },
      { key: 'C', text: 'Tetap mempertahankan kajian awal karena seluruh datanya sudah valid dan disusun sesuai pemahaman awal Anda', score: 1 },
      { key: 'D', text: 'Menerima masukan dengan sikap profesional tanpa defensif, meminta klarifikasi singkat mengenai kerangka prioritas yang diharapkan pimpinan, lalu menyusun rencana kerja padat untuk menuntaskan perombakan berkualitas dalam tiga hari', score: 5 },
      { key: 'E', text: 'Mengubah judul dan ringkasan eksekutifnya saja supaya tampak sesuai arahan tanpa merombak substansi analisis di dalam', score: 2 },
    ],
  },
  {
    orderNumber: 97,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Ketika rekan kerja Anda yang bertugas di bagian verifikasi mengajukan cuti tahunan selama satu minggu, atasan melimpahkan sebagian tugas verifikasi hariannya kepada Anda di luar tugas rutin Anda sendiri. Pada hari kedua, Anda merasa kewalahan karena tumpukan berkas meningkat dua kali lipat. Tindakan profesional Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi A (5) mengelola beban kerja secara cerdas: memetakan prioritas berdasarkan batas waktu layanan, berdiskusi secara objektif dengan atasan mengenai penyesuaian tenggat tugas non-mendesak atau dukungan tambahan, serta menjaga standar akurasi verifikasi tanpa asal cepat. Opsi C (4) bekerja lebih fokus dengan mengurangi waktu santai dan memperpanjang jam kerja agar semua tertangani. Opsi D (3) mengerjakan berkas yang mudah terlebih dahulu agar jumlahnya cepat berkurang. Opsi E (2) memeriksa berkas secara sekilas saja agar cepat selesai. Opsi B (1) mengembalikan seluruh tugas limpahan kepada atasan.',
    options: [
      { key: 'A', text: 'Memetakan urgensi seluruh tugas yang ada, menjaga ketelitian verifikasi pada berkas prioritas, dan mengomunikasikan kondisi beban kerja secara objektif kepada atasan untuk menyepakati penjadwalan ulang tugas rutin yang tidak mendesak atau dukungan tim', score: 5 },
      { key: 'B', text: 'Mengembalikan berkas limpahan tersebut ke meja atasan karena tugas rutin Anda sendiri sudah penuh', score: 1 },
      { key: 'C', text: 'Berusaha menyelesaikan seluruh tugas rutin dan limpahan dengan menambah jam kerja pribadi hingga selesai', score: 4 },
      { key: 'D', text: 'Memilih menyelesaikan tugas yang paling ringan lebih dulu supaya tumpukan map di meja terlihat cepat berkurang', score: 3 },
      { key: 'E', text: 'Mempercepat proses verifikasi dengan melewati beberapa tahap pengecekan detail yang dianggap jarang bermasalah', score: 2 },
    ],
  },
  {
    orderNumber: 98,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda mengetahui bahwa seorang rekan satu tim melakukan kesalahan input angka pada draf laporan resmi yang besok pagi akan dipaparkan oleh kepala dinas di hadapan DPRD. Rekan tersebut saat ini sudah pulang ke rumah dan ponselnya tidak dapat dihubungi. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi C (5) mendahulukan kepentingan dan kredibilitas institusi secara akuntabel dan etis: memverifikasi ulang sumber data asli untuk memastikan kekeliruan, menyiapkan koreksi yang akurat untuk kepala dinas/atasan sebelum rapat dimulai, serta tetap mengabari rekan yang bersangkutan secara baik-baik tanpa menjatuhkannya. Opsi E (4) melaporkan temuan kesalahan tersebut kepada atasan langsung malam itu juga agar dapat ditindaklanjuti. Opsi B (3) meninggalkan pesan di grup agar rekan tersebut memperbaikinya besok pagi sebelum rapat. Opsi A (2) memperbaiki diam-diam tanpa melapor jika tidak punya akses ke file final di bagian pimpinan. Opsi D (1) membiarkannya karena bukan bagian yang Anda kerjakan.',
    options: [
      { key: 'A', text: 'Mencoba memperbaiki file draf di folder bersama saja tanpa memberi tahu atasan maupun rekan tersebut', score: 2 },
      { key: 'B', text: 'Mengirimkan pesan di grup kerja agar rekan tersebut segera memeriksa dan merevisi kesalahannya besok pagi sebelum jam rapat', score: 3 },
      { key: 'C', text: 'Memverifikasi kesalahan angka terhadap data sumber resmi, menyiapkan draf koreksi akurat serta melaporkannya kepada atasan sebelum paparan agar pimpinan tidak keliru menyampaikan data publik, sambil tetap menginformasikan perbaikan tersebut kepada rekan Anda secara konstruktif', score: 5 },
      { key: 'D', text: 'Membiarkannya saja karena bagian tersebut menjadi tanggung jawab penuh rekan Anda dan bukan porsi kerja Anda', score: 1 },
      { key: 'E', text: 'Segera menghubungi atasan langsung Anda untuk menginformasikan adanya kekeliruan angka pada bahan paparan besok pagi', score: 4 },
    ],
  },
  {
    orderNumber: 99,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Dalam situasi anggaran instansi sedang mengalami efisiensi ketat sehingga perjalanan dinas dikurangi drastis, Anda tetap dituntut mencapai target pembinaan terhadap 15 unit pelaksana daerah di luar kota pada semester ini. Langkah profesional Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi B (5) menunjukkan adaptabilitas anggaran dan inovasi kerja berorientasi hasil (*results-driven*): mengoptimalkan pembinaan daring terstruktur, menyusun modul mandiri, serta memprioritaskan kunjungan fisik hanya untuk unit dengan kendala paling kritis. Opsi D (4) mengganti seluruh kegiatan pembinaan tatap muka menjadi pertemuan daring terjadwal. Opsi A (3) mengusulkan penurunan target unit binaan disesuaikan sisa anggaran. Opsi C (2) membebankan biaya kedatangan ke anggaran unit daerah. Opsi E (1) menghentikan pembinaan sampai anggaran ditambah.',
    options: [
      { key: 'A', text: 'Mengajukan revisi penurunan target jumlah unit binaan kepada pimpinan agar sebanding dengan pemangkasan anggaran', score: 3 },
      { key: 'B', text: 'Merancang skema pembinaan hibrida yang terstruktur dengan memaksimalkan bimbingan daring dan modul pemantauan digital bagi seluruh unit, serta memfokuskan anggaran kunjungan fisik yang terbatas hanya untuk unit dengan kendala paling kritis', score: 5 },
      { key: 'C', text: 'Meminta ke-15 unit daerah tersebut datang sendiri ke kantor pusat dengan biaya operasional masing-masing', score: 2 },
      { key: 'D', text: 'Mengalihkan seluruh jadwal pembinaan luar kota menjadi pertemuan konferensi video agar target 15 unit tetap tercapai', score: 4 },
      { key: 'E', text: 'Menunda pelaksanaan program pembinaan semester ini hingga tersedia anggaran perjalanan dinas tambahan pada tahun berikutnya', score: 1 },
    ],
  },
  {
    orderNumber: 100,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda mendapat tawaran pekerjaan sampingan berbayar sebagai konsultan teknis swasta yang dikerjakan pada malam hari dan akhir pekan. Namun, bidang usaha perusahaan klien tersebut kebetulan merupakan sektor yang sedang diawasi dan diberi izin operasional oleh unit kerja Anda di instansi pemerintah. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi E (5) menjunjung kode etik ASN dan pencegahan konflik kepentingan mutlak: menolak pekerjaan sampingan di sektor yang memiliki keterkaitan kewenangan/pengawasan dengan unit kerja agar objektivitas pengawasan publik tidak terkompromi. Opsi B (4) menolak tawaran tersebut karena khawatir menyita waktu istirahat dan menimbulkan kecurigaan. Opsi A (3) meminta izin tertulis kepada atasan apakah boleh diambil. Opsi D (2) mengambilnya selama dikerjakan di luar jam kerja dan memakai nama anggota keluarga. Opsi C (1) langsung menerima karena tidak menggunakan fasilitas kantor.',
    options: [
      { key: 'A', text: 'Berkonsultasi terlebih dahulu kepada atasan langsung mengenai diperbolehkan atau tidaknya pekerjaan sampingan tersebut', score: 3 },
      { key: 'B', text: 'Menolak tawaran tersebut secara sopan agar fokus kerja utama tidak terganggu oleh kesibukan tambahan di malam hari', score: 4 },
      { key: 'C', text: 'Menerima tawaran tersebut dengan penuh semangat karena dikerjakan murni di luar jam dinas dan menambah penghasilan halal', score: 1 },
      { key: 'D', text: 'Menerima pekerjaan tersebut secara diam-diam dengan menggunakan nama rekan atau keluarga pada kontrak kerja konsultan', score: 2 },
      { key: 'E', text: 'Menolak tawaran tersebut secara tegas namun santun karena sektor klien berada di bawah ruang lingkup pengawasan unit kerja Anda sehingga berpotensi menimbulkan benturan kepentingan dan mencederai netralitas ASN', score: 5 },
    ],
  },
  {
    orderNumber: 101,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Setelah mengikuti diklat teknis berbiaya negara selama lima hari di luar kota, pimpinan tidak meminta laporan tertulis khusus kepada Anda. Bagaimana Anda menyikapi ilmu dan keterampilan yang baru diperoleh dari diklat tersebut?',
    explanation:
      'Aspek Profesionalisme: Opsi D (5) menunjukkan akuntabilitas pengembangan kompetensi ASN: merangkum materi menjadi catatan aplikatif, melakukan diseminasi (*sharing session*) kepada rekan seruangan, dan langsung menerapkan perbaikan nyata pada alur kerja unit. Opsi B (4) menerapkan ilmu baru tersebut pada tugas pribadi Anda dan membagikan modulnya jika rekan ada yang meminta. Opsi C (3) menyimpan modul diklat dengan rapi sebagai arsip referensi pribadi. Opsi A (2) membuat laporan perjalanan dinas keuangan saja karena itu yang wajib. Opsi E (1) menganggap diklat sebagai waktu istirahat dari rutinitas.',
    options: [
      { key: 'A', text: 'Menyelesaikan pertanggungjawaban administrasi kuitansi perjalanan dinas tepat waktu sesuai ketentuan bendahara', score: 2 },
      { key: 'B', text: 'Menerapkan pengetahuan baru tersebut pada pekerjaan Anda sehari-hari dan meminjamkan modul kepada rekan yang tertarik', score: 4 },
      { key: 'C', text: 'Menyimpan seluruh materi dan sertifikat diklat sebagai portofolio pengembangan karier pribadi Anda', score: 3 },
      { key: 'D', text: 'Menyusun ringkasan poin aplikatif meski tidak diminta, mengusulkan sesi berbagi ilmu (knowledge sharing) singkat bagi tim unit kerja, serta menerapkannya untuk memperbaiki mutu proses kerja saat ini', score: 5 },
      { key: 'E', text: 'Kembali bekerja sesuai rutinitas lama seperti biasa karena pimpinan tidak memberikan instruksi tindak lanjut apa pun', score: 1 },
    ],
  },
  {
    orderNumber: 102,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Pada akhir tahun anggaran, atasan meminta tim Anda segera membelanjakan sisa anggaran alat tulis kantor dalam jumlah besar sebelum tanggal tutup buku agar serapan anggaran unit terlihat mencapai 100%, meskipun stok gudang saat ini masih mencukupi untuk enam bulan ke depan. Sikap Anda sebagai staf perencanaan dan pengadaan adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi A (5) menjaga prinsip efisiensi, efektivitas, dan akuntabilitas belanja negara (*value for money*), menolak belanja mubazir hanya demi angka serapan semu, serta menyarankan realokasi sah atau pelaporan capaian kinerja riil secara jujur. Opsi D (4) menyampaikan kepada atasan bahwa stok gudang masih penuh sehingga pembelian besar berisiko menjadi temuan audit. Opsi B (3) mengurangi jumlah pembelian menjadi separuh saja dari usulan awal. Opsi E (2) mengikuti arahan atasan sambil menyimpan kuitansi lengkap. Opsi C (1) langsung memborong barang sesuai perintah.',
    options: [
      { key: 'A', text: 'Menyampaikan secara santun dan berbasis data inventaris gudang bahwa pembelian berlebih berisiko pemborosan serta temuan audit, dan menyarankan agar anggaran digunakan hanya sesuai kebutuhan riil atau direalokasi sesuai mekanisme sah yang berlaku', score: 5 },
      { key: 'B', text: 'Mengusulkan pengadaan sebagian kecil saja sebagai stok cadangan agar tidak terlalu mencolok saat pemeriksaan gudang', score: 3 },
      { key: 'C', text: 'Segera memproses pembelian seluruh sisa anggaran sesuai perintah atasan karena angka serapan 100% penting bagi penilaian unit', score: 1 },
      { key: 'D', text: 'Mengingatkan atasan bahwa stok barang di gudang masih cukup untuk setengah tahun sehingga berpotensi menjadi catatan auditor', score: 4 },
      { key: 'E', text: 'Melaksanakan pembelian sesuai arahan atasan dengan memastikan seluruh dokumen kuitansi dan faktur pajak lengkap', score: 2 },
    ],
  },
  {
    orderNumber: 103,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda mengalami kekeliruan teknis saat mengarsipkan berkas kontrak kerja sama penting sehingga baru ditemukan dua hari setelah batas waktu pelaporan yang ditetapkan pimpinan. Ketika pimpinan menanyakan perkembangan berkas tersebut dalam rapat mingguan, sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi C (5) mencerminkan tanggung jawab penuh (*ownership*): mengakui keterlambatan secara jujur tanpa mencari kambing hitam, memaparkan posisi berkas terkini beserta solusi percepatan hari itu juga, serta memperbaiki sistem pelacakan agar tidak terulang. Opsi E (4) mengakui keterlambatan di rapat, meminta maaf, dan berjanji menyelesaikannya sore itu juga. Opsi B (3) menjelaskan bahwa sistem pengarsipan ruangan sedang dibenahi sehingga berkas terselip. Opsi A (2) diam dulu lalu baru melapor setelah rapat bubar jika tidak ditanya lagi. Opsi D (1) menyalahkan staf kurir atau rekan lain.',
    options: [
      { key: 'A', text: 'Memberikan jawaban mengambang di rapat dan baru menyampaikan kendala sebenarnya secara pribadi seusai rapat bubar', score: 2 },
      { key: 'B', text: 'Menjelaskan bahwa keterlambatan terjadi karena proses penataan ulang rak arsip ruangan oleh tim umum minggu lalu', score: 3 },
      { key: 'C', text: 'Mengakui kekeliruan secara jujur dan bertanggung jawab penuh tanpa menyalahkan pihak lain, langsung memaparkan langkah pemulihan cepat untuk menyerahkan berkas hari itu juga, serta membenahi sistem penandaan tenggat arsip pribadi', score: 5 },
      { key: 'D', text: 'Menyampaikan bahwa berkas sebenarnya sudah Anda siapkan tetapi kemungkinan tertahan di meja bagian administrasi lain', score: 1 },
      { key: 'E', text: 'Mengakui bahwa berkas terlambat dilaporkan, memohon maaf di forum rapat, dan berkomitmen menuntaskannya sebelum jam pulang', score: 4 },
    ],
  },

  // ==========================================
  // ANTI RADIKALISME (Soal 104 - 110)
  // ==========================================
  {
    orderNumber: 104,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Seorang tokoh masyarakat baru di lingkungan permukiman Anda kerap mengadakan pertemuan tertutup malam hari yang hanya boleh dihadiri kalangan tertentu dan melarang warganya mengikuti kerja bakti atau musyawarah RT dengan alasan sistem pemerintahan RT/RW bertentangan dengan ajaran murni kelompoknya. Sebagai ASN yang tinggal di lingkungan tersebut, langkah Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi B (5) mengambil langkah preventif yang bijak dan sah: mengajak dialog inklusif tanpa konfrontasi destruktif untuk membangun kerukunan warga, sekaligus berkoordinasi dengan pengurus RT/RW, tokoh masyarakat moderat, serta aparat kewilayahan/Kesbangpol guna memantau dan melakukan pembinaan wawasan kebangsaan. Opsi D (4) menyampaikan kondisi tersebut kepada Ketua RT dan Bhabinkamtibmas agar ditindaklanjuti secara prosedural. Opsi A (3) menjaga jarak dari kegiatan tokoh tersebut sambil tetap aktif di kegiatan RT. Opsi E (2) menegur keras tokoh tersebut di depan warga. Opsi C (1) tidak peduli karena menganggap itu hak berkumpul warga.',
    options: [
      { key: 'A', text: 'Tetap aktif dalam kegiatan RT seperti biasa dan memilih tidak ikut campur pada pertemuan tertutup kelompok tersebut', score: 3 },
      { key: 'B', text: 'Mengutamakan ketenangan lingkungan tanpa aksi main hakim sendiri, mendorong warga menjaga ruang dialog inklusif, serta melaporkan temuan indikasi eksklusivisme penolakan sistem negara tersebut secara objektif kepada Ketua RT dan aparat kewilayahan terkait untuk pemantauan serta pembinaan kebangsaan', score: 5 },
      { key: 'C', text: 'Menganggap hal tersebut sebagai kebebasan berkumpul warga selama tidak terdengar keributan fisik di malam hari', score: 1 },
      { key: 'D', text: 'Melaporkan kecurigaan terhadap aktivitas pertemuan tertutup tersebut kepada Ketua RT dan aparat keamanan lingkungan', score: 4 },
      { key: 'E', text: 'Mendatangi langsung rumah tokoh tersebut sendirian dan memintanya membubarkan pengajiannya karena dicurigai radikal', score: 2 },
    ],
  },
  {
    orderNumber: 105,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Ketika mengikuti pelatihan jarak jauh, salah satu peserta dari instansi lain mengirimkan pesan pribadi berisi ajakan bergabung ke sebuah kanal informasi "kebenaran alternatif" yang menurut deskripsinya membongkar kebohongan konstitusi dan menyerukan perlawanan terhadap aparatur negara. Sikap Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi D (5) menolak ajakan secara tegas namun terukur, mengingatkan rekan tersebut akan komitmen kesetiaan ASN terhadap Pancasila dan UUD 1945, serta melaporkan materi penyebaran propaganda anti-NKRI tersebut kepada panitia pelatihan/pengawas internal dan kanal aduan resmi. Opsi A (4) menolak ajakan dengan tegas dan memutus komunikasi ajakan tersebut serta melaporkannya ke penyelenggara pelatihan. Opsi C (3) menolak secara halus dan mengabaikan pesannya. Opsi B (2) bergabung sebentar hanya untuk membaca isinya karena penasaran. Opsi E (1) meneruskan undangan kanal tersebut ke teman lain untuk dinilai bersama.',
    options: [
      { key: 'A', text: 'Menolak ajakan tersebut secara tegas dan langsung melaporkannya kepada panitia penyelenggara pelatihan agar ditindaklanjuti', score: 4 },
      { key: 'B', text: 'Menerima undangan kanal tersebut sebentar sekadar untuk mengetahui argumen apa yang sedang mereka sebarkan', score: 2 },
      { key: 'C', text: 'Menolak secara sopan dengan alasan sibuk lalu menghapus riwayat pesan pribadi tersebut', score: 3 },
      { key: 'D', text: 'Menolak ajakan tersebut secara tegas, mengingatkan peserta tersebut akan sumpah setia ASN pada Pancasila dan konstitusi, serta melaporkan temuan indikasi penyebaran paham anti-negara kepada pengawas internal atau kanal aduan resmi disertai bukti tangkapan layar', score: 5 },
      { key: 'E', text: 'Membagikan tautan kanal tersebut kepada beberapa rekan sekantor untuk mendiskusikan kebenaran tudingannya', score: 1 },
    ],
  },
  {
    orderNumber: 106,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Anda mengetahui bahwa keponakan Anda yang masih duduk di bangku SMA menjadi sangat pendiam, sering menyalahkan orang tua dan guru sebagai "bagian dari sistem yang rusak", dan mulai menghimpun donasi daring yang tidak jelas peruntukannya melalui grup gim dan media sosial anonim. Sikap Anda sebagai anggota keluarga sekaligus ASN adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi A (5) memadukan pendekatan kasih sayang keluarga yang mendengarkan tanpa menghakimi, pemeriksaan fakta kanal donasi/jaringan, penguatan literasi kritis serta wawasan kebangsaan, dan pendampingan bersama orang tua serta konselor/pihak berwenang bila terindikasi jaringan ekstremisme. Opsi C (4) segera berdiskusi dengan orang tuanya untuk memantau aktivitas gawai dan mengajak keponakan berdialog hangat. Opsi E (3) meminta orang tuanya menyita ponsel keponakan secara mendadak. Opsi B (2) menasihatinya lewat pesan teks agar tidak mudah percaya internet. Opsi D (1) membiarkannya sebagai fase pencarian jati diri remaja.',
    options: [
      { key: 'A', text: 'Mendekati keponakan dengan penuh kasih sayang dan dialog terbuka tanpa langsung memarahi, mengajak orang tuanya mengecek kejelasan kanal donasi serta pergaulan daringnya, membekalinya literasi kritis dan nilai toleransi, serta berkonsultasi dengan guru BK atau layanan pendampingan resmi bila ditemukan paparan jaringan radikal', score: 5 },
      { key: 'B', text: 'Mengirimkan pesan nasihat singkat kepadanya agar berhati-hati menggunakan media sosial dan fokus belajar saja', score: 2 },
      { key: 'C', text: 'Segera memberi tahu kedua orang tuanya untuk memantau gawai anak tersebut dan mengajaknya berbicara dari hati ke hati', score: 4 },
      { key: 'D', text: 'Menganggap perubahan perilakunya hanya gejala labil usia remaja yang nantinya akan hilang sendiri saat masuk kuliah', score: 1 },
      { key: 'E', text: 'Menyarankan orang tuanya langsung menyita ponsel serta memutus akses internet di rumah tanpa mengajak anak berdiskusi', score: 3 },
    ],
  },
  {
    orderNumber: 107,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Dalam rapat penyusunan modul pelatihan kader desa, salah satu anggota tim mengusulkan agar materi toleransi keberagaman dan penguatan empat pilar kebangsaan dihapus saja dengan alasan "terlalu politis dan tidak berkaitan langsung dengan keterampilan ekonomi warga desa". Sebagai sesama penyusun modul, sikap Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi E (5) mempertahankan substansi ketahanan ideologi dan kerukunan sosial secara argumentatif namun kolaboratif: menjelaskan bahwa stabilitas sosial dan toleransi merupakan fondasi mutlak keberhasilan ekonomi desa, serta mengemas materi kebangsaan agar kontekstual dengan keseharian warga. Opsi B (4) menolak penghapusan tersebut dan menegaskan bahwa materi kebangsaan merupakan amanat regulasi pelatihan. Opsi C (3) mengusulkan porsi materi kebangsaan dipersingkat menjadi satu halaman pengantar. Opsi A (2) menyerahkan keputusan kepada pembuat anggaran tanpa berargumen. Opsi D (1) menyetujui penghapusan agar modul cepat dicetak.',
    options: [
      { key: 'A', text: 'Menyerahkan keputusan sepenuhnya kepada pimpinan proyek tanpa menyampaikan pandangan mengenai pentingnya materi kebangsaan', score: 2 },
      { key: 'B', text: 'Menolak usulan penghapusan tersebut dengan menegaskan bahwa penguatan empat pilar kebangsaan merupakan kewajiban dalam kurikulum pembinaan masyarakat', score: 4 },
      { key: 'C', text: 'Mengusulkan kompromi agar materi toleransi dan kebangsaan tetap ada tetapi diringkas menjadi paragraf pengantar saja', score: 3 },
      { key: 'D', text: 'Menyetujui penghapusan materi tersebut agar modul lebih ramping dan fokus pada pelatihan keterampilan ekonomi warga', score: 1 },
      { key: 'E', text: 'Menolak penghapusan tersebut secara argumentatif dan konstruktif dengan menjelaskan bahwa kerukunan sosial serta ketahanan ideologi adalah prasyarat stabilitas pembangunan desa, sekaligus menawarkan pengemasan materi yang aplikatif dan membumi', score: 5 },
    ],
  },
  {
    orderNumber: 108,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Seorang rekan kerja yang baru pulang dari suatu acara diskusi di luar kantor menceritakan bahwa menurut pembicara acara itu, "tidak masalah seorang ASN tidak setia pada Pancasila selama ia tetap rajin bekerja dan tidak mencuri uang negara." Komentar Anda atas pandangan tersebut adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi C (5) meluruskan kekeliruan konseptual tersebut secara tegas namun dialogis: kesetiaan pada Pancasila dan UUD 1945 bukan sekadar formalitas, melainkan dasar sumpah jabatan ASN dan jaminan bahwa pelayanan publik diberikan secara adil kepada seluruh warga negara tanpa membeda-bedakan. Opsi A (4) mengingatkannya bahwa sumpah pegawai ASN mewajibkan kesetiaan penuh pada Pancasila dan NKRI. Opsi D (3) mengatakan bahwa pandangan seperti itu sebaiknya tidak dibahas di lingkungan kantor. Opsi B (2) tersenyum saja tanpa menanggapi. Opsi E (1) menyetujui bahwa kinerja teknis jauh lebih penting daripada ideologi.',
    options: [
      { key: 'A', text: 'Mengingatkannya bahwa setiap ASN telah mengucapkan sumpah untuk setia dan taat sepenuhnya kepada Pancasila, UUD 1945, dan NKRI', score: 4 },
      { key: 'B', text: 'Tersenyum menanggapinya secara singkat lalu segera kembali ke meja kerja agar tidak memicu perdebatan ideologis', score: 2 },
      { key: 'C', text: 'Meluruskan pandangan tersebut secara tenang, santun, dan tegas bahwa kesetiaan pada Pancasila serta kejujuran kerja merupakan satu kesatuan yang tak terpisahkan, sebab Pancasila menjamin ASN melayani seluruh lapisan masyarakat secara adil dan menjaga keutuhan bangsa', score: 5 },
      { key: 'D', text: 'Menyarankan agar rekan tersebut tidak menceritakan pandangan semacam itu kepada pegawai lain di kantor', score: 3 },
      { key: 'E', text: 'Menyetujui pendapat pembicara tersebut karena ukuran utama keberhasilan birokrasi hanyalah bebas dari korupsi dan selesai kerja', score: 1 },
    ],
  },
  {
    orderNumber: 109,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Anda mendapati buku bacaan dan selebaran yang berisi ajaran kebencian serta ajakan menolak hukum negara terselip di rak buku ruang baca umum kantor pelayanan tempat Anda bertugas. Langkah pertama dan menyeluruh yang Anda ambil adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi A (5) bertindak sigap mengamankan ruang publik pemerintah dari paparan paham terlarang, mendokumentasikan barang bukti serta mengecek jejak sumbernya (misal CCTV/daftar pengunjung), melapor berjenjang kepada pimpinan serta otoritas terkait, dan menata pengawasan kurasi ruang baca. Opsi B (4) segera mengamankan selebaran tersebut dari rak dan melaporkannya kepada kepala kantor beserta petugas keamanan. Opsi D (3) langsung membuang selebaran tersebut ke tempat sampah agar tidak ada warga yang membacanya. Opsi E (2) memindahkan buku tersebut ke laci meja kerja Anda untuk dibaca nanti. Opsi C (1) membiarkannya di rak sebagai bagian kebebasan literasi.',
    options: [
      { key: 'A', text: 'Segera mengamankan materi tersebut dari ruang publik sambil menjaga kondisi bukti, mencatat waktu penemuan serta mengecek rekaman pengawas bersama keamanan, melaporkannya secara resmi kepada pimpinan dan aparat terkait, serta memperketat pengawasan kurasi rak baca umum', score: 5 },
      { key: 'B', text: 'Mengambil buku dan selebaran tersebut dari rak lalu segera menyerahkannya kepada pimpinan dan petugas keamanan kantor', score: 4 },
      { key: 'C', text: 'Membiarkannya tetap berada di rak ruang baca umum sebagai wujud keterbukaan beragam bacaan bagi pengunjung', score: 1 },
      { key: 'D', text: 'Langsung merobek dan membuang selebaran tersebut ke tempat sampah sebelum sempat dibaca oleh pengunjung kantor', score: 3 },
      { key: 'E', text: 'Menyimpannya sementara di laci meja Anda untuk dibaca secara menyeluruh di waktu senggang tanpa melapor siapa pun', score: 2 },
    ],
  },
  {
    orderNumber: 110,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Di tengah memanasnya isu konflik sosial di media sosial menjelang pemilu daerah, muncul narasi provokatif yang mengaitkan kebijakan pemerintah daerah dengan sentimen suku dan agama tertentu untuk memicu aksi boikot layanan publik. Peran Anda sebagai ASN di ruang sosial maupun digital adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi D (5) menjaga netralitas ASN sekaligus ketahanan sosial: tidak terpancing maupun ikut menyebarkan provokasi, menyebarkan informasi kebijakan secara faktual dan menyejukkan, serta mengedukasi lingkungan terdekat agar tetap mengutamakan persatuan dan saluran hukum yang damai. Opsi B (4) tetap netral dengan tidak ikut berkomentar dan mengingatkan teman dekat agar tidak mudah terhasut isu SARA. Opsi A (3) mematikan notifikasi media sosial hingga situasi mereda. Opsi C (2) ikut berdebat sengit di kolom komentar untuk membela kebijakan pemda. Opsi E (1) ikut membagikan unggahan provokatif agar ramai dibahas.',
    options: [
      { key: 'A', text: 'Memilih menonaktifkan sementara aplikasi media sosial pribadi sampai tahapan pemilu daerah selesai berlangsung', score: 3 },
      { key: 'B', text: 'Menjaga netralitas dengan tidak ikut memanaskan perdebatan dan mengingatkan lingkungan terdekat agar waspada terhadap provokasi SARA', score: 4 },
      { key: 'C', text: 'Ikut berdebat keras dengan akun-akun provokatif di kolom komentar menggunakan kata-kata tajam demi membela pemerintah daerah', score: 2 },
      { key: 'D', text: 'Menjaga netralitas dan ketenangan, memutus rantai penyebaran provokasi SARA, membagikan informasi layanan publik yang faktual dan menyejukkan melalui kanal resmi, serta mengajak warga menyalurkan aspirasi secara damai dan konstitusional', score: 5 },
      { key: 'E', text: 'Membagikan ulang unggahan provokatif tersebut dengan tambahan komentar marah agar masyarakat melihat adanya upaya sabotase', score: 1 },
    ],
  },
];
