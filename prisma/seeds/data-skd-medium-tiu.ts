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
    text: 'KATALIS : REAKSI = PELUMAS : ...',
    explanation:
      'Kunci Jawaban: B. Hubungan analogi adalah zat pembantu untuk mengoptimalkan proses mekanis/kimiawi dengan peran berlawanan pada hambatan: katalis mempercepat reaksi kimia tanpa ikut habis, sebagaimana pelumas mengurangi gesekan pada mesin agar bergerak lancar. Lebih tepatnya: katalis mengendalikan/memperlancar laju reaksi; atau cek peran langsung terhadap objek targetnya: katalis bekerja pada reaksi, pelumas bekerja pada gesekan mesin (mengurangi gesekan).',
    options: [
      { key: 'A', text: 'Bahan bakar', score: 0 },
      { key: 'B', text: 'Gesekan mesin', score: 5 },
      { key: 'C', text: 'Suku cadang', score: 0 },
      { key: 'D', text: 'Kecepatan roda', score: 0 },
      { key: 'E', text: 'Arus listrik', score: 0 },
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
    text: 'Hubungan antara kata "INFLASI" dan "DAYA BELI" paling sepadan dengan hubungan antara kata...',
    explanation:
      'Kunci Jawaban: A. Hubungan sebab-akibat negatif (berbanding terbalik): kenaikan inflasi yang tinggi menurunkan daya beli masyarakat, sebagaimana kekeringan berkepanjangan menurunkan produktivitas panen.',
    options: [
      { key: 'A', text: 'Kekeringan : Produktivitas panen', score: 5 },
      { key: 'B', text: 'Investasi : Pertumbuhan ekonomi', score: 0 },
      { key: 'C', text: 'Hujan : Debit sungai', score: 0 },
      { key: 'D', text: 'Latihan : Keterampilan', score: 0 },
      { key: 'E', text: 'Imunisasi : Kekebalan tubuh', score: 0 },
    ],
  },
  {
    orderNumber: 35,
    category: 'TIU',
    subTopic: 'Analogi Kalimat',
    text: 'Kalimat manakah yang memiliki pola hubungan analogi identik dengan kalimat: "Karena intensitas hujan sangat tinggi sepanjang malam, debit air sungai meluap hingga menggenangi permukiman."?',
    explanation:
      'Kunci Jawaban: E. Pola hubungan kalimat asal: [Sebab primer berlebih] mengakibatkan [Perubahan kondisi perantara] yang berujung pada [Dampak luas]. Opsi E memiliki struktur kausalitas berantai yang persis sama: "Karena pasokan bahan bakar menipis selama sepekan, pembangkit listrik berhenti beroperasi hingga memadamkan jaringan kota."',
    options: [
      { key: 'A', text: 'Meskipun angin bertiup cukup kencang sejak pagi, para nelayan tetap melaut mencari ikan.', score: 0 },
      { key: 'B', text: 'Setiap hari Senin pagi, seluruh pegawai mengikuti apel kedisiplinan sebelum memasuki ruang kerja.', score: 0 },
      { key: 'C', text: 'Petugas kebersihan menyapu jalan protokol agar kawasan perkantoran tampak rapi dan nyaman.', score: 0 },
      { key: 'D', text: 'Selain memperbaiki jalan berlubang, pemerintah juga membangun trotoar ramah pejalan kaki.', score: 0 },
      { key: 'E', text: 'Karena pasokan bahan bakar menipis selama sepekan, pembangkit listrik berhenti beroperasi hingga memadamkan jaringan kota.', score: 5 },
    ],
  },

  // ==========================================
  // SILOGISME LOGIKA (Soal 36 - 41)
  // ==========================================
  {
    orderNumber: 36,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Diketahui premis: (1) Jika nilai tukar rupiah melemah tajam, maka biaya impor bahan baku industri meningkat. (2) Jika biaya impor bahan baku industri meningkat, maka harga jual produk elektronik di dalam negeri naik. (3) Faktanya, harga jual produk elektronik di dalam negeri tidak naik. Simpulan yang sah adalah...',
    explanation:
      'Kunci Jawaban: C. Gabungkan premis (1) dan (2) dengan silogisme hipotetik: Jika rupiah melemah tajam ($P$), maka harga jual elektronik naik ($R$). Karena fakta menyatakan $\\neg R$ (harga jual elektronik tidak naik), dengan Modus Tollens disimpulkan $\\neg P$: nilai tukar rupiah tidak melemah tajam.',
    options: [
      { key: 'A', text: 'Biaya impor bahan baku industri meningkat, tetapi produsen menahan harga jual.', score: 0 },
      { key: 'B', text: 'Nilai tukar rupiah melemah tajam namun berhasil diredam subsidi pemerintah.', score: 0 },
      { key: 'C', text: 'Nilai tukar rupiah tidak melemah tajam.', score: 5 },
      { key: 'D', text: 'Nilai tukar rupiah menguat secara drastis terhadap mata uang asing.', score: 0 },
      { key: 'E', text: 'Produksi barang elektronik dalam negeri sepenuhnya berhenti menggunakan bahan baku impor.', score: 0 },
    ],
  },
  {
    orderNumber: 37,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Semua anggota tim audit internal menguasai standar akuntansi pemerintahan. Sebagian pegawai di Biro Keuangan adalah anggota tim audit internal. Tidak ada pegawai di Biro Keuangan yang diperbolehkan merangkap sebagai penyedia barang jasa. Simpulan yang pasti benar adalah...',
    explanation:
      'Kunci Jawaban: D. Sebagian pegawai Biro Keuangan adalah anggota tim audit internal, dan semua anggota tim audit internal menguasai standar akuntansi pemerintahan. Selain itu, seluruh pegawai Biro Keuangan dilarang merangkap sebagai penyedia barang jasa. Oleh karena itu, sebagian pegawai Biro Keuangan menguasai standar akuntansi pemerintahan dan tidak diperbolehkan merangkap sebagai penyedia barang jasa.',
    options: [
      { key: 'A', text: 'Semua pegawai Biro Keuangan menguasai standar akuntansi pemerintahan.', score: 0 },
      { key: 'B', text: 'Sebagian anggota tim audit internal diperbolehkan merangkap sebagai penyedia barang jasa.', score: 0 },
      { key: 'C', text: 'Semua yang menguasai standar akuntansi pemerintahan adalah pegawai Biro Keuangan.', score: 0 },
      { key: 'D', text: 'Sebagian pegawai Biro Keuangan menguasai standar akuntansi pemerintahan dan tidak diperbolehkan merangkap sebagai penyedia barang jasa.', score: 5 },
      { key: 'E', text: 'Tidak ada anggota tim audit internal yang bukan pegawai Biro Keuangan.', score: 0 },
    ],
  },
  {
    orderNumber: 38,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Pernyataan "Jika sebuah usulan inovasi lolos seleksi administrasi dan memiliki dampak terukur bagi masyarakat, maka usulan tersebut masuk tahap presentasi" ekuivalen secara logika dengan pernyataan...',
    explanation:
      'Kunci Jawaban: B. Gunakan kontraposisi implikasi $(A \\land B) \\rightarrow C \\equiv \\neg C \\rightarrow \\neg(A \\land B) \\equiv \\neg C \\rightarrow (\\neg A \\lor \\neg B)$. Artinya: Jika sebuah usulan inovasi tidak masuk tahap presentasi, maka usulan tersebut tidak lolos seleksi administrasi atau tidak memiliki dampak terukur bagi masyarakat.',
    options: [
      { key: 'A', text: 'Jika sebuah usulan inovasi tidak masuk tahap presentasi, maka usulan tersebut tidak lolos seleksi administrasi dan tidak memiliki dampak terukur.', score: 0 },
      { key: 'B', text: 'Jika sebuah usulan inovasi tidak masuk tahap presentasi, maka usulan tersebut tidak lolos seleksi administrasi atau tidak memiliki dampak terukur bagi masyarakat.', score: 5 },
      { key: 'C', text: 'Jika sebuah usulan inovasi masuk tahap presentasi, maka usulan tersebut pasti sudah lolos seleksi administrasi saja.', score: 0 },
      { key: 'D', text: 'Jika usulan tidak lolos seleksi administrasi, maka usulan tetap dapat masuk tahap presentasi asalkan berdampak luas.', score: 0 },
      { key: 'E', text: 'Semua usulan yang memiliki dampak terukur pasti langsung dinyatakan lolos menjadi juara inovasi.', score: 0 },
    ],
  },
  {
    orderNumber: 39,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Diketahui premis-premis berikut: (1) Jika curah hujan di hulu melampaui $100\\text{ mm}$ atau pintu air bendungan rusak, maka status siaga banjir diberlakukan. (2) Jika status siaga banjir diberlakukan, maka warga bantaran sungai dievakuasi. (3) Faktanya, warga bantaran sungai belum dievakuasi. Simpulan yang tepat adalah...',
    explanation:
      'Kunci Jawaban: A. Dari premis (3) warga belum dievakuasi ($\\neg E$) dan premis (2) $S \\rightarrow E$, diperoleh $\\neg S$ (status siaga tidak diberlakukan). Dari premis (1) $(H \\lor R) \\rightarrow S$ dan $\\neg S$, diperoleh $\\neg(H \\lor R) \\equiv \\neg H \\land \\neg R$: curah hujan di hulu tidak melampaui $100\\text{ mm}$ dan pintu air tidak rusak.',
    options: [
      { key: 'A', text: 'Curah hujan di hulu tidak melampaui $100\\text{ mm}$ dan pintu air bendungan tidak mengalami kerusakan.', score: 5 },
      { key: 'B', text: 'Curah hujan di hulu tidak melampaui $100\\text{ mm}$, tetapi pintu air bendungan rusak.', score: 0 },
      { key: 'C', text: 'Status siaga banjir diberlakukan namun warga menolak dievakuasi.', score: 0 },
      { key: 'D', text: 'Curah hujan di hulu melampaui $100\\text{ mm}$ sehingga warga bersiap mengungsi.', score: 0 },
      { key: 'E', text: 'Curah hujan di hulu tidak melampaui $100\\text{ mm}$ atau pintu air bendungan rusak.', score: 0 },
    ],
  },
  {
    orderNumber: 40,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Semua peserta diklat kepemimpinan yang lulus uji kompetensi berhak memperoleh sertifikat kelulusan. Sebagian peserta diklat kepemimpinan berasal dari pemerintah kabupaten. Tidak satu pun peserta yang berasal dari pemerintah kabupaten yang gagal dalam uji kompetensi. Simpulan yang sah adalah...',
    explanation:
      'Kunci Jawaban: E. Karena tidak satu pun peserta dari pemerintah kabupaten gagal uji kompetensi, maka seluruh peserta asal pemerintah kabupaten lulus uji kompetensi. Karena semua yang lulus berhak memperoleh sertifikat kelulusan, dan sebagian peserta diklat berasal dari pemerintah kabupaten, maka sebagian peserta diklat berasal dari pemerintah kabupaten dan berhak memperoleh sertifikat kelulusan.',
    options: [
      { key: 'A', text: 'Semua peserta diklat kepemimpinan berasal dari pemerintah kabupaten.', score: 0 },
      { key: 'B', text: 'Sebagian peserta dari pemerintah kabupaten tidak memperoleh sertifikat kelulusan.', score: 0 },
      { key: 'C', text: 'Semua yang memperoleh sertifikat kelulusan adalah peserta dari pemerintah kabupaten.', score: 0 },
      { key: 'D', text: 'Peserta di luar pemerintah kabupaten seluruhnya gagal dalam uji kompetensi.', score: 0 },
      { key: 'E', text: 'Sebagian peserta diklat kepemimpinan berasal dari pemerintah kabupaten dan berhak memperoleh sertifikat kelulusan.', score: 5 },
    ],
  },
  {
    orderNumber: 41,
    category: 'TIU',
    subTopic: 'Silogisme Logika',
    text: 'Jika sebuah berkas perkara berstatus mendesak, maka berkas itu diproses pada hari yang sama atau dilimpahkan ke tim khusus. Faktanya, berkas perkara X berstatus mendesak, namun hari ini tim khusus sedang dibubarkan sementara sehingga tidak ada berkas yang dapat dilimpahkan ke tim khusus. Kesimpulan yang paling tepat adalah...',
    explanation:
      'Kunci Jawaban: B. Karena berkas X berstatus mendesak ($P$), maka berlaku disjungsi $Q \\lor R$ (diproses hari ini atau dilimpahkan ke tim khusus). Karena tidak ada berkas yang dapat dilimpahkan ke tim khusus ($\\neg R$), dengan silogisme disjungtif wajib berlaku $Q$: berkas perkara X diproses pada hari yang sama.',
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
    text: 'Enam map arsip berwarna berbeda (Merah, Biru, Hijau, Kuning, Ungu, dan Putih) disusun berjajar di rak dari posisi ke-1 (paling kiri) hingga posisi ke-6 (paling kanan): (1) Map Merah berada tepat di sebelah kiri map Biru. (2) Map Kuning berada tepat di sebelah kiri map Hijau. (3) Map Putih berada di salah satu ujung rak. (4) Map Hijau berada di sebelah kiri map Putih. (5) Map Ungu terletak di antara map Biru dan map Kuning (dengan Biru di sebelah kiri Ungu, dan Ungu di sebelah kiri Kuning). Map warna apakah yang berada pada posisi ke-3 dari kiri?',
    explanation:
      'Kunci Jawaban: E. Karena Hijau berada di sebelah kiri Putih (syarat 4) dan Putih berada di salah satu ujung (syarat 3), maka Putih tidak mungkin di posisi ke-1 sehingga Putih = posisi 6. Syarat (1), (2), dan (5) membentuk urutan ketat: Merah tepat sebelum Biru, lalu Ungu, lalu Kuning tepat sebelum Hijau. Susunan lengkap dari kiri ke kanan (1 hingga 6) adalah: Merah (1), Biru (2), Ungu (3), Kuning (4), Hijau (5), Putih (6). Jadi posisi ke-3 ditempati oleh map Ungu.',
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
    text: 'Lima orang peserta tes kesamaptaan (K, L, M, N, dan O) mencapai garis finis secara berurutan tanpa ada yang bersamaan: (1) L finis lebih awal daripada K, tetapi lebih lambat daripada M. (2) N finis tepat satu urutan di belakang O. (3) K finis lebih awal daripada O. Siapakah peserta yang finis pada urutan kedua?',
    explanation:
      'Kunci Jawaban: B. Dari syarat (1) diperoleh M < L < K. Dari syarat (3) diperoleh K < O. Dari syarat (2) diperoleh O tepat sebelum N (O < N). Menggabungkan seluruhnya menghasilkan urutan finis ke-1 hingga ke-5 secara unik: M (1), L (2), K (3), O (4), N (5). Peserta urutan kedua adalah L.',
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
