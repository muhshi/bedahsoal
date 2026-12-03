import fs from 'node:fs';
import path from 'node:path';
import { PrismaClient } from '@prisma/client';
import { generateFiguralAssetsAndSpecs, generateNumberMatrixAssets } from './figural-svg-generator';
import { SeedQuestion2026, twk2026Paket1 } from './data-skd2026-p1-twk';
import { buildTiu2026Paket1 } from './data-skd2026-p1-tiu';
import { tkp2026Paket1 } from './data-skd2026-p1-tkp';
import { twk2026Paket2 } from './data-skd2026-p2-twk';
import { buildTiu2026Paket2 } from './data-skd2026-p2-tiu';
import { tkp2026Paket2 } from './data-skd2026-p2-tkp';
import { twk2026Paket3 } from './data-skd2026-p3-twk';
import { buildTiu2026Paket3 } from './data-skd2026-p3-tiu';
import { tkp2026Paket3 } from './data-skd2026-p3-tkp';
import { twk2026Paket4 } from './data-skd2026-p4-twk';
import { buildTiu2026Paket4 } from './data-skd2026-p4-tiu';
import { tkp2026Paket4 } from './data-skd2026-p4-tkp';

interface Skd2026PackageSpec {
  packageSlug: string;
  packageTitle: string;
  packageDescription: string;
  price: number;
  tryoutId: string;
  tryoutTitle: string;
  questions: SeedQuestion2026[];
}

