import { SeedQuestion } from './data-skd2-twk';
import { SeedQuestion2026 } from './data-skd2026-p1-twk';
import {
  ExtendedFiguralPackKey,
  ExtendedFiguralQuestionSpec,
} from './figural-svg-extended';

const KECUKUPAN_DATA_OPTIONS = {
  A: 'Pernyataan (1) SAJA cukup menjawab, namun pernyataan (2) SAJA tidak cukup',
  B: 'Pernyataan (2) SAJA cukup menjawab, namun pernyataan (1) SAJA tidak cukup',
  C: 'DUA pernyataan BERSAMA-SAMA cukup, namun satu pernyataan saja tidak cukup',
  D: 'Pernyataan (1) SAJA cukup menjawab, dan pernyataan (2) SAJA juga cukup',
  E: 'Pernyataan (1) dan pernyataan (2) bersama-sama tetap belum cukup menjawab',
} as const;

function kdOptions(correctKey: 'A' | 'B' | 'C' | 'D' | 'E') {
  return (['A', 'B', 'C', 'D', 'E'] as const).map((key) => ({
    key,
    text: KECUKUPAN_DATA_OPTIONS[key],
    score: key === correctKey ? 5 : 0,
  }));
}

type ClassicPackKey = Exclude<ExtendedFiguralPackKey, 'tiu60'>;

