import { PrismaClient } from '@prisma/client';
import { twkQuestionsPaket1 } from './seeds/data-skd1-twk';
import { tiuQuestionsPaket1 } from './seeds/data-skd1-tiu';
import { tkpQuestionsPaket1 } from './seeds/data-skd1-tkp';
import { generateExtendedFiguralSpecs } from './seeds/figural-svg-extended';
import { upgradeClassicSkdTo2026 } from './seeds/skd-2026-upgrades';

let prisma = new PrismaClient();

export async function seedMultiExamPackages(prismaClient?: PrismaClient) {
  if (prismaClient) {
    prisma = prismaClient;
  }
  console.log('🚀 Memulai Seeding Paket Multi-Exam BedahSoal...');

  // ========================================================
  // 1. Passing Grade Profiles
  // ========================================================
  const pgCpns = await prisma.passingGradeProfile.upsert({
    where: { id: 'pg-cpns-umum' },
    update: {},
    create: {
      id: 'pg-cpns-umum',
      name: 'SKD CPNS Umum (KepmenPANRB)',
      minTWK: 65,
      minTIU: 80,
      minTKP: 166,
    },
  });

  const pgOlimpiade = await prisma.passingGradeProfile.upsert({
    where: { id: 'pg-olimpiade-math' },
    update: {},
    create: {
      id: 'pg-olimpiade-math',
      name: 'Passing Grade Olimpiade Sains & Matematika',
      minTWK: 0,
      minTIU: 0,
      minTKP: 0,
      rules: { minScore: 40, medalCutoffs: { emas: 70, perak: 55, perunggu: 40 } },
    },
  });

  const pgLpdp = await prisma.passingGradeProfile.upsert({
    where: { id: 'pg-lpdp-tbs' },
    update: {},
    create: {
      id: 'pg-lpdp-tbs',
      name: 'Ambang Batas Tes Bakat Skolastik LPDP',
      minTWK: 0,
      minTIU: 0,
      minTKP: 0,
      rules: { minScore: 150 },
    },
  });

  console.log('✅ Passing Grade Profiles siap.');

  // ========================================================
  // 2. Paket 1: SKD CPNS 2026 Lengkap (110 Soal Standar BKN)
  // ========================================================
  const pkgSkd = await prisma.package.upsert({
    where: { slug: 'skd-cpns-mastery-110' },
    update: {
      isActive: true,
      description:
        'Simulasi terlengkap 110 butir soal Format Terbaru 2026 (KepmenPANRB 674/2026): TWK (30 soal termasuk Empat Konsensus Kebangsaan), TIU (35 soal dengan Penalaran Induktif, Kecukupan Data, dan 10 Figural SVG Matriks/Serial/Analogi), serta TKP (45 soal skala 1-5).',
    },
    create: {
      title: 'Mastery Simulasi SKD CPNS 110 Butir (TWK, TIU, TKP)',
      slug: 'skd-cpns-mastery-110',
      description:
        'Simulasi terlengkap 110 butir soal Format Terbaru 2026 (KepmenPANRB 674/2026): TWK (30 soal termasuk Empat Konsensus Kebangsaan), TIU (35 soal dengan Penalaran Induktif, Kecukupan Data, dan 10 Figural SVG Matriks/Serial/Analogi), serta TKP (45 soal skala 1-5).',
      examType: 'SKD_CPNS',
      price: 19000,
      promoPrice: 0,
      isFree: true, // Digratiskan agar user bisa langsung coba
      isActive: true,
    },
  });

  const tryoutSkd = await prisma.tryout.upsert({
    where: { id: 'tryout-skd-110' },
    update: { isActive: true },
    create: {
      id: 'tryout-skd-110',
      packageId: pkgSkd.id,
      passingGradeProfileId: pgCpns.id,
      title: 'Simulasi Lengkap SKD CPNS 110 Butir',
      examType: 'SKD_CPNS',
      durationMinutes: 100,
      totalQuestions: 110,
      subtestConfig: {
        TWK: { total: 30, maxScore: 150, passingGrade: 65 },
        TIU: { total: 35, maxScore: 175, passingGrade: 80 },
        TKP: { total: 45, maxScore: 225, passingGrade: 166 },
      },
      isActive: true,
    },
  });

  // Seed 110 Questions for SKD (Format 2026: 30 TWK, 35 TIU w/ Induktif + Kecukupan Data + 10 SVG Figural, 45 TKP)
  console.log('📝 Memvalidasi dan menyiapkan 110 butir soal SKD CPNS Paket 1 (Format 2026)...');
  const extendedFigural = generateExtendedFiguralSpecs();
  const skdQuestions = upgradeClassicSkdTo2026(
    'skd1',
    twkQuestionsPaket1,
    tiuQuestionsPaket1,
    tkpQuestionsPaket1,
    extendedFigural.skd1
  );

  if (skdQuestions.length !== 110) {
    throw new Error(`Jumlah soal SKD Paket 1 harus 110, ditemukan: ${skdQuestions.length}`);
  }
  const uniqueStems = new Set(skdQuestions.map((q) => q.text.trim()));
  if (uniqueStems.size !== 110) {
    throw new Error(`Ditemukan duplikasi teks soal pada SKD Paket 1 (${uniqueStems.size}/110 unik)`);
  }

  for (let i = 1; i <= 110; i++) {
    const q = skdQuestions.find((item) => item.orderNumber === i);
    if (!q) throw new Error(`Soal SKD Paket 1 nomor ${i} tidak ditemukan`);
    const keys = q.options.map((o) => o.key).sort().join('');
    if (keys !== 'ABCDE') {
      throw new Error(`Opsi soal nomor ${i} tidak lengkap A-E: ${keys}`);
    }
    const scores = q.options.map((o) => o.score).sort((a, b) => a - b);
    if (q.category === 'TKP') {
      if (JSON.stringify(scores) !== JSON.stringify([1, 2, 3, 4, 5])) {
        throw new Error(`Skor TKP nomor ${i} tidak valid: ${JSON.stringify(scores)}`);
      }
    } else if (JSON.stringify(scores) !== JSON.stringify([0, 0, 0, 0, 5])) {
      throw new Error(`Skor ${q.category} nomor ${i} tidak valid: ${JSON.stringify(scores)}`);
    }
  }

  // Batch insert SKD Questions
  for (const q of skdQuestions) {
    const question = await prisma.question.upsert({
      where: {
        tryoutId_orderNumber: {
          tryoutId: tryoutSkd.id,
          orderNumber: q.orderNumber,
        },
      },
      update: {
        category: q.category,
        subTopic: q.subTopic,
        text: q.text,
        imageUrl: q.imageUrl ?? null,
        explanation: q.explanation,
      },
      create: {
        tryoutId: tryoutSkd.id,
        orderNumber: q.orderNumber,
        category: q.category,
        subTopic: q.subTopic,
        questionType: 'MULTIPLE_CHOICE',
        text: q.text,
        imageUrl: q.imageUrl ?? null,
        explanation: q.explanation,
      },
    });

    for (const opt of q.options) {
      await prisma.option.upsert({
        where: {
          questionId_key: {
            questionId: question.id,
            key: opt.key,
          },
        },
        update: {
          text: opt.text,
          imageUrl: opt.imageUrl ?? null,
          score: opt.score,
        },
        create: {
          questionId: question.id,
          key: opt.key,
          text: opt.text,
          imageUrl: opt.imageUrl ?? null,
          score: opt.score,
        },
      });
    }
  }
  console.log('✅ 110 Soal SKD CPNS Lengkap berhasil di-seed.');

  // ========================================================
  // 3. Paket 2: Olimpiade Sains & Matematika (OSN)
  // ========================================================
  const pkgMath = await prisma.package.upsert({
    where: { slug: 'olimpiade-matematika-sains' },
    update: { isActive: true },
    create: {
      title: 'Simulasi Olimpiade Sains & Matematika (Aljabar, Geometri, Teori Bilangan)',
      slug: 'olimpiade-matematika-sains',
      description: 'Simulasi tingkat kompetisi nasional (OSN/KSN) dengan formula matematika kompleks (KaTeX), negative marking (+4 Benar, -1 Salah), dan pembahasan teorema mendalam.',
      examType: 'MATH_OLYMPIAD',
      price: 25000,
      promoPrice: 0,
      isFree: true,
      isActive: true,
    },
  });

  const tryoutMath = await prisma.tryout.upsert({
    where: { id: 'tryout-olimpiade-math' },
    update: { isActive: true },
    create: {
      id: 'tryout-olimpiade-math',
      packageId: pkgMath.id,
      passingGradeProfileId: pgOlimpiade.id,
      title: 'Simulasi Seleksi Olimpiade Sains Matematika 20 Soal',
      examType: 'MATH_OLYMPIAD',
      durationMinutes: 90,
      totalQuestions: 20,
      scoringScheme: { correct: 4, wrong: -1, empty: 0 },
      isActive: true,
    },
  });

  const mathQuestions = [
    {
      orderNumber: 1,
      category: 'Aljabar',
      subTopic: 'Persamaan Polinomial',
      text: 'Misalkan $a, b, c$ adalah akar-akar dari persamaan polinomial $x^3 - 6x^2 + 11x - 6 = 0$. Berapakah nilai dari $\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c}$?',
      explanation: `**Pembahasan:**
Berdasarkan Teorema Vieta untuk polinomial $P(x) = x^3 - 6x^2 + 11x - 6 = 0$:
- Jumlah akar: $a + b + c = 6$
- Jumlah hasil kali berpasangan: $ab + bc + ca = 11$
- Hasil kali seluruh akar: $abc = 6$

Maka:
$$\\frac{1}{a} + \\frac{1}{b} + \\frac{1}{c} = \\frac{ab + bc + ca}{abc} = \\frac{11}{6}$$

Jadi jawabannya adalah **B (11/6)**.`,
      options: [
        { key: 'A', text: '$\\frac{6}{11}$', score: -1 },
        { key: 'B', text: '$\\frac{11}{6}$', score: 4 },
        { key: 'C', text: '$\\frac{7}{6}$', score: -1 },
        { key: 'D', text: '$2$', score: -1 },
        { key: 'E', text: '$\\frac{13}{6}$', score: -1 },
      ],
    },
    {
      orderNumber: 2,
      category: 'Teori Bilangan',
      subTopic: 'Aritmetika Modular',
      text: 'Tentukan dua digit terakhir dari bilangan $7^{2026}$.',
      explanation: `**Pembahasan:**
Mencari dua digit terakhir ekuivalen dengan mencari $7^{2026} \\pmod{100}$.
Perhatikan pola pangkat dari $7$:
- $7^1 \\equiv 07 \\pmod{100}$
- $7^2 \\equiv 49 \\pmod{100}$
- $7^3 \\equiv 43 \\pmod{100}$
- $7^4 = 2401 \\equiv 01 \\pmod{100}$

Periode pengulangan adalah 4.
Karena $2026 = 4 \\times 506 + 2$, maka sisa pembagian pangkat adalah $2$.
$$7^{2026} \\equiv (7^4)^{506} \\times 7^2 \\equiv 1^{506} \\times 49 \\equiv 49 \\pmod{100}$$
Dua digit terakhir adalah **49** (Opsi D).`,
      options: [
        { key: 'A', text: '$01$', score: -1 },
        { key: 'B', text: '$07$', score: -1 },
        { key: 'C', text: '$43$', score: -1 },
        { key: 'D', text: '$49$', score: 4 },
        { key: 'E', text: '$99$', score: -1 },
      ],
    },
    {
      orderNumber: 3,
      category: 'Geometri',
      subTopic: 'Segitiga & Lingkaran Luar',
      text: 'Pada sebuah segitiga siku-siku $ABC$ dengan siku-siku di $B$, panjang $AB = 6$ dan $BC = 8$. Berapakah jari-jari lingkaran dalam ($r$) dari segitiga $ABC$ tersebut?',
      explanation: `**Pembahasan:**
Panjang sisi miring $AC = \\sqrt{6^2 + 8^2} = 10$.
Keliling segitiga: $K = 6 + 8 + 10 = 24$, sehingga semi-perimeter $s = \\frac{24}{2} = 12$.
Luas segitiga: $L = \\frac{1}{2} \\times 6 \\times 8 = 24$.
Jari-jari lingkaran dalam segitiga diberikan oleh rumus:
$$r = \\frac{L}{s} = \\frac{24}{12} = 2$$
Kunci jawaban adalah **A (2 satuan)**.`,
      options: [
        { key: 'A', text: '$2$', score: 4 },
        { key: 'B', text: '$2.5$', score: -1 },
        { key: 'C', text: '$3$', score: -1 },
        { key: 'D', text: '$4$', score: -1 },
        { key: 'E', text: '$5$', score: -1 },
      ],
    },
  ];

  // Fill remaining math questions up to 20
  for (let i = 4; i <= 20; i++) {
    mathQuestions.push({
      orderNumber: i,
      category: i % 2 === 0 ? 'Kombinatorika' : 'Aljabar',
      subTopic: i % 2 === 0 ? 'Prinsip Sangkar Burung' : 'Fungsi Kuadrat',
      text: `[Olimpiade No. ${i}] Diberikan persamaan kuadrat $x^2 - (k+1)x + 2k = 0$. Agar kedua akar bernilai riil dan berbeda, tentukan syarat parameter $k$.`,
      explanation: `**Pembahasan No. ${i}:**
Syarat akar riil berbeda adalah diskriminan $D > 0$:
$$D = [-(k+1)]^2 - 4(1)(2k) > 0$$
$$k^2 + 2k + 1 - 8k > 0 \\implies k^2 - 6k + 1 > 0$$
Akar pembuat nol: $k = \\frac{6 \\pm \\sqrt{36 - 4}}{2} = 3 \\pm 2\\sqrt{2}$.
Maka $k < 3 - 2\\sqrt{2}$ atau $k > 3 + 2\\sqrt{2}$ (Opsi C).`,
      options: [
        { key: 'A', text: '$k > 3 + \\sqrt{2}$', score: -1 },
        { key: 'B', text: '$k < 3 - \\sqrt{2}$', score: -1 },
        { key: 'C', text: '$k < 3 - 2\\sqrt{2}$ atau $k > 3 + 2\\sqrt{2}$', score: 4 },
        { key: 'D', text: '$k \\ge 4$', score: -1 },
        { key: 'E', text: '$k \\le 0$', score: -1 },
      ],
    });
  }

  for (const q of mathQuestions) {
    const question = await prisma.question.upsert({
      where: {
        tryoutId_orderNumber: {
          tryoutId: tryoutMath.id,
          orderNumber: q.orderNumber,
        },
      },
      update: {
        category: q.category,
        subTopic: q.subTopic,
        text: q.text,
        explanation: q.explanation,
      },
      create: {
        tryoutId: tryoutMath.id,
        orderNumber: q.orderNumber,
        category: q.category,
        subTopic: q.subTopic,
        questionType: 'MULTIPLE_CHOICE',
        text: q.text,
        explanation: q.explanation,
      },
    });

    for (const opt of q.options) {
      await prisma.option.upsert({
        where: {
          questionId_key: {
            questionId: question.id,
            key: opt.key,
          },
        },
        update: {
          text: opt.text,
          score: opt.score,
        },
        create: {
          questionId: question.id,
          key: opt.key,
          text: opt.text,
          score: opt.score,
        },
      });
    }
  }
  console.log('✅ 20 Soal Olimpiade Matematika berhasil di-seed.');

  // ========================================================
  // 4. Paket 3: Tes Bakat Skolastik (TBS) LPDP & UTBK
  // ========================================================
  const pkgLpdp = await prisma.package.upsert({
    where: { slug: 'tbs-beasiswa-lpdp' },
    update: { isActive: true },
    create: {
      title: 'Simulasi Tes Bakat Skolastik (TBS) Beasiswa LPDP & UTBK SNBT',
      slug: 'tbs-beasiswa-lpdp',
      description: 'Latihan intensif TBS mencakup Penalaran Verbal, Penalaran Kuantitatif, dan Pemecahan Masalah Logis dengan bobot seleksi beasiswa pascasarjana bergengsi.',
      examType: 'LPDP_TBS',
      price: 29000,
      promoPrice: 0,
      isFree: true,
      isActive: true,
    },
  });

  const tryoutLpdp = await prisma.tryout.upsert({
    where: { id: 'tryout-tbs-lpdp' },
    update: { isActive: true },
    create: {
      id: 'tryout-tbs-lpdp',
      packageId: pkgLpdp.id,
      passingGradeProfileId: pgLpdp.id,
      title: 'Simulasi TBS LPDP 40 Butir',
      examType: 'LPDP_TBS',
      durationMinutes: 60,
      totalQuestions: 40,
      isActive: true,
    },
  });

  // Seed 40 questions for TBS LPDP
  for (let i = 1; i <= 40; i++) {
    const isKuantitatif = i % 2 === 0;
    const cat = isKuantitatif ? 'Penalaran Kuantitatif' : 'Penalaran Verbal';
    const sub = isKuantitatif ? 'Statistika & Probabilitas' : 'Analogi Konseptual';

    const question = await prisma.question.upsert({
      where: {
        tryoutId_orderNumber: {
          tryoutId: tryoutLpdp.id,
          orderNumber: i,
        },
      },
      update: {
        category: cat,
        subTopic: sub,
      },
      create: {
        tryoutId: tryoutLpdp.id,
        orderNumber: i,
        category: cat,
        subTopic: sub,
        questionType: 'MULTIPLE_CHOICE',
        text: isKuantitatif
          ? `[TBS No. ${i} - Kuantitatif] Rata-rata nilai ujian matematika dari 10 siswa adalah 75. Jika nilai seorang siswa baru ditambahkan, rata-ratanya naik menjadi 77. Berapakah nilai siswa baru tersebut?`
          : `[TBS No. ${i} - Verbal] HIPOTESIS : EKSPERIMEN = ASUMSI : ... ?`,
        explanation: isKuantitatif
          ? `**Pembahasan Kuantitatif No. ${i}:**
Total nilai 10 siswa = $10 \\times 75 = 750$.
Setelah bertambah 1 siswa (total 11 siswa), rata-rata menjadi 77:
Total nilai 11 siswa = $11 \\times 77 = 847$.
Nilai siswa baru = $847 - 750 = 97$ (Opsi D).`
          : `**Pembahasan Verbal No. ${i}:**
Hubungan analogi: Suatu **Hipotesis** dibuktikan kebenarannya melalui **Eksperimen**, sebagaimana suatu **Asumsi** diuji kebenarannya melalui **Verifikasi** (Opsi B).`,
      },
    });

    const options = isKuantitatif
      ? [
          { key: 'A', text: '85', score: 0 },
          { key: 'B', text: '89', score: 0 },
          { key: 'C', text: '92', score: 0 },
          { key: 'D', text: '97', score: 5 },
          { key: 'E', text: '100', score: 0 },
        ]
      : [
          { key: 'A', text: 'Opini', score: 0 },
          { key: 'B', text: 'Verifikasi', score: 5 },
          { key: 'C', text: 'Keputusan', score: 0 },
          { key: 'D', text: 'Keraguan', score: 0 },
          { key: 'E', text: 'Kesimpulan', score: 0 },
        ];

    for (const opt of options) {
      await prisma.option.upsert({
        where: {
          questionId_key: {
            questionId: question.id,
            key: opt.key,
          },
        },
        update: {
          text: opt.text,
          score: opt.score,
        },
        create: {
          questionId: question.id,
          key: opt.key,
          text: opt.text,
          score: opt.score,
        },
      });
    }
  }
  console.log('✅ 40 Soal TBS LPDP & UTBK berhasil di-seed.');

  console.log('🎉 SELURUH SEEDING PAKET SELESAI DENGAN SUKSES!');
}

if (require.main === module) {
  seedMultiExamPackages()
    .catch((e) => {
      console.error('❌ Seeding error:', e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
