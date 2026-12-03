export interface SeedQuestion {
  orderNumber: number;
  category: 'TWK' | 'TIU' | 'TKP';
  subTopic: string;
  questionType?: string;
  text: string;
  explanation: string;
  options: Array<{
    key: 'A' | 'B' | 'C' | 'D' | 'E';
    text: string;
    score: number;
  }>;
}

export const twkQuestionsPaket2: SeedQuestion[] = [
  // ==========================================
  // NASIONALISME (Soal 1 - 6)
  // ==========================================
  {
    orderNumber: 1,
    category: 'TWK',
    subTopic: 'Nasionalisme',
    text: 'Dalam perjuangan mempertahankan kemerdekaan Indonesia pasca-proklamasi 1945, Sutan Sjahrir memilih jalur diplomasi multilateral yang berpuncak pada Perjanjian Linggarjati dan pidatonya di Dewan Keamanan PBB di Lake Success. Esensi nilai nasionalisme yang tecermin dari strategi perjuangan Sutan Sjahrir tersebut adalah...',
    explanation: `**Kunci Jawaban: B**

**Pembahasan:**
Strategi diplomasi Sutan Sjahrir mencerminkan **Nasionalisme Intelektual dan Berkeadaban Internasional**. Sjahrir menyadari bahwa mempertahankan kedaulatan memerlukan pengakuan *de jure* serta legitimasi hukum masyarakat internasional sesuai Piagam PBB, melengkapi perjuangan fisik di tanah air.

- **Opsi B (Tepat):** Mengintegrasikan legitimasi hukum internasional dan diplomasi rasional guna mengukuhkan kedaulatan Republik Indonesia di forum global.
- Opsi A keliru karena diplomasi tidak meniadakan urgensi penataan tata kelola domestik maupun perjuangan bersenjata.
- Opsi C keliru karena diplomasi RI berpijak pada prinsip bebas aktif, bukan persekutuan blok Barat.
- Opsi D keliru karena menggambarkan strategi pertahanan rakyat semesta (Bela Negara), bukan esensi diplomasi Sjahrir.
- Opsi E keliru karena Sjahrir justru membuka mediasi multilateral di PBB, tidak terbatas bilateral dengan Belanda.`,
    options: [
      { key: 'A', text: 'Memprioritaskan pengakuan de facto negara tetangga sebelum menata pemerintahan domestik', score: 0 },
      { key: 'B', text: 'Mengintegrasikan legitimasi hukum internasional dan diplomasi rasional guna mengukuhkan kedaulatan RI', score: 5 },
      { key: 'C', text: 'Menjalankan politik aliansi strategis dengan blok Barat guna mempercepat pengakuan kedaulatan di forum PBB', score: 0 },
      { key: 'D', text: 'Mengutamakan pembentukan sistem pertahanan rakyat semesta sebagai syarat mutlak sebelum perundingan damai', score: 0 },
      { key: 'E', text: 'Memfokuskan strategi perjuangan pada negosiasi bilateral dengan Belanda tanpa melibatkan mediasi multilateral', score: 0 },
    ],
  },
  {
    orderNumber: 2,
    category: 'TWK',
    subTopic: 'Nasionalisme',
    text: 'Maraknya peredaran barang impor murah di pasar domestik telah menekan daya saing sektor UMKM nasional. Sebagai seorang ASN sekaligus konsumen, wujud konkret perilaku yang mencerminkan komitmen terhadap Gerakan Nasional Bangga Buatan Indonesia (GNBBI) adalah...',
    explanation: `**Kunci Jawaban: D**

**Pembahasan:**
Nilai nasionalisme ekonomi termanifestasi dalam keberpihakan nyata terhadap produk-produk lokal dan UMKM nasional. Gerakan Nasional Bangga Buatan Indonesia mengajak warga negara, khususnya ASN sebagai teladan konsumen, untuk memprioritaskan produk dalam negeri demi ketahanan ekonomi bangsa.

- **Opsi D (Tepat):** Secara sadar memprioritaskan penggunaan produk dalam negeri sekaligus mempromosikan mutu karya anak bangsa di lingkungan sekitar.
- Opsi A, B, dan C lebih berfokus pada instrumen kebijakan makro pemerintah/regulator, bukan wujud konkret perilaku ASN sebagai konsumen.
- Opsi E bersifat selektif dan menunggu, bukan komitmen penuh terhadap penguatan rantai pasok UMKM nasional.`,
    options: [
      { key: 'A', text: 'Mendorong penetapan kuota impor terbatas serta pengawasan ketat bea masuk komoditas manufaktur', score: 0 },
      { key: 'B', text: 'Mengandalkan kebijakan insentif subsidi bunga bagi UMKM agar harga jualnya menyaingi barang impor', score: 0 },
      { key: 'C', text: 'Menyerahkan perlindungan pasar domestik kepada instrumen regulasi perdagangan dan aparat niaga', score: 0 },
      { key: 'D', text: 'Secara sadar memprioritaskan pembelian produk dalam negeri serta aktif mempromosikan kualitas karya anak bangsa', score: 5 },
      { key: 'E', text: 'Membeli produk lokal pada sektor kerajinan tradisional saja sembari menunggu perbaikan mutu industri', score: 0 },
    ],
  },
  {
    orderNumber: 3,
    category: 'TWK',
    subTopic: 'Nasionalisme',
    text: 'Ikrar Sumpah Pemuda pada 28 Oktober 1928 berhasil melebur sekat-sekat primordial organisasi kedaerahan seperti Jong Java, Jong Sumatranen Bond, dan Jong Celebes menjadi satu kesatuan bangsa Indonesia. Pelajaran terpenting dari peristiwa sejarah ini dalam konteks penegakan integrasi nasional masa kini adalah...',
    explanation: `**Kunci Jawaban: C**

**Pembahasan:**
Sumpah Pemuda 1928 menandai transformasi kesadaran dari primordialisme sempit menuju identitas kebangsaan yang inklusif. Pelajaran terpentingnya adalah kesediaan menempatkan identitas persatuan bangsa di atas fanatisme kedaerahan atau golongan tanpa menghapus kekayaan budaya lokal.

- **Opsi C (Tepat):** Menempatkan persatuan bangsa di atas sentimen primordial tanpa meniadakan kekayaan identitas budaya daerah.
- Opsi A keliru karena integrasi Indonesia bercorak multikultural (Bhinneka Tunggal Ika), bukan asimilasi penyeragaman.
- Opsi B keliru karena otonomi kultural yang eksklusif justru berisiko mempertebal sekat primordial.
- Opsi D & E tidak mencerminkan pelestarian bahasa dan budaya daerah serta peran aktif integrasi kebangsaan.`,
    options: [
      { key: 'A', text: 'Menyeragamkan ekspresi budaya daerah lewat asimilasi nasional demi meredam potensi friksi sosial', score: 0 },
      { key: 'B', text: 'Memperkuat otonomi kultural tiap daerah agar masing-masing komunitas dapat berkembang secara eksklusif dan mandiri', score: 0 },
      { key: 'C', text: 'Menempatkan persatuan bangsa di atas sentimen primordial tanpa meniadakan kekayaan identitas budaya daerah', score: 5 },
      { key: 'D', text: 'Memprioritaskan penguasaan bahasa nasional di ruang publik sambil membatasi penggunaan bahasa daerah di ranah privat', score: 0 },
      { key: 'E', text: 'Mengarahkan organisasi kepemudaan untuk berfokus pada isu ekonomi global agar sekat kedaerahan mereda secara alami', score: 0 },
    ],
  },
  {
    orderNumber: 4,
    category: 'TWK',
    subTopic: 'Nasionalisme',
    text: 'Nasionalisme Indonesia berlandaskan Pancasila bukanlah nasionalisme sempit (chauvinisme), melainkan nasionalisme yang terbuka dan humanis. Manakah di antara pernyataan berikut yang paling tepat menggambarkan implementasi nasionalisme humanis Indonesia dalam percaturan global?',
    explanation: `**Kunci Jawaban: E**

**Pembahasan:**
Bung Karno menegaskan: *"Nasionalisme kita adalah nasionalisme yang hidup dalam tamansarinya internasionalisme."* Artinya, kecintaan pada tanah air Indonesia senantiasa sejalan dengan kemanusiaan yang adil dan beradab (Sila ke-2) dan ketertiban dunia berdasarkan kemerdekaan, perdamaian abadi, dan keadilan sosial (Pembukaan UUD 1945).

- **Opsi E (Tepat):** Berkontribusi aktif dalam misi perdamaian dunia dan solidaritas kemanusiaan tanpa melepas jati diri bangsa.
- Opsi A mengarah pada etnosentrisme/chauvinisme.
- Opsi B & D mereduksi amanat konstitusi untuk ikut melaksanakan ketertiban dunia menjadi sekadar kalkulasi domestik atau pasif.
- Opsi C mencerminkan kosmopolitanisme ekstrem yang meluruhkan identitas nasional.`,
    options: [
      { key: 'A', text: 'Mengutamakan keunggulan peradaban nasional sebagai standar nilai utama kemitraan antarbangsa', score: 0 },
      { key: 'B', text: 'Membatasi keterlibatan diplomasi Indonesia hanya pada kerja sama bilateral yang langsung menguntungkan ekonomi domestik', score: 0 },
      { key: 'C', text: 'Mendorong peleburan identitas nasional ke dalam tata nilai global demi terciptanya masyarakat dunia tanpa sekat', score: 0 },
      { key: 'D', text: 'Menjaga sikap non-intervensi penuh terhadap krisis kemanusiaan di luar negeri guna menghormati kedaulatan negara lain', score: 0 },
      { key: 'E', text: 'Berkontribusi aktif dalam perdamaian dunia dan solidaritas kemanusiaan tanpa melepas jati diri bangsa', score: 5 },
    ],
  },
  {
    orderNumber: 5,
    category: 'TWK',
    subTopic: 'Nasionalisme',
    text: 'Frans Kaisiepo, Pahlawan Nasional asal Papua, menolak diangkat sebagai anggota Delegasi Belanda dalam Konferensi Malino 1946 dan mengusulkan nama "Irian" yang bermakna "Ikut Republik Indonesia Anti Nederland". Tindakan heroik ini mencerminkan dimensi nasionalisme...',
    explanation: `**Kunci Jawaban: A**

**Pembahasan:**
Sikap Frans Kaisiepo menegaskan komitmen teguh terhadap integritas teritorial NKRI dari Sabang sampai Merauke. Beliau menolak strategi Belanda yang berupaya membentuk negara-negara boneka federalis untuk memecah belah kedaulatan Republik Indonesia.

- **Opsi A (Tepat):** Keteguhan menjaga keutuhan teritorial NKRI serta menolak strategi pembentukan negara boneka federalis.
- Opsi B keliru karena Konferensi Malino berlangsung pada 1946 (sebelum pembentukan RIS 1949), dan Kaisiepo justru memperjuangkan integrasi ke RI.
- Opsi C, D, dan E tidak mencerminkan inti perjuangan penolakan politik pecah belah kolonial yang dilakukan Frans Kaisiepo.`,
    options: [
      { key: 'A', text: 'Keteguhan menjaga keutuhan teritorial NKRI serta menolak strategi pembentukan negara boneka federalis', score: 5 },
      { key: 'B', text: 'Upaya memperjuangkan status otonomi khusus bagi wilayah timur Indonesia dalam struktur negara serikat RIS', score: 0 },
      { key: 'C', text: 'Strategi diplomatik untuk menyeimbangkan pengaruh kekuatan politik Jawa dan luar Jawa di kabinet parlemen', score: 0 },
      { key: 'D', text: 'Penolakan terhadap penggunaan bahasa Belanda dalam tata administrasi pemerintahan di Papua', score: 0 },
      { key: 'E', text: 'Langkah politis untuk menunda integrasi wilayah timur hingga proses perundingan Linggarjati rampung sepenuhnya', score: 0 },
    ],
  },
  {
    orderNumber: 6,
    category: 'TWK',
    subTopic: 'Nasionalisme',
    text: 'Di tahun politik menjelang pemilihan umum, ruang digital kerap dipenuhi narasi polarisasi dan provokasi sektarian. Peran utama seorang Aparatur Sipil Negara (ASN) dalam merawat nasionalisme dan kohesi sosial di tengah masyarakat adalah...',
    explanation: `**Kunci Jawaban: C**

**Pembahasan:**
Berdasarkan UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara, fungsi ASN mencakup pelaksana kebijakan publik, pelayan publik, serta **perekat dan pemersatu bangsa**. ASN wajib menjaga netralitas politik, tidak berpihak pada kontestan mana pun, dan menjadi jangkar persatuan masyarakat.

- **Opsi C (Tepat):** Menjaga netralitas birokrasi, menjadi perekat pemersatu bangsa, serta meluruskan disinformasi secara objektif.
- Opsi A melanggar asas netralitas ASN dalam UU ASN (ASN dilarang memberi dukungan politik partisan meski di luar jam kerja).
- Opsi B & D bersifat pasif-defensif yang mengurangi fungsi ASN sebagai pelayan informasi publik yang objektif.
- Opsi E bukan kewenangan ASN secara struktural karena pengawasan TPS merupakan tugas Bawaslu dan penyelenggara pemilu.`,
    options: [
      { key: 'A', text: 'Menyuarakan dukungan pribadi di luar jam kerja selama tidak memakai atribut maupun fasilitas dinas', score: 0 },
      { key: 'B', text: 'Membatasi seluruh interaksi sosial dengan warga sekitar selama masa kampanye demi citra netralitas', score: 0 },
      { key: 'C', text: 'Menjaga netralitas birokrasi, menjadi perekat pemersatu bangsa, serta meluruskan disinformasi secara objektif', score: 5 },
      { key: 'D', text: 'Menghapus seluruh diskusi kebijakan publik di kanal instansi agar tidak ditafsirkan berpihak politis', score: 0 },
      { key: 'E', text: 'Melibatkan diri dalam pengawasan teknis pemungutan suara di TPS sebagai perwakilan resmi pemerintah', score: 0 },
    ],
  },

  // ==========================================
  // INTEGRITAS (Soal 7 - 12)
  // ==========================================
  {
    orderNumber: 7,
    category: 'TWK',
    subTopic: 'Integritas',
    text: 'Seorang pejabat pembuat komitmen (PPK) pada suatu instansi kementerian ditawari fasilitas kamar hotel bintang lima dan tiket pesawat kelas bisnis oleh pihak rekanan penyedia saat melakukan monitoring lapangan di luar kota. Sesuai 9 Nilai Integritas KPK dan asas pencegahan tindak pidana korupsi, tindakan yang wajib diambil PPK tersebut adalah...',
    explanation: `**Kunci Jawaban: C**

**Pembahasan:**
Pemberian fasilitas akomodasi dan transportasi oleh pihak rekanan yang memiliki hubungan kerja kedinasan termasuk kategori **Gratifikasi yang dilarang** karena berpotensi menimbulkan benturan kepentingan (*conflict of interest*). Nilai integritas yang ditekankan adalah **Sederhana, Mandiri, dan Bertanggung Jawab**.

- **Opsi C (Tepat):** Menolak fasilitas vendor secara tegas, menggunakan biaya perjalanan resmi sesuai DIPA, serta melaporkan upaya pemberian tersebut ke Unit Pengendalian Gratifikasi (UPG).
- Opsi A keliru karena pelaporan gratifikasi wajib maksimal 30 hari kerja dan fasilitas vendor yang berkonflik kepentingan tetap dilarang diterima sejak awal.
- Opsi B & D tetap melanggar ketentuan pencegahan gratifikasi dan benturan kepentingan.
- Opsi E mengabaikan kewajiban pelaporan ke UPG sebagai mekanisme kontrol integritas instansi.`,
    options: [
      { key: 'A', text: 'Menerima fasilitas tersebut demi kelancaran monitoring, lalu melaporkannya kepada KPK setelah melewati batas waktu 30 hari', score: 0 },
      { key: 'B', text: 'Meminta vendor mengalihkan fasilitas tersebut ke dalam bentuk dukungan kegiatan sosial instansi yang dicatat resmi', score: 0 },
      { key: 'C', text: 'Menolak fasilitas vendor secara tegas, memakai biaya dinas sesuai DIPA, serta melaporkannya kepada UPG instansi', score: 5 },
      { key: 'D', text: 'Menggunakan fasilitas tersebut hanya apabila standar biaya DIPA di daerah tujuan tidak mencukupi kuota penginapan', score: 0 },
      { key: 'E', text: 'Menolak fasilitas secara lisan tanpa mencatatkannya ke UPG agar hubungan kemitraan kerja tetap terjaga harmonis', score: 0 },
    ],
  },
  {
    orderNumber: 8,
    category: 'TWK',
    subTopic: 'Integritas',
    text: 'Dalam ketentuan hukum tindak pidana korupsi di Indonesia (UU No. 31/1999 jo UU No. 20/2001), terdapat pembedaan mendasar antara suap (bribery), pemerasan (extortion), dan gratifikasi (gratification). Unsur pembeda utama dari tindak pidana pemerasan yang dilakukan oleh pegawai negeri adalah...',
    explanation: `**Kunci Jawaban: A**

**Pembahasan:**
Berdasarkan Pasal 12 huruf e UU Tipikor:
- **Pemerasan (*extortion*):** Inisiatif datang aktif dari pegawai negeri/penyelenggara negara dengan menyalahgunakan kekuasaan untuk memaksa seseorang memberikan sesuatu, membayar, atau mengerjakan sesuatu bagi dirinya.
- **Suap (*bribery*):** Adanya kesepakatan transaksional (*meeting of minds*) secara sukarela antara pemberi dan penerima (Opsi B).
- **Gratifikasi:** Pemberian dalam arti luas tanpa kesepakatan awal yang tidak dilaporkan kepada KPK dalam batas waktu 30 hari kerja (Opsi C).
- Opsi D merujuk pada delik kerugian keuangan negara (Pasal 2/3), sedangkan Opsi E merujuk pada penerimaan komisi tidak sah dalam pengadaan.`,
    options: [
      { key: 'A', text: 'Adanya inisiatif aktif dan penyalahgunaan kuasa oleh pejabat untuk memaksa pihak lain memberi imbalan', score: 5 },
      { key: 'B', text: 'Adanya kesepakatan transaksional sukarela antara pemberi dan pejabat demi keputusan dinas', score: 0 },
      { key: 'C', text: 'Pemberian imbalan setelah layanan selesai tanpa janji awal yang tidak dilaporkan kepada KPK dalam 30 hari kerja', score: 0 },
      { key: 'D', text: 'Penyalahgunaan wewenang yang menguntungkan korporasi atau pihak lain sehingga menimbulkan kerugian keuangan negara', score: 0 },
      { key: 'E', text: 'Penerimaan komisi resmi dari pihak ketiga dalam pengadaan barang jasa yang dicatat sebagai pendapatan non-anggaran', score: 0 },
    ],
  },
  {
    orderNumber: 9,
    category: 'TWK',
    subTopic: 'Integritas',
    text: 'Pak Hendra adalah anggota panitia lelang pengadaan barang dan jasa pemerintah di dinasnya. Menjelang pengumuman tender, adik kandungnya mendaftarkan perusahaannya sebagai peserta lelang. Sesuai asas integritas dan tata kelola pemerintahan yang baik, langkah etis yang wajib dilakukan Pak Hendra adalah...',
    explanation: `**Kunci Jawaban: B**

**Pembahasan:**
Situasi Pak Hendra merupakan benturan kepentingan nyata (*actual conflict of interest*). Standar integritas dan regulasi Pengadaan Barang/Jasa Pemerintah mewajibkan panitia yang memiliki hubungan afiliasi keluarga untuk mendeklarasikan benturan kepentingan secara tertulis dan mengundurkan diri (*recuse oneself*) dari kepanitiaan tender bersangkutan.

- **Opsi B (Tepat):** Mendeklarasikan benturan kepentingan secara tertulis dan mengundurkan diri dari kepanitiaan lelang tersebut.
- Opsi A & C tetap menyisakan potensi konflik kepentingan dan tidak memenuhi transparansi pengadaan.
- Opsi D membatasi hak usaha warga negara lain, padahal yang wajib mundur dari proses penilaian adalah pejabat panitianya.
- Opsi E merupakan praktik pengaburan kepemilikan (*nominee*) yang bertentangan dengan prinsip keterbukaan informasi.`,
    options: [
      { key: 'A', text: 'Tetap bertugas sebagai panitia lelang dengan membuat pakta integritas khusus untuk menilai penawaran adiknya secara objektif', score: 0 },
      { key: 'B', text: 'Mendeklarasikan benturan kepentingan secara tertulis dan mengundurkan diri dari kepanitiaan lelang tersebut', score: 5 },
      { key: 'C', text: 'Meminta rekan panitia lain menilai berkas adiknya tanpa menyatakan hubungan kekerabatan secara formal dalam berita acara', score: 0 },
      { key: 'D', text: 'Meminta adiknya menarik berkas pendaftaran agar Pak Hendra tetap dapat memimpin proses evaluasi pengadaan di dinasnya', score: 0 },
      { key: 'E', text: 'Mengalihkan status kepemilikan perusahaan adiknya kepada pihak lain selama proses tender', score: 0 },
    ],
  },
  {
    orderNumber: 10,
    category: 'TWK',
    subTopic: 'Integritas',
    text: 'Seorang staf administrasi menemukan indikasi pemalsuan bukti kuitansi pertanggungjawaban perjalanan dinas oleh sekelompok pegawai senior. Staf tersebut ingin melaporkan temuan tersebut namun khawatir akan ancaman karier dan intimidasi. Mekanisme pelaporan berbasis integritas yang menjamin kerahasiaan identitas dan perlindungan pelapor adalah...',
    explanation: `**Kunci Jawaban: E**

**Pembahasan:**
*Whistleblowing System* (WBS) adalah mekanisme pelaporan dugaan pelanggaran yang kredibel dan menjaga kerahasiaan identitas pelapor (*whistleblower*) di bawah pengawasan Aparat Pengawas Internal Pemerintah (APIP/Inspektorat) maupun KPK serta UU Perlindungan Saksi dan Korban.

- **Opsi E (Tepat):** Melaporkan temuan disertai bukti valid melalui saluran resmi *Whistleblowing System* (WBS) instansi atau APIP.
- Opsi A & D berisiko membuka identitas pelapor dan memicu penghilangan barang bukti sebelum audit dilakukan.
- Opsi B membuka informasi rahasia ke ruang publik sebelum verifikasi objektif.
- Opsi C menunda penanganan pelanggaran keuangan negara yang seharusnya segera ditindaklanjuti.`,
    options: [
      { key: 'A', text: 'Menyampaikan temuan tersebut pada rapat evaluasi bulanan agar seluruh pegawai ikut mengawasi', score: 0 },
      { key: 'B', text: 'Mengirimkan salinan dokumen bukti secara anonim kepada media massa daerah untuk mendorong investigasi publik', score: 0 },
      { key: 'C', text: 'Menyimpan bukti temuan hingga pemeriksaan rutin BPK akhir tahun agar penanganannya langsung oleh auditor eksternal', score: 0 },
      { key: 'D', text: 'Mengklarifikasi dugaan pemalsuan tersebut secara langsung kepada pegawai senior yang bersangkutan sebelum melapor', score: 0 },
      { key: 'E', text: 'Melaporkan temuan disertai bukti valid melalui kanal resmi Whistleblowing System (WBS) instansi atau APIP', score: 5 },
    ],
  },
  {
    orderNumber: 11,
    category: 'TWK',
    subTopic: 'Integritas',
    text: 'Keteladanan integritas Wakil Presiden RI Pertama Mohammad Hatta dikenang abadi dalam sejarah bangsa. Salah satu kisah legendarisnya adalah ketika beliau mengembalikan sisa uang saku perjalanan dinas luar negeri ke kas negara, serta menabung seumur hidup untuk membeli sepatu Bally impiannya tanpa pernah menyalahgunakan kekuasaan. Nilai integritas KPK yang paling dominan tecermin dari figur Bung Hatta adalah...',
    explanation: `**Kunci Jawaban: D**

**Pembahasan:**
Kisah Bung Hatta mencerminkan perpaduan luhur antara nilai **Kesederhanaan dan Kejujuran**. Meskipun memegang jabatan tinggi sebagai Wakil Presiden, beliau hidup bersahaja dan menjaga batas tegas antara uang negara dengan kebutuhan pribadi.

- **Opsi D (Tepat):** Kesederhanaan hidup serta kejujuran menjaga batas tegas antara aset negara dan kepentingan pribadi.
- Opsi A, B, C, dan E tidak menangkap substansi moral kesederhanaan dan kejujuran dalam kisah pengembalian sisa anggaran dinas serta menabung pribadi tersebut.`,
    options: [
      { key: 'A', text: 'Ketegasan menolak seluruh alokasi anggaran perjalanan dinas bagi pejabat pemerintahan', score: 0 },
      { key: 'B', text: 'Kemandirian finansial pejabat negara dengan mengelola usaha swasta di luar jam kerja untuk memenuhi kebutuhan', score: 0 },
      { key: 'C', text: 'Kepatuhan administratif terhadap standar biaya perjalanan dinas melalui pelaporan kuitansi secara kolektif', score: 0 },
      { key: 'D', text: 'Kesederhanaan hidup serta kejujuran menjaga batas tegas antara aset negara dan kepentingan pribadi', score: 5 },
      { key: 'E', text: 'Keteladanan menuntut kesetaraan tunjangan kinerja agar aparatur negara mampu hidup layak tanpa utang', score: 0 },
    ],
  },
  {
    orderNumber: 12,
    category: 'TWK',
    subTopic: 'Integritas',
    text: 'Kewajiban penyampaian Laporan Harta Kekayaan Penyelenggara Negara (LHKPN) secara tepat waktu dan jujur merupakan instrumen transparansi birokrasi. Makna fundamental dari kepatuhan mengisi LHKPN bagi pencegahan korupsi adalah...',
    explanation: `**Kunci Jawaban: A**

**Pembahasan:**
LHKPN berfungsi sebagai instrumen akuntabilitas publik dan pencegahan dini korupsi (*preventive integrity tool*). Melalui keterbukaan profil kekayaan, pengawas dan publik dapat menelusuri kewajaran penambahan aset seorang penyelenggara negara dibandingkan penghasilan sahnya (*illicit enrichment check*).

- **Opsi A (Tepat):** Menegakkan akuntabilitas publik lewat pengawasan kewajaran profil aset penyelenggara negara.
- Opsi B keliru karena pajak penghasilan dilaporkan melalui SPT tahunan DJP, bukan LHKPN KPK.
- Opsi C bersifat administratif sekunder, bukan makna fundamental pencegahan korupsi.
- Opsi D & E keliru dalam memahami fungsi hukum LHKPN.`,
    options: [
      { key: 'A', text: 'Menegakkan akuntabilitas publik lewat pengawasan kewajaran profil aset penyelenggara negara', score: 5 },
      { key: 'B', text: 'Memverifikasi kesesuaian pemotongan pajak penghasilan tahunan atas seluruh tunjangan jabatan aparatur', score: 0 },
      { key: 'C', text: 'Menjadi syarat administratif mutlak untuk memperoleh promosi jabatan struktural eselon tinggi di kementerian', score: 0 },
      { key: 'D', text: 'Memberikan perlindungan hukum awal bagi pejabat apabila terjadi sengketa perdata atas kepemilikan aset keluarga', score: 0 },
      { key: 'E', text: 'Menggantikan fungsi audit investigatif BPK dalam menelusuri potensi kerugian keuangan negara pada proyek strategis', score: 0 },
    ],
  },

  // ==========================================
  // BELA NEGARA (Soal 13 - 18)
  // ==========================================
  {
    orderNumber: 13,
    category: 'TWK',
    subTopic: 'Bela Negara',
    text: 'Berdasarkan Pasal 27 Ayat (3) dan Pasal 30 Ayat (1) UUD 1945 serta UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, bela negara bagi setiap warga negara Republik Indonesia berkedudukan sebagai...',
    explanation: `**Kunci Jawaban: C**

**Pembahasan:**
Pasal 27 ayat (3) UUD 1945 menyatakan: *"Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."* Pasal 30 ayat (1) menegaskan hak dan kewajiban dalam usaha pertahanan dan keamanan negara. UU No. 23 Tahun 2019 menegaskan bahwa bela negara adalah **hak sekaligus kewajiban konstitusional** setiap warga negara yang dijiwai kecintaan pada NKRI.

- **Opsi C (Tepat):** Hak sekaligus kewajiban konstitusional setiap warga negara yang dilandasi kecintaan pada tanah air dan bangsa.
- Opsi A keliru karena bukan kewajiban TNI/Polri semata.
- Opsi B keliru karena bersifat wajib konstitusional, bukan sukarela semata.
- Opsi D & E mempersempit makna bela negara hanya pada kondisi perang militer atau pembinaan fisik belaka.`,
    options: [
      { key: 'A', text: 'Kewajiban utama prajurit TNI sebagai komponen utama pertahanan yang didukung aparat keamanan negara', score: 0 },
      { key: 'B', text: 'Hak partisipasi sukarela warga negara yang pelaksanaannya disesuaikan dengan kesediaan waktu dan profesi', score: 0 },
      { key: 'C', text: 'Hak sekaligus kewajiban konstitusional setiap warga negara yang dilandasi kecintaan pada tanah air dan bangsa', score: 5 },
      { key: 'D', text: 'Kewajiban hukum yang hanya diaktifkan apabila Presiden menetapkan status keadaan darurat militer nasional', score: 0 },
      { key: 'E', text: 'Program pembinaan kesamaptaan fisik wajib bagi pemuda usia produktif sebelum memasuki dunia kerja formal', score: 0 },
    ],
  },
  {
    orderNumber: 14,
    category: 'TWK',
    subTopic: 'Bela Negara',
    text: 'Ketika terjadi bencana gempa bumi dahsyat di sebuah daerah terpencil, sekelompok dokter, perawat, dan relawan muda segera berangkat ke lokasi bencana dengan biaya swadaya tanpa menunggu instruksi resmi demi menyelamatkan korban tertimbun runtuhan. Sikap kelompok relawan tersebut merupakan perwujudan dari nilai dasar bela negara, yaitu...',
    explanation: `**Kunci Jawaban: B**

**Pembahasan:**
UU No. 23 Tahun 2019 menetapkan 5 Nilai Dasar Bela Negara:
1. Cinta Tanah Air
2. Kesadaran Berbangsa dan Bernegara
3. Setia pada Pancasila sebagai Ideologi Negara
4. **Rela Berkorban untuk Bangsa dan Negara**
5. Kemampuan Awal Bela Negara

Tindakan para relawan yang mengorbankan waktu, tenaga, keahlian, dan biaya swadaya secara sukarela demi keselamatan sesama anak bangsa saat bencana merupakan manifestasi langsung nilai **Rela Berkorban untuk Bangsa dan Negara**.

- **Opsi B (Tepat):** Rela berkorban waktu, tenaga, keahlian, dan materi demi keselamatan sesama anak bangsa dan negara.
- Opsi A, C, D, dan E merujuk pada nilai dasar bela negara lainnya yang bukan menjadi titik tekan utama kasus swadaya pengorbanan tersebut.`,
    options: [
      { key: 'A', text: 'Kemampuan awal bela negara dalam penguasaan keterampilan medis dan kesiapsiagaan fisik', score: 0 },
      { key: 'B', text: 'Rela berkorban waktu, tenaga, keahlian, dan materi demi keselamatan sesama anak bangsa dan negara', score: 5 },
      { key: 'C', text: 'Kesadaran berbangsa dan bernegara melalui kepatuhan penuh pada komando terpadu penanggulangan bencana', score: 0 },
      { key: 'D', text: 'Cinta tanah air yang diwujudkan melalui pelestarian ruang hidup dan tata wilayah daerah terdampak bencana', score: 0 },
      { key: 'E', text: 'Kesetiaan pada Pancasila melalui penyelenggaraan musyawarah tanggap darurat bersama tokoh masyarakat lokal', score: 0 },
    ],
  },
  {
    orderNumber: 15,
    category: 'TWK',
    subTopic: 'Bela Negara',
    text: 'Sistem Pertahanan dan Keamanan Rakyat Semesta (Sishankamrata) di Indonesia membagi postur pertahanan menjadi tiga pilar: Komponen Utama, Komponen Cadangan, dan Komponen Pendukung. Manakah pernyataan yang paling tepat mengenai peran Aparatur Sipil Negara (ASN) dalam struktur pertahanan negara sesuai regulasi?',
    explanation: `**Kunci Jawaban: D**

**Pembahasan:**
Sesuai UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara:
- **Komponen Utama:** TNI yang siap digunakan untuk melaksanakan tugas-tugas pertahanan.
- **Komponen Cadangan (Komcad):** Sumber daya nasional (termasuk ASN, pekerja, dan warga negara) yang mendaftar secara sukarela, lolos seleksi, dan mengikuti pelatihan dasar kemiliteran untuk memperkuat Komponen Utama.
- **Komponen Pendukung:** Sumber daya nasional yang dapat digunakan untuk meningkatkan kekuatan dan kemampuan Komponen Utama dan Komcad.

- **Opsi D (Tepat):** ASN dapat mengikuti seleksi Komponen Cadangan serta berperan sebagai unsur Komponen Pendukung ketahanan negara.
- Opsi A keliru karena Komcad tidak otomatis tanpa seleksi dan pelatihan dasar.
- Opsi B, C, dan E menyalahi pengaturan status komponen pertahanan dalam UU No. 23 Tahun 2019.`,
    options: [
      { key: 'A', text: 'ASN secara otomatis terdaftar sebagai anggota Komponen Cadangan tanpa perlu mengikuti seleksi maupun pelatihan dasar', score: 0 },
      { key: 'B', text: 'ASN hanya berperan sebagai Komponen Pendukung administratif dan tidak diperkenankan mengikuti seleksi Komcad', score: 0 },
      { key: 'C', text: 'ASN diposisikan sebagai unsur cadangan logistik non-kombatan yang baru direkrut saat status darurat sipil berlaku', score: 0 },
      { key: 'D', text: 'ASN dapat mengikuti seleksi Komponen Cadangan serta berperan sebagai unsur Komponen Pendukung ketahanan negara', score: 5 },
      { key: 'E', text: 'ASN menduduki jabatan strategis Komponen Utama dalam struktur pertahanan teritorial di wilayah perbatasan negara', score: 0 },
    ],
  },
  {
    orderNumber: 16,
    category: 'TWK',
    subTopic: 'Bela Negara',
    text: 'Pusat Data Nasional (PDN) dan infrastruktur digital pemerintahan di era modern menghadapi ancaman serangan siber (*ransomware*, peretasan, dan kebocoran data sensitif). Perilaku preventif seorang ASN dalam ruang lingkup tugasnya yang mencerminkan kesadaran bela negara nir-militer adalah...',
    explanation: `**Kunci Jawaban: A**

**Pembahasan:**
Ancaman perang siber dan kebocoran data merupakan ancaman non-militer kontemporer yang dapat mengganggu kedaulatan digital negara. Kesadaran bela negara ASN diwujudkan melalui disiplin keamanan informasi (*cyber hygiene*), menjaga kerahasiaan kredensial, serta melindungi data publik dan kedinasan.

- **Opsi A (Tepat):** Disiplin mematuhi protokol keamanan informasi, menjaga kerahasiaan kredensial, serta melindungi data dinas.
- Opsi B mengabaikan tanggung jawab individu terhadap keamanan akses kerja.
- Opsi C justru melanggar aturan perlindungan data negara karena menyimpan berkas ke akun pribadi.
- Opsi D & E bertentangan dengan transformasi pelayanan publik digital dan prinsip keberlanjutan layanan.`,
    options: [
      { key: 'A', text: 'Disiplin mematuhi protokol keamanan informasi, menjaga kerahasiaan kredensial, serta melindungi data dinas', score: 5 },
      { key: 'B', text: 'Menyerahkan pengamanan sistem informasi kepada tim CSIRT dan BSSN tanpa mengubah kebiasaan', score: 0 },
      { key: 'C', text: 'Mencadangkan seluruh berkas penting instansi ke akun penyimpanan pribadi agar mudah dipulihkan jika server diretas', score: 0 },
      { key: 'D', text: 'Menghentikan sementara seluruh layanan publik berbasis digital hingga perangkat lunak keamanan terbaru dipasang', score: 0 },
      { key: 'E', text: 'Membatasi pertukaran data kedinasan hanya melalui dokumen cetak fisik demi menghindari celah peretasan jaringan', score: 0 },
    ],
  },
  {
    orderNumber: 17,
    category: 'TWK',
    subTopic: 'Bela Negara',
    text: 'Seorang guru muda yang ditempatkan di daerah pedalaman perbatasan (daerah 3T) rela mengajar anak-anak di pulau terluar dengan keterbatasan fasilitas listrik dan jaringan internet, demi memastikan generasi muda di beranda terdepan NKRI mendapatkan pendidikan layak. Bentuk bela negara yang ditunjukkan oleh guru tersebut adalah...',
    explanation: `**Kunci Jawaban: E**

**Pembahasan:**
Berdasarkan Pasal 9 UU No. 23 Tahun 2019, keikutsertaan warga negara dalam upaya bela negara diselenggarakan melalui:
1. Pendidikan kewarganegaraan
2. Pelatihan dasar kemiliteran secara wajib
3. Pengabdian sebagai prajurit TNI
4. **Pengabdian sesuai dengan profesi**

Guru yang mendidik anak bangsa di kawasan perbatasan menjaga kedaulatan non-militer melalui pengabdian sesuai profesinya, memperkuat kualitas sumber daya manusia di garda terdepan NKRI.

- **Opsi E (Tepat):** Pengabdian sesuai profesi guna memperkuat ketahanan sumber daya manusia di beranda terdepan NKRI.
- Opsi A & C merujuk jalur pendidikan kewarganegaraan atau pelatihan fisik, sedangkan Opsi B & D tidak menangkap esensi pengabdian profesi pendidik.`,
    options: [
      { key: 'A', text: 'Pelaksanaan pendidikan kewarganegaraan formal melalui penanaman teori wawasan nusantara di ruang kelas', score: 0 },
      { key: 'B', text: 'Pemenuhan tugas kedinasan aparatur sipil sebagai syarat administratif kenaikan pangkat di wilayah khusus', score: 0 },
      { key: 'C', text: 'Penyelenggaraan pelatihan dasar ketahanan fisik bagi pelajar perbatasan guna menghadapi ancaman lintas batas', score: 0 },
      { key: 'D', text: 'Pemberdayaan ekonomi lokal masyarakat pesisir terluar melalui program kerja bakti sosial lintas kementerian', score: 0 },
      { key: 'E', text: 'Pengabdian sesuai profesi guna memperkuat ketahanan sumber daya manusia di beranda terdepan NKRI', score: 5 },
    ],
  },
  {
    orderNumber: 18,
    category: 'TWK',
    subTopic: 'Bela Negara',
    text: 'Menjelang perayaan hari kemerdekaan, beredar pesan berantai di media sosial yang memanipulasi potongan video pidato tokoh negara dengan maksud menyulut sentimen kebencian antarsuku dan merusak rasa percaya masyarakat kepada NKRI. Sikap warga negara yang mencerminkan kemampuan awal bela negara non-fisik (kognitif/mental) adalah...',
    explanation: `**Kunci Jawaban: C**

**Pembahasan:**
Kemampuan awal bela negara secara psikis mencakup kecerdasan emosional, spiritual, dan intelektual (*kognitif/mental*), sikap kritis, serta kewaspadaan dini terhadap infiltrasi disinformasi yang memecah belah persatuan bangsa.

- **Opsi C (Tepat):** Memverifikasi fakta ke sumber kredibel, menahan penyebaran konten provokatif, serta meluruskan disinformasi.
- Opsi A bersifat menghindari ruang digital secara pasif tanpa solusi literasi.
- Opsi B diam membiarkan disinformasi tetap menyebar di lingkaran sosial.
- Opsi D & E kurang efektif dibanding verifikasi fakta dan edukasi publik secara rasional dan terukur.`,
    options: [
      { key: 'A', text: 'Mengimbau lingkungan sekitar untuk berhenti mengakses media sosial sementara hingga masa perayaan kemerdekaan usai', score: 0 },
      { key: 'B', text: 'Menghapus pesan berantai tersebut dari gawai pribadi tanpa memberikan klarifikasi agar isu tidak meluas di grup', score: 0 },
      { key: 'C', text: 'Memverifikasi fakta ke sumber kredibel, menahan penyebaran konten provokatif, serta meluruskan disinformasi', score: 5 },
      { key: 'D', text: 'Meneruskan tautan video tersebut kepada pimpinan instansi disertai permintaan untuk memblokir seluruh akun pengunggah', score: 0 },
      { key: 'E', text: 'Membuat unggahan tandingan berisi kritik keras terhadap kelompok yang diduga menyebarkan potongan video tersebut', score: 0 },
    ],
  },

  // ==========================================
  // PILAR NEGARA (Soal 19 - 24)
  // ==========================================
  {
    orderNumber: 19,
    category: 'TWK',
    subTopic: 'Pilar Negara (Pancasila)',
    text: 'Pemerintah daerah mengalokasikan anggaran khusus untuk membangun akses ramah penyandang disabilitas (guiding block, ramp kursi roda, lift bersuara) di seluruh gedung layanan publik tanpa memandang jumlah pemohon difabel. Kebijakan ini merupakan pengamalan Pancasila, khususnya Sila...',
    explanation: `**Kunci Jawaban: B**

**Pembahasan:**
Penyediaan fasilitas ramah disabilitas mencerminkan penghormatan terhadap harkat dan martabat manusia serta pengakuan persamaan derajat dan hak asasi setiap warga negara tanpa perlakuan diskriminatif, yang merupakan inti butir pengamalan **Sila ke-2: Kemanusiaan yang Adil dan Beradab**.

- **Opsi B (Tepat):** Kedua, karena menjunjung tinggi persamaan derajat dan hak asasi setiap warga negara tanpa diskriminasi.
- Opsi A (Sila ke-1) berkaitan dengan kebebasan beragama dan ketuhanan.
- Opsi C (Sila ke-3) menekankan persatuan nasional dan cinta tanah air.
- Opsi D (Sila ke-4) menekankan mekanisme musyawarah mufakat.
- Opsi E (Sila ke-5) menekankan keadilan ekonomi dan pemerataan kesejahteraan.`,
    options: [
      { key: 'A', text: 'Pertama, karena memuliakan seluruh makhluk ciptaan Tuhan melalui fasilitas yang inklusif', score: 0 },
      { key: 'B', text: 'Kedua, karena menjunjung tinggi persamaan derajat dan hak asasi setiap warga negara tanpa diskriminasi', score: 5 },
      { key: 'C', text: 'Ketiga, karena memperkuat solidaritas dan rasa senasib sepenanggungan antargolongan di ruang publik', score: 0 },
      { key: 'D', text: 'Keempat, karena pembangunan fasilitas umum diputuskan melalui musyawarah bersama perwakilan masyarakat', score: 0 },
      { key: 'E', text: 'Kelima, karena mewujudkan pemerataan pembangunan infrastruktur sosial bagi kesejahteraan rakyat luas', score: 0 },
    ],
  },
  {
    orderNumber: 20,
    category: 'TWK',
    subTopic: 'Pilar Negara (Pancasila)',
    text: 'Fenomena pejabat publik yang memamerkan barang-barang mewah dan gaya hidup hedonis (*flexing*) di media sosial menuai kecaman luas dari masyarakat. Ditinjau dari butir-butir pengamalan Pancasila, perilaku pamer kemewahan tersebut bertentangan secara langsung dengan Sila...',
    explanation: `**Kunci Jawaban: E**

**Pembahasan:**
Butir pengamalan **Sila ke-5: Keadilan Sosial bagi Seluruh Rakyat Indonesia** secara eksplisit menegaskan larangan menggunakan hak milik untuk hal-hal yang bersifat pemborosan dan gaya hidup mewah (*flexing*). Perilaku hedonis aparatur negara secara langsung mencederai rasa keadilan sosial masyarakat.

- **Opsi E (Tepat):** Kelima, karena melanggar larangan hidup boros dan bergaya mewah yang mencederai keadilan sosial.
- Opsi A, B, C, dan D menyinggung dampak moral atau citra yang lebih luas, bukan butir spesifik larangan hidup boros dan bergaya mewah pada Sila ke-5.`,
    options: [
      { key: 'A', text: 'Pertama, karena mengabaikan ajaran kesederhanaan dan kepedulian sosial yang diajarkan setiap agama', score: 0 },
      { key: 'B', text: 'Kedua, karena menunjukkan sikap kurang berempati terhadap kondisi ekonomi masyarakat prasejahtera di sekitar', score: 0 },
      { key: 'C', text: 'Ketiga, karena berpotensi menurunkan kepercayaan publik terhadap integritas dan wibawa aparatur negara', score: 0 },
      { key: 'D', text: 'Keempat, karena bertentangan dengan kode etik tata kelola birokrasi yang disepakati melalui forum pimpinan', score: 0 },
      { key: 'E', text: 'Kelima, karena melanggar larangan hidup boros dan bergaya mewah yang mencederai keadilan sosial', score: 5 },
    ],
  },
  {
    orderNumber: 21,
    category: 'TWK',
    subTopic: 'Pilar Negara (UUD 1945)',
    text: 'Berdasarkan Pasal 24C Ayat (1) UUD 1945 pasca-amandemen, Mahkamah Konstitusi (MK) memiliki empat kewenangan mengadili pada tingkat pertama dan terakhir yang putusannya bersifat final, serta satu kewajiban konstitusional. Manakah yang BUKAN merupakan kewenangan Mahkamah Konstitusi?',
    explanation: `**Kunci Jawaban: D**

**Pembahasan:**
Pasal 24C ayat (1) UUD 1945 menetapkan 4 kewenangan MK:
1. Menguji undang-undang terhadap UUD 1945 (*judicial review* UU).
2. Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD.
3. Memutus pembubaran partai politik.
4. Memutus perselisihan tentang hasil pemilihan umum (PHPU).

Sementara itu, **menguji peraturan perundang-undangan di bawah undang-undang terhadap undang-undang** (seperti Perda, Perpres, atau Permen terhadap UU) merupakan kewenangan **Mahkamah Agung (MA)** berdasarkan Pasal 24A ayat (1) UUD 1945.

- **Opsi D (Tepat sebagai yang BUKAN kewenangan MK):** Menguji keabsahan materiil peraturan daerah dan peraturan menteri terhadap undang-undang.`,
    options: [
      { key: 'A', text: 'Menguji undang-undang terhadap Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', score: 0 },
      { key: 'B', text: 'Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD 1945', score: 0 },
      { key: 'C', text: 'Memutus pembubaran partai politik yang bertentangan dengan Pancasila dan konstitusi', score: 0 },
      { key: 'D', text: 'Menguji keabsahan materiil peraturan daerah dan peraturan menteri terhadap undang-undang', score: 5 },
      { key: 'E', text: 'Memutus perselisihan mengenai penetapan rekapitulasi perolehan suara hasil pemilihan umum', score: 0 },
    ],
  },
  {
    orderNumber: 22,
    category: 'TWK',
    subTopic: 'Pilar Negara (UUD 1945)',
    text: 'Sesuai dengan ketentuan hierarki peraturan perundang-undangan di Indonesia sebagaimana diatur dalam Pasal 7 Ayat (1) UU No. 12 Tahun 2011 jo UU No. 13 Tahun 2022, urutan tata perundangan yang benar dari tingkat tertinggi ke terendah adalah...',
    explanation: `**Kunci Jawaban: C**

**Pembahasan:**
Hierarki Peraturan Perundang-undangan menurut Pasal 7 ayat (1) UU No. 12 Tahun 2011 jo UU No. 13 Tahun 2022:
1. UUD Negara Republik Indonesia Tahun 1945
2. Ketetapan Majelis Permusyawaratan Rakyat (Tap MPR)
3. Undang-Undang / Peraturan Pemerintah Pengganti Undang-Undang (Perppu)
4. Peraturan Pemerintah (PP)
5. Peraturan Presiden (Perpres)
6. Peraturan Daerah Provinsi (Perda Provinsi)
7. Peraturan Daerah Kabupaten/Kota (Perda Kab/Kota)

- **Opsi C (Tepat):** UUD 1945 -> Tap MPR -> UU/Perppu -> Peraturan Pemerintah -> Peraturan Presiden -> Perda Provinsi -> Perda Kab/Kota.`,
    options: [
      { key: 'A', text: 'UUD 1945 -> UU/Perppu -> Tap MPR -> Peraturan Pemerintah -> Peraturan Presiden -> Perda Provinsi -> Perda Kab/Kota', score: 0 },
      { key: 'B', text: 'UUD 1945 -> Tap MPR -> Peraturan Pemerintah -> UU/Perppu -> Peraturan Presiden -> Perda Kab/Kota -> Perda Provinsi', score: 0 },
      { key: 'C', text: 'UUD 1945 -> Tap MPR -> UU/Perppu -> Peraturan Pemerintah -> Peraturan Presiden -> Perda Provinsi -> Perda Kab/Kota', score: 5 },
      { key: 'D', text: 'UUD 1945 -> UU/Perppu -> Peraturan Presiden -> Peraturan Pemerintah -> Tap MPR -> Perda Provinsi -> Perda Kab/Kota', score: 0 },
      { key: 'E', text: 'Tap MPR -> UUD 1945 -> UU/Perppu -> Peraturan Pemerintah -> Peraturan Presiden -> Perda Provinsi -> Perda Kab/Kota', score: 0 },
    ],
  },
  {
    orderNumber: 23,
    category: 'TWK',
    subTopic: 'Pilar Negara (Bhinneka Tunggal Ika)',
    text: 'Semboyan "Bhinneka Tunggal Ika" dikutip dari kakawin Sutasoma pupuh 139 bait 5 karya Mpu Tantular pada zaman Kerajaan Majapahit. Konteks historis kemunculan frasa tersebut pada masa itu ditujukan untuk mendamaikan dan mempersatukan penganut agama...',
    explanation: `**Kunci Jawaban: A**

**Pembahasan:**
Kutipan lengkap dalam Kakawin Sutasoma berbunyi:
*"Rwaneka dhatu winuwus Buddha Wiswa, Bhinnekirang winwa dadi syat tontonan, Mangka ng Jinatwa kalawan Siwatatwa tunggal, Bhinneka tunggal ika, tan hana dharma mangrwa."*

Artinya, kebenaran ajaran Jina (Buddha) dan Siwa (Hindu) pada hakikatnya adalah tunggal; tidak ada kebenaran yang mendua. Frasa ini lahir pada abad ke-14 di Kerajaan Majapahit untuk meneguhkan harmoni antara penganut **Siwa (Hindu) dan Buddha (Jina)**.

- **Opsi A (Tepat):** Penganut Siwa (Hindu) dan Buddha (Jina) yang hidup berdampingan di Kerajaan Majapahit.`,
    options: [
      { key: 'A', text: 'Penganut Siwa (Hindu) dan Buddha (Jina) yang hidup berdampingan di Kerajaan Majapahit', score: 5 },
      { key: 'B', text: 'Penganut ajaran Wisnu dan Brahma dalam sistem kasta masyarakat pedalaman Jawa Timur', score: 0 },
      { key: 'C', text: 'Komunitas penganut ajaran Kapitayan lokal dengan saudagar Islam di pesisir utara Jawa', score: 0 },
      { key: 'D', text: 'Aliran kepercayaan Kejawen sinkretis dengan tradisi keagamaan masyarakat Kerajaan Singasari', score: 0 },
      { key: 'E', text: 'Kaum bangsawan istana Majapahit dengan penganut ajaran tasawuf di wilayah bandar Tuban', score: 0 },
    ],
  },
  {
    orderNumber: 24,
    category: 'TWK',
    subTopic: 'Pilar Negara (NKRI)',
    text: 'Berdasarkan Pasal 1 Ayat (1) UUD 1945, "Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik". Dalam penyelenggaraan pemerintahan daerah berdasarkan UU No. 23 Tahun 2014, urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat dan TIDAK diserahkan kepada daerah otonom adalah...',
    explanation: `**Kunci Jawaban: E**

**Pembahasan:**
Pasal 10 ayat (1) UU No. 23 Tahun 2014 tentang Pemerintahan Daerah menetapkan 6 urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat:
1. Politik Luar Negeri
2. Pertahanan
3. Keamanan
4. Yustisi (Hukum/Peradilan)
5. Moneter dan Fiskal Nasional
6. Agama

Sementara itu, urusan pada opsi A, B, C, dan D termasuk urusan pemerintahan konkuren atau kewenangan pajak/retribusi daerah.

- **Opsi E (Tepat):** Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama.`,
    options: [
      { key: 'A', text: 'Pendidikan dasar, kebudayaan daerah, perikanan tangkap, dan pengelolaan pariwisata bahari', score: 0 },
      { key: 'B', text: 'Pelayanan kesehatan rujukan, tata ruang wilayah kabupaten, dan pemadam kebakaran kota', score: 0 },
      { key: 'C', text: 'Perpajakan kendaraan bermotor, retribusi pasar tradisional, dan penanaman modal daerah', score: 0 },
      { key: 'D', text: 'Pengelolaan transportasi angkutan kota, persampahan regional, dan izin mendirikan bangunan', score: 0 },
      { key: 'E', text: 'Politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama', score: 5 },
    ],
  },

  // ==========================================
  // BAHASA INDONESIA (Soal 25 - 30)
  // ==========================================
  {
    orderNumber: 25,
    category: 'TWK',
    subTopic: 'Bahasa Indonesia',
    text: `Bacalah paragraf berikut dengan cermat!

(1) Akselerasi transformasi digital di sektor pelayanan publik terus digencarkan guna memangkas prosedur birokrasi yang berbelit-belit. (2) Berbagai kementerian dan lembaga kini mengintegrasikan sistem informasi administrasi ke dalam satu portal layanan nasional terpadu. (3) Melalui digitalisasi ini, waktu pengurusan perizinan investasi dan pencatatan kependudukan yang sebelumnya memakan waktu berhari-hari kini dapat dirampungkan dalam hitungan menit. (4) Selain efisiensi waktu, transparansi alur kerja sistem elektronik ini secara drastis meminimalkan celah praktik pungutan liar dan percaloan. (5) Dengan demikian, integrasi digital layanan publik membuktikan peran krusialnya dalam mewujudkan tata kelola pemerintahan yang bersih, gesit, dan akuntabel.

Gagasan utama (ide pokok) paragraf di atas adalah...`,
    explanation: `**Kunci Jawaban: E**

**Pembahasan:**
Paragraf tersebut berpola deduktif-induktif (campuran) yang ditegaskan simpulannya pada kalimat (5). Kalimat (1) memperkenalkan upaya akselerasi transformasi digital, kalimat (2)-(4) memaparkan rincian penjelas (integrasi portal, efisiensi waktu perizinan, dan pencegahan pungli), dan kalimat (5) merangkum inti gagasan bahwa integrasi digital layanan publik berperan penting mewujudkan tata kelola pemerintahan yang bersih, gesit, dan akuntabel.

- **Opsi E (Tepat):** Peran penting integrasi digital pelayanan publik dalam mewujudkan tata kelola pemerintahan yang bersih dan akuntabel.
- Opsi A, B, C, dan D hanya mewakili rincian penjelas pada kalimat-kalimat pengembang.`,
    options: [
      { key: 'A', text: 'Pemangkasan waktu pengurusan perizinan investasi dan kependudukan dari berhari-hari menjadi hitungan menit', score: 0 },
      { key: 'B', text: 'Pengintegrasian sistem informasi administrasi kementerian dan lembaga ke dalam satu portal nasional terpadu', score: 0 },
      { key: 'C', text: 'Efektivitas transparansi alur kerja sistem elektronik dalam meminimalkan celah pungutan liar dan percaloan', score: 0 },
      { key: 'D', text: 'Upaya berbagai kementerian dalam menyederhanakan prosedur layanan administrasi kependudukan berbasis daring', score: 0 },
      { key: 'E', text: 'Peran penting integrasi digital pelayanan publik dalam mewujudkan tata kelola pemerintahan yang bersih dan akuntabel', score: 5 },
    ],
  },
  {
    orderNumber: 26,
    category: 'TWK',
    subTopic: 'Bahasa Indonesia',
    text: 'Penulisan kata serapan dan kata baku yang sepenuhnya mematuhi Pedoman Umum Ejaan Bahasa Indonesia (EYD Edisi V) serta KBBI terdapat pada kalimat...',
    explanation: `**Kunci Jawaban: B**

**Pembahasan:**
Analisis kebakuan kata sesuai EYD Edisi V dan KBBI:
- **Kalimat B (Benar):** *"Para peserta seminar menganalisis efektivitas standardisasi sistem manajemen mutu di laboratorium."*
  - *menganalisis* (baku, bukan menganalisa).
  - *efektivitas* (baku, bukan efektifitas).
  - *standardisasi* (baku, bukan standarisasi).
  - *laboratorium* (baku).

Koreksi opsi lain:
- Opsi A: *merubah* tidak baku (seharusnya *mengubah*), *kwalitas* tidak baku (seharusnya *kualitas*).
- Opsi C: *praktek* (seharusnya *praktik*), *berfikir* (seharusnya *berpikir*), *konkrit* (seharusnya *konkret*).
- Opsi D: *resiko* (seharusnya *risiko*), *analisa* (seharusnya *analisis*), *prosentase* (seharusnya *persentase*).
- Opsi E: *hakekatnya* (seharusnya *hakikatnya*), *antri* (seharusnya *antre*), *apotik* (seharusnya *apotek*).`,
    options: [
      { key: 'A', text: 'Pimpinan instansi merubah jadwal rapat pleno agar kwalitas keputusan yang diambil jauh lebih optimal.', score: 0 },
      { key: 'B', text: 'Para peserta seminar menganalisis efektivitas standardisasi sistem manajemen mutu di laboratorium.', score: 5 },
      { key: 'C', text: 'Dalam praktek di lapangan, setiap aparat harus berfikir jernih sebelum mengambil tindakan konkrit.', score: 0 },
      { key: 'D', text: 'Manajemen resiko perlu dihitung secara cermat berdasarkan analisa prosentase kegagalan teknis tahun lalu.', score: 0 },
      { key: 'E', text: 'Pada hakekatnya para pemohon surat izin rela antri berjam-jam di depan loket apotik rujukan daerah.', score: 0 },
    ],
  },
  {
    orderNumber: 27,
    category: 'TWK',
    subTopic: 'Bahasa Indonesia',
    text: `Cermatilah kalimat berikut ini!

"Bagi seluruh peserta ujian seleksi Computer Assisted Test (CAT) diwajibkan membawa kartu tanda peserta dan berpakaian kemeja putih rapi."

Agar kalimat di atas menjadi kalimat efektif yang gramatikal dan berstruktur padu, perbaikan yang tepat adalah...`,
    explanation: `**Kunci Jawaban: A**

**Pembahasan:**
Kalimat pada soal tidak memiliki subjek (S) yang jelas karena diawali oleh preposisi "Bagi", sehingga frasa "Bagi seluruh peserta..." berubah fungsi menjadi keterangan (K). Akibatnya, kalimat hanya berpola K-P-O.

Perbaikan yang efektif adalah menghilangkan kata depan "Bagi" sehingga "Seluruh peserta ujian seleksi Computer Assisted Test (CAT)" menempati fungsi Subjek (S) yang jelas diikuti Predikat (P) "diwajibkan membawa...".

- **Opsi A (Tepat):** Menghilangkan kata depan "Bagi" di awal kalimat sehingga fungsi subjek menjadi jelas.
- Opsi B & D tidak menghilangkan kerancuan fungsi subjek karena tetap memakai preposisi di awal kalimat.
- Opsi C membuat predikat aktif tanpa subjek karena "Bagi..." tetap menjadi keterangan.
- Opsi E justru membuat susunan kalimat semakin tidak gramatikal.`,
    options: [
      { key: 'A', text: 'Menghilangkan kata depan "Bagi" di awal kalimat sehingga fungsi subjek menjadi jelas', score: 5 },
      { key: 'B', text: 'Menambahkan tanda koma setelah frasa "Computer Assisted Test (CAT)" sebagai jeda keterangan', score: 0 },
      { key: 'C', text: 'Mengubah bentuk kata kerja pasif "diwajibkan" menjadi bentuk aktif "mewajibkan" pada predikat', score: 0 },
      { key: 'D', text: 'Mengganti kata depan "Bagi" menjadi "Untuk" agar makna pengkhususan sasaran kalimat lebih tepat', score: 0 },
      { key: 'E', text: 'Memindahkan keterangan "diwajibkan" ke awal kalimat tepat sebelum preposisi "Bagi" agar tegas', score: 0 },
    ],
  },
  {
    orderNumber: 28,
    category: 'TWK',
    subTopic: 'Bahasa Indonesia',
    text: `Bacalah kutipan tajuk rencana berikut!

Peralihan dari energi fosil menuju energi baru terbarukan (EBT) bukan lagi sekadar pilihan cadangan, melainkan keharusan mendesak demi menjaga stabilitas iklim bumi. Emisi gas rumah kaca yang tak terkendali telah memicu cuaca ekstrem dan mengancam produktivitas pertanian nasional. Kendati demikian, investasi awal untuk pembangunan pembangkit listrik tenaga surya dan bayu membutuhkan pendanaan masif serta transfer teknologi canggih. Tanpa regulasi yang menjamin kepastian tarif dan kemudahan izin investasi hijau, target bauran energi nasional dikhawatirkan gagal terwujud.

Simpulan yang paling tepat dan logis dari paragraf tersebut adalah...`,
    explanation: `**Kunci Jawaban: C**

**Pembahasan:**
Simpulan paragraf harus merangkum gagasan utama (keharusan mendesak transisi ke EBT) beserta syarat penentu keberhasilannya (regulasi yang menjamin kepastian tarif, kemudahan izin investasi hijau, dan dukungan pendanaan masif).

- **Opsi C (Tepat):** Keberhasilan transisi mendesak menuju EBT mutlak memerlukan kepastian regulasi investasi serta dukungan pendanaan.
- Opsi A terlalu pesimistis dan menafikan solusi regulasi yang ditawarkan teks.
- Opsi B bertentangan dengan kalimat pertama teks yang menyatakan transisi EBT adalah keharusan mendesak.
- Opsi D & E mereduksi isi teks secara sempit menjadi solusi tunggal atau faktor penghambat tunggal.`,
    options: [
      { key: 'A', text: 'Transisi menuju energi terbarukan sulit terwujud dalam waktu dekat akibat besarnya kebutuhan pendanaan awal', score: 0 },
      { key: 'B', text: 'Pemanfaatan energi fosil masih perlu dipertahankan sementara waktu untuk menopang produktivitas pertanian', score: 0 },
      { key: 'C', text: 'Keberhasilan transisi mendesak menuju EBT mutlak memerlukan kepastian regulasi investasi dan dukungan pendanaan', score: 5 },
      { key: 'D', text: 'Pembangunan pembangkit listrik tenaga surya dan bayu menjadi solusi tunggal untuk menekan emisi gas rumah kaca', score: 0 },
      { key: 'E', text: 'Kemudahan perizinan investasi hijau merupakan satu-satunya faktor penghambat pencapaian target bauran energi', score: 0 },
    ],
  },
  {
    orderNumber: 29,
    category: 'TWK',
    subTopic: 'Bahasa Indonesia',
    text: `Cermatilah penggunaan konjungsi antarkalimat pada teks berikut!

"Pemerintah telah memperketat pengawasan lalu lintas satwa langka yang dilindungi di bandara internasional. [...], sindikat penyelundup satwa masih kerap memanfaatkan jalur pelabuhan tikus yang minim penjagaan."

Kata penghubung (konjungsi) antarkalimat yang paling tepat untuk mengisi bagian rumpang di atas adalah...`,
    explanation: `**Kunci Jawaban: D**

**Pembahasan:**
Hubungan makna antara kalimat pertama (pengetatan pengawasan di bandara) dengan kalimat kedua (penyelundup tetap lolos melalui pelabuhan tikus) adalah hubungan **pertentangan antarkalimat**.

Konjungsi antarkalimat yang tepat untuk menyatakan pertentangan adalah **"Akan tetapi,"** atau **"Namun,"** yang diikuti tanda koma.
- Opsi A menyatakan hubungan akibat.
- Opsi B & E menggunakan bentukan tidak baku (*daripada*) dan menyatakan penambahan/urutan.
- Opsi C merupakan konjungsi intrakalimat yang menyatakan akibat.`,
    options: [
      { key: 'A', text: 'Oleh karena itu,', score: 0 },
      { key: 'B', text: 'Selain daripada itu,', score: 0 },
      { key: 'C', text: 'Sehingga dengan demikian,', score: 0 },
      { key: 'D', text: 'Akan tetapi,', score: 5 },
      { key: 'E', text: 'Kemudian daripada itu,', score: 0 },
    ],
  },
  {
    orderNumber: 30,
    category: 'TWK',
    subTopic: 'Bahasa Indonesia',
    text: `Cermatilah kalimat dalam draf surat dinas resmi berikut ini!

"Kami mengucapkan beribu-ribu terima kasih yang sebesar-besarnya atas kehadiran daripada Bapak dan Ibu para hadirin sekalian di ruang aula rapat."

Kesalahan pleonasme (penggunaan kata mubazir berlebih) pada kalimat tersebut dapat diperbaiki menjadi kalimat yang santun, lugas, dan baku yaitu...`,
    explanation: `**Kunci Jawaban: B**

**Pembahasan:**
Unsur kesalahan keefektifan dan pleonasme pada kalimat soal:
1. "beribu-ribu terima kasih yang sebesar-besarnya" -> berlebihan; cukup "terima kasih sebesar-besarnya".
2. "daripada" -> preposisi perbandingan, tidak tepat digunakan sebelum frasa objek kepemilikan.
3. "Bapak dan Ibu para hadirin sekalian" -> jamak berulang (*para*, *hadirin*, *sekalian*).
4. "ruang aula rapat" -> *aula* sudah bermakna ruang besar/balai pertemuan.

- **Opsi B (Tepat):** *"Kami mengucapkan terima kasih sebesar-besarnya atas kehadiran Bapak dan Ibu di aula rapat."*
- Opsi A masih mengandung pleonasme *"para hadirin sekalian"*.
- Opsi C masih mengandung *"daripada"* dan *"ruang aula"*.
- Opsi D masih mengandung *"beribu terima kasih"*, *"para Bapak dan Ibu"*, dan *"ruang aula"*.
- Opsi E masih mengandung *"banyak terima kasih yang sebesar-besarnya"*.`,
    options: [
      { key: 'A', text: 'Kami mengucapkan terima kasih sebesar-besarnya atas kehadiran para hadirin sekalian di aula rapat.', score: 0 },
      { key: 'B', text: 'Kami mengucapkan terima kasih sebesar-besarnya atas kehadiran Bapak dan Ibu di aula rapat.', score: 5 },
      { key: 'C', text: 'Kami mengucapkan terima kasih atas kehadiran daripada Bapak dan Ibu di ruang aula rapat.', score: 0 },
      { key: 'D', text: 'Kami mengucapkan beribu terima kasih atas kehadiran para Bapak dan Ibu di ruang aula rapat.', score: 0 },
      { key: 'E', text: 'Kami menyampaikan banyak terima kasih yang sebesar-besarnya atas kehadiran hadirin di aula rapat.', score: 0 },
    ],
  },
];