const PENALARAN_INDUKTIF_BY_PACK: Record<ClassicPackKey, Omit<SeedQuestion2026, 'orderNumber'>[]> = {
  skd1: [
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Dalam empat semester berturut-turut di sebuah balai diklat, kelas yang menyertakan sesi simulasi kasus nyata mencatat tingkat kelulusan uji kompetensi sebesar 91%, sedangkan kelas berbasis ceramah satu arah hanya 68%. Pada angkatan berikutnya, metode simulasi kasus nyata diterapkan di seluruh kelas. Simpulan induktif paling kuat adalah...',
      explanation: 'Kunci Jawaban: B. Data empat semester menunjukkan korelasi kuat antara penerapan simulasi kasus nyata dan tingkat kelulusan lebih tinggi. Generalisasi induktif yang tepat menyatakan peluang kenaikan signifikan tanpa klaim mutlak 100%.',
      options: [
        { key: 'A', text: 'Seluruh peserta angkatan berikutnya dipastikan lulus uji kompetensi tanpa remedial satu pun', score: 0 },
        { key: 'B', text: 'Tingkat kelulusan angkatan berikutnya berpeluang meningkat mendekati kisaran kelas simulasi', score: 5 },
        { key: 'C', text: 'Pengajar yang menggunakan metode ceramah terbukti tidak menguasai materi diklat secara mendalam', score: 0 },
        { key: 'D', text: 'Materi teori dasar tidak lagi perlu disampaikan kepada peserta selama seluruh sesi pelatihan', score: 0 },
        { key: 'E', text: 'Anggaran operasional balai diklat akan turun drastis karena seluruh peserta cepat menyelesaikan tes', score: 0 },
      ],
    },
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Survei terhadap 60 kantor kelurahan memperlihatkan bahwa 52 kelurahan yang memasang papan alur layanan beserta estimasi waktu tunggu menerima penurunan keluhan warga rata-rata 47%. Delapan kelurahan tanpa papan informasi tidak mengalami penurunan keluhan. Pernyataan yang paling tepat menggambarkan kesimpulan induktif tersebut adalah...',
      explanation: 'Kunci Jawaban: D. Transparansi alur dan estimasi waktu tunggu berkorelasi positif dengan penurunan keluhan, namun penalaran induktif menghindari klaim absolut seperti "satu-satunya faktor" atau "keluhan nol".',
      options: [
        { key: 'A', text: 'Keluhan warga di seluruh kantor kelurahan dapat dihilangkan sepenuhnya hanya dengan papan informasi', score: 0 },
        { key: 'B', text: 'Kedelapan kelurahan tanpa papan informasi pasti memiliki kinerja pelayanan yang sangat buruk', score: 0 },
        { key: 'C', text: 'Kualitas keramahan petugas loket tidak lagi berpengaruh terhadap tingkat kepuasan warga', score: 0 },
        { key: 'D', text: 'Keterbukaan alur dan estimasi waktu cenderung menekan keluhan warga di layanan kelurahan', score: 5 },
        { key: 'E', text: 'Seluruh warga yang datang ke kelurahan selalu membaca papan informasi sebelum mengambil antrean', score: 0 },
      ],
    },
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Selama dua tahun terakhir, setiap kali tarif angkutan umum perkotaan disubsidi bersamaan dengan penambahan koridor pengumpan (feeder), volume kemacetan pagi hari di jalan protokol turun 24%. Jika pemerintah kota tahun depan hanya menurunkan tarif tanpa menambah koridor pengumpan, prediksi induktif paling logis adalah...',
      explanation: 'Kunci Jawaban: A. Karena penurunan 24% terjadi saat dua kebijakan dijalankan bersamaan, menjalankan satu kebijakan saja belum tentu menghasilkan penurunan sebesar 24% karena peran akses feeder belum terisolasi.',
      options: [
        { key: 'A', text: 'Penurunan kemacetan belum tentu mencapai 24% karena akses pengumpan ikut berperan penting', score: 5 },
        { key: 'B', text: 'Volume kemacetan pagi hari di jalan protokol dipastikan langsung turun tepat sebesar 24%', score: 0 },
        { key: 'C', text: 'Penambahan koridor pengumpan terbukti tidak memberi dampak apa pun terhadap minat penumpang', score: 0 },
        { key: 'D', text: 'Kemacetan di jalan protokol justru pasti meningkat tajam di atas kondisi sebelum subsidi', score: 0 },
        { key: 'E', text: 'Seluruh pemilik kendaraan pribadi akan beralih ke angkutan umum selama tarif tetap murah', score: 0 },
      ],
    },
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Data kinerja unit arsip menunjukkan pegawai yang memanfaatkan indeks pencarian digital mampu menemukan dokumen 3 kali lebih cepat dibandingkan pegawai yang mencari secara manual. Manakah fakta berikut yang paling MELEMAHKAN klaim bahwa "aplikasi pencarian digital adalah satu-satunya penyebab kecepatan tersebut"?',
      explanation: 'Kunci Jawaban: E. Adanya variabel perancu—yaitu dokumen yang masuk indeks digital memang sudah dikelompokkan rapi berdasarkan tahun dan jenis, sedangkan arsip manual masih tercampur—melemahkan klaim kausal tunggal.',
      options: [
        { key: 'A', text: 'Aplikasi pencarian digital tersebut berjalan lancar di seluruh perangkat komputer perkantoran', score: 0 },
        { key: 'B', text: 'Seluruh pegawai arsip telah mengikuti sosialisasi tata cara penggunaan aplikasi selama dua hari', score: 0 },
        { key: 'C', text: 'Waktu pencarian dokumen dihitung secara seragam menggunakan pencatat waktu otomatis sistem', score: 0 },
        { key: 'D', text: 'Jumlah permintaan dokumen harian oleh unit kerja meningkat stabil sejak awal tahun anggaran', score: 0 },
        { key: 'E', text: 'Arsip di sistem digital sudah dikelompokkan rapi, sementara berkas manual masih tercampur acak', score: 5 },
      ],
    },
  ],

  skd2: [
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Audit energi pada 40 gedung pemerintah selama 18 bulan menemukan bahwa 35 gedung yang mengganti lampu konvensional ke LED sensor gerak mencatat penghematan listrik rata-rata 29%. Lima gedung yang belum mengganti lampu mencatat tagihan tetap. Simpulan induktif yang paling tepat adalah...',
      explanation: 'Kunci Jawaban: C. Mayoritas sampel (35 dari 40 gedung) menunjukkan kecenderungan penghematan signifikan pasca penggantian LED sensor gerak, sehingga kebijakan tersebut cenderung efektif menurunkan konsumsi listrik.',
      options: [
        { key: 'A', text: 'Tagihan listrik gedung pemerintah pasti turun tepat 29% di seluruh kementerian dan lembaga', score: 0 },
        { key: 'B', text: 'Penggunaan pendingin ruangan tidak memberikan kontribusi signifikan terhadap konsumsi listrik gedung', score: 0 },
        { key: 'C', text: 'Penerapan LED sensor gerak cenderung efektif menekan konsumsi listrik pada gedung perkantoran', score: 5 },
        { key: 'D', text: 'Kelima gedung yang belum mengganti lampu dipastikan memiliki instalasi kabel yang sudah usang', score: 0 },
        { key: 'E', text: 'Penggantian lampu LED otomatis menyelesaikan seluruh persoalan pemborosan anggaran operasional', score: 0 },
      ],
    },
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Catatan RSUD selama lima musim hujan memperlihatkan lonjakan kasus DBD rata-rata 55% selalu didahului curah hujan tinggi selama tiga pekan berturut-turut disertai penumpukan genangan di selokan tersumbat. Tahun ini curah hujan tinggi kembali terjadi tiga pekan berturut-turut, namun kerja bakti pembersihan selokan dilakukan rutin tiap pekan. Simpulan induktif yang paling wajar adalah...',
      explanation: 'Kunci Jawaban: A. Karena salah satu faktor pemicu utama (genangan selokan tersumbat) berhasil ditekan melalui pembersihan rutin, lonjakan kasus tahun ini berpeluang lebih rendah dibanding pola 55% sebelumnya.',
      options: [
        { key: 'A', text: 'Lonjakan kasus DBD berpeluang lebih terkendali dibandingkan rata-rata lima tahun sebelumnya', score: 5 },
        { key: 'B', text: 'Kasus DBD di wilayah kerja RSUD tersebut dipastikan turun hingga nol sepanjang musim hujan', score: 0 },
        { key: 'C', text: 'Curah hujan tinggi tidak memiliki kaitan biologis apa pun dengan perkembangbiakan nyamuk', score: 0 },
        { key: 'D', text: 'Kasus DBD tahun ini tetap pasti melonjak di atas 55% meskipun tidak ada genangan selokan', score: 0 },
        { key: 'E', text: 'Kegiatan kerja bakti pembersihan lingkungan hanya berdampak pada pencegahan banjir lokal', score: 0 },
      ],
    },
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Sebuah daerah menerapkan sistem lelang jabatan terbuka sekaligus evaluasi kinerja triwulanan berbasis target terukur. Setelah dua tahun, serapan anggaran berkualitas meningkat dari 72% menjadi 89%. Pernyataan yang paling tepat untuk mengevaluasi klaim bahwa "lelang jabatan terbuka semata yang menaikkan serapan anggaran" adalah...',
      explanation: 'Kunci Jawaban: D. Dua intervensi dilakukan simultan (lelang jabatan + evaluasi triwulanan), sehingga tanpa pemisahan dampak masing-masing, klaim penyebab tunggal tidak cukup kuat secara induktif.',
      options: [
        { key: 'A', text: 'Klaim tersebut mutlak benar karena evaluasi kinerja triwulanan bersifat administratif semata', score: 0 },
        { key: 'B', text: 'Klaim tersebut salah total karena lelang jabatan terbukti menghambat kecepatan penyerapan dana', score: 0 },
        { key: 'C', text: 'Klaim tersebut pasti berlaku sama di seluruh pemerintah daerah tanpa perlu uji coba lagi', score: 0 },
        { key: 'D', text: 'Klaim tersebut terlalu sempit karena evaluasi kinerja triwulanan juga berjalan secara bersamaan', score: 5 },
        { key: 'E', text: 'Serapan anggaran sebesar 89% menandakan tidak ada lagi program pembangunan yang tertunda', score: 0 },
      ],
    },
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Pengamatan di tiga pelabuhan penyeberangan menunjukkan waktu bongkar muat turun dari 4,5 jam menjadi 2,1 jam setelah sistem pemesanan tiket daring diberlakukan. Manakah informasi tambahan yang paling MEMPERKUAT hubungan sebab-akibat kebijakan tiket daring tersebut?',
      explanation: 'Kunci Jawaban: E. Jika pelabuhan keempat yang sebanding (tidak menerapkan tiket daring) tetap membutuhkan waktu 4,5 jam pada periode sama, maka kelompok pembanding (kontrol) memperkuat bukti kausal.',
      options: [
        { key: 'A', text: 'Jumlah kapal feri yang beroperasi di ketiga pelabuhan tersebut ditambah dua kali lipat bersamaan', score: 0 },
        { key: 'B', text: 'Tarif penyeberangan kendaraan logistik dinaikkan sebesar 15% sejak awal penerapan sistem daring', score: 0 },
        { key: 'C', text: 'Cuaca perairan pada periode pengukuran kebetulan jauh lebih tenang dibandingkan tahun lalu', score: 0 },
        { key: 'D', text: 'Sebagian besar penumpang belum terbiasa menggunakan aplikasi tiket daring di minggu pertama', score: 0 },
        { key: 'E', text: 'Pelabuhan sejenis yang belum memakai tiket daring tetap mencatat waktu bongkar muat 4,5 jam', score: 5 },
      ],
    },
  ],

  medium: [
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Penelitian pada 80 UMKM binaan dinas koperasi menemukan bahwa 68 usaha yang mencatat arus kas harian secara terpisah dari keuangan pribadi berhasil mempertahankan margin laba saat harga bahan baku naik, sedangkan 10 dari 12 usaha yang mencampur kas mengalami defisit. Generalisasi induktif paling akurat adalah...',
      explanation: 'Kunci Jawaban: B. Data empiris menunjukkan asosiasi kuat antara pemisahan pencatatan kas dan ketahanan margin laba UMKM, tanpa mengklaim kepastian mutlak bagi semua usaha.',
      options: [
        { key: 'A', text: 'Pemisahan pencatatan kas menjamin setiap UMKM tidak akan pernah mengalami kerugian usaha', score: 0 },
        { key: 'B', text: 'Pemisahan arus kas harian cenderung memperkuat daya tahan margin UMKM saat biaya naik', score: 5 },
        { key: 'C', text: 'Kenaikan harga bahan baku tidak memengaruhi biaya produksi usaha yang rapi pembukuannya', score: 0 },
        { key: 'D', text: 'Seluruh UMKM yang mengalami defisit pasti tidak memiliki pelanggan tetap di pasar lokal', score: 0 },
        { key: 'E', text: 'Dinas koperasi hanya perlu membina UMKM yang sudah memiliki laporan keuangan teraudit', score: 0 },
      ],
    },
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Dalam lima kali simulasi evakuasi kebakaran di gedung bertingkat, lantai yang memasang penunjuk arah berpendar (photoluminescent) dan melakukan latihan rutin tiap 6 bulan berhasil mengosongkan ruangan dalam rata-rata 3,2 menit, sementara lantai tanpa keduanya butuh 7,4 menit. Pernyataan induktif yang paling hati-hati adalah...',
      explanation: 'Kunci Jawaban: D. Pengurangan waktu evakuasi terjadi pada kombinasi rambu berpendar dan latihan berkala, sehingga kombinasi keduanya terbukti berkaitan erat dengan kecepatan evakuasi.',
      options: [
        { key: 'A', text: 'Pemasangan stiker berpendar saja tanpa latihan pasti memangkas waktu evakuasi hingga 3,2 menit', score: 0 },
        { key: 'B', text: 'Gedung tanpa stiker berpendar tidak mungkin dapat dievakuasi dalam kondisi listrik padam', score: 0 },
        { key: 'C', text: 'Latihan evakuasi tiap enam bulan tidak diperlukan lagi jika semua koridor sudah terang benderang', score: 0 },
        { key: 'D', text: 'Kombinasi penanda visual jelas dan latihan berkala cenderung mempercepat waktu evakuasi gedung', score: 5 },
        { key: 'E', text: 'Seluruh penghuni lantai yang dilatih dipastikan tidak pernah merasa panik saat kebakaran asli', score: 0 },
      ],
    },
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Dinas Pertanian mencatat hasil panen padi di Desa Sukamaju naik 28% setelah petani menggunakan benih unggul varietas baru. Namun, laporan BMKG menunjukkan distribusi hujan di desa tersebut tahun ini jauh lebih merata dibanding tiga tahun sebelumnya. Evaluasi induktif yang tepat terhadap klaim efektivitas benih unggul adalah...',
      explanation: 'Kunci Jawaban: A. Faktor curah hujan yang lebih ideal merupakan variabel pengganggu (confounder) yang membuat kenaikan 28% belum dapat diatribusikan seluruhnya kepada varietas benih baru.',
      options: [
        { key: 'A', text: 'Kenaikan 28% belum tentu murni akibat benih unggul karena faktor cuaca ikut menguntungkan', score: 5 },
        { key: 'B', text: 'Benih unggul varietas baru tersebut terbukti sama sekali tidak meningkatkan produktivitas padi', score: 0 },
        { key: 'C', text: 'Petani di seluruh kabupaten sebaiknya segera menghentikan penanaman varietas benih baru itu', score: 0 },
        { key: 'D', text: 'Laporan curah hujan BMKG tidak relevan dengan pertumbuhan tanaman padi di lahan sawah', score: 0 },
        { key: 'E', text: 'Hasil panen tahun depan dipastikan akan kembali naik tepat sebesar 28% di semua desa', score: 0 },
      ],
    },
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Data layanan pengaduan publik menunjukkan bahwa respons pertama di bawah 2 jam menghasilkan skor kepuasan rata-rata 4,6/5, sedangkan respons di atas 24 jam hanya 2,8/5. Informasi tambahan manakah yang paling MELEMAHKAN simpulan bahwa "kecepatan respons pertama secara langsung menentukan kepuasan pelapor"?',
      explanation: 'Kunci Jawaban: C. Jika laporan yang direspons di bawah 2 jam mayoritas berupa pertanyaan sederhana yang langsung tuntas, sedangkan yang di atas 24 jam adalah sengketa rumit yang sulit diselesaikan, maka kompleksitas kasus menjadi perancu utama.',
      options: [
        { key: 'A', text: 'Petugas layanan pengaduan bekerja dalam dua sif agar kanal pengaduan aktif sepanjang hari kerja', score: 0 },
        { key: 'B', text: 'Sistem tiket otomatis langsung mengirim nomor registrasi begitu pelapor menekan tombol kirim', score: 0 },
        { key: 'C', text: 'Aduan cepat umumnya pertanyaan ringan, sedangkan aduan lambat adalah sengketa yang rumit', score: 5 },
        { key: 'D', text: 'Skala penilaian kepuasan 1 sampai 5 digunakan secara konsisten sejak dua tahun anggaran lalu', score: 0 },
        { key: 'E', text: 'Sebagian pelapor mengirimkan aduan melalui kanal situs web resmi pada jam kerja pagi hari', score: 0 },
      ],
    },
  ],

  hard: [
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Sebuah studi longitudinal 5 tahun membandingkan dua kelompok kota: Kelompok X mewajibkan audit keterbukaan kontrak pengadaan dan mencatat penurunan selisih harga pasar sebesar 19%, sedangkan Kelompok Y tanpa audit hanya turun 3%. Belakangan diketahui bahwa kota-kota Kelompok X sejak awal memiliki indeks literasi pers lokal yang jauh lebih tinggi. Kesimpulan metodologis induktif yang paling tepat adalah...',
      explanation: 'Kunci Jawaban: C. Perbedaan karakteristik awal (selection bias berupa pengawasan pers lokal yang kuat) membuat dampak murni kebijakan audit kontrak kemungkinan lebih kecil dari selisih mentah 16 poin persentase jika belum dikontrol.',
      options: [
        { key: 'A', text: 'Kebijakan audit keterbukaan kontrak tidak berpengaruh sama sekali terhadap efisiensi belanja daerah', score: 0 },
        { key: 'B', text: 'Kota Kelompok Y akan langsung menghemat 19% anggaran begitu mewajibkan publikasi kontrak digital', score: 0 },
        { key: 'C', text: 'Dampak murni audit kontrak belum terisolasi karena perbedaan kekuatan pengawasan pers lokal awal', score: 5 },
        { key: 'D', text: 'Indeks literasi pers lokal merupakan satu-satunya variabel penentu harga pengadaan barang publik', score: 0 },
        { key: 'E', text: 'Selisih penurunan 3% pada Kelompok Y membuktikan pengadaan konvensional sudah cukup transparan', score: 0 },
      ],
    },
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Setelah pemberlakuan tilang elektronik (ETLE) di 12 persimpangan utama, jumlah pelanggaran marka jalan yang terekam turun 62% dalam enam bulan. Namun, data rumah sakit rujukan di koridor yang sama tidak menunjukkan penurunan jumlah korban kecelakaan lalu lintas. Hipotesis induktif yang paling rasional untuk menjelaskan paradoks data tersebut adalah...',
      explanation: 'Kunci Jawaban: B. Paradoks (pelanggaran marka di titik kamera turun drastis, tapi kecelakaan tidak turun) paling masuk akal dijelaskan oleh perubahan perilaku selektif (patuh hanya di titik kamera) atau penyebab utama kecelakaan berada di luar titik kamera/faktor lain seperti kecepatan di ruas lurus.',
      options: [
        { key: 'A', text: 'Kamera tilang elektronik di 12 persimpangan tersebut seluruhnya mengalami kerusakan sensor optik', score: 0 },
        { key: 'B', text: 'Pengendara cenderung patuh di titik kamera, sedangkan kecelakaan banyak dipicu ruas tanpa kamera', score: 5 },
        { key: 'C', text: 'Penurunan pelanggaran marka jalan secara langsung memicu kenaikan kecelakaan di rumah sakit', score: 0 },
        { key: 'D', text: 'Data catatan instalasi gawat darurat rumah sakit tidak dapat digunakan untuk evaluasi keselamatan', score: 0 },
        { key: 'E', text: 'Sistem tilang elektronik sebaiknya dihapus karena terbukti meningkatkan fatalitas kecelakaan', score: 0 },
      ],
    },
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Seorang analis kebijakan menyimpulkan bahwa "program magang riset menaikkan produktivitas publikasi pegawai" karena 78% alumni magang menerbitkan jurnal internasional, dibandingkan 22% pegawai non-magang. Manakah desain bukti pembanding berikut yang paling tepat untuk menguji apakah kesimpulan kausal tersebut valid?',
      explanation: 'Kunci Jawaban: D. Membandingkan pendaftar yang lolos dan tidak lolos di sekitar ambang skor seleksi (atau pelamar yang sama-sama berminat tinggi dengan catatan publikasi awal setara) mengontrol bias seleksi motivasi.',
      options: [
        { key: 'A', text: 'Menghitung total halaman jurnal yang diterbitkan oleh alumni magang selama sepuluh tahun terakhir', score: 0 },
        { key: 'B', text: 'Mewawancarai pimpinan unit kerja mengenai kepuasan mereka terhadap perilaku disiplin alumni magang', score: 0 },
        { key: 'C', text: 'Menambah kuota peserta program magang riset menjadi tiga kali lipat tanpa evaluasi kelompok kontrol', score: 0 },
        { key: 'D', text: 'Membandingkan publikasi pelamar magang berprofil awal setara yang lolos dan tidak lolos seleksi', score: 5 },
        { key: 'E', text: 'Membandingkan jumlah publikasi alumni magang dengan pegawai administrasi yang tidak meneliti', score: 0 },
      ],
    },
    {
      category: 'TIU',
      subTopic: 'Penalaran Induktif',
      text: 'Dalam uji coba empat jenis pupuk organik (P1, P2, P3, P4) di tiga jenis tanah berbeda, P2 selalu memberi hasil tertinggi di tanah lempung dan berpasir, namun terendah di tanah gambut asam. Sementara P4 stabil di peringkat kedua pada ketiga jenis tanah. Simpulan induktif yang paling presisi untuk rekomendasi lintas wilayah adalah...',
      explanation: 'Kunci Jawaban: E. Karena performa P2 bergantung pada jenis tanah (interaksi perlakuan-lingkungan) sedangkan P4 konsisten di seluruh jenis tanah, rekomendasi seragam tunggal untuk P2 keliru; pemilihan perlu menyesuaikan jenis tanah atau mempertimbangkan stabilitas P4.',
      options: [
        { key: 'A', text: 'Pupuk P2 wajib dijadikan standar tunggal nasional karena unggul di mayoritas jenis tanah uji', score: 0 },
        { key: 'B', text: 'Pupuk P4 terbukti inferior di seluruh ekosistem karena tidak pernah menempati peringkat pertama', score: 0 },
        { key: 'C', text: 'Tanah gambut asam tidak cocok untuk ditanami komoditas pertanian menggunakan pupuk organik apa pun', score: 0 },
        { key: 'D', text: 'Pupuk P1 dan P3 dipastikan memiliki komposisi unsur hara yang identik dengan pupuk P4', score: 0 },
        { key: 'E', text: 'Efektivitas P2 sensitif terhadap jenis tanah, sehingga P4 lebih aman untuk penerapan lintas kondisi', score: 5 },
      ],
    },
  ],
};

