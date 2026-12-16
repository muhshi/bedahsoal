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
      'Aspek Pelayanan Publik: Opsi B (5) adil, solutif, dan efisien dengan memproses berkas lengkap terlebih dahulu sambil menawarkan pindai KTP di tempat atau loket prioritas besok; D (4) melayani warga kedua dulu dan menjadwalkan warga pertama besok; A (3) melimpahkan warga kedua ke loket lain; C (2) menolak warga pertama tanpa solusi; E (1) menunda keduanya.',
    options: [
      { key: 'A', text: 'Meminta rekan di loket sebelah melayani warga kedua sementara Anda menunggu warga pertama kembali membawa salinan KTP', score: 3 },
      { key: 'B', text: 'Memproses warga kedua dulu lalu tawarkan pindai KTP di tempat atau loket prioritas esok bagi warga pertama', score: 5 },
      { key: 'C', text: 'Memproses berkas warga kedua saja dan menyampaikan kepada warga pertama bahwa penerimaan berkas hari ini telah ditutup', score: 2 },
      { key: 'D', text: 'Melayani berkas warga kedua yang sudah lengkap terlebih dahulu dan meminta warga pertama melengkapi berkas besok pagi', score: 4 },
      { key: 'E', text: 'Meminta kedua warga tersebut kembali besok pagi karena waktu penyusunan rekapitulasi kas harian sudah hampir tiba', score: 1 },
    ],
  },
  {
    orderNumber: 67,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang pemohon layanan bantuan hukum gratis merasa kecewa karena permohonannya ditolak oleh sistem aplikasi berdasarkan kategori penghasilan, padahal menurut pengakuannya ia baru saja terkena PHK minggu lalu dan datanya di dinas sosial belum diperbarui. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi D (5) empatik dan prosedural dengan memverifikasi dokumen bukti PHK terbaru serta memandu jalur sanggahan atau pemutakhiran data terpadu; A (4) menjelaskan kendala sistem dan mengarahkan ke dinas sosial; C (3) menampung aduan untuk rapat evaluasi; E (2) menyatakan keputusan sistem final; B (1) mengubah data manual tanpa verifikasi.',
    options: [
      { key: 'A', text: 'Menjelaskan penyebab penolakan sistem secara sopan dan mengarahkan pemohon ke dinas sosial untuk pemutakhiran data', score: 4 },
      { key: 'B', text: 'Menyesuaikan kategori penghasilan pemohon secara manual pada aplikasi agar pengajuan bantuan langsung disetujui', score: 1 },
      { key: 'C', text: 'Mencatat kendala pemohon dalam buku pengaduan layanan untuk dijadikan bahan evaluasi pada rapat pimpinan berikutnya', score: 3 },
      { key: 'D', text: 'Memeriksa dokumen bukti PHK secara empatik lalu memandu jalur sanggahan serta pemutakhiran data agar haknya terpenuhi', score: 5 },
      { key: 'E', text: 'Menyampaikan bahwa hasil verifikasi otomatis sistem bersifat mengikat sehingga petugas loket tidak berwenang mengubahnya', score: 2 },
    ],
  },
  {
    orderNumber: 68,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Instansi Anda baru menerapkan layanan pengajuan surat keterangan secara daring 100%, namun masih banyak warga dari wilayah pinggiran yang datang langsung ke kantor karena tidak memiliki ponsel pintar ataupun akses internet. Sebagai petugas garda depan, respons Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi C (5) menjaga inklusivitas layanan dengan membantu penginputan langsung di kantor sambil mengedukasi alurnya serta mengusulkan pos pendampingan digital; E (4) menginputkan berkas warga saat antrean senggang; A (3) menyarankan meminjam ponsel keluarga; B (2) menolak layanan tatap muka secara kaku; D (1) mengarahkan ke jasa komersial luar kantor.',
    options: [
      { key: 'A', text: 'Menjelaskan alur pendaftaran daring dan menyarankan warga meminta bantuan anggota keluarga di rumah untuk mengunggahnya', score: 3 },
      { key: 'B', text: 'Menegaskan bahwa layanan sudah beralih daring penuh sehingga loket kantor tidak lagi menerima pengajuan tatap muka', score: 2 },
      { key: 'C', text: 'Membantu input permohonan lewat perangkat kantor sambil mengedukasi warga dan mengusulkan pos pendampingan digital', score: 5 },
      { key: 'D', text: 'Mengarahkan warga tersebut menuju kios pengetikan di sekitar kantor yang biasa membantu pengunggahan berkas daring', score: 1 },
      { key: 'E', text: 'Menerima berkas fisik warga tersebut untuk Anda bantu unggah melalui komputer loket ketika antrean layanan melandai', score: 4 },
    ],
  },
  {
    orderNumber: 69,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Saat rapat evaluasi pelayanan, Anda melihat bahwa meskipun waktu tunggu di loket sudah cepat, tingkat kepuasan warga terhadap kejelasan biaya dan estimasi penyelesaian masih rendah karena papan informasi di ruang tunggu sudah usang dan penuh istilah teknis. Usulan dan tindakan nyata Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi A (5) mewujudkan transparansi standar pelayanan dengan merancang draf informasi syarat, tarif resmi, dan jangka waktu berbahasa sederhana di ruang tunggu serta kanal digital; B (4) mengusulkan cetak ulang papan ruang tunggu; D (3) mengingatkan penjelasan lisan di loket; C (2) menganggap warga kurang membaca; E (1) mempertahankan papan lama.',
    options: [
      { key: 'A', text: 'Menyusun draf syarat, tarif resmi, dan estimasi waktu berbahasa sederhana untuk ruang tunggu serta kanal daring', score: 5 },
      { key: 'B', text: 'Mengusulkan kepada pimpinan unit agar bagian perlengkapan segera mencetak ulang papan pengumuman di ruang tunggu', score: 4 },
      { key: 'C', text: 'Menilai rendahnya indeks kepuasan terutama dipicu kebiasaan pemohon yang jarang membaca pengumuman sebelum mengantre', score: 2 },
      { key: 'D', text: 'Mengajak seluruh petugas loket membiasakan penjelasan lisan mengenai estimasi waktu selesai setiap menerima berkas', score: 3 },
      { key: 'E', text: 'Mempertahankan papan informasi yang ada karena seluruh ketentuan normatif standar pelayanan telah tercantum lengkap', score: 1 },
    ],
  },
  {
    orderNumber: 70,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang warga lanjut usia datang mengurus dokumen dengan membawa uang tunai lebih dan memaksa menyelipkannya ke saku Anda sebagai "uang terima kasih" setelah berkasnya selesai sangat cepat. Ia tampak tersinggung ketika Anda menolak dan berkata bahwa itu adalah sedekah tulus dari orang tua kepada anak muda. Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi E (5) menggabungkan integritas anti-gratifikasi mutlak dengan komunikasi kultural yang hangat agar lansia tetap merasa dihormati; B (4) menolak tegas merujuk papan larangan gratifikasi; C (3) mengarahkan bersedekah di luar kantor; A (2) menerima lalu memasukkan ke kotak amal kantor; D (1) menerima sebagai ungkapan terima kasih.',
    options: [
      { key: 'A', text: 'Menerima uang tersebut agar beliau tidak tersinggung lalu memasukkannya ke kotak amal resmi setelah beliau pulang', score: 2 },
      { key: 'B', text: 'Menolak pemberian secara tegas sambil menunjuk papan larangan gratifikasi serta sanksi hukum bagi aparatur negara', score: 4 },
      { key: 'C', text: 'Mengembalikan uang tersebut dengan sopan dan menyarankan beliau menyalurkannya ke lembaga sosial di luar kantor', score: 3 },
      { key: 'D', text: 'Menerima pemberian tersebut secara wajar karena diserahkan setelah pelayanan tuntas sebagai tanda terima kasih tulus', score: 1 },
      { key: 'E', text: 'Mengembalikan uang secara takzim dan ramah sambil menegaskan bahwa doa restu beliau sudah cukup serta layanan gratis', score: 5 },
    ],
  },
  {
    orderNumber: 71,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Kantor Anda menerima pengaduan anonim melalui kanal LAPOR! bahwa salah satu rekan di loket pelayanan sering bersikap ketus dan membeda-bedakan layanan berdasarkan penampilan pemohon. Kebetulan Anda adalah koordinator tim loket tersebut. Langkah Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi B (5) menelaah aduan secara objektif lewat bukti/pemantauan, membina tim serta menyegarkan standar keramahan, dan menjawab aduan dengan komitmen perbaikan; D (4) memberi pengarahan singkat bagi seluruh tim; A (3) menanyakan langsung ke rekan; C (2) tidak menindaklanjuti karena anonim; E (1) membela tim secara defensif.',
    options: [
      { key: 'A', text: 'Menanyakan langsung kepada rekan-rekan loket apakah pernah terjadi kesalahpahaman komunikasi dengan pemohon pekan ini', score: 3 },
      { key: 'B', text: 'Menelaah aduan lewat pemantauan layanan, membina tim secara objektif, dan menjawab aduan dengan komitmen perbaikan', score: 5 },
      { key: 'C', text: 'Menyimpan aduan sebagai catatan internal tanpa tindak lanjut karena identitas pelapor anonim sulit diverifikasi', score: 2 },
      { key: 'D', text: 'Mengadakan pengarahan singkat bagi seluruh petugas loket mengenai konsistensi etika pelayanan ramah tanpa diskriminasi', score: 4 },
      { key: 'E', text: 'Menjawab pengaduan di sistem bahwa seluruh petugas loket telah bekerja sesuai prosedur standar dan bebas keluhan', score: 1 },
    ],
  },
  {
    orderNumber: 72,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Pada musim pancaroba, ruang tunggu pelayanan kesehatan di puskesmas Anda penuh sesak oleh pasien anak-anak dan ibu hamil, sedangkan pendingin ruangan utama tiba-tiba rusak dan teknisi baru bisa datang keesokan hari. Sebagai kepala tata usaha puskesmas, tindakan cepat Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi C (5) sigap memberi solusi kenyamanan sementara (ventilasi, kipas, air minum, ruang prioritas kelompok rentan) sekaligus mengupayakan teknisi cadangan hari itu juga; A (4) mengalihkan ibu hamil dan anak ke ruangan lain atau menambah kipas; D (3) menyampaikan permohonan maaf di pengeras suara; B (2) memangkas durasi pemeriksaan; E (1) menunggu teknisi besok.',
    options: [
      { key: 'A', text: 'Mengalihkan pasien ibu hamil dan anak ke ruangan sejuk lain serta memasang kipas angin tambahan sementara di lobi', score: 4 },
      { key: 'B', text: 'Meminta tenaga medis mempercepat durasi pemeriksaan tiap pasien agar kepadatan ruang tunggu segera berkurang', score: 2 },
      { key: 'C', text: 'Membuka ventilasi, menyediakan kipas serta ruang prioritas kelompok rentan, dan memanggil teknisi cadangan segera', score: 5 },
      { key: 'D', text: 'Menyampaikan permohonan maaf melalui pengeras suara bahwa pendingin ruangan rusak dan segera diperbaiki esok hari', score: 3 },
      { key: 'E', text: 'Mengatur alur antrean seperti biasa sambil menunggu jadwal kedatangan teknisi pemeliharaan resmi keesokan harinya', score: 1 },
    ],
  },
  {
    orderNumber: 73,
    category: 'TKP',
    subTopic: 'Pelayanan Publik',
    text: 'Seorang pemohon datang dari kecamatan terpencil untuk mengambil surat izin yang dijanjikan terbit hari ini, namun ternyata kepala dinas yang berwenang menandatangani surat tersebut sedang bertugas keluar kota mendadak dan belum mengaktifkan tanda tangan elektronik (TTE). Sikap Anda adalah...',
    explanation:
      'Aspek Pelayanan Publik: Opsi D (5) meminimalkan beban biaya/waktu pemohon dengan berkoordinasi soal kewenangan pelaksana harian atau TTE serta memfasilitasi pengiriman dokumen resmi; B (4) menghubungi sekretaris pimpinan untuk mencari kepastian waktu; A (3) meminta maaf dan mencatat nomor telepon; C (2) menyuruh datang tiga hari lagi; E (1) melempar tanggung jawab ke jadwal pimpinan.',
    options: [
      { key: 'A', text: 'Meminta maaf atas keterlambatan pengesahan dan mencatat nomor telepon warga untuk dikabari setelah surat selesai', score: 3 },
      { key: 'B', text: 'Segera menghubungi sekretaris pimpinan guna memastikan pejabat pelaksana harian yang berwenang menandatangani izin', score: 4 },
      { key: 'C', text: 'Meminta pemohon pulang terlebih dahulu dan menjadwalkan pengambilan ulang tiga hari kemudian saat pimpinan kembali', score: 2 },
      { key: 'D', text: 'Meminta maaf, cek kewenangan plh atau TTE resmi, lalu fasilitasi pengiriman berkas agar warga tak bolak-balik', score: 5 },
      { key: 'E', text: 'Menjelaskan bahwa keterlambatan disebabkan agenda mendadak kepala dinas di luar kota sehingga di luar kendali loket', score: 1 },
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
      'Aspek Jejaring Kerja: Opsi C (5) menunjukkan asertivitas kolaboratif dengan menghargai koordinator sekaligus menyajikan perspektif teknis berbasis bukti lapangan secara santun; A (4) mengirim catatan masukan seusai rapat; E (3) menyimak sambil menunggu lobi pimpinan; B (2) mengalah penuh; D (1) membalas secara konfrontatif.',
    options: [
      { key: 'A', text: 'Menyusun catatan masukan teknis berbasis data secara rapi seusai rapat untuk dikirimkan kepada ketua tim gabungan', score: 4 },
      { key: 'B', text: 'Mengikuti seluruh rancangan yang mereka ajukan karena secara struktural mereka ditunjuk sebagai koordinator utama', score: 2 },
      { key: 'C', text: 'Menghormati peran koordinator sambil menyampaikan perspektif teknis berbasis data lapangan secara santun', score: 5 },
      { key: 'D', text: 'Menyatakan instansi Anda menunda persetujuan dokumen selama usulan teknis yang diajukan belum diakomodasi penuh', score: 1 },
      { key: 'E', text: 'Menyimak arah pembahasan mereka dengan tenang sambil menunggu pimpinan instansi Anda melakukan koordinasi lanjutan', score: 3 },
    ],
  },
  {
    orderNumber: 75,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Dua rekan kerja senior di tim Anda sudah berminggu-minggu saling mendiamkan akibat kesalahpahaman pembagian tugas proyek sebelumnya, sehingga alur koordinasi pekerjaan tim saat ini menjadi terhambat. Sebagai anggota tim yang bekerja dengan keduanya, tindakan Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi A (5) bersikap netral dan hormat sebagai fasilitator komunikasi untuk mengembalikan fokus pada target bersama tim; D (4) menjadi penghubung informasi pekerjaan di antara keduanya; B (3) melaporkan kepada atasan langsung; E (2) hanya mengerjakan bagian sendiri; C (1) memihak salah satu pihak.',
    options: [
      { key: 'A', text: 'Berbicara netral dan hormat dengan keduanya secara terpisah lalu mengajak berdialog fokus pada kelancaran target tim', score: 5 },
      { key: 'B', text: 'Melaporkan ketegangan koordinasi kedua senior tersebut kepada atasan langsung agar pimpinan segera turun tangan', score: 3 },
      { key: 'C', text: 'Mendukung rekan senior yang posisinya paling sejalan dengan alur kerja Anda agar penyelesaian tugas tetap berjalan', score: 1 },
      { key: 'D', text: 'Membantu menjembatani penyampaian informasi pekerjaan di antara keduanya sambil perlahan mencairkan suasana kerja', score: 4 },
      { key: 'E', text: 'Menjaga jarak dari persoalan pribadi mereka dan memfokuskan diri pada penyelesaian porsi tugas yang dibebankan', score: 2 },
    ],
  },
  {
    orderNumber: 76,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Komunitas relawan literasi daerah mengajukan proposal kerja sama penyediaan pojok baca di ruang tunggu kantor pelayanan Anda tanpa meminta bayaran, namun beberapa rekan internal khawatir kehadiran pihak luar akan mengganggu keamanan ruang kerja. Sebagai pejabat yang berwenang menelaah usulan tersebut, langkah Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi E (5) membuka kolaborasi bermakna disertai mitigasi tata kelola (perjanjian teknis batas zona publik, kurasi koleksi, dan penanggung jawab bersama); B (4) mengajak diskusi tata tertib penempatan rak; C (3) menunda melihat instansi lain; A (2) menyetujui tanpa aturan; D (1) menolak sejak awal.',
    options: [
      { key: 'A', text: 'Menyetujui pemasangan pojok baca di lobi kantor agar fasilitas baca warga tersedia tanpa perlu syarat teknis', score: 2 },
      { key: 'B', text: 'Mengundang perwakilan komunitas berdiskusi mengenai penempatan rak di zona publik serta tata tertib kunjungan relawan', score: 4 },
      { key: 'C', text: 'Menangguhkan persetujuan proposal sambil menunggu contoh penerapan kemitraan serupa di kantor dinas kabupaten lain', score: 3 },
      { key: 'D', text: 'Menolak usulan kemitraan tersebut sejak awal demi mencegah potensi gangguan keamanan pada area kerja pelayanan publik', score: 1 },
      { key: 'E', text: 'Menyambut kolaborasi lewat perjanjian teknis batas zona publik, kurasi bacaan, dan penanggung jawab keamanan bersama', score: 5 },
    ],
  },
  {
    orderNumber: 77,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Saat menjadi pembicara dalam forum berbagi pengetahuan antarsatuan kerja, seorang peserta dari unit lain mengajukan kritik tajam bahwa data yang disajikan unit Anda selama ini sering tidak sinkron dengan kondisi lapangan mereka. Respons Anda di depan forum adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi D (5) merespons kritik dengan kedewasaan profesional, menjelaskan metode secara objektif, dan mengajak duduk bersama untuk rekonsiliasi data; B (4) menerima kritik untuk dicek ulang tim internal; A (3) menjelaskan data berasal dari basis data pusat; C (2) mengalihkan topik; E (1) membantah defensif.',
    options: [
      { key: 'A', text: 'Menjelaskan bahwa angka paparan bersumber langsung dari basis data pusat sehingga pembaruan input berada di daerah', score: 3 },
      { key: 'B', text: 'Menerima kritik tersebut dengan lapang dada dan mencatatnya untuk ditelusuri ulang bersama tim pengelola data internal', score: 4 },
      { key: 'C', text: 'Mengalihkan pembahasan ke materi berikutnya dan menyampaikan bahwa detail perbedaan angka akan dibahas di luar forum', score: 2 },
      { key: 'D', text: 'Mengapresiasi masukan, memaparkan metode data secara objektif, dan mengajak penyelarasan seusai acara', score: 5 },
      { key: 'E', text: 'Menegaskan bahwa data unit Anda sudah tervalidasi resmi sehingga unit penanya mungkin memakai data lama', score: 1 },
    ],
  },
  {
    orderNumber: 78,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Anda memperoleh kesempatan mengikuti pelatihan manajemen proyek tingkat nasional bersama peserta dari berbagai instansi pemerintah pusat, BUMN, dan swasta. Setelah pelatihan berakhir, cara terbaik Anda memelihara jejaring yang telah terbentuk adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi B (5) menjaga jejaring berkelanjutan yang produktif melalui pertukaran praktik baik dan menghubungkan tim kantor dengan jejaring pakar tersebut; E (4) tetap aktif berdiskusi di grup alumni; A (3) menyimpan kontak untuk kebutuhan darurat; C (2) sekadar mengikuti media sosial; D (1) mengakhiri komunikasi seusai pelatihan.',
    options: [
      { key: 'A', text: 'Menyimpan daftar kontak para peserta untuk dihubungi sewaktu-waktu apabila instansi membutuhkan bantuan koordinasi', score: 3 },
      { key: 'B', text: 'Menginisiasi pertukaran praktik baik di forum alumni serta menghubungkan tim kantor dengan jejaring pakar lintas sektor', score: 5 },
      { key: 'C', text: 'Saling mengikuti akun media sosial pribadi peserta agar tetap mengetahui perkembangan karier masing-masing alumni', score: 2 },
      { key: 'D', text: 'Mengakhiri komunikasi rutin setelah pelatihan usai agar seluruh perhatian kembali tercurah pada tugas di unit sendiri', score: 1 },
      { key: 'E', text: 'Tetap aktif menyapa dan berdiskusi secara konstruktif dalam grup alumni pelatihan ketika ada isu kebijakan yang relevan', score: 4 },
    ],
  },
  {
    orderNumber: 79,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Dalam penyusunan acara seminar nasional instansi, vendor katering mitra langganan menginformasikan tiga jam sebelum acara bahwa kendaraan pengantar makanan mengalami kecelakaan lalu lintas ringan sehingga pengiriman makan siang dipastikan terlambat 90 menit. Sebagai penanggung jawab konsumsi dan kemitraan, tindakan Anda adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi C (5) menggabungkan empati pada keselamatan mitra, aktivasi rencana cadangan cepat (kudapan/mitra terdekat), dan koordinasi penyesuaian jadwal dengan panitia; A (4) berkoordinasi menyesuaikan jadwal sambil memantau armada pengganti; D (3) meminta pengiriman bertahap via kurir; B (2) memutus kontrak emosional; E (1) mengumumkan penundaan tanpa solusi.',
    options: [
      { key: 'A', text: 'Segera berkoordinasi dengan ketua panitia menyesuaikan jeda istirahat sambil memantau pengiriman armada pengganti vendor', score: 4 },
      { key: 'B', text: 'Menegur keras pihak vendor dan langsung membatalkan kontrak kerja sama sebagai bentuk ketegasan atas kelalaian kirim', score: 2 },
      { key: 'C', text: 'Memastikan keselamatan pengemudi, menyiapkan mitra cadangan terdekat, dan mengatur ulang jeda acara bersama tim', score: 5 },
      { key: 'D', text: 'Meminta vendor mengirimkan sebagian kotak makanan menggunakan jasa kurir motor terdekat secara bertahap ke lokasi', score: 3 },
      { key: 'E', text: 'Mengumumkan kepada seluruh peserta seminar bahwa jam makan siang diundur sembilan puluh menit akibat kendala vendor', score: 1 },
    ],
  },
  {
    orderNumber: 80,
    category: 'TKP',
    subTopic: 'Jejaring Kerja',
    text: 'Seorang rekan kerja di bidang sebelah sering kali enggan membagikan informasi pembaruan jadwal rapat koordinasi yang ia terima lebih awal karena menganggap itu keunggulan informasi unitnya sendiri. Sikap Anda menghadapi pola kerja tertutup tersebut adalah...',
    explanation:
      'Aspek Jejaring Kerja: Opsi A (5) mengatasi silo informasi secara konstruktif lewat dialog hangat, teladan berbagi informasi, dan usulan kalender koordinasi terpadu; D (4) proaktif bertanya ramah sambil terbuka berbagi jadwal; B (3) meminta sekretariat mengirim ke semua bidang; C (2) membalas menyembunyikan informasi; E (1) mengeluhkan ke rekan lain.',
    options: [
      { key: 'A', text: 'Berbicara hangat soal dampak keterlambatan jadwal bagi target bersama dan mengusulkan kalender koordinasi terpadu unit', score: 5 },
      { key: 'B', text: 'Meminta bagian tata usaha pimpinan agar selalu mengirimkan salinan jadwal rapat langsung ke surel resmi setiap bidang', score: 3 },
      { key: 'C', text: 'Membatasi penyampaian informasi kegiatan unit Anda kepadanya agar ia memahami pentingnya keterbukaan timbal balik', score: 2 },
      { key: 'D', text: 'Lebih proaktif bertanya kepadanya secara ramah setiap pagi sambil tetap terbuka membagikan pembaruan jadwal tim Anda', score: 4 },
      { key: 'E', text: 'Menceritakan sikap tertutup rekan tersebut kepada bidang lain supaya tim lain lebih berhati-hati dalam berkoordinasi', score: 1 },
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
      'Aspek Sosial Budaya: Opsi D (5) mengedepankan dialog kultural bermartabat bersama tetua adat dan kajian teknis penyesuaian tata letak atau lahan sekitar tanpa mengorbankan layanan kesehatan; B (4) menghentikan sementara dan meminta lahan pengganti; A (3) meminta negosiasi kompensasi adat; E (2) menjalankan desain pusat dengan ritual adat; C (1) tetap membangun karena aset resmi.',
    options: [
      { key: 'A', text: 'Meminta camat memimpin negosiasi pemberian kompensasi adat agar lahan sakral tetap dapat dipakai membangun puskesmas', score: 3 },
      { key: 'B', text: 'Menghentikan sementara rencana lokasi dan meminta kepala desa mencarikan lahan pengganti yang bebas dari sengketa adat', score: 4 },
      { key: 'C', text: 'Tetap melanjutkan pembangunan sesuai peta koordinat awal karena lahan tersebut telah tercatat sebagai aset pemerintah', score: 1 },
      { key: 'D', text: 'Berdialog hormat dengan tetua adat lalu mengkaji penyesuaian tata letak bangunan bersama tim teknis', score: 5 },
      { key: 'E', text: 'Meminta tokoh adat melakukan upacara permohonan izin agar rancangan teknis dari pusat diterapkan tanpa ubahan', score: 2 },
    ],
  },
  {
    orderNumber: 82,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Di kantor Anda yang memiliki pegawai lintas generasi (generasi senior menjelang pensiun dan generasi Z yang baru lulus), sering terjadi ketegangan saat rapat karena perbedaan gaya komunikasi: pegawai muda terbiasa berbicara sangat langsung tanpa basa-basi, sementara pegawai senior merasa hal itu kurang santun. Sebagai anggota tim lintas generasi, peran Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi E (5) menjembatani komunikasi dua arah dengan mengajak rekan muda menyalurkan gagasan lugas secara santun dan mengajak senior mengapresiasi antusiasme pegawai muda; C (4) mengingatkan rekan muda secara pribadi; A (3) mengusulkan tata tertib rapat; D (2) menyarankan pemisahan tim; B (1) membela satu gaya generasi saja.',
    options: [
      { key: 'A', text: 'Mengusulkan kepada pimpinan rapat agar disusun aturan waktu dan tata cara penyampaian pendapat yang baku bagi peserta', score: 3 },
      { key: 'B', text: 'Mendukung gaya komunikasi lugas pegawai muda karena efisiensi penyampaian gagasan lebih utama dibanding formalitas rapat', score: 1 },
      { key: 'C', text: 'Berbicara santai dengan rekan muda di luar rapat untuk menyarankan pemilihan bahasa yang lebih santun kepada senior', score: 4 },
      { key: 'D', text: 'Menyarankan agar pegawai muda dan pegawai senior ditempatkan pada tim kerja terpisah supaya gesekan tidak terulang', score: 2 },
      { key: 'E', text: 'Menjembatani komunikasi agar rekan muda berbahasa santun serta senior menghargai ide segar mereka', score: 5 },
    ],
  },
  {
    orderNumber: 83,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Pada suatu acara ramah tamah warga perumahan, seorang tetangga melontarkan komentar merendahkan mengenai kebiasaan memasak dan tradisi keluarga pendatang baru yang berasal dari provinsi berbeda karena dianggap berbau menyengat. Sikap Anda yang berada di dekat percakapan tersebut adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi B (5) meredam prasangka secara bersahabat dengan menjelaskan kekayaan kuliner Nusantara serta mengajak warga saling mengenal lebih dekat; D (4) mengalihkan obrolan ke pengalaman positif kuliner daerah; A (3) memilih diam agar tidak memperpanjang debat; C (2) menegur keras di depan umum; E (1) ikut menyetujui keluhan tetangga.',
    options: [
      { key: 'A', text: 'Memilih diam dan perlahan menjauh dari kelompok percakapan tersebut agar tidak memperpanjang ketegangan antarwarga', score: 3 },
      { key: 'B', text: 'Menanggapi tenang soal kekayaan kuliner Nusantara serta mengajak warga saling mengenal agar prasangka mereda', score: 5 },
      { key: 'C', text: 'Menegur keras tetangga tersebut di hadapan seluruh tamu acara karena komentarnya dinilai bersikap diskriminatif', score: 2 },
      { key: 'D', text: 'Mengalihkan topik obrolan dengan menceritakan pengalaman menyenangkan saat mencicipi makanan khas berbagai daerah', score: 4 },
      { key: 'E', text: 'Ikut mengiyakan keluhan tetangga tersebut supaya tetap dianggap sejalan oleh kelompok warga lama di perumahan', score: 1 },
    ],
  },
  {
    orderNumber: 84,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Saat Anda mengikuti program pertukaran pegawai selama tiga bulan di provinsi dengan budaya dan bahasa daerah yang sama sekali berbeda, beberapa rekan kerja di sana kerap berkomunikasi dalam bahasa daerah setempat saat istirahat maupun diskusi ringan sehingga Anda merasa terasing. Sikap adaptif Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi A (5) menunjukkan adaptabilitas tinggi dengan antusias mempelajari kosakata dasar setempat sambil mengajak ramah memakai bahasa Indonesia saat membahas pekerjaan; C (4) memohon diskusi pekerjaan memakai bahasa Indonesia; D (3) menyimak sambil tersenyum; B (2) menegur soal kewajiban bahasa Indonesia; E (1) menarik diri.',
    options: [
      { key: 'A', text: 'Antusias belajar kosakata dasar setempat sambil ramah mengajak rekan memakai bahasa Indonesia saat membahas pekerjaan', score: 5 },
      { key: 'B', text: 'Mengingatkan rekan kerja bahwa lingkungan kantor pemerintah wajib memakai bahasa Indonesia termasuk saat jam istirahat', score: 2 },
      { key: 'C', text: 'Menyampaikan secara sopan bahwa Anda belum memahami bahasa setempat dan memohon diskusi kerja memakai bahasa Indonesia', score: 4 },
      { key: 'D', text: 'Tetap duduk bergabung bersama mereka sambil tersenyum menyimak pembicaraan dan mencoba menangkap konteks obrolan', score: 3 },
      { key: 'E', text: 'Menghabiskan waktu istirahat di ruang kerja atau lebih sering berkumpul dengan sesama pegawai perantau dari luar daerah', score: 1 },
    ],
  },
  {
    orderNumber: 85,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Instansi Anda berencana menyelenggarakan kegiatan bakti sosial di panti asuhan dan panti jompo dalam rangka ulang tahun instansi. Sebagian panitia mengusulkan hanya mengunjungi panti yang berafiliasi dengan agama mayoritas pegawai saja agar pembagian donasi lebih praktis. Pendapat dan sikap Anda dalam rapat panitia adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi C (5) menegakkan inklusivitas ASN lintas golongan dengan mengusulkan sasaran bakti sosial berdasarkan tingkat kebutuhan warga secara adil; E (4) mengusulkan pembagian proporsional ke beberapa panti lintas latar belakang; B (3) menyarankan panti milik pemerintah daerah; A (2) menyetujui demi efisiensi logistik; D (1) menarik diri dari kepanitiaan.',
    options: [
      { key: 'A', text: 'Menyetujui usulan tersebut demi efisiensi transportasi panitia serta kemudahan pelaksanaan acara doa bersama di lokasi', score: 2 },
      { key: 'B', text: 'Menyarankan agar kegiatan bakti sosial dipusatkan saja ke panti sosial milik pemerintah daerah agar bersifat netral', score: 3 },
      { key: 'C', text: 'Mengusulkan bakti sosial secara inklusif lintas latar belakang berdasarkan kebutuhan panti sebagai wujud pengabdian ASN', score: 5 },
      { key: 'D', text: 'Mengundurkan diri dari kepanitiaan dan menolak berpartisipasi apabila pilihan lokasi tidak mengakomodasi keberatan Anda', score: 1 },
      { key: 'E', text: 'Mengusulkan agar anggaran donasi dibagi secara proporsional ke beberapa panti dari latar belakang berbeda di sekitar', score: 4 },
    ],
  },
  {
    orderNumber: 86,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Di lingkungan tempat tinggal Anda, terdapat keluarga penyandang disabilitas mental ringan yang sering dijauhi bahkan dijadikan bahan gunjingan oleh sebagian warga karena kurangnya pemahaman mengenai kondisi kesehatan jiwa. Sebagai warga yang peduli dan aparatur negara, langkah Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi E (5) merangkul keluarga tersebut, menghentikan stigma warga, serta berkoordinasi dengan RT dan puskesmas untuk edukasi kesehatan jiwa; B (4) bersikap ramah dan meluruskan pandangan tetangga terdekat; A (3) tidak ikut menggunjing dan menyapa wajar; D (2) mengusulkan perawatan di panti luar kota; C (1) ikut menjaga jarak.',
    options: [
      { key: 'A', text: 'Tidak ikut menggunjingkan keluarga tersebut dan tetap menyapa mereka secara wajar apabila berpapasan di lingkungan RT', score: 3 },
      { key: 'B', text: 'Menunjukkan sikap ramah kepada keluarga tersebut dan meluruskan pandangan tetangga agar berhenti memberi stigma', score: 4 },
      { key: 'C', text: 'Ikut membatasi interaksi dengan keluarga tersebut demi menjaga ketenangan serta menghindari salah paham antarwarga', score: 1 },
      { key: 'D', text: 'Mengusulkan kepada Ketua RT agar menyarankan keluarga tersebut merawat anggotanya di panti rehabilitasi luar daerah', score: 2 },
      { key: 'E', text: 'Merangkul keluarga tersebut secara manusiawi lalu mengajak RT serta puskesmas memberi edukasi kesehatan jiwa bagi warga', score: 5 },
    ],
  },
  {
    orderNumber: 87,
    category: 'TKP',
    subTopic: 'Sosial Budaya',
    text: 'Saat mendampingi kunjungan tamu resmi dari luar negeri di museum sejarah daerah, Anda melihat seorang rekan panitia lokal tanpa sengaja bersikap kurang sesuai dengan etiket budaya tamu tersebut terkait cara penyajian jamuan, sehingga tamu tampak sedikit terkejut. Tindakan Anda adalah...',
    explanation:
      'Aspek Sosial Budaya: Opsi D (5) menjaga kehangatan situasi dengan sigap menyesuaikan penyajian tanpa mempermalukan rekan, lalu menyampaikan pemahaman etiket secara pribadi seusai acara; A (4) membantu melayani dengan tata cara sesuai; B (3) berbisik cepat di tempat; E (2) membiarkan karena tamu perlu beradaptasi; C (1) menegur di depan tamu.',
    options: [
      { key: 'A', text: 'Segera membantu melayani jamuan tamu dengan tata cara yang sesuai sambil mengalihkan suasana agar kembali cair', score: 4 },
      { key: 'B', text: 'Menarik lengan rekan panitia tersebut secara halus dan berbisik cepat memintanya segera mengganti cara penyajiannya', score: 3 },
      { key: 'C', text: 'Menegur kekeliruan rekan tersebut secara terbuka di hadapan tamu agar tamu melihat ketegasan standar protokol Anda', score: 1 },
      { key: 'D', text: 'Menyesuaikan penyajian secara elegan tanpa mempermalukan rekan lalu memberi catatan etiket seusai acara', score: 5 },
      { key: 'E', text: 'Membiarkannya berjalan wajar karena tamu mancanegara juga perlu memahami kebiasaan keramahan tuan rumah setempat', score: 2 },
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
      'Aspek TIK: Opsi C (5) memprioritaskan keamanan data pribadi warga dengan mendokumentasikan bukti celah IDOR, mengeskalasikan perbaikan otorisasi sebelum rilis, dan menyarankan penundaan bila belum tertambal; A (4) segera melapor ke tim TI; B (3) berdiskusi dengan sesama penguji; D (2) meluncurkan dulu lalu menambal kemudian; E (1) mempublikasikan celah di forum publik.',
    options: [
      { key: 'A', text: 'Segera melaporkan temuan celah URL tersebut kepada tim pengembang TI agar segera diperbaiki sebelum hari peluncuran', score: 4 },
      { key: 'B', text: 'Mendiskusikan temuan tersebut dengan sesama staf penguji untuk memastikan apakah masyarakat menyadari celah itu', score: 3 },
      { key: 'C', text: 'Mendokumentasikan celah data itu, mengeskalasi perbaikan otorisasi, dan menyarankan tunda rilis jika belum terverifikasi', score: 5 },
      { key: 'D', text: 'Tetap melanjutkan acara peluncuran resmi sesuai jadwal kepala daerah lalu menambal celah aplikasi pada pembaruan berikut', score: 2 },
      { key: 'E', text: 'Mengunggah temuan celah keamanan tersebut ke forum teknologi publik agar vendor pengembang terdorong bertindak cepat', score: 1 },
    ],
  },
  {
    orderNumber: 89,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Instansi Anda berencana memanfaatkan kecerdasan buatan generatif (*generative AI*) untuk membantu pegawai menyusun ringkasan draf naskah dinas. Sebagai koordinator transformasi digital unit kerja, langkah pengendalian TIK yang paling tepat Anda usulkan agar penggunaannya aman dan akurat adalah...',
    explanation:
      'Aspek TIK: Opsi A (5) menyeimbangkan inovasi dan tata kelola risiko dengan menyusun pedoman larangan unggah data sensitif serta mewajibkan verifikasi manusia; D (4) mengingatkan pegawai memeriksa ulang hasil AI; B (3) membatasi akses hanya untuk pimpinan; E (2) melarang total penggunaan AI; C (1) mendorong unggah dokumen internal ke layanan gratis.',
    options: [
      { key: 'A', text: 'Menyusun pedoman larangan unggah data rahasia ke AI publik serta mewajibkan verifikasi akurasi sebelum naskah disahkan', score: 5 },
      { key: 'B', text: 'Membatasi penggunaan perangkat kecerdasan buatan hanya pada komputer pimpinan unit dan staf khusus hubungan masyarakat', score: 3 },
      { key: 'C', text: 'Mendorong seluruh pegawai mengunggah langsung dokumen rapat internal ke aplikasi AI gratis agar ringkasan cepat selesai', score: 1 },
      { key: 'D', text: 'Mengingatkan rekan kerja agar selalu memeriksa ulang tulisan hasil AI supaya tidak terdapat kesalahan fakta atau ketik', score: 4 },
      { key: 'E', text: 'Melarang seluruh pegawai memakai kecerdasan buatan dalam penyusunan dokumen dinas demi menjaga kerahasiaan', score: 2 },
    ],
  },
  {
    orderNumber: 90,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda mengamati bahwa tim kerja Anda masih sering bertukar puluhan versi file dokumen perencanaan melalui aplikasi pesan singkat dengan nama file seperti "Laporan_Final_Revisi3_FixBanget.docx", sehingga sering terjadi kesalahan memakai draf lama. Solusi berbasis TIK yang Anda terapkan adalah...',
    explanation:
      'Aspek TIK: Opsi D (5) membangun *single source of truth* melalui ruang kerja *cloud* resmi instansi dengan riwayat versi, hak akses, dan konvensi penamaan baku; B (4) membuat folder bersama dengan format penamaan tanggal; C (3) menunjuk satu staf penggabung revisi manual; A (2) membatasi pengiriman via surel; E (1) mempertahankan pola lama.',
    options: [
      { key: 'A', text: 'Meminta seluruh anggota tim mengirimkan file revisi hanya melalui surel resmi agar riwayat lampirannya mudah dicari', score: 2 },
      { key: 'B', text: 'Membuat folder penyimpanan bersama dan menyepakati format penamaan berkas yang mencantumkan tanggal serta nomor versi', score: 4 },
      { key: 'C', text: 'Menunjuk satu orang koordinator dokumen yang bertugas menggabungkan seluruh revisi rekan tim secara manual setiap sore', score: 3 },
      { key: 'D', text: 'Menginisiasi ruang dokumen cloud resmi instansi dengan riwayat versi, hak akses, dan penamaan baku', score: 5 },
      { key: 'E', text: 'Tetap menggunakan cara pengiriman melalui aplikasi pesan singkat karena paling cepat dibuka dari ponsel masing-masing', score: 1 },
    ],
  },
  {
    orderNumber: 91,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Dalam sebuah grup percakapan resmi kantor, seorang rekan menyebarkan informasi mendadak mengenai perubahan kebijakan tunjangan kinerja dari sebuah situs web berita yang alamat domainnya tampak mencurigakan dan belum ada pengumuman resmi di portal kepegawaian. Tindakan Anda adalah...',
    explanation:
      'Aspek TIK: Opsi B (5) memverifikasi ke portal resmi pemerintah lalu menyampaikan klarifikasi santun beserta rujukan sumber resmi agar rekan terhindar dari hoaks atau tautan berbahaya; E (4) mengecek portal kepegawaian dan mengabarkan belum ada pengumuman resmi; A (3) memilih diam; D (2) ikut bertanya tanpa cek; C (1) meneruskan ke grup lain.',
    options: [
      { key: 'A', text: 'Tidak membuka tautan tersebut dan memilih diam di grup percakapan agar tidak memicu perdebatan dengan pengirim pesan', score: 3 },
      { key: 'B', text: 'Mengecek portal resmi kepegawaian lalu menyampaikan klarifikasi santun di grup beserta rujukan sumber yang tepercaya', score: 5 },
      { key: 'C', text: 'Meneruskan tautan berita tersebut ke grup bagian keuangan agar segera diperiksa kebenarannya oleh rekan yang berwenang', score: 1 },
      { key: 'D', text: 'Ikut berkomentar di grup menanyakan kapan kebijakan baru tersebut mulai berlaku tanpa mengecek keaslian sumber beritanya', score: 2 },
      { key: 'E', text: 'Mengecek situs web kepegawaian dan mengabarkan di grup bahwa belum ada pengumuman resmi mengenai perubahan tunjangan', score: 4 },
    ],
  },
  {
    orderNumber: 92,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat Anda harus menyajikan laporan kinerja tahunan di hadapan pimpinan dan pemangku kepentingan, Anda diberikan data mentah berisi ribuan baris tabel transaksi layanan. Agar pemaparan Anda efektif, komunikatif, dan membantu pengambilan keputusan strategis, pemanfaatan TIK yang Anda lakukan adalah...',
    explanation:
      'Aspek TIK: Opsi E (5) mengolah serta memvalidasi data mentah menjadi visualisasi dasbor yang jernih (tren, capaian, kendala) disertai rekomendasi keputusan berbasis data; C (4) membuat tabel pivot dan grafik batang utama; A (3) meringkas total dalam paragraf; D (2) menempel tangkapan layar tabel mentah; B (1) membacakan tabel cetak.',
    options: [
      { key: 'A', text: 'Menghitung total keseluruhan saja lalu menuliskannya dalam bentuk poin-poin paragraf pada salindia presentasi resmi', score: 3 },
      { key: 'B', text: 'Mencetak seluruh halaman tabel Excel lalu membacakannya satu per satu sesuai urutan bulan di hadapan peserta rapat', score: 1 },
      { key: 'C', text: 'Meringkas data menggunakan tabel pivot di spreadsheet dan menampilkan beberapa grafik batang utama di salindia paparan', score: 4 },
      { key: 'D', text: 'Menampilkan tangkapan layar langsung dari lembar kerja Excel mentah ke dalam salindia agar data tampak tetap otentik', score: 2 },
      { key: 'E', text: 'Memvalidasi data menjadi visualisasi grafik yang menyoroti tren serta kendala dan menyajikannya bersama rekomendasi', score: 5 },
    ],
  },
  {
    orderNumber: 93,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Akun media sosial pribadi seorang rekan kerja Anda yang cukup dikenal publik memuat keluhan emosional mengenai kebijakan internal kantor dan menyebut nama pejabat di instansi Anda secara terbuka. Sebagai teman dekatnya sekaligus sesama ASN, tindakan Anda adalah...',
    explanation:
      'Aspek TIK: Opsi C (5) menjaga etika digital ASN secara empatik dengan mendengarkan keluhannya secara pribadi, menyarankan penghapusan unggahan, dan mengarahkan ke saluran internal resmi; A (4) mengirim pesan pribadi agar unggahan dihapus; D (3) membahas jejak digital secara umum; E (2) membiarkan atas dasar kebebasan pribadi; B (1) memberi dukungan pada unggahan tersebut.',
    options: [
      { key: 'A', text: 'Segera mengirim pesan pribadi kepadanya agar menghapus unggahan itu sebelum menyebar luas dan memicu sanksi', score: 4 },
      { key: 'B', text: 'Memberikan tanda suka dan komentar simpati pada unggahan tersebut sebagai bentuk dukungan moral kepada rekan dekat Anda', score: 1 },
      { key: 'C', text: 'Menghubungi empatik agar menghapus unggahan demi etika ASN lalu membantunya lewat saluran internal resmi', score: 5 },
      { key: 'D', text: 'Membahas bahaya jejak digital di grup percakapan umum tanpa menyinggung langsung unggahan pribadi teman Anda tersebut', score: 3 },
      { key: 'E', text: 'Membiarkannya saja karena setiap warga negara memiliki kebebasan berpendapat pada akun media sosial pribadinya sendiri', score: 2 },
    ],
  },
  {
    orderNumber: 94,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Anda diminta mengelola ruang penyimpanan komputer kantor yang hampir penuh oleh ribuan berkas foto dokumentasi kegiatan bertahun-tahun dan arsip surat yang berantakan. Langkah penataan arsip digital yang paling efektif dan aman Anda lakukan adalah...',
    explanation:
      'Aspek TIK: Opsi A (5) menerapkan tata kelola arsip digital aman dengan mengklasifikasikan folder, membersihkan duplikat terverifikasi, mencadangkan arsip inaktif ke media resmi sebelum menghapus salinan lokal, serta mencatat indeksnya; D (4) menyalin ke hard disk eksternal lalu menghapus dari komputer; C (3) menghapus file terbesar; E (2) meminta komputer baru; B (1) menghapus folder lama sekaligus.',
    options: [
      { key: 'A', text: 'Mengklasifikasikan arsip, menghapus duplikat terverifikasi, memindahkan ke cadangan resmi, dan mencatat indeks', score: 5 },
      { key: 'B', text: 'Menghapus seluruh folder kegiatan lebih dari dua tahun lalu sekaligus agar kapasitas penyimpanan komputer segera kosong', score: 1 },
      { key: 'C', text: 'Mencari dan menghapus berkas video atau foto yang ukurannya paling besar agar pekerjaan hari ini dapat segera disimpan', score: 3 },
      { key: 'D', text: 'Menyalin semua folder kegiatan lama ke sebuah cakram keras eksternal lalu menghapus salinannya dari komputer kerja Anda', score: 4 },
      { key: 'E', text: 'Mengajukan pengadaan unit komputer dengan kapasitas penyimpanan lebih besar tanpa merapikan berkas arsip yang sudah ada', score: 2 },
    ],
  },
  {
    orderNumber: 95,
    category: 'TKP',
    subTopic: 'Teknologi Informasi & Komunikasi',
    text: 'Saat instansi melaksanakan sosialisasi program baru secara hibrida (tatap muka dan daring via Zoom), koneksi audio di ruang rapat utama tiba-tiba terputus bagi puluhan peserta daring tepat ketika narasumber utama baru memulai paparan. Sebagai operator TIK acara, tindakan cepat Anda adalah...',
    explanation:
      'Aspek TIK: Opsi B (5) bertindak tenang dan terkoordinasi dengan menginformasikan kendala via kolom obrolan, beralih ke perangkat/jaringan cadangan, memberi sinyal ke moderator, dan memastikan audio serta rekaman kembali normal; E (4) mengganti mikrofon ke laptop cadangan; C (3) memotong langsung pembicaraan narasumber; A (2) membiarkan peserta daring membaca slide; D (1) mengakhiri rapat daring.',
    options: [
      { key: 'A', text: 'Membiarkan acara terus berjalan bagi peserta luring sementara peserta daring menyimak lewat tampilan salindia saja', score: 2 },
      { key: 'B', text: 'Mengabari peserta daring lewat obrolan, beralih ke audio cadangan, dan memberi sinyal tenang ke moderator', score: 5 },
      { key: 'C', text: 'Memotong langsung pembicaraan narasumber dengan suara lantang dan meminta acara dihentikan sampai jaringan utama pulih', score: 3 },
      { key: 'D', text: 'Mengakhiri ruang rapat daring lebih awal dan berjanji mengirimkan salinan bahan presentasi PDF setelah acara selesai', score: 1 },
      { key: 'E', text: 'Cepat-cepat mengganti sumber mikrofon pada pengaturan aplikasi ke mikrofon laptop cadangan yang telah terhubung ke ruang', score: 4 },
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
      'Aspek Profesionalisme: Opsi D (5) menunjukkan ketangguhan dan sikap non-defensif dengan meminta klarifikasi prioritas pimpinan lalu menyusun rencana kerja padat untuk menuntaskan perombakan berkualitas tepat waktu; B (4) menerima koreksi dan langsung bekerja ekstra; A (3) meminta perpanjangan waktu seminggu; E (2) hanya mengubah judul dan ringkasan; C (1) mempertahankan kajian awal.',
    options: [
      { key: 'A', text: 'Menyampaikan bahwa tenggat tiga hari kurang realistis dan meminta perpanjangan batas waktu minimal satu minggu ke depan', score: 3 },
      { key: 'B', text: 'Menerima koreksi pimpinan dengan terbuka dan langsung bekerja ekstra merombak kajian agar selesai dalam tiga hari kerja', score: 4 },
      { key: 'C', text: 'Tetap mempertahankan kajian awal karena seluruh datanya valid dan telah disusun sesuai kerangka acuan yang Anda pahami', score: 1 },
      { key: 'D', text: 'Menerima masukan tanpa defensif, meminta klarifikasi prioritas pimpinan, lalu menuntaskan perombakan tepat waktu', score: 5 },
      { key: 'E', text: 'Mengubah judul dan ringkasan eksekutifnya saja supaya tampak selaras arahan tanpa merombak substansi analisis di dalam', score: 2 },
    ],
  },
  {
    orderNumber: 97,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Ketika rekan kerja Anda yang bertugas di bagian verifikasi mengajukan cuti tahunan selama satu minggu, atasan melimpahkan sebagian tugas verifikasi hariannya kepada Anda di luar tugas rutin Anda sendiri. Pada hari kedua, Anda merasa kewalahan karena tumpukan berkas meningkat dua kali lipat. Tindakan profesional Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi A (5) mengelola beban kerja secara objektif dengan memetakan urgensi, menjaga ketelitian verifikasi berkas prioritas, dan berdiskusi dengan atasan soal penjadwalan ulang tugas non-mendesak atau dukungan tim; C (4) menambah jam kerja pribadi; D (3) mendahulukan berkas ringan; E (2) mempercepat dengan melewati detail; B (1) mengembalikan seluruh berkas limpahan.',
    options: [
      { key: 'A', text: 'Memetakan urgensi berkas, menjaga ketelitian verifikasi, lalu berdiskusi soal penjadwalan dengan atasan', score: 5 },
      { key: 'B', text: 'Mengembalikan berkas limpahan tersebut ke meja atasan karena beban pekerjaan rutin harian Anda sendiri sudah cukup penuh', score: 1 },
      { key: 'C', text: 'Berusaha menyelesaikan seluruh tugas rutin dan limpahan dengan menambah jam kerja pribadi hingga seluruh map tertangani', score: 4 },
      { key: 'D', text: 'Memilih menyelesaikan berkas yang paling ringan terlebih dahulu supaya jumlah tumpukan map di meja cepat berkurang', score: 3 },
      { key: 'E', text: 'Mempercepat proses verifikasi dengan menyederhanakan beberapa tahap pengecekan detail yang selama ini jarang bermasalah', score: 2 },
    ],
  },
  {
    orderNumber: 98,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda mengetahui bahwa seorang rekan satu tim melakukan kesalahan input angka pada draf laporan resmi yang besok pagi akan dipaparkan oleh kepala dinas di hadapan DPRD. Rekan tersebut saat ini sudah pulang ke rumah dan ponselnya tidak dapat dihubungi. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi C (5) menjaga kredibilitas institusi secara akuntabel dengan memverifikasi data sumber resmi, menyiapkan draf koreksi bagi atasan sebelum paparan, dan mengabari rekan secara konstruktif; E (4) menginformasikan temuan kesalahan kepada atasan langsung; B (3) mengirim pesan grup untuk besok pagi; A (2) memperbaiki diam-diam di folder bersama; D (1) membiarkan karena bukan bagian Anda.',
    options: [
      { key: 'A', text: 'Mencoba memperbaiki berkas draf di folder bersama saja tanpa memberi tahu atasan langsung maupun rekan yang bersangkutan', score: 2 },
      { key: 'B', text: 'Mengirimkan pesan di grup kerja agar rekan tersebut segera memeriksa dan merevisi kesalahannya besok sebelum rapat mulai', score: 3 },
      { key: 'C', text: 'Memverifikasi data sumber resmi, menyiapkan koreksi bagi atasan sebelum paparan, lalu mengabari rekan secara konstruktif', score: 5 },
      { key: 'D', text: 'Membiarkannya berjalan apa adanya karena bagian tersebut menjadi tanggung jawab penuh rekan Anda dan bukan porsi Anda', score: 1 },
      { key: 'E', text: 'Segera menghubungi atasan langsung Anda malam itu juga untuk menginformasikan adanya kekeliruan angka pada bahan paparan', score: 4 },
    ],
  },
  {
    orderNumber: 99,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Dalam situasi anggaran instansi sedang mengalami efisiensi ketat sehingga perjalanan dinas dikurangi drastis, Anda tetap dituntut mencapai target pembinaan terhadap 15 unit pelaksana daerah di luar kota pada semester ini. Langkah profesional Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi B (5) berorientasi hasil secara adaptif dengan merancang skema pembinaan hibrida (daring dan modul digital untuk semua unit, kunjungan fisik hanya untuk unit paling kritis); D (4) mengalihkan seluruh jadwal menjadi konferensi video; A (3) mengajukan penurunan target; C (2) membebankan biaya ke daerah; E (1) menunda program ke tahun depan.',
    options: [
      { key: 'A', text: 'Mengajukan revisi penurunan target jumlah unit binaan kepada pimpinan agar sebanding dengan pengurangan anggaran dinas', score: 3 },
      { key: 'B', text: 'Merancang pembinaan hibrida lewat bimbingan daring serta memfokuskan kunjungan fisik hanya bagi unit berkendala kritis', score: 5 },
      { key: 'C', text: 'Mengundang ke-15 unit pelaksana daerah tersebut hadir ke kantor pusat dengan menggunakan biaya operasional masing-masing', score: 2 },
      { key: 'D', text: 'Mengalihkan seluruh jadwal pembinaan luar kota menjadi pertemuan konferensi video agar target 15 unit tetap terpenuhi', score: 4 },
      { key: 'E', text: 'Menunda pelaksanaan program pembinaan semester ini hingga tersedia anggaran perjalanan dinas tambahan pada tahun depan', score: 1 },
    ],
  },
  {
    orderNumber: 100,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda mendapat tawaran pekerjaan sampingan berbayar sebagai konsultan teknis swasta yang dikerjakan pada malam hari dan akhir pekan. Namun, bidang usaha perusahaan klien tersebut kebetulan merupakan sektor yang sedang diawasi dan diberi izin operasional oleh unit kerja Anda di instansi pemerintah. Sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi E (5) menjunjung integritas dan pencegahan benturan kepentingan dengan menolak tawaran secara tegas namun santun karena sektor klien diawasi unit kerja; B (4) menolak agar fokus kerja utama tidak terganggu; A (3) berkonsultasi kepada atasan; D (2) menerima memakai nama pihak lain; C (1) menerima karena di luar jam dinas.',
    options: [
      { key: 'A', text: 'Berkonsultasi terlebih dahulu kepada atasan langsung mengenai diperbolehkan atau tidaknya pekerjaan sampingan tersebut', score: 3 },
      { key: 'B', text: 'Menolak tawaran tersebut secara sopan agar fokus kerja utama tidak terganggu oleh kesibukan tambahan pada malam hari', score: 4 },
      { key: 'C', text: 'Menerima tawaran konsultan tersebut karena pekerjaannya dilakukan di luar jam dinas tanpa memakai fasilitas kantor', score: 1 },
      { key: 'D', text: 'Menerima pekerjaan sampingan tersebut secara terbatas dengan mencantumkan nama anggota keluarga pada kontrak kerja sama', score: 2 },
      { key: 'E', text: 'Menolak tawaran secara santun karena sektor klien diawasi unit kerja sehingga memicu benturan kepentingan', score: 5 },
    ],
  },
  {
    orderNumber: 101,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Setelah mengikuti diklat teknis berbiaya negara selama lima hari di luar kota, pimpinan tidak meminta laporan tertulis khusus kepada Anda. Bagaimana Anda menyikapi ilmu dan keterampilan yang baru diperoleh dari diklat tersebut?',
    explanation:
      'Aspek Profesionalisme: Opsi D (5) mewujudkan akuntabilitas pengembangan kompetensi dengan menyusun ringkasan aplikatif, mengadakan sesi berbagi ilmu bagi tim, dan menerapkannya pada proses kerja; B (4) menerapkan pada tugas pribadi dan meminjamkan modul; C (3) menyimpan sebagai arsip portofolio; A (2) menyelesaikan kuitansi perjalanan dinas saja; E (1) kembali bekerja sesuai rutinitas lama.',
    options: [
      { key: 'A', text: 'Menyelesaikan pertanggungjawaban administrasi kuitansi perjalanan dinas tepat waktu sesuai ketentuan bendahara kantor', score: 2 },
      { key: 'B', text: 'Menerapkan pengetahuan baru tersebut pada pekerjaan sehari-hari serta meminjamkan modul kepada rekan tim yang tertarik', score: 4 },
      { key: 'C', text: 'Menyimpan seluruh materi dan sertifikat diklat teknis tersebut dengan rapi sebagai portofolio pengembangan karier', score: 3 },
      { key: 'D', text: 'Menyusun ringkasan aplikatif meski tak diminta, berbagi ilmu dengan tim, dan menerapkannya untuk memperbaiki mutu kerja', score: 5 },
      { key: 'E', text: 'Kembali bekerja mengikuti pola rutinitas lama karena pimpinan tidak memberikan instruksi tindak lanjut secara khusus', score: 1 },
    ],
  },
  {
    orderNumber: 102,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Pada akhir tahun anggaran, atasan meminta tim Anda segera membelanjakan sisa anggaran alat tulis kantor dalam jumlah besar sebelum tanggal tutup buku agar serapan anggaran unit terlihat mencapai 100%, meskipun stok gudang saat ini masih mencukupi untuk enam bulan ke depan. Sikap Anda sebagai staf perencanaan dan pengadaan adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi A (5) menjaga prinsip efisiensi dan akuntabilitas anggaran dengan menyampaikan data stok gudang serta menyarankan belanja sesuai kebutuhan riil atau realokasi sah; D (4) mengingatkan atasan soal risiko catatan auditor; B (3) mengusulkan pengadaan separuh saja; E (2) melaksanakan pembelian dengan kuitansi lengkap; C (1) langsung memborong seluruh sisa anggaran.',
    options: [
      { key: 'A', text: 'Menyampaikan data stok gudang bahwa belanja berlebih berisiko pemborosan dan menyarankan realokasi sah', score: 5 },
      { key: 'B', text: 'Mengusulkan pengadaan sebagian kecil saja sebagai stok cadangan agar tidak terlalu mencolok saat pemeriksaan gudang', score: 3 },
      { key: 'C', text: 'Segera memproses pembelian seluruh sisa anggaran sesuai perintah atasan demi mencapai target serapan seratus persen unit', score: 1 },
      { key: 'D', text: 'Mengingatkan atasan bahwa stok barang di gudang masih cukup setengah tahun sehingga berpotensi menjadi catatan auditor', score: 4 },
      { key: 'E', text: 'Melaksanakan pembelian sesuai arahan atasan sambil memastikan seluruh dokumen kuitansi dan faktur pajak tercetak lengkap', score: 2 },
    ],
  },
  {
    orderNumber: 103,
    category: 'TKP',
    subTopic: 'Profesionalisme',
    text: 'Anda mengalami kekeliruan teknis saat mengarsipkan berkas kontrak kerja sama penting sehingga baru ditemukan dua hari setelah batas waktu pelaporan yang ditetapkan pimpinan. Ketika pimpinan menanyakan perkembangan berkas tersebut dalam rapat mingguan, sikap Anda adalah...',
    explanation:
      'Aspek Profesionalisme: Opsi C (5) menunjukkan *ownership* penuh dengan mengakui kekeliruan secara jujur, memaparkan langkah pemulihan cepat hari itu juga, dan membenahi sistem penandaan tenggat arsip; E (4) mengakui keterlambatan, meminta maaf, dan berjanji menuntaskan sore itu; B (3) menjelaskan penataan ulang rak arsip; A (2) memberi jawaban mengambang di rapat; D (1) menyalahkan bagian lain.',
    options: [
      { key: 'A', text: 'Memberikan jawaban singkat di forum rapat lalu baru menyampaikan kendala sebenarnya secara pribadi seusai rapat selesai', score: 2 },
      { key: 'B', text: 'Menjelaskan bahwa keterlambatan terjadi bersamaan dengan proses penataan ulang rak arsip oleh tim umum pekan lalu', score: 3 },
      { key: 'C', text: 'Mengakui kekeliruan jujur, memaparkan langkah pemulihan hari ini, dan membenahi sistem pelacakan arsip', score: 5 },
      { key: 'D', text: 'Menyampaikan bahwa berkas sebenarnya telah disiapkan namun sempat tertahan pada meja bagian administrasi lain', score: 1 },
      { key: 'E', text: 'Mengakui berkas terlambat dilaporkan, memohon maaf di rapat, dan berkomitmen menuntaskannya sebelum pulang', score: 4 },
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
      'Aspek Anti Radikalisme: Opsi B (5) mengambil langkah preventif yang sah dan damai dengan menjaga ruang dialog warga sekaligus melaporkan indikasi penolakan sistem negara secara objektif kepada Ketua RT serta aparat kewilayahan; D (4) melapor ke Ketua RT dan aparat keamanan lingkungan; A (3) menjaga jarak sambil tetap aktif di RT; E (2) mendatangi langsung sendirian; C (1) menilai itu murni hak berkumpul.',
    options: [
      { key: 'A', text: 'Tetap aktif mengikuti kegiatan RT seperti biasa dan memilih tidak mencampuri pertemuan tertutup kelompok warga tersebut', score: 3 },
      { key: 'B', text: 'Menjaga ruang dialog warga tanpa aksi sepihak serta melaporkan indikasi penolakan sistem negara ke RT dan aparat terkait', score: 5 },
      { key: 'C', text: 'Memandang kegiatan tersebut sebagai hak berkumpul warga selama tidak menimbulkan keributan fisik di malam hari', score: 1 },
      { key: 'D', text: 'Melaporkan kecurigaan terhadap aktivitas pertemuan tertutup tersebut kepada Ketua RT dan aparat keamanan setempat', score: 4 },
      { key: 'E', text: 'Mendatangi langsung rumah tokoh tersebut sendirian untuk meminta pertemuan malam dihentikan demi ketenangan lingkungan', score: 2 },
    ],
  },
  {
    orderNumber: 105,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Ketika mengikuti pelatihan jarak jauh, salah satu peserta dari instansi lain mengirimkan pesan pribadi berisi ajakan bergabung ke sebuah kanal informasi "kebenaran alternatif" yang menurut deskripsinya membongkar kebohongan konstitusi dan menyerukan perlawanan terhadap aparatur negara. Sikap Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi D (5) menolak ajakan secara tegas, mengingatkan komitmen sumpah ASN pada Pancasila dan konstitusi, serta melaporkan temuan propaganda anti-negara beserta bukti ke pengawas/kanal resmi; A (4) menolak dan melapor ke panitia pelatihan; C (3) menolak halus dan menghapus pesan; B (2) bergabung sebentar karena penasaran; E (1) meneruskan tautan ke rekan lain.',
    options: [
      { key: 'A', text: 'Menolak ajakan tersebut secara tegas lalu langsung melaporkannya kepada panitia penyelenggara pelatihan', score: 4 },
      { key: 'B', text: 'Menerima undangan kanal tersebut sebentar sekadar untuk mengetahui argumen apa yang sedang disebarkan oleh kelompok itu', score: 2 },
      { key: 'C', text: 'Menolak ajakan tersebut secara sopan dengan alasan kesibukan kerja lalu menghapus riwayat pesan pribadi dari pengirim', score: 3 },
      { key: 'D', text: 'Menolak tegas, mengingatkan sumpah setia ASN pada konstitusi, dan melaporkan bukti penyebaran paham itu ke kanal resmi', score: 5 },
      { key: 'E', text: 'Membagikan tautan kanal tersebut kepada beberapa rekan sekantor guna mendiskusikan kebenaran tudingan yang disampaikan', score: 1 },
    ],
  },
  {
    orderNumber: 106,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Anda mengetahui bahwa keponakan Anda yang masih duduk di bangku SMA menjadi sangat pendiam, sering menyalahkan orang tua dan guru sebagai "bagian dari sistem yang rusak", dan mulai menghimpun donasi daring yang tidak jelas peruntukannya melalui grup gim dan media sosial anonim. Sikap Anda sebagai anggota keluarga sekaligus ASN adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi A (5) memadukan pendekatan dialog penuh kasih tanpa menghakimi, pemeriksaan kanal donasi bersama orang tua, penguatan literasi kritis, dan konsultasi pendampingan resmi bila terpapar jaringan radikal; C (4) memberi tahu orang tua untuk memantau gawai dan berdialog; E (3) menyarankan penyitaan ponsel mendadak; B (2) memberi nasihat singkat lewat pesan teks; D (1) menganggap fase remaja biasa.',
    options: [
      { key: 'A', text: 'Mengajak dialog penuh kasih, menelusuri kanal donasi bersama orang tua, dan berkonsultasi ke layanan pendampingan resmi', score: 5 },
      { key: 'B', text: 'Mengirimkan pesan nasihat singkat kepadanya agar lebih berhati-hati menggunakan media sosial dan fokus belajar saja', score: 2 },
      { key: 'C', text: 'Segera memberi tahu kedua orang tuanya untuk memantau penggunaan gawai anak tersebut serta mengajaknya berbicara terbuka', score: 4 },
      { key: 'D', text: 'Menganggap perubahan perilakunya hanya fase pencarian jati diri usia remaja yang perlahan akan membaik saat masa kuliah', score: 1 },
      { key: 'E', text: 'Menyarankan orang tuanya langsung menyita ponsel dan membatasi akses internet di rumah tanpa perlu berdebat dengan anak', score: 3 },
    ],
  },
  {
    orderNumber: 107,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Dalam rapat penyusunan modul pelatihan kader desa, salah satu anggota tim mengusulkan agar materi toleransi keberagaman dan penguatan empat pilar kebangsaan dihapus saja dengan alasan "terlalu politis dan tidak berkaitan langsung dengan keterampilan ekonomi warga desa". Sebagai sesama penyusun modul, sikap Anda adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi E (5) mempertahankan materi kebangsaan secara argumentatif dengan menjelaskan bahwa kerukunan sosial adalah prasyarat pembangunan ekonomi desa sekaligus mengemasnya secara aplikatif; B (4) menolak penghapusan merujuk kewajiban kurikulum; C (3) meringkas menjadi pengantar; A (2) menyerahkan sepenuhnya ke pimpinan; D (1) menyetujui agar modul lebih ramping.',
    options: [
      { key: 'A', text: 'Menyerahkan keputusan kepada pimpinan proyek tanpa menyampaikan pandangan mengenai pentingnya materi kebangsaan', score: 2 },
      { key: 'B', text: 'Menolak usulan penghapusan tersebut dengan menegaskan bahwa penguatan empat pilar merupakan amanat kurikulum pembinaan', score: 4 },
      { key: 'C', text: 'Mengusulkan kompromi agar materi toleransi dan kebangsaan tetap ada tetapi diringkas menjadi paragraf pengantar modul', score: 3 },
      { key: 'D', text: 'Menyetujui penghapusan materi tersebut agar modul pelatihan lebih ringkas dan berfokus penuh pada keterampilan ekonomi', score: 1 },
      { key: 'E', text: 'Menolak penghapusan secara argumentatif karena kerukunan menopang ekonomi desa dan menawarkan pengemasan lebih aplikatif', score: 5 },
    ],
  },
  {
    orderNumber: 108,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Seorang rekan kerja yang baru pulang dari suatu acara diskusi di luar kantor menceritakan bahwa menurut pembicara acara itu, "tidak masalah seorang ASN tidak setia pada Pancasila selama ia tetap rajin bekerja dan tidak mencuri uang negara." Komentar Anda atas pandangan tersebut adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi C (5) meluruskan kekeliruan secara santun dan tegas bahwa kesetiaan pada Pancasila serta kejujuran kerja adalah satu kesatuan yang menjamin keadilan pelayanan bagi seluruh warga; A (4) mengingatkan sumpah ASN pada Pancasila dan NKRI; D (3) menyarankan agar tidak dibahas di kantor; B (2) tersenyum singkat; E (1) menyetujui bahwa kinerja teknis lebih utama.',
    options: [
      { key: 'A', text: 'Mengingatkannya bahwa setiap ASN telah mengucapkan sumpah untuk setia dan taat sepenuhnya kepada Pancasila dan UUD 1945', score: 4 },
      { key: 'B', text: 'Tersenyum menanggapinya secara singkat lalu segera kembali ke meja kerja agar tidak memicu perdebatan ideologis di ruang', score: 2 },
      { key: 'C', text: 'Meluruskan santun bahwa kesetiaan Pancasila dan kerja jujur menyatu demi layanan adil bagi semua warga', score: 5 },
      { key: 'D', text: 'Menyarankan agar rekan tersebut tidak menceritakan pandangan semacam itu kepada pegawai lain di lingkungan ruang kerja', score: 3 },
      { key: 'E', text: 'Menyetujui pendapat pembicara tersebut karena ukuran utama keberhasilan birokrasi adalah bebas korupsi dan target tuntas', score: 1 },
    ],
  },
  {
    orderNumber: 109,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Anda mendapati buku bacaan dan selebaran yang berisi ajaran kebencian serta ajakan menolak hukum negara terselip di rak buku ruang baca umum kantor pelayanan tempat Anda bertugas. Langkah pertama dan menyeluruh yang Anda ambil adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi A (5) sigap mengamankan materi dari ruang publik sambil menjaga bukti, mengecek rekaman pengawas bersama keamanan, melapor resmi ke pimpinan serta aparat, dan memperketat kurasi rak baca; B (4) mengamankan lalu menyerahkan ke pimpinan dan keamanan; D (3) membuang ke tempat sampah; E (2) menyimpan di laci pribadi; C (1) membiarkan di rak.',
    options: [
      { key: 'A', text: 'Mengamankan materi sebagai bukti, mengecek CCTV bersama keamanan, melapor resmi ke pimpinan, dan memperketat kurasi rak', score: 5 },
      { key: 'B', text: 'Mengambil buku dan selebaran tersebut dari rak lalu segera menyerahkannya kepada pimpinan dan petugas keamanan kantor', score: 4 },
      { key: 'C', text: 'Membiarkannya tetap berada di rak ruang baca umum sebagai bagian dari keterbukaan beragam bacaan bagi warga pengunjung', score: 1 },
      { key: 'D', text: 'Langsung merobek dan membuang selebaran tersebut ke tempat sampah sebelum sempat dibaca oleh para pengunjung', score: 3 },
      { key: 'E', text: 'Menyimpannya sementara di laci meja kerja Anda untuk dibaca secara menyeluruh di waktu senggang sebelum mengambil sikap', score: 2 },
    ],
  },
  {
    orderNumber: 110,
    category: 'TKP',
    subTopic: 'Anti Radikalisme',
    text: 'Di tengah memanasnya isu konflik sosial di media sosial menjelang pemilu daerah, muncul narasi provokatif yang mengaitkan kebijakan pemerintah daerah dengan sentimen suku dan agama tertentu untuk memicu aksi boikot layanan publik. Peran Anda sebagai ASN di ruang sosial maupun digital adalah...',
    explanation:
      'Aspek Anti Radikalisme: Opsi D (5) menjaga netralitas dan ketenangan, memutus rantai provokasi SARA, membagikan informasi layanan publik yang faktual, dan mengajak penyaluran aspirasi secara damai; B (4) menjaga netralitas dan mengingatkan lingkungan terdekat; A (3) menonaktifkan media sosial sementara; C (2) berdebat tajam di kolom komentar; E (1) membagikan ulang unggahan provokatif.',
    options: [
      { key: 'A', text: 'Memilih menonaktifkan sementara aplikasi media sosial pribadi sampai seluruh tahapan pemilu daerah selesai berlangsung', score: 3 },
      { key: 'B', text: 'Menjaga netralitas dengan tidak ikut memanaskan perdebatan dan mengingatkan lingkungan terdekat waspada provokasi SARA', score: 4 },
      { key: 'C', text: 'Ikut berdebat keras dengan akun provokatif di kolom komentar menggunakan argumen tajam demi membela pemerintah daerah', score: 2 },
      { key: 'D', text: 'Menjaga netralitas, memutus provokasi SARA, membagikan info layanan faktual, dan mengajak aspirasi damai', score: 5 },
      { key: 'E', text: 'Membagikan ulang unggahan provokatif tersebut dengan komentar tegas agar masyarakat menyadari adanya upaya sabotase isu', score: 1 },
    ],
  },
];
