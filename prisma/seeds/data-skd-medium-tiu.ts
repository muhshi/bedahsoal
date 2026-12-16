import { SeedQuestion } from './data-skd2-twk';

export const tiuQuestionsMedium: SeedQuestion[] = [
  // ==========================================
  // ANALOGI KATA & KALIMAT (Soal 31 - 35)
  // ==========================================
  {
    orderNumber: 31,
    category: 'TIU',
    subTopic: 'Analogi Kata',
    text: 'EPILOG : NOVEL = KODICIL : ...',
    explanation:
      'Kunci Jawaban: C. Hubungan analogi adalah bagian penutup atau tambahan di akhir dokumen/karya. Epilog merupakan bagian penutup pada novel atau drama, sedangkan kodicil (codicil) merupakan klausul tambahan/perubahan di akhir surat wasiat.',
    options: [
      { key: 'A', text: 'Undang-undang', score: 0 },
      { key: 'B', text: 'Kamus', score: 0 },
      { key: 'C', text: 'Surat wasiat', score: 5 },
      { key: 'D', text: 'Skripsi', score: 0 },
      { key: 'E', text: 'Notula rapat', score: 0 },
    ],
  },
  {
    orderNumber: 32,
    category: 'TIU',
    subTopic: 'Analogi Kata',
    text: 'AKUISISI : PERUSAHAAN = ANEKSASI : ...',
    explanation:
      'Kunci Jawaban: B. Hubungan analogi adalah tindakan pengambilalihan dan objek yang diambil alih: akuisisi merupakan pengambilalihan kepemilikan atas perusahaan, sedangkan aneksasi merupakan pengambilalihan secara sepihak atas wilayah.',
    options: [
      { key: 'A', text: 'Jabatan', score: 0 },
      { key: 'B', text: 'Wilayah', score: 5 },
      { key: 'C', text: 'Aset tetap', score: 0 },
      { key: 'D', text: 'Kewenangan', score: 0 },
      { key: 'E', text: 'Hak paten', score: 0 },
    ],
  },
  {
    orderNumber: 33,
    category: 'TIU',
    subTopic: 'Analogi Kata',
    text: 'PLEBISCIT : RAKYAT = KONKLAF : ...',
    explanation:
      'Kunci Jawaban: D. Hubungan analogi adalah mekanisme pemungutan suara/pemilihan dan kelompok pemilihnya. Plebiscit (referendum) adalah pemungutan suara langsung oleh seluruh rakyat, sedangkan konklaf adalah sidang pemilihan tertutup oleh para kardinal untuk memilih Paus.',
    options: [
      { key: 'A', text: 'Parlemen', score: 0 },
      { key: 'B', text: 'Hakim agung', score: 0 },
      { key: 'C', text: 'Dewan direksi', score: 0 },
      { key: 'D', text: 'Kardinal', score: 5 },
      { key: 'E', text: 'Senator', score: 0 },
    ],
  },
  {
    orderNumber: 34,
    category: 'TIU',
    subTopic: 'Analogi Kalimat',
    text: 'Hubungan antara kata "DEFORESTASI : DAYA SERAP TANAH : LONGSOR" paling sepadan dengan hubungan antara kata...',
    explanation:
      'Kunci Jawaban: C. Pola hubungan tiga konsep adalah [Faktor pemicu] menurunkan [Kapasitas penyangga] sehingga memicu [Dampak negatif]: deforestasi menurunkan daya serap tanah sehingga memicu longsor, sebagaimana inflasi menurunkan daya beli masyarakat sehingga memicu resesi.',
    options: [
      { key: 'A', text: 'Reboisasi : Kesuburan lahan : Swasembada', score: 0 },
      { key: 'B', text: 'Urbanisasi : Jumlah pekerja : Kemacetan', score: 0 },
      { key: 'C', text: 'Inflasi : Daya beli masyarakat : Resesi', score: 5 },
      { key: 'D', text: 'Industrialisasi : Polusi udara : Pemanasan', score: 0 },
      { key: 'E', text: 'Elektrifikasi : Biaya operasi : Efisiensi', score: 0 },
    ],
  },
  {
    orderNumber: 35,
    category: 'TIU',
    subTopic: 'Analogi Kalimat',
    text: 'Kalimat manakah yang memiliki pola hubungan kausalitas paling sepadan dengan kalimat: "Karena curah hujan tinggi berlangsung berhari-hari, kapasitas waduk melampaui batas hingga menggenangi permukiman warga."?',
    explanation:
      'Kunci Jawaban: C. Pola hubungan kausalitas berantai kalimat asal adalah [Lonjakan faktor pemicu] menyebabkan [Kapasitas infrastruktur terlampaui] yang berdampak pada [Limpahan beban ke sektor lain]. Opsi C memiliki pola persis sama: lonjakan arus kendaraan -> kapasitas tol terlampaui -> antrean meluas ke jalan arteri.',
    options: [
      { key: 'A', text: 'Karena anggaran pemeliharaan jalan dipangkas drastis tahun ini, perbaikan jalur antarprovinsi tertunda hingga tahun berikutnya.', score: 0 },
      { key: 'B', text: 'Meskipun permintaan layanan daring melonjak tajam saat pendaftaran, kapasitas peladen mampu bertahan sehingga tidak terjadi gangguan.', score: 0 },
      { key: 'C', text: 'Akibat lonjakan arus kendaraan menjelang libur panjang, kapasitas ruas tol terlampaui sehingga antrean meluas ke jalan arteri.', score: 5 },
      { key: 'D', text: 'Karena pasokan bahan baku industri tersendat selama sebulan, target produksi pabrik diturunkan agar persediaan tidak habis.', score: 0 },
      { key: 'E', text: 'Akibat kurangnya pengawasan berkala terhadap jembatan tua, struktur penyangga rapuh sehingga lalu lintas dialihkan sementara.', score: 0 },
    ],
  },

  // ==========================================
  // SILOGISME LOGIKA (Soal 36 - 41)
  // ==========================================
  {
    orderNumber: 36,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Diketahui premis: (1) Jika nilai tukar rupiah melemah tajam, maka biaya impor bahan baku industri meningkat. (2) Jika biaya impor bahan baku industri meningkat, maka harga jual produk elektronik naik atau margin produsen tergerus. (3) Faktanya, harga jual produk elektronik tidak naik dan margin produsen tidak tergerus. Simpulan yang sah adalah...',
    explanation:
      'Kunci Jawaban: C. Dari fakta (3) diperoleh $\\neg H \\land \\neg M \\equiv \\neg(H \\lor M)$. Dengan Modus Tollens pada premis (2) diperoleh biaya impor tidak meningkat ($\\neg B$), lalu dengan Modus Tollens pada premis (1) diperoleh nilai tukar rupiah tidak melemah tajam ($\\neg R$).',
    options: [
      { key: 'A', text: 'Biaya impor bahan baku meningkat, namun produsen menahan harga jual.', score: 0 },
      { key: 'B', text: 'Nilai tukar rupiah melemah tajam, namun diredam oleh margin produsen.', score: 0 },
      { key: 'C', text: 'Nilai tukar rupiah tidak melemah tajam.', score: 5 },
      { key: 'D', text: 'Nilai tukar rupiah menguat drastis terhadap mata uang asing.', score: 0 },
      { key: 'E', text: 'Biaya impor bahan baku industri mengalami penurunan yang signifikan.', score: 0 },
    ],
  },
  {
    orderNumber: 37,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Semua anggota tim audit internal menguasai standar akuntansi pemerintahan. Sebagian pegawai di Biro Keuangan adalah anggota tim audit internal. Tidak ada pegawai di Biro Keuangan yang diperbolehkan merangkap sebagai penyedia barang jasa. Simpulan yang pasti benar adalah...',
    explanation:
      'Kunci Jawaban: D. Sebagian pegawai Biro Keuangan termasuk anggota tim audit internal sehingga menguasai standar akuntansi pemerintahan, sekaligus seluruh pegawai Biro Keuangan dilarang merangkap sebagai penyedia barang jasa.',
    options: [
      { key: 'A', text: 'Semua pegawai Biro Keuangan menguasai standar akuntansi pemerintahan dan dilarang merangkap penyedia barang dan jasa.', score: 0 },
      { key: 'B', text: 'Sebagian anggota tim audit internal di Biro Keuangan diperbolehkan merangkap sebagai penyedia barang dan jasa.', score: 0 },
      { key: 'C', text: 'Semua pengawas yang menguasai standar akuntansi pemerintahan adalah pegawai tetap di Biro Keuangan instansi.', score: 0 },
      { key: 'D', text: 'Sebagian pegawai Biro Keuangan menguasai standar akuntansi pemerintahan dan dilarang merangkap penyedia barang jasa.', score: 5 },
      { key: 'E', text: 'Tidak ada anggota tim audit internal di luar Biro Keuangan yang menguasai standar akuntansi pemerintahan.', score: 0 },
    ],
  },
  {
    orderNumber: 38,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Diketahui premis: (1) Jika sebuah usulan inovasi lolos seleksi administrasi dan memiliki dampak terukur bagi masyarakat, maka usulan tersebut masuk tahap presentasi. (2) Usulan inovasi dari Dinas Sosial tidak masuk tahap presentasi, padahal usulan tersebut telah lolos seleksi administrasi. Simpulan yang sah adalah...',
    explanation:
      'Kunci Jawaban: B. Dari $(A \\land B) \\rightarrow C$ dan $\\neg C$, dengan Modus Tollens diperoleh $\\neg(A \\land B) \\equiv \\neg A \\lor \\neg B$. Karena diketahui $A$ benar (lolos seleksi administrasi), dengan silogisme disjungtif disimpulkan $\\neg B$: usulan inovasi dari Dinas Sosial tidak memiliki dampak terukur bagi masyarakat.',
    options: [
      { key: 'A', text: 'Usulan inovasi dari Dinas Sosial tidak lolos seleksi administrasi dan tidak memiliki dampak terukur.', score: 0 },
      { key: 'B', text: 'Usulan inovasi dari Dinas Sosial tidak memiliki dampak terukur bagi masyarakat.', score: 5 },
      { key: 'C', text: 'Usulan inovasi dari Dinas Sosial tidak lolos seleksi administrasi meskipun berdampak luas.', score: 0 },
      { key: 'D', text: 'Usulan inovasi dari Dinas Sosial tetap berhak masuk tahap presentasi pada gelombang berikutnya.', score: 0 },
      { key: 'E', text: 'Usulan inovasi dari Dinas Sosial memiliki dampak terukur bagi masyarakat, namun jadwalnya tertunda.', score: 0 },
    ],
  },
  {
    orderNumber: 39,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Diketahui premis-premis berikut: (1) Jika curah hujan di hulu melampaui $100\\text{ mm}$ atau pintu air bendungan rusak, maka status siaga banjir diberlakukan. (2) Jika status siaga banjir diberlakukan, maka warga bantaran sungai dievakuasi. (3) Faktanya, warga bantaran sungai belum dievakuasi. Simpulan yang tepat adalah...',
    explanation:
      'Kunci Jawaban: A. Dari premis (3) warga belum dievakuasi ($\\neg E$) dan premis (2) $S \\rightarrow E$, diperoleh $\\neg S$. Dari premis (1) $(H \\lor R) \\rightarrow S$ dan $\\neg S$, diperoleh $\\neg(H \\lor R) \\equiv \\neg H \\land \\neg R$: curah hujan di hulu tidak melampaui $100\\text{ mm}$ dan pintu air tidak rusak.',
    options: [
      { key: 'A', text: 'Curah hujan di hulu tidak melampaui $100\\text{ mm}$ dan pintu air tidak rusak.', score: 5 },
      { key: 'B', text: 'Curah hujan di hulu tidak melampaui $100\\text{ mm}$, tetapi pintu air bendungan rusak.', score: 0 },
      { key: 'C', text: 'Status siaga banjir diberlakukan di hulu, namun warga sekitar menolak dievakuasi.', score: 0 },
      { key: 'D', text: 'Curah hujan di hulu melampaui $100\\text{ mm}$ sehingga warga diminta bersiap mengungsi.', score: 0 },
      { key: 'E', text: 'Curah hujan di hulu tidak melampaui $100\\text{ mm}$ atau pintu air mengalami kerusakan.', score: 0 },
    ],
  },
  {
    orderNumber: 40,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Semua peserta diklat kepemimpinan yang lulus uji kompetensi berhak memperoleh sertifikat kelulusan. Sebagian peserta diklat kepemimpinan berasal dari pemerintah kabupaten. Tidak satu pun peserta yang berasal dari pemerintah kabupaten yang gagal dalam uji kompetensi. Simpulan yang sah adalah...',
    explanation:
      'Kunci Jawaban: E. Karena tidak satu pun peserta dari pemerintah kabupaten gagal uji kompetensi, seluruh peserta asal pemerintah kabupaten lulus dan berhak menerima sertifikat. Karena sebagian peserta diklat berasal dari pemerintah kabupaten, sebagian peserta diklat kepemimpinan berasal dari pemerintah kabupaten dan berhak menerima sertifikat.',
    options: [
      { key: 'A', text: 'Semua peserta diklat kepemimpinan yang lulus uji kompetensi berasal dari pemerintah kabupaten tertentu.', score: 0 },
      { key: 'B', text: 'Sebagian peserta diklat kepemimpinan dari pemerintah kabupaten tidak berhak memperoleh sertifikat kelulusan.', score: 0 },
      { key: 'C', text: 'Semua peserta diklat kepemimpinan di luar pemerintah kabupaten tidak berhak memperoleh sertifikat kelulusan.', score: 0 },
      { key: 'D', text: 'Tidak satu pun peserta diklat kepemimpinan di luar pemerintah kabupaten yang lulus dalam uji kompetensi resmi.', score: 0 },
      { key: 'E', text: 'Sebagian peserta diklat kepemimpinan berasal dari pemerintah kabupaten dan berhak menerima sertifikat.', score: 5 },
    ],
  },
  {
    orderNumber: 41,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Jika sebuah berkas perkara berstatus mendesak, maka berkas itu diproses pada hari yang sama atau dilimpahkan ke tim khusus. Jika berkas dilimpahkan ke tim khusus, maka kepala seksi menandatangani surat tugas. Faktanya, berkas perkara X berstatus mendesak, dan hari ini kepala seksi tidak menandatangani satu pun surat tugas. Kesimpulan yang paling tepat adalah...',
    explanation:
      'Kunci Jawaban: B. Karena kepala seksi tidak menandatangani surat tugas ($\\neg S$), maka berkas X tidak dilimpahkan ke tim khusus ($\\neg L$). Karena berkas X berstatus mendesak, berlaku disjungsi $P \\lor L$. Dengan silogisme disjungtif dan $\\neg L$, wajib berlaku $P$: berkas perkara X diproses pada hari yang sama.',
    options: [
      { key: 'A', text: 'Berkas perkara X ditunda penanganannya hingga tim khusus dibentuk kembali.', score: 0 },
      { key: 'B', text: 'Berkas perkara X diproses pada hari yang sama.', score: 5 },
      { key: 'C', text: 'Berkas perkara X dicabut status mendesaknya oleh pimpinan.', score: 0 },
      { key: 'D', text: 'Tim khusus tetap menerima pelimpahan berkas X secara terbatas.', score: 0 },
      { key: 'E', text: 'Semua berkas tidak mendesak ikut diproses pada hari yang sama.', score: 0 },
    ],
  },

  // ==========================================
  // PENALARAN ANALITIS (Soal 42 - 47)
  // ==========================================
  {
    orderNumber: 42,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Lima divisi (Keuangan, SDM, Hukum, TI, dan Humas) dijadwalkan melakukan presentasi evaluasi dari Senin hingga Jumat, masing-masing satu divisi per hari: (1) Di antara jadwal Keuangan dan TI terdapat tepat dua hari, dengan Keuangan lebih awal daripada TI. (2) TI tidak dijadwalkan pada hari Jumat. (3) Hukum dijadwalkan tepat satu hari setelah SDM. Divisi apakah yang mendapat giliran presentasi pada hari Jumat?',
    explanation:
      'Kunci Jawaban: D. Dari syarat (1), pasangan (Keuangan, TI) yang terpisah tepat 2 hari hanyalah (Senin, Kamis) atau (Selasa, Jumat). Karena syarat (2) melarang TI pada hari Jumat, maka Keuangan = Senin dan TI = Kamis. Tersisa hari Selasa, Rabu, dan Jumat untuk SDM, Hukum, dan Humas. Syarat (3) mewajibkan SDM dan Hukum berurutan, yang hanya mungkin menempati (Selasa, Rabu). Dengan demikian, SDM = Selasa, Hukum = Rabu, dan sisa hari Jumat ditempati oleh Humas.',
    options: [
      { key: 'A', text: 'Keuangan', score: 0 },
      { key: 'B', text: 'SDM', score: 0 },
      { key: 'C', text: 'Hukum', score: 0 },
      { key: 'D', text: 'Humas', score: 5 },
      { key: 'E', text: 'TI', score: 0 },
    ],
  },
  {
    orderNumber: 43,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Enam map arsip berwarna berbeda (Merah, Biru, Hijau, Kuning, Ungu, dan Putih) disusun berjajar di rak dari posisi ke-1 (paling kiri) hingga posisi ke-6 (paling kanan): (1) Map Merah berada tepat di sebelah kiri map Biru. (2) Map Kuning berada tepat di sebelah kiri map Hijau. (3) Map Putih berada di salah satu ujung rak dan berada di sebelah kanan map Hijau. (4) Map Merah berada di sebelah kiri map Kuning. (5) Map Kuning tidak bersebelahan dengan map Biru, dan map Ungu tidak bersebelahan dengan map Merah. Map warna apakah yang berada pada posisi ke-3 dari kiri?',
    explanation:
      'Kunci Jawaban: E. Dari syarat (3), Putih berada di posisi ke-6. Syarat (1), (2), dan (4) membentuk dua pasangan berdekatan [Merah, Biru] diikuti [Kuning, Hijau], ditambah map Ungu di posisi 1..5. Jika Ungu di posisi ke-1, Ungu bersebelahan dengan Merah (melanggar syarat 5). Jika Ungu di posisi ke-5, maka Biru dan Kuning bersebelahan di posisi 2 dan 3 (melanggar syarat 5). Satu-satunya susunan sah adalah: Merah (1), Biru (2), Ungu (3), Kuning (4), Hijau (5), Putih (6). Posisi ke-3 ditempati oleh map Ungu.',
    options: [
      { key: 'A', text: 'Biru', score: 0 },
      { key: 'B', text: 'Hijau', score: 0 },
      { key: 'C', text: 'Kuning', score: 0 },
      { key: 'D', text: 'Merah', score: 0 },
      { key: 'E', text: 'Ungu', score: 5 },
    ],
  },
  {
    orderNumber: 44,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Lima orang peserta tes kesamaptaan (K, L, M, N, dan O) mencapai garis finis pada urutan ke-1 hingga ke-5 tanpa ada yang bersamaan: (1) L finis tepat di belakang M, tetapi lebih awal daripada K. (2) Di antara K dan O terdapat tepat satu peserta. (3) N tidak finis pada urutan terakhir dan tidak finis tepat di belakang K. Siapakah peserta yang finis pada urutan kedua?',
    explanation:
      'Kunci Jawaban: B. Syarat (1) membentuk pasangan berurutan [M, L] sebelum K, sehingga K minimal berada di urutan ke-3. Jika K = 3 dan O = 5 (syarat 2), urutan menjadi M(1), L(2), K(3), N(4), O(5), tetapi N tepat di belakang K (melanggar syarat 3). Jika K = 4 dan O = 2, pasangan [M, L] tidak muat berurutan sebelum K. Jika K = 5 dan O = 3, susunannya menjadi M(1), L(2), O(3), N(4), K(5), yang memenuhi seluruh syarat (N tidak terakhir dan tidak tepat di belakang K). Jadi peserta urutan kedua adalah L.',
    options: [
      { key: 'A', text: 'K', score: 0 },
      { key: 'B', text: 'L', score: 5 },
      { key: 'C', text: 'M', score: 0 },
      { key: 'D', text: 'N', score: 0 },
      { key: 'E', text: 'O', score: 0 },
    ],
  },
  {
    orderNumber: 45,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Empat orang auditor (P, Q, R, dan S) ditugaskan ke empat kota berbeda (Bandung, Surabaya, Medan, dan Makassar). Selain kota tujuan, masing-masing juga menyusun tepat satu jenis laporan (2 orang menyusun laporan Pajak dan 2 orang menyusun laporan Aset): (1) P bertugas di Bandung dan menyusun laporan Pajak. (2) Q bertugas di Surabaya. (3) Auditor yang bertugas di Makassar menyusun laporan Aset. (4) R dan S menyusun jenis laporan yang sama. (5) R tidak bertugas di Makassar. Kota tugas dan jenis laporan yang dikerjakan oleh Q dan R secara berturut-turut adalah...',
    explanation:
      'Kunci Jawaban: C. Karena kuota laporan adalah 2 Pajak dan 2 Aset sementara P menyusun Pajak, maka R dan S yang berjenis sama (syarat 4) tidak mungkin menyusun Pajak (jika Pajak semua akan ada 3 Pajak). Jadi R dan S menyusun laporan Aset, sehingga Q wajib menyusun laporan Pajak. Karena auditor di Makassar menyusun Aset (syarat 3) dan R tidak di Makassar (syarat 5), maka S bertugas di Makassar dan R bertugas di Medan. Dengan demikian, Q di Surabaya (Pajak) dan R di Medan (Aset).',
    options: [
      { key: 'A', text: 'Q di Surabaya (Aset) dan R di Medan (Pajak)', score: 0 },
      { key: 'B', text: 'Q di Surabaya (Pajak) dan R di Makassar (Aset)', score: 0 },
      { key: 'C', text: 'Q di Surabaya (Pajak) dan R di Medan (Aset)', score: 5 },
      { key: 'D', text: 'Q di Medan (Pajak) dan R di Surabaya (Aset)', score: 0 },
      { key: 'E', text: 'Q di Surabaya (Aset) dan R di Medan (Aset)', score: 0 },
    ],
  },
  {
    orderNumber: 46,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Dari enam calon anggota tim pengawas (D, E, F, G, H, dan I), akan dipilih tepat 3 orang dengan ketentuan: (1) Jika D dipilih, maka F tidak boleh dipilih. (2) E dipilih jika dan hanya jika G dipilih. (3) H hanya boleh dipilih apabila F juga dipilih. (4) Minimal salah satu di antara D atau I harus dipilih. Jika H dipastikan terpilih menjadi salah satu anggota tim, dua anggota lain yang pasti terpilih bersamanya adalah...',
    explanation:
      'Kunci Jawaban: A. Karena H dipilih, syarat (3) mengharuskan F juga dipilih. Karena F dipilih, menurut kontraposisi syarat (1), D tidak boleh dipilih. Karena D tidak dipilih, syarat (4) memaksa I wajib dipilih. Kini tim sudah memiliki 3 anggota lengkap: {F, H, I} (sementara E dan G keduanya tidak dipilih sehingga syarat 2 tetap terpenuhi). Jadi dua anggota lain yang pasti terpilih adalah F dan I.',
    options: [
      { key: 'A', text: 'F dan I', score: 5 },
      { key: 'B', text: 'F dan D', score: 0 },
      { key: 'C', text: 'E dan G', score: 0 },
      { key: 'D', text: 'D dan I', score: 0 },
      { key: 'E', text: 'F dan E', score: 0 },
    ],
  },
  {
    orderNumber: 47,
    category: 'TIU',
    subTopic: 'Analitis',
    text: 'Enam pejabat daerah (T, U, V, W, X, dan Y) duduk melingkar mengelilingi meja bundar dengan jarak kursi simetris: (1) T duduk tepat berhadapan dengan W. (2) U duduk bersebelahan dengan T. (3) X duduk tepat berhadapan dengan U. (4) V tidak duduk bersebelahan dengan W maupun U. Siapakah yang duduk tepat di antara U dan W?',
    explanation:
      'Kunci Jawaban: D. Tempatkan T di posisi jam 12, sehingga W berada di posisi jam 6. U bersebelahan dengan T (misalnya posisi jam 2), maka X yang berhadapan dengan U berada di posisi jam 8. Tersisa dua kursi di posisi jam 4 (di antara U dan W) dan posisi jam 10 (di antara X dan T) untuk V dan Y. Karena V tidak boleh bersebelahan dengan W ataupun U, V tidak boleh menempati posisi jam 4 sehingga V wajib di posisi jam 10. Dengan demikian, kursi di antara U dan W ditempati oleh Y.',
    options: [
      { key: 'A', text: 'T', score: 0 },
      { key: 'B', text: 'V', score: 0 },
      { key: 'C', text: 'X', score: 0 },
      { key: 'D', text: 'Y', score: 5 },
      { key: 'E', text: 'V atau Y', score: 0 },
    ],
  },

  // ==========================================
  // DERET ANGKA (Soal 48 - 53)
  // ==========================================
  {
    orderNumber: 48,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Tentukan angka lanjutan dari barisan bilangan berikut: $3, 7, 15, 28, 47, 73, ...$',
    explanation:
      'Kunci Jawaban: B. Ini adalah deret bertingkat dua. Selisih tingkat pertama: $4, 8, 13, 19, 26$. Selisih tingkat kedua bertambah $1$ setiap langkah: $4, 5, 6, 7$, sehingga selisih tingkat kedua berikutnya adalah $8$. Maka selisih tingkat pertama berikutnya adalah $26 + 8 = 34$, dan suku berikutnya adalah $73 + 34 = 107$.',
    options: [
      { key: 'A', text: '$104$', score: 0 },
      { key: 'B', text: '$107$', score: 5 },
      { key: 'C', text: '$109$', score: 0 },
      { key: 'D', text: '$112$', score: 0 },
      { key: 'E', text: '$115$', score: 0 },
    ],
  },
  {
    orderNumber: 49,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Tentukan dua angka berikutnya pada barisan dua larik: $2, 48, 6, 44, 18, 36, 54, 24, ..., ...$',
    explanation:
      'Kunci Jawaban: E. Larik posisi ganjil (suku ke-1, 3, 5, 7, 9) dikalikan $3$: $2, 6, 18, 54 \\rightarrow 54 \\times 3 = 162$. Larik posisi genap (suku ke-2, 4, 6, 8, 10) dikurangi kelipatan $4$: $48 - 4 = 44$, $44 - 8 = 36$, $36 - 12 = 24$, sehingga suku ke-10 adalah $24 - 16 = 8$. Jadi dua suku berikutnya adalah $162$ dan $8$.',
    options: [
      { key: 'A', text: '$108$ dan $12$', score: 0 },
      { key: 'B', text: '$162$ dan $12$', score: 0 },
      { key: 'C', text: '$108$ dan $8$', score: 0 },
      { key: 'D', text: '$8$ dan $162$', score: 0 },
      { key: 'E', text: '$162$ dan $8$', score: 5 },
    ],
  },
  {
    orderNumber: 50,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Angka yang tepat untuk melengkapi deret berikut adalah: $4, 5, 10, 13, 52, 57, ...$',
    explanation:
      'Kunci Jawaban: C. Pola operasi bergantian tambah dan kali dengan bilangan asli berurutan mulai dari $1$: $4 + 1 = 5$, $5 \\times 2 = 10$, $10 + 3 = 13$, $13 \\times 4 = 52$, $52 + 5 = 57$. Langkah berikutnya adalah dikalikan $6$: $57 \\times 6 = 342$.',
    options: [
      { key: 'A', text: '$63$', score: 0 },
      { key: 'B', text: '$285$', score: 0 },
      { key: 'C', text: '$342$', score: 5 },
      { key: 'D', text: '$348$', score: 0 },
      { key: 'E', text: '$399$', score: 0 },
    ],
  },
  {
    orderNumber: 51,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Tentukan suku lanjutan dari deret berikut: $2, 3, 6, 10, 17, 28, ...$',
    explanation:
      'Kunci Jawaban: A. Pola barisan ini adalah penjumlahan dua suku sebelumnya ditambah $1$ ($U_n = U_{n-1} + U_{n-2} + 1$): $2 + 3 + 1 = 6$, $3 + 6 + 1 = 10$, $6 + 10 + 1 = 17$, $10 + 17 + 1 = 28$. Suku selanjutnya adalah $17 + 28 + 1 = 46$.',
    options: [
      { key: 'A', text: '$46$', score: 5 },
      { key: 'B', text: '$44$', score: 0 },
      { key: 'C', text: '$45$', score: 0 },
      { key: 'D', text: '$47$', score: 0 },
      { key: 'E', text: '$49$', score: 0 },
    ],
  },
  {
    orderNumber: 52,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Pecahan yang tepat untuk melanjutkan barisan $\\frac{1}{2}, \\; \\frac{3}{4}, \\; \\frac{7}{8}, \\; \\frac{15}{16}, \\; \\frac{31}{32}, \\; ...$ adalah...',
    explanation:
      'Kunci Jawaban: D. Penyebutnya merupakan perpangkatan $2$ ($2^1, 2^2, 2^3, 2^4, 2^5, 2^6 = 64$), sedangkan pembilangnya selalu $1$ kurangnya dari penyebut ($2^n - 1$). Dengan demikian suku ke-6 adalah $\\frac{64 - 1}{64} = \\frac{63}{64}$.',
    options: [
      { key: 'A', text: '$\\frac{47}{48}$', score: 0 },
      { key: 'B', text: '$\\frac{61}{64}$', score: 0 },
      { key: 'C', text: '$\\frac{62}{63}$', score: 0 },
      { key: 'D', text: '$\\frac{63}{64}$', score: 5 },
      { key: 'E', text: '$\\frac{65}{64}$', score: 0 },
    ],
  },
  {
    orderNumber: 53,
    category: 'TIU',
    subTopic: 'Deret Angka',
    text: 'Berapakah angka lanjutan dari deret $1, 4, 13, 40, 121, ...$?',
    explanation:
      'Kunci Jawaban: B. Pola pembentukannya adalah dikalikan $3$ lalu ditambah $1$ (atau selisihnya merupakan $3^1, 3^2, 3^3, 3^4, 3^5$): $1 \\times 3 + 1 = 4$, $4 \\times 3 + 1 = 13$, $13 \\times 3 + 1 = 40$, $40 \\times 3 + 1 = 121$. Maka suku berikutnya adalah $121 \\times 3 + 1 = 364$.',
    options: [
      { key: 'A', text: '$243$', score: 0 },
      { key: 'B', text: '$364$', score: 5 },
      { key: 'C', text: '$363$', score: 0 },
      { key: 'D', text: '$365$', score: 0 },
      { key: 'E', text: '$404$', score: 0 },
    ],
  },

  // ==========================================
  // BERHITUNG CEPAT (Soal 54 - 57)
  // ==========================================
  {
    orderNumber: 54,
    category: 'TIU',
    subTopic: 'Berhitung Cepat',
    text: 'Nilai dari $\\frac{5}{6} \\times 48\\% + \\frac{1}{6} \\times 0{,}48 - 0{,}08$ adalah...',
    explanation:
      'Kunci Jawaban: C. Karena $48\\% = 0{,}48$, faktorkan keluar: $0{,}48 \\times \\left(\\frac{5}{6} + \\frac{1}{6}\\right) - 0{,}08 = 0{,}48 \\times 1 - 0{,}08 = 0{,}40$.',
    options: [
      { key: 'A', text: '$0{,}24$', score: 0 },
      { key: 'B', text: '$0{,}32$', score: 0 },
      { key: 'C', text: '$0{,}40$', score: 5 },
      { key: 'D', text: '$0{,}48$', score: 0 },
      { key: 'E', text: '$0{,}56$', score: 0 },
    ],
  },
  {
    orderNumber: 55,
    category: 'TIU',
    subTopic: 'Berhitung Cepat',
    text: 'Hitunglah hasil dari $\\frac{75^3 - 25^3}{75^2 + (75 \\times 25) + 25^2} = ...$',
    explanation:
      'Kunci Jawaban: A. Gunakan identitas selisih kubik $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$. Dengan membagi kedua sisi oleh $(a^2 + ab + b^2)$, hasilnya langsung menjadi $a - b = 75 - 25 = 50$.',
    options: [
      { key: 'A', text: '$50$', score: 5 },
      { key: 'B', text: '$25$', score: 0 },
      { key: 'C', text: '$75$', score: 0 },
      { key: 'D', text: '$100$', score: 0 },
      { key: 'E', text: '$125$', score: 0 },
    ],
  },
  {
    orderNumber: 56,
    category: 'TIU',
    subTopic: 'Berhitung Cepat',
    text: 'Hasil dari $\\sqrt{0{,}0625} + \\frac{\\sqrt[3]{0{,}216}}{0{,}3}$ adalah...',
    explanation:
      'Kunci Jawaban: D. Hitung masing-masing suku: $\\sqrt{0{,}0625} = 0{,}25$ (karena $25^2 = 625$) dan $\\sqrt[3]{0{,}216} = 0{,}6$ (karena $6^3 = 216$). Lalu $\\frac{0{,}6}{0{,}3} = 2$. Jadi jumlahnya $0{,}25 + 2 = 2{,}25$.',
    options: [
      { key: 'A', text: '$0{,}85$', score: 0 },
      { key: 'B', text: '$1{,}45$', score: 0 },
      { key: 'C', text: '$2{,}05$', score: 0 },
      { key: 'D', text: '$2{,}25$', score: 5 },
      { key: 'E', text: '$2{,}85$', score: 0 },
    ],
  },
  {
    orderNumber: 57,
    category: 'TIU',
    subTopic: 'Berhitung Cepat',
    text: 'Jika $x + \\frac{1}{x} = 5$, berapakah nilai dari $x^2 + \\frac{1}{x^2}$?',
    explanation:
      'Kunci Jawaban: E. Kuadratkan kedua ruas persamaan awal: $\\left(x + \\frac{1}{x}\\right)^2 = 5^2 \\implies x^2 + 2(x)\\left(\\frac{1}{x}\\right) + \\frac{1}{x^2} = 25 \\implies x^2 + 2 + \\frac{1}{x^2} = 25 \\implies x^2 + \\frac{1}{x^2} = 23$.',
    options: [
      { key: 'A', text: '$15$', score: 0 },
      { key: 'B', text: '$20$', score: 0 },
      { key: 'C', text: '$21$', score: 0 },
      { key: 'D', text: '$25$', score: 0 },
      { key: 'E', text: '$23$', score: 5 },
    ],
  },

  // ==========================================
  // PERBANDINGAN KUANTITATIF (Soal 58 - 61)
  // ==========================================
  {
    orderNumber: 58,
    category: 'TIU',
    subTopic: 'Perbandingan Kuantitatif',
    text: 'Diketahui $0 < a < 1$ dan $b > 1$. Jika $P = a^2 b$ dan $Q = ab$, hubungan yang paling tepat antara $P$ dan $Q$ adalah...',
    explanation:
      'Kunci Jawaban: B. Karena $0 < a < 1$, maka berlaku $a^2 < a$ (contoh: $(0{,}5)^2 = 0{,}25 < 0{,}5$). Karena $b > 1 > 0$, mengalikan kedua ruas ketidaksamaan dengan bilangan positif $b$ mempertahankan tanda: $a^2 b < ab$, sehingga $P < Q$.',
    options: [
      { key: 'A', text: '$P > Q$', score: 0 },
      { key: 'B', text: '$P < Q$', score: 5 },
      { key: 'C', text: '$P = Q$', score: 0 },
      { key: 'D', text: '$P = Q + 1$', score: 0 },
      { key: 'E', text: 'Hubungan $P$ dan $Q$ tidak dapat ditentukan', score: 0 },
    ],
  },
  {
    orderNumber: 59,
    category: 'TIU',
    subTopic: 'Perbandingan Kuantitatif',
    text: 'Diberikan kuantitas $x = 16\\frac{2}{3}\\%$ dari $180$ dan $y = \\frac{3}{8}$ dari $80$. Manakah hubungan yang benar antara $x$ dan $y$?',
    explanation:
      'Kunci Jawaban: C. Ingat pecahan istimewa $16\\frac{2}{3}\\% = \\frac{1}{6}$. Maka $x = \\frac{1}{6} \\times 180 = 30$. Sedangkan $y = \\frac{3}{8} \\times 80 = 3 \\times 10 = 30$. Jadi $x = y$.',
    options: [
      { key: 'A', text: '$x > y$', score: 0 },
      { key: 'B', text: '$x < y$', score: 0 },
      { key: 'C', text: '$x = y$', score: 5 },
      { key: 'D', text: '$x = 2y$', score: 0 },
      { key: 'E', text: 'Tidak dapat ditentukan', score: 0 },
    ],
  },
  {
    orderNumber: 60,
    category: 'TIU',
    subTopic: 'Perbandingan Kuantitatif',
    text: 'Sebuah lingkaran memiliki keliling $44\\text{ cm}$ (gunakan $\\pi = \\frac{22}{7}$), sedangkan sebuah persegi memiliki keliling yang sama yaitu $44\\text{ cm}$. Jika $P$ menyatakan luas lingkaran dan $Q$ menyatakan luas persegi, hubungan antara $P$ dan $Q$ adalah...',
    explanation:
      'Kunci Jawaban: A. Untuk lingkaran: $2 \\times \\frac{22}{7} \\times r = 44 \\implies r = 7\\text{ cm}$, sehingga luas $P = \\frac{22}{7} \\times 7^2 = 154\\text{ cm}^2$. Untuk persegi: $4s = 44 \\implies s = 11\\text{ cm}$, sehingga luas $Q = 11^2 = 121\\text{ cm}^2$. Jadi $P > Q$.',
    options: [
      { key: 'A', text: '$P > Q$', score: 5 },
      { key: 'B', text: '$P < Q$', score: 0 },
      { key: 'C', text: '$P = Q$', score: 0 },
      { key: 'D', text: '$Q = P - 11$', score: 0 },
      { key: 'E', text: 'Informasi tidak cukup untuk membandingkan $P$ dan $Q$', score: 0 },
    ],
  },
  {
    orderNumber: 61,
    category: 'TIU',
    subTopic: 'Perbandingan Kuantitatif',
    text: 'Diketahui sistem persamaan $2x + 3y = 19$ dan $4x - y = 3$. Jika $P = x + y$ dan $Q = 6$, manakah hubungan yang tepat antara $P$ dan $Q$?',
    explanation:
      'Kunci Jawaban: A. Dari $4x - y = 3$ diperoleh $y = 4x - 3$. Substitusi ke persamaan pertama: $2x + 3(4x - 3) = 19 \\implies 14x - 9 = 19 \\implies 14x = 28 \\implies x = 2$. Maka $y = 4(2) - 3 = 5$. Nilai $P = x + y = 2 + 5 = 7$. Karena $7 > 6$, maka $P > Q$.',
    options: [
      { key: 'A', text: '$P > Q$', score: 5 },
      { key: 'B', text: '$P < Q$', score: 0 },
      { key: 'C', text: '$P = Q$', score: 0 },
      { key: 'D', text: '$P = 2Q - 4$', score: 0 },
      { key: 'E', text: 'Tidak dapat ditentukan', score: 0 },
    ],
  },

  // ==========================================
  // SOAL CERITA (Soal 62 - 65)
  // ==========================================
  {
    orderNumber: 62,
    category: 'TIU',
    subTopic: 'Soal Cerita',
    text: 'Seorang pengawas menempuh perjalanan dari Kota P ke Kota Q yang berjarak $120\\text{ km}$ dengan kecepatan rata-rata $60\\text{ km/jam}$, lalu langsung kembali dari Kota Q ke Kota P melalui rute yang sama dengan kecepatan rata-rata $40\\text{ km/jam}$. Berapakah kecepatan rata-rata untuk keseluruhan perjalanan pulang-pergi tersebut?',
    explanation:
      'Kunci Jawaban: B. Kecepatan rata-rata adalah total jarak dibagi total waktu (bukan rata-rata aritmetika kedua kecepatan). Waktu pergi $t_1 = \\frac{120}{60} = 2\\text{ jam}$, waktu pulang $t_2 = \\frac{120}{40} = 3\\text{ jam}$. Total jarak $= 120 + 120 = 240\\text{ km}$ dan total waktu $= 2 + 3 = 5\\text{ jam}$. Kecepatan rata-rata $= \\frac{240}{5} = 48\\text{ km/jam}$.',
    options: [
      { key: 'A', text: '$45\\text{ km/jam}$', score: 0 },
      { key: 'B', text: '$48\\text{ km/jam}$', score: 5 },
      { key: 'C', text: '$50\\text{ km/jam}$', score: 0 },
      { key: 'D', text: '$52\\text{ km/jam}$', score: 0 },
      { key: 'E', text: '$54\\text{ km/jam}$', score: 0 },
    ],
  },
  {
    orderNumber: 63,
    category: 'TIU',
    subTopic: 'Soal Cerita',
    text: 'Sebanyak $20\\text{ liter}$ larutan disinfektan memiliki kadar alkohol $30\\%$. Berapa liter alkohol murni ($100\\%$) yang harus ditambahkan ke dalam larutan tersebut agar kadar alkohol campurannya menjadi $50\\%$?',
    explanation:
      'Kunci Jawaban: C. Volume alkohol awal adalah $30\\% \\times 20 = 6\\text{ liter}$. Misalkan ditambahkan $x\\text{ liter}$ alkohol murni, maka volume alkohol menjadi $6 + x$ dan total volume larutan menjadi $20 + x$. Persamaan kadar baru: $\\frac{6 + x}{20 + x} = 0{,}5 \\implies 6 + x = 10 + 0{,}5x \\implies 0{,}5x = 4 \\implies x = 8\\text{ liter}$.',
    options: [
      { key: 'A', text: '$4\\text{ liter}$', score: 0 },
      { key: 'B', text: '$6\\text{ liter}$', score: 0 },
      { key: 'C', text: '$8\\text{ liter}$', score: 5 },
      { key: 'D', text: '$10\\text{ liter}$', score: 0 },
      { key: 'E', text: '$12\\text{ liter}$', score: 0 },
    ],
  },
  {
    orderNumber: 64,
    category: 'TIU',
    subTopic: 'Soal Cerita',
    text: 'Mesin cetak A dapat menyelesaikan pencetakan seluruh dokumen laporan dalam $12\\text{ jam}$, sedangkan mesin cetak B dapat menyelesaikannya dalam $15\\text{ jam}$. Kedua mesin dijalankan bersama-sama selama $4\\text{ jam}$, lalu mesin A dimatikan untuk perawatan sehingga sisa pekerjaan dilanjutkan oleh mesin B sendirian. Berapa jam lagi waktu yang dibutuhkan mesin B untuk menuntaskan sisa pekerjaan tersebut?',
    explanation:
      'Kunci Jawaban: D. Kecepatan gabungan A dan B per jam adalah $\\frac{1}{12} + \\frac{1}{15} = \\frac{5 + 4}{60} = \\frac{9}{60} = \\frac{3}{20}$ pekerjaan/jam. Selama $4\\text{ jam}$ bersama, terselesaikan $4 \\times \\frac{3}{20} = \\frac{12}{20} = \\frac{3}{5}$ bagian. Sisa pekerjaan adalah $1 - \\frac{3}{5} = \\frac{2}{5}$ bagian. Waktu yang dibutuhkan mesin B sendirian: $\\frac{2/5}{1/15} = \\frac{2}{5} \\times 15 = 6\\text{ jam}$.',
    options: [
      { key: 'A', text: '$4\\text{ jam}$', score: 0 },
      { key: 'B', text: '$4{,}5\\text{ jam}$', score: 0 },
      { key: 'C', text: '$5\\text{ jam}$', score: 0 },
      { key: 'D', text: '$6\\text{ jam}$', score: 5 },
      { key: 'E', text: '$7{,}5\\text{ jam}$', score: 0 },
    ],
  },
  {
    orderNumber: 65,
    category: 'TIU',
    subTopic: 'Soal Cerita',
    text: 'Dina menabung uang sebesar Rp4.000.000 di koperasi dengan bunga tunggal sebesar $9\\%$ per tahun. Jika pada saat diambil jumlah tabungan beserta bunganya menjadi Rp4.240.000, berapa lama Dina menabung di koperasi tersebut?',
    explanation:
      'Kunci Jawaban: B. Besar bunga yang diperoleh adalah $\\text{Rp}4.240.000 - \\text{Rp}4.000.000 = \\text{Rp}240.000$. Bunga untuk $1$ tahun penuh adalah $9\\% \\times 4.000.000 = \\text{Rp}360.000$. Lama menabung adalah $\\frac{240.000}{360.000} \\times 12\\text{ bulan} = \\frac{2}{3} \\times 12 = 8\\text{ bulan}$.',
    options: [
      { key: 'A', text: '$6\\text{ bulan}$', score: 0 },
      { key: 'B', text: '$8\\text{ bulan}$', score: 5 },
      { key: 'C', text: '$9\\text{ bulan}$', score: 0 },
      { key: 'D', text: '$10\\text{ bulan}$', score: 0 },
      { key: 'E', text: '$12\\text{ bulan}$', score: 0 },
    ],
  },
];