const KECUKUPAN_DATA_BY_PACK: Record<ClassicPackKey, Omit<SeedQuestion2026, 'orderNumber'>[]> = {
  skd1: [
    {
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Apakah bilangan bulat $n$ habis dibagi $6$?\n(1) $n$ merupakan bilangan genap positif.\n(2) Jumlah semua digit penyusun $n$ habis dibagi $3$.\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
      explanation: 'Kunci Jawaban: C. Suatu bilangan bulat habis dibagi $6$ jika dan hanya jika habis dibagi $2$ (genap) dan habis dibagi $3$ (jumlah digitnya kelipatan $3$). Pernyataan (1) saja belum cukup (misal $n=4$ tidak habis dibagi $6$), pernyataan (2) saja belum cukup (misal $n=9$ ganjil). Bersama-sama keduanya cukup.',
      options: kdOptions('C'),
    },
    {
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Berapakah harga satuan buku catatan di koperasi kantor?\n(1) Harga 3 buku catatan dan 2 pulpen adalah Rp41.000.\n(2) Harga 6 buku catatan dan 4 pulpen adalah Rp82.000.\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
      explanation: 'Kunci Jawaban: E. Persamaan (2) hanyalah $2 \\times$ persamaan (1): $6b + 4p = 82.000 \\iff 3b + 2p = 41.000$. Karena kedua persamaan dependen linier (hanya 1 persamaan independen untuk 2 variabel), harga satuan buku tidak dapat ditentukan secara tunggal.',
      options: kdOptions('E'),
    },
  ],
  skd2: [
    {
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Berapakah luas persegi panjang $ABCD$?\n(1) Keliling persegi panjang $ABCD$ adalah $28\\text{ cm}$ dan selisih panjang serta lebarnya $2\\text{ cm}$.\n(2) Panjang diagonal persegi panjang $ABCD$ adalah $10\\text{ cm}$.\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
      explanation: 'Kunci Jawaban: A. Dari (1): $p + l = 14$ dan $p - l = 2$, diperoleh $p = 8$, $l = 6$, sehingga luas $= 48\\text{ cm}^2$ (cukup). Dari (2): $p^2 + l^2 = 100$ memiliki banyak pasangan $(p, l)$ dengan luas berbeda (tidak cukup).',
      options: kdOptions('A'),
    },
    {
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Jika $x$ dan $y$ adalah bilangan real, apakah $x > y$?\n(1) $x^2 > y^2$\n(2) $x - y = 5$\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
      explanation: 'Kunci Jawaban: B. Dari (1): $x^2 > y^2$ tidak menjamin $x > y$ (misal $x = -5, y = 2$ memberi $25 > 4$ tetapi $x < y$). Dari (2): $x - y = 5 > 0 \\implies x > y$ pasti benar. Jadi pernyataan (2) saja cukup.',
      options: kdOptions('B'),
    },
  ],
  medium: [
    {
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Berapakah rata-rata nilai ujian dari 5 pegawai di tim verifikasi?\n(1) Jumlah nilai kelima pegawai tersebut adalah $415$.\n(2) Nilai mereka membentuk barisan aritmetika dengan median $83$.\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
      explanation: 'Kunci Jawaban: D. Dari (1): rata-rata $= 415 / 5 = 83$ (cukup). Dari (2): pada barisan aritmetika berjumlah ganjil (5 suku), rata-rata selalu sama dengan suku tengah (median), yaitu $83$ (juga cukup secara mandiri).',
      options: kdOptions('D'),
    },
    {
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Berapa menit waktu yang dibutuhkan pompa A dan pompa B jika bekerja bersama-sama mengisi tangki hingga penuh?\n(1) Pompa A sendiri mengisi penuh tangki dalam $30$ menit.\n(2) Debit pompa B adalah $1{,}5$ kali debit pompa A.\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
      explanation: 'Kunci Jawaban: C. Dari (1) saja debit B tidak diketahui. Dari (2) saja laju absolut A tidak diketahui. Bersama-sama: laju A $= \\frac{1}{30}$ tangki/menit, laju B $= \\frac{1{,}5}{30} = \\frac{1}{20}$ tangki/menit, laju total $= \\frac{1}{12}$ tangki/menit, sehingga waktu $= 12$ menit.',
      options: kdOptions('C'),
    },
  ],
  hard: [
    {
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Jika $p$ dan $q$ adalah bilangan bulat positif, berapakah nilai $p + q$?\n(1) $p^2 - q^2 = 17$\n(2) $p - q = 1$\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
      explanation: 'Kunci Jawaban: A. Karena $p, q$ bulat positif dan $17$ adalah bilangan prima, faktorisasi $(p - q)(p + q) = 17$ hanya punya satu solusi bulat positif, yaitu $p - q = 1$ dan $p + q = 17$. Jadi pernyataan (1) saja sudah cukup menentukan $p + q = 17$, sedangkan (2) saja tidak cukup.',
      options: kdOptions('A'),
    },
    {
      category: 'TIU',
      subTopic: 'Kecukupan Data',
      text: 'Sebuah kotak berisi bola merah, biru, dan hijau tanpa warna lain. Berapakah peluang terambil 1 bola hijau secara acak?\n(1) Banyak bola merah dan biru masing-masing $6$ dan $9$.\n(2) Rasio banyak bola hijau terhadap total bola merah dan biru adalah $2 : 3$.\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
      explanation: 'Kunci Jawaban: B. Dari (2): $H : (M + B) = 2 : 3$, sehingga $H : (H + M + B) = 2 : (2 + 3) = 2 : 5 = 0{,}4$. Peluang langsung diketahui tanpa perlu tahu jumlah absolut bola merah/biru! Pernyataan (1) saja tidak menyebut jumlah hijau. Jadi (2) saja cukup.',
      options: kdOptions('B'),
    },
  ],
};