function validateSkd2026Questions(questions: SeedQuestion2026[], label: string): void {
  if (questions.length !== 110) {
    throw new Error(`[${label}] Jumlah butir soal harus 110, ditemukan: ${questions.length}`);
  }

  const uniqueTexts = new Set(questions.map((q) => q.text.trim()));
  if (uniqueTexts.size !== 110) {
    throw new Error(`[${label}] Ditemukan duplikasi teks soal (${uniqueTexts.size}/110 unik)`);
  }

  for (let i = 1; i <= 110; i++) {
    const q = questions.find((item) => item.orderNumber === i);
    if (!q) {
      throw new Error(`[${label}] Soal nomor urut ${i} tidak ditemukan!`);
    }

    if (q.imageUrl) {
      const imgPath = path.join(process.cwd(), 'public', q.imageUrl.replace(/^\//, ''));
      if (!fs.existsSync(imgPath)) {
        throw new Error(`[${label}] File gambar soal tidak ditemukan: ${imgPath}`);
      }
    }

    const keys = q.options.map((o) => o.key).sort().join('');
    if (keys !== 'ABCDE') {
      throw new Error(`[${label}] Soal nomor ${i} tidak memiliki opsi lengkap A-E: ${keys}`);
    }

    for (const opt of q.options) {
      if (opt.imageUrl) {
        const optPath = path.join(process.cwd(), 'public', opt.imageUrl.replace(/^\//, ''));
        if (!fs.existsSync(optPath)) {
          throw new Error(`[${label}] File gambar opsi ${opt.key} tidak ditemukan: ${optPath}`);
        }
      }
    }

    const scores = q.options.map((o) => o.score).sort((a, b) => a - b);
    if (q.category === 'TWK') {
      if (i < 1 || i > 30) throw new Error(`[${label}] TWK di luar rentang 1-30: ${i}`);
      if (JSON.stringify(scores) !== JSON.stringify([0, 0, 0, 0, 5])) {
        throw new Error(`[${label}] Skor TWK nomor ${i} tidak valid: ${JSON.stringify(scores)}`);
      }
    } else if (q.category === 'TIU') {
      if (i < 31 || i > 65) throw new Error(`[${label}] TIU di luar rentang 31-65: ${i}`);
      if (JSON.stringify(scores) !== JSON.stringify([0, 0, 0, 0, 5])) {
        throw new Error(`[${label}] Skor TIU nomor ${i} tidak valid: ${JSON.stringify(scores)}`);
      }
    } else if (q.category === 'TKP') {
      if (i < 66 || i > 110) throw new Error(`[${label}] TKP di luar rentang 66-110: ${i}`);
      if (JSON.stringify(scores) !== JSON.stringify([1, 2, 3, 4, 5])) {
        throw new Error(`[${label}] Skor TKP nomor ${i} tidak valid: ${JSON.stringify(scores)}`);
      }
    } else {
      throw new Error(`[${label}] Kategori tidak dikenal pada nomor ${i}: ${q.category}`);
    }
  }
}

async function seedSingleSkd2026Package(
  prisma: PrismaClient,
  passingGradeProfileId: string,
  spec: Skd2026PackageSpec
) {
  validateSkd2026Questions(spec.questions, spec.packageSlug);

  const pkg = await prisma.package.upsert({
    where: { slug: spec.packageSlug },
    update: {
      title: spec.packageTitle,
      description: spec.packageDescription,
      examType: 'SKD_CPNS',
      price: spec.price,
      promoPrice: 0,
      isFree: true,
      isActive: true,
    },
    create: {
      title: spec.packageTitle,
      slug: spec.packageSlug,
      description: spec.packageDescription,
      examType: 'SKD_CPNS',
      price: spec.price,
      promoPrice: 0,
      isFree: true,
      isActive: true,
    },
  });

  const tryout = await prisma.tryout.upsert({
    where: { id: spec.tryoutId },
    update: {
      packageId: pkg.id,
      passingGradeProfileId,
      title: spec.tryoutTitle,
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
    create: {
      id: spec.tryoutId,
      packageId: pkg.id,
      passingGradeProfileId,
      title: spec.tryoutTitle,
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

  let savedCount = 0;
  for (const q of spec.questions) {
    const question = await prisma.question.upsert({
      where: {
        tryoutId_orderNumber: {
          tryoutId: tryout.id,
          orderNumber: q.orderNumber,
        },
      },
      update: {
        category: q.category,
        subTopic: q.subTopic,
        questionType: q.questionType || 'MULTIPLE_CHOICE',
        text: q.text,
        imageUrl: q.imageUrl ?? null,
        explanation: q.explanation,
      },
      create: {
        tryoutId: tryout.id,
        orderNumber: q.orderNumber,
        category: q.category,
        subTopic: q.subTopic,
        questionType: q.questionType || 'MULTIPLE_CHOICE',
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

    savedCount++;
  }

  console.log(`✅ ${spec.tryoutTitle}: ${savedCount} soal berhasil di-seed.`);
  return { package: pkg, tryout, totalQuestions: savedCount };
}

export async function seedSkd2026(prisma: PrismaClient) {
  console.log('🚀 Memulai Seeding 4 Paket SKD CPNS 2026 (Format KepmenPANRB 674/2026)...');

  const figuralByPack = generateFiguralAssetsAndSpecs();
  const numberMatrixUrls = generateNumberMatrixAssets();

  const pgCpns = await prisma.passingGradeProfile.upsert({
    where: { id: 'pg-cpns-umum' },
    update: { minTWK: 65, minTIU: 80, minTKP: 166 },
    create: {
      id: 'pg-cpns-umum',
      name: 'SKD CPNS Umum (KepmenPANRB)',
      minTWK: 65,
      minTIU: 80,
      minTKP: 166,
    },
  });

  const p1Questions = [...twk2026Paket1, ...buildTiu2026Paket1(figuralByPack[1]), ...tkp2026Paket1];
  const p2Questions = [...twk2026Paket2, ...buildTiu2026Paket2(figuralByPack[2]), ...tkp2026Paket2];
  const p3Questions = [...twk2026Paket3, ...buildTiu2026Paket3(figuralByPack[3]), ...tkp2026Paket3];
  const p4Questions = [
    ...twk2026Paket4,
    ...buildTiu2026Paket4(figuralByPack[4], numberMatrixUrls),
    ...tkp2026Paket4,
  ];

  // Global cross-package uniqueness check across all 440 questions
  const globalTexts = new Set(
    [...p1Questions, ...p2Questions, ...p3Questions, ...p4Questions].map((q) => q.text.trim())
  );
  if (globalTexts.size !== 440) {
    throw new Error(`Ditemukan teks soal yang berulang antar 4 paket baru (${globalTexts.size}/440 unik)`);
  }

  const r1 = await seedSingleSkd2026Package(prisma, pgCpns.id, {
    packageSlug: 'skd-cpns-2026-prediksi-1',
    packageTitle: 'SKD CPNS 2026 Format Terbaru — Paket 1 (KepmenPANRB 674/2026)',
    packageDescription:
      'Simulasi resmi SKD 2026 edisi 1 sesuai KepmenPANRB No. 674/2026: TWK (Empat Konsensus Kebangsaan & evaluasi Bahasa Indonesia), TIU dengan Penalaran Induktif, Kecukupan Data, serta 10 soal Figural visual (Penalaran Matriks 3x3, Serial, Analogi), dan TKP 1-5.',
    price: 29000,
    tryoutId: 'tryout-skd-2026-prediksi-1',
    tryoutTitle: 'Simulasi SKD CPNS 2026 Format Terbaru - Paket 1',
    questions: p1Questions,
  });

  const r2 = await seedSingleSkd2026Package(prisma, pgCpns.id, {
    packageSlug: 'skd-cpns-2026-prediksi-2',
    packageTitle: 'SKD CPNS 2026 Format Terbaru — Paket 2 (Penalaran & Matriks)',
    packageDescription:
      'Simulasi SKD 2026 edisi 2 berfokus pada penguatan Penalaran Induktif, Kecukupan Data kuantitatif, Penalaran Matriks 3x3 bergambar, Empat Konsensus Kebangsaan, serta studi kasus TKP pelayanan & literasi digital.',
    price: 29000,
    tryoutId: 'tryout-skd-2026-prediksi-2',
    tryoutTitle: 'Simulasi SKD CPNS 2026 Format Terbaru - Paket 2',
    questions: p2Questions,
  });

  const r3 = await seedSingleSkd2026Package(prisma, pgCpns.id, {
    packageSlug: 'skd-cpns-2026-hots-3',
    packageTitle: 'SKD CPNS 2026 Format Terbaru — Paket 3 (Intensif HOTS)',
    packageDescription:
      'Simulasi SKD 2026 tingkat lanjut (HOTS) sesuai kisi-kisi KepmenPANRB 674/2026: 30 TWK penalaran konstitusi & EYD V, 35 TIU Penalaran Induktif, Kecukupan Data & Matriks Figural majemuk, serta 45 TKP dilema birokrasi modern.',
    price: 39000,
    tryoutId: 'tryout-skd-2026-hots-3',
    tryoutTitle: 'Simulasi SKD CPNS 2026 Format Terbaru - Paket 3 (HOTS)',
    questions: p3Questions,
  });

  const r4 = await seedSingleSkd2026Package(prisma, pgCpns.id, {
    packageSlug: 'skd-cpns-2026-kemenpan-4',
    packageTitle: 'SKD CPNS 2026 Format Terbaru — Paket 4 (Simulasi Resmi KemenPANRB)',
    packageDescription:
      'Paket 4 model simulasi resmi KepmenPANRB No. 674/2026: TWK kebijakan & Bahasa Indonesia, TIU lengkap dengan Penalaran Induktif, Deret Matriks Angka 3x3 bergambar, Perbandingan Kuantitatif 3 variabel (P, Q, R), Kecukupan Data, dan 10 Figural visual, serta TKP 1-5.',
    price: 29000,
    tryoutId: 'tryout-skd-2026-kemenpan-4',
    tryoutTitle: 'Simulasi SKD CPNS 2026 Format Terbaru - Paket 4 (KemenPANRB)',
    questions: p4Questions,
  });

  return { packages: [r1, r2, r3, r4] };
}

if (require.main === module) {
  const prisma = new PrismaClient();
  seedSkd2026(prisma)
    .then(() => {
      console.log('🎉 Seeding 4 Paket SKD CPNS 2026 selesai!');
    })
    .catch((err) => {
      console.error('❌ Gagal seeding SKD 2026:', err);
      process.exitCode = 1;
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
