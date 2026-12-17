import { PrismaClient } from '@prisma/client';
import { SeedQuestion2026 } from './data-skd2026-p1-twk';
import { twkQuestionsMedium } from './data-skd-medium-twk';
import { tiuQuestionsMedium } from './data-skd-medium-tiu';
import { tkpQuestionsMedium } from './data-skd-medium-tkp';
import { twkQuestionsHard } from './data-skd-hard-twk';
import { tiuQuestionsHard } from './data-skd-hard-tiu';
import { tkpQuestionsHard } from './data-skd-hard-tkp';
import { generateExtendedFiguralSpecs } from './figural-svg-extended';
import { upgradeClassicSkdTo2026 } from './skd-2026-upgrades';

interface SkdPackageSpec {
  packageSlug: string;
  packageTitle: string;
  packageDescription: string;
  price: number;
  tryoutId: string;
  tryoutTitle: string;
  questions: SeedQuestion2026[];
}

function validateSkdQuestions(questions: SeedQuestion2026[], label: string): void {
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

    const keys = q.options.map((o) => o.key).sort().join('');
    if (keys !== 'ABCDE') {
      throw new Error(`[${label}] Soal nomor ${i} tidak memiliki opsi lengkap A-E: ${keys}`);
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

async function seedSingleSkdLevel(
  prisma: PrismaClient,
  passingGradeProfileId: string,
  spec: SkdPackageSpec
) {
  validateSkdQuestions(spec.questions, spec.packageSlug);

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

  console.log(`✅ ${spec.tryoutTitle}: ${savedCount} soal berhasil di-seed (GRATIS).`);
  return { package: pkg, tryout, totalQuestions: savedCount };
}

export async function seedSkdLevels(prisma: PrismaClient) {
  console.log('🚀 Memulai Seeding Paket SKD CPNS Level Medium & Level Hard...');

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

  const extendedFigural = generateExtendedFiguralSpecs();
  const mediumQuestions = upgradeClassicSkdTo2026(
    'medium',
    twkQuestionsMedium,
    tiuQuestionsMedium,
    tkpQuestionsMedium,
    extendedFigural.medium
  );
  const hardQuestions = upgradeClassicSkdTo2026(
    'hard',
    twkQuestionsHard,
    tiuQuestionsHard,
    tkpQuestionsHard,
    extendedFigural.hard
  );

  const mediumResult = await seedSingleSkdLevel(prisma, pgCpns.id, {
    packageSlug: 'skd-cpns-medium-110',
    packageTitle: 'Simulasi SKD CPNS 110 Butir - Level Medium (Format 2026)',
    packageDescription:
      'Paket simulasi SKD CPNS Level Medium berformat terbaru KepmenPANRB 674/2026: 30 TWK analitis Empat Konsensus Kebangsaan & EYD V, 35 TIU Penalaran Induktif, Kecukupan Data & 10 Figural SVG, serta 45 TKP skala 1-5.',
    price: 29000,
    tryoutId: 'tryout-skd-medium-110',
    tryoutTitle: 'Simulasi SKD CPNS 2026 - Level Medium (110 Butir)',
    questions: mediumQuestions,
  });

  const hardResult = await seedSingleSkdLevel(prisma, pgCpns.id, {
    packageSlug: 'skd-cpns-hard-110',
    packageTitle: 'Simulasi SKD CPNS 110 Butir - Level Hard HOTS (Format 2026)',
    packageDescription:
      'Paket simulasi SKD CPNS Level Hard HOTS berformat terbaru KepmenPANRB 674/2026: 30 TWK penalaran konstitusi & Empat Konsensus Kebangsaan, 35 TIU Penalaran Induktif kritis, Kecukupan Data, Kuantitatif HOTS & 10 Figural SVG, serta 45 TKP krisis birokrasi.',
    price: 39000,
    tryoutId: 'tryout-skd-hard-110',
    tryoutTitle: 'Simulasi SKD CPNS 2026 - Level Hard HOTS (110 Butir)',
    questions: hardQuestions,
  });

  return { mediumResult, hardResult };
}

if (require.main === module || (typeof process !== 'undefined' && process.argv[1]?.includes('seed-skd-levels'))) {
  const prisma = new PrismaClient();
  seedSkdLevels(prisma)
    .then(async () => {
      await prisma.$disconnect();
      console.log('✅ Seeding SKD Level Medium & Hard selesai.');
      process.exit(0);
    })
    .catch(async (e) => {
      console.error('❌ Terjadi kesalahan pada seed-skd-levels:', e);
      await prisma.$disconnect();
      process.exit(1);
    });
}