const TIU60_MODERN_TOP10: Array<{
  orderNumber: number;
  subTopic: string;
  text: string;
  explanation: string;
  options: Array<{ key: 'A' | 'B' | 'C' | 'D' | 'E'; text: string; score: number }>;
}> = [
  {
    orderNumber: 1,
    subTopic: 'Penalaran Induktif',
    text: 'Selama tiga tahun berturut-turut, kantor pelayanan pajak yang membuka loket konsultasi daring pada bulan Maret mencatat lonjakan pelaporan SPT tepat waktu sebesar 38%, sedangkan kantor tanpa loket daring hanya naik 9%. Simpulan induktif yang paling kuat adalah...',
    explanation: 'Kunci Jawaban: A. Pola empiris tiga tahun mendukung kecenderungan kuat bahwa konsultasi daring mendorong ketepatan waktu pelaporan SPT tanpa melompat ke klaim kepastian mutlak 100%.',
    options: [
      { key: 'A', text: 'Loket konsultasi daring cenderung meningkatkan kepatuhan pelaporan SPT tepat waktu', score: 5 },
      { key: 'B', text: 'Seluruh wajib pajak di kantor berloket daring dipastikan melaporkan SPT tepat waktu', score: 0 },
      { key: 'C', text: 'Pelayanan tatap muka di kantor pajak tidak lagi diperlukan pada bulan pelaporan SPT', score: 0 },
      { key: 'D', text: 'Kenaikan 9% di kantor lain semata-mata disebabkan oleh ancaman sanksi denda keterlambatan', score: 0 },
      { key: 'E', text: 'Membuka loket konsultasi daring otomatis menaikkan penerimaan pajak sebesar 38%', score: 0 },
    ],
  },
  {
    orderNumber: 2,
    subTopic: 'Penalaran Induktif',
    text: 'Pengamatan pada 45 sekolah menengah menunjukkan bahwa 40 sekolah yang rutin mengadakan jam baca 15 menit setiap pagi mengalami kenaikan skor literasi rata-rata 18 poin. Lima sekolah tanpa program tersebut tidak menunjukkan kenaikan berarti. Generalisasi induktif paling tepat adalah...',
    explanation: 'Kunci Jawaban: D. Sebagian besar sampel (40 dari 45) menunjukkan asosiasi positif antara pembiasaan membaca pagi dan peningkatan skor literasi.',
    options: [
      { key: 'A', text: 'Semua siswa di 40 sekolah tersebut dipastikan meraih nilai tertinggi pada ujian literasi', score: 0 },
      { key: 'B', text: 'Kualitas guru bahasa Indonesia tidak memengaruhi hasil skor literasi di sekolah menengah', score: 0 },
      { key: 'C', text: 'Kelima sekolah tanpa program jam baca pasti tidak memiliki fasilitas perpustakaan layak', score: 0 },
      { key: 'D', text: 'Pembiasaan membaca singkat tiap pagi cenderung berkorelasi positif dengan skor literasi', score: 5 },
      { key: 'E', text: 'Menambah durasi membaca menjadi 30 menit otomatis menggandakan kenaikan menjadi 36 poin', score: 0 },
    ],
  },
  {
    orderNumber: 3,
    subTopic: 'Penalaran Induktif',
    text: 'Sebuah kota menurunkan tingkat sampah plastik sungai sebesar 40% dalam setahun setelah menjalankan dua kebijakan bersamaan: larangan kantong plastik sekali pakai di ritel dan pemasangan jaring sampah otomatis di 15 anak sungai. Jika kota tetangga hanya melarang kantong plastik di ritel, simpulan induktif yang logis adalah...',
    explanation: 'Kunci Jawaban: B. Karena efek 40% berasal dari kombinasi dua intervensi simultan, menjalankan satu komponen saja belum tentu menghasilkan penurunan setara 40%.',
    options: [
      { key: 'A', text: 'Sampah plastik di sungai kota tetangga pasti langsung turun tepat sebesar 40% dalam setahun', score: 0 },
      { key: 'B', text: 'Penurunan sampah belum tentu mencapai 40% karena peran jaring sungai belum diisolasi', score: 5 },
      { key: 'C', text: 'Pemasangan jaring sampah otomatis terbukti tidak berkontribusi terhadap kebersihan sungai', score: 0 },
      { key: 'D', text: 'Larangan kantong plastik sekali pakai justru akan menaikkan volume limbah di sungai lokal', score: 0 },
      { key: 'E', text: 'Seluruh ritel modern di kota tetangga akan mengalami penurunan transaksi penjualan harian', score: 0 },
    ],
  },
  {
    orderNumber: 4,
    subTopic: 'Penalaran Induktif',
    text: 'Perusahaan logistik melaporkan penurunan keterlambatan pengiriman dari 16% menjadi 5% setelah menggunakan perangkat lunak optimasi rute. Manakah fakta berikut yang paling MELEMAHKAN klaim bahwa perangkat lunak tersebut merupakan penyebab utama perbaikan?',
    explanation: 'Kunci Jawaban: E. Jika pada waktu bersamaan armada kendaraan ditambah 40% dan jalur tol baru dibuka, faktor eksternal tersebut menjadi perancu kuat terhadap klaim efektivitas perangkat lunak.',
    options: [
      { key: 'A', text: 'Pengemudi menjalani pelatihan pengoperasian perangkat lunak optimasi rute selama tiga hari', score: 0 },
      { key: 'B', text: 'Perangkat lunak optimasi rute memperbarui informasi kondisi lalu lintas setiap lima menit', score: 0 },
      { key: 'C', text: 'Standar pencatatan batas keterlambatan pengiriman tetap menggunakan definisi yang sama', score: 0 },
      { key: 'D', text: 'Biaya lisensi tahunan perangkat lunak tersebut lebih rendah dari anggaran bahan bakar', score: 0 },
      { key: 'E', text: 'Pada periode sama, armada kurir ditambah 40% dan ruas jalan tol utama baru mulai beroperasi', score: 5 },
    ],
  },
  {
    orderNumber: 5,
    subTopic: 'Penalaran Induktif',
    text: 'Survei kesehatan kerja pada 120 pegawai menunjukkan pegawai yang berjalan kaki minimal 30 menit per hari melaporkan tingkat kelelahan sore hari 35% lebih rendah. Informasi tambahan manakah yang paling MEMPERKUAT dugaan hubungan sebab-akibat kebiasaan jalan kaki tersebut?',
    explanation: 'Kunci Jawaban: C. Uji coba terkontrol di mana kelompok yang sebelumnya jarang berolahraga mulai rutin berjalan kaki 30 menit dan mengalami penurunan kelelahan serupa memperkuat bukti kausal.',
    options: [
      { key: 'A', text: 'Pegawai yang suka berjalan kaki umumnya tinggal dekat dengan taman kota yang rindang', score: 0 },
      { key: 'B', text: 'Sebagian besar pegawai menggunakan sepatu olahraga saat berangkat menuju kantor', score: 0 },
      { key: 'C', text: 'Kelompok yang semula pasif mengalami penurunan kelelahan serupa setelah rutin berjalan kaki', score: 5 },
      { key: 'D', text: 'Durasi jam kerja harian di instansi tersebut ditetapkan seragam delapan jam per hari', score: 0 },
      { key: 'E', text: 'Survei tersebut dilaksanakan pada minggu pertama bulan kerja dengan beban rapat sedang', score: 0 },
    ],
  },
  {
    orderNumber: 6,
    subTopic: 'Kecukupan Data',
    text: 'Berapakah nilai bilangan bulat positif $k$?\n(1) $k$ adalah bilangan prima genap.\n(2) $k < 10$.\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
    explanation: 'Kunci Jawaban: A. Satu-satunya bilangan prima genap adalah $2$, sehingga pernyataan (1) saja sudah cukup menentukan $k = 2$. Pernyataan (2) saja memiliki banyak kemungkinan ($1$ sampai $9$).',
    options: kdOptions('A'),
  },
  {
    orderNumber: 7,
    subTopic: 'Kecukupan Data',
    text: 'Berapakah keliling sebuah lingkaran?\n(1) Luas lingkaran tersebut adalah $36\\pi\\text{ cm}^2$.\n(2) Panjang diameter lingkaran tersebut adalah $12\\text{ cm}$.\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
    explanation: 'Kunci Jawaban: D. Dari (1): $\\pi r^2 = 36\\pi \\implies r = 6 \\implies K = 12\\pi\\text{ cm}$ (cukup). Dari (2): $d = 12 \\implies K = \\pi d = 12\\pi\\text{ cm}$ (juga cukup secara mandiri).',
    options: kdOptions('D'),
  },
  {
    orderNumber: 8,
    subTopic: 'Kecukupan Data',
    text: 'Apakah bilangan real $m$ bernilai negatif?\n(1) $m^2 = 16$\n(2) $m^3 < 0$\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
    explanation: 'Kunci Jawaban: B. Dari (1): $m = 4$ atau $m = -4$ (tidak pasti negatif). Dari (2): pangkat tiga mempertahankan tanda, sehingga $m^3 < 0 \\iff m < 0$ pasti negatif. Pernyataan (2) saja cukup.',
    options: kdOptions('B'),
  },
  {
    orderNumber: 9,
    subTopic: 'Kecukupan Data',
    text: 'Berapakah umur Dita saat ini?\n(1) Selisih umur Dita dan kakaknya adalah $4$ tahun.\n(2) Jumlah umur Dita dan kakaknya $3$ tahun lagi adalah $42$ tahun.\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
    explanation: 'Kunci Jawaban: C. Misal Dita $= D$ dan kakak $= K$ dengan $K > D$. Dari (1): $K - D = 4$. Dari (2): $(D + 3) + (K + 3) = 42 \\implies D + K = 36$. Bersama-sama diperoleh $2D = 32 \\implies D = 16$ tahun.',
    options: kdOptions('C'),
  },
  {
    orderNumber: 10,
    subTopic: 'Kecukupan Data',
    text: 'Berapakah harga $1$ kg apel di toko buah?\n(1) Harga $2$ kg apel lebih mahal Rp6.000 dibanding $1$ kg jeruk.\n(2) Harga $4$ kg apel dikurangi $2$ kg jeruk adalah Rp12.000.\nPutuskan apakah pernyataan (1) dan (2) cukup untuk menjawab pertanyaan tersebut.',
    explanation: 'Kunci Jawaban: E. Pernyataan (1) menyatakan $2A - J = 6.000$, sedangkan pernyataan (2) menyatakan $4A - 2J = 12.000$, yang identik dengan $2 \\times (1)$. Kedua pernyataan bersama-sama tetap tidak cukup menentukan nilai tunggal $A$.',
    options: kdOptions('E'),
  },
];

export function normalizeTwkSubTopic2026(subTopic: string): string {
  if (subTopic.startsWith('Pilar Negara')) {
    return 'Empat Konsensus Kebangsaan';
  }
  return subTopic;
}

export function upgradeClassicSkdTo2026(
  packKey: ClassicPackKey,
  twk: SeedQuestion[],
  tiu: SeedQuestion[],
  tkp: SeedQuestion[],
  figuralSpecs: ExtendedFiguralQuestionSpec[]
): SeedQuestion2026[] {
  // 1. TWK (1..30): normalize Pilar Negara -> Empat Konsensus Kebangsaan
  const upgradedTwk: SeedQuestion2026[] = twk.map((q) => ({
    orderNumber: q.orderNumber,
    category: 'TWK',
    subTopic: normalizeTwkSubTopic2026(q.subTopic),
    questionType: q.questionType || 'MULTIPLE_CHOICE',
    text: q.text,
    explanation: q.explanation,
    options: q.options.map((o) => ({ key: o.key, text: o.text, score: o.score })),
  }));

  // 2. TIU (31..65):
  // - 31..34: 4 Penalaran Induktif (replaces Analogi Kata / Analogi Kalimat)
  // - 35..53: 19 best non-Analogi TIU questions (proportional across Silogisme, Analitis, Deret, Berhitung, Kuantitatif, Soal Cerita)
  // - 54..55: 2 Kecukupan Data
  // - 56..65: 10 SVG Figural (4 Matriks, 3 Serial, 3 Analogi)
  const induktif: SeedQuestion2026[] = PENALARAN_INDUKTIF_BY_PACK[packKey].map((q, idx) => ({
    ...q,
    orderNumber: 31 + idx,
  }));

  const nonAnalogi = tiu.filter(
    (q) => q.subTopic !== 'Analogi Kata' && q.subTopic !== 'Analogi Kalimat'
  );
  // Group by normalized subTopic bucket and select evenly to 19 questions
  const buckets = new Map<string, SeedQuestion[]>();
  for (const q of nonAnalogi) {
    const key = q.subTopic;
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key)!.push(q);
  }

  const keptCore: SeedQuestion[] = [];
  const bucketLists = Array.from(buckets.values());
  let round = 0;
  while (keptCore.length < 19) {
    let addedInRound = false;
    for (const list of bucketLists) {
      if (keptCore.length >= 19) break;
      if (round < list.length) {
        keptCore.push(list[round]);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round++;
  }
  // Preserve original relative order so topics stay neatly grouped
  keptCore.sort((a, b) => a.orderNumber - b.orderNumber);

  const renumberedCore: SeedQuestion2026[] = keptCore.map((q, idx) => ({
    orderNumber: 35 + idx,
    category: 'TIU',
    subTopic: q.subTopic === 'Silogisme Logika' ? 'Silogisme' : q.subTopic === 'Analitis' ? 'Penalaran Analitis' : q.subTopic,
    questionType: q.questionType || 'MULTIPLE_CHOICE',
    text: q.text,
    explanation: q.explanation,
    options: q.options.map((o) => ({ key: o.key, text: o.text, score: o.score })),
  }));

  const kecukupanData: SeedQuestion2026[] = KECUKUPAN_DATA_BY_PACK[packKey].map((q, idx) => ({
    ...q,
    orderNumber: 54 + idx,
  }));

  const figural: SeedQuestion2026[] = figuralSpecs.map((spec, idx) => ({
    orderNumber: 56 + idx,
    category: 'TIU',
    subTopic: spec.subTopic,
    text: spec.text,
    imageUrl: spec.imageUrl,
    explanation: spec.explanation,
    options: spec.options.map((o) => ({
      key: o.key,
      text: o.text,
      imageUrl: o.imageUrl,
      score: o.score,
    })),
  }));

  // 3. TKP (66..110): preserve intact
  const upgradedTkp: SeedQuestion2026[] = tkp.map((q) => ({
    orderNumber: q.orderNumber,
    category: 'TKP',
    subTopic: q.subTopic,
    questionType: q.questionType || 'MULTIPLE_CHOICE',
    text: q.text,
    explanation: q.explanation,
    options: q.options.map((o) => ({ key: o.key, text: o.text, score: o.score })),
  }));

  return [...upgradedTwk, ...induktif, ...renumberedCore, ...kecukupanData, ...figural, ...upgradedTkp];
}

export interface UpgradedTiu60Question {
  orderNumber: number;
  category: 'TIU';
  subTopic: string;
  text: string;
  imageUrl?: string | null;
  explanation: string;
  options: Array<{
    key: 'A' | 'B' | 'C' | 'D' | 'E';
    text: string;
    imageUrl?: string | null;
    score: number;
  }>;
}

const OPTION_KEYS: Array<'A' | 'B' | 'C' | 'D' | 'E'> = ['A', 'B', 'C', 'D', 'E'];

export function upgradeTiu60To2026(
  csvRows: Array<Record<string, string>>,
  tiu60FiguralSpecs: ExtendedFiguralQuestionSpec[]
): UpgradedTiu60Question[] {
  const result: UpgradedTiu60Question[] = [];

  // 1..10: 5 Penalaran Induktif + 5 Kecukupan Data (replaces legacy Analogi Kata/Kalimat)
  for (const item of TIU60_MODERN_TOP10) {
    result.push({
      orderNumber: item.orderNumber,
      category: 'TIU',
      subTopic: item.subTopic,
      text: item.text,
      imageUrl: null,
      explanation: item.explanation,
      options: item.options.map((o) => ({ ...o, imageUrl: null })),
    });
  }

  // 11..50: Keep 40 non-Analogi rows from CSV (ID 11..50), rebalance answer keys evenly across A-E
  const coreRows = csvRows.slice(10, 50);
  coreRows.forEach((row, idx) => {
    const orderNumber = 11 + idx;
    const rawSubTopic = (row.Kategori || 'TIU').replace(/^Kemampuan (Verbal|Numerik) - /, '');
    const originalCorrectKey = (row.Kunci || 'A').toUpperCase().trim();
    const rawOpts = OPTION_KEYS.map((k) => ({
      origKey: k,
      text: (row[`Opsi ${k}`] || '').trim(),
      score: k === originalCorrectKey ? 5 : 0,
    }));

    // Deterministic rotation to evenly distribute keys across A..E instead of B/C bias
    const targetCorrectIdx = idx % 5;
    const currentCorrectIdx = rawOpts.findIndex((o) => o.score === 5);
    const rotated = [...rawOpts];
    if (currentCorrectIdx !== -1 && currentCorrectIdx !== targetCorrectIdx) {
      const tmp = rotated[targetCorrectIdx];
      rotated[targetCorrectIdx] = rotated[currentCorrectIdx];
      rotated[currentCorrectIdx] = tmp;
    }

    const newCorrectKey = OPTION_KEYS[targetCorrectIdx];
    const explanationRaw = (row.Pembahasan || '').trim();
    // Update explicit key reference if explanation starts with "Kunci Jawaban: X" or "Jawaban: X"
    const explanation = explanationRaw
      .replace(/\b(Kunci Jawaban|Jawaban)\s*:\s*[A-E]\b/gi, `$1: ${newCorrectKey}`)
      .replace(/\bOpsi\s+[A-E]\b/g, `Opsi ${newCorrectKey}`);

    result.push({
      orderNumber,
      category: 'TIU',
      subTopic: rawSubTopic,
      text: row.Soal,
      imageUrl: null,
      explanation,
      options: rotated.map((o, i) => ({
        key: OPTION_KEYS[i],
        text: o.text,
        imageUrl: null,
        score: o.score,
      })),
    });
  });

  // 51..60: 10 Visual SVG Figural questions (Penalaran Matriks, Serial Gambar, Analogi Gambar)
  for (let i = 0; i < tiu60FiguralSpecs.length; i++) {
    const spec = tiu60FiguralSpecs[i];
    result.push({
      orderNumber: 51 + i,
      category: 'TIU',
      subTopic: spec.subTopic,
      text: spec.text,
      imageUrl: spec.imageUrl,
      explanation: spec.explanation,
      options: spec.options.map((o) => ({
        key: o.key,
        text: o.text,
        imageUrl: o.imageUrl,
        score: o.score,
      })),
    });
  }

  return result;
}
