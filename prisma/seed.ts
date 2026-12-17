import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { seedAllMultiExams } from './seeds';
import { generateExtendedFiguralSpecs } from './seeds/figural-svg-extended';
import { upgradeTiu60To2026 } from './seeds/skd-2026-upgrades';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // 1. Create or update Default Passing Grade Profile
  const passingGrade = await prisma.passingGradeProfile.upsert({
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
  console.log(`✅ Passing Grade Profile ready: ${passingGrade.name}`);

  // 2. Create or update Default Package
  const pkg = await prisma.package.upsert({
    where: { slug: 'simulasi-tiu-60-mastery' },
    update: {
      title: 'Simulasi Mandiri TIU 60 Soal Format 2026 (Induktif, Numerik, Figural)',
      description:
        'Paket drill intensif 60 butir soal TIU Format Terbaru 2026 (KepmenPANRB 674/2026): Penalaran Induktif, Kecukupan Data, Silogisme, Analitis, Numerik Cepat, dan 10 soal Figural visual SVG lengkap dengan pembahasan.',
    },
    create: {
      title: 'Simulasi Mandiri TIU 60 Soal Format 2026 (Induktif, Numerik, Figural)',
      slug: 'simulasi-tiu-60-mastery',
      description:
        'Paket drill intensif 60 butir soal TIU Format Terbaru 2026 (KepmenPANRB 674/2026): Penalaran Induktif, Kecukupan Data, Silogisme, Analitis, Numerik Cepat, dan 10 soal Figural visual SVG lengkap dengan pembahasan.',
      price: 0,
      isFree: true,
      isActive: true,
    },
  });
  console.log(`✅ Package ready: ${pkg.title}`);

  // 3. Create or update Tryout
  const tryout = await prisma.tryout.upsert({
    where: { id: 'tryout-tiu-60' },
    update: {},
    create: {
      id: 'tryout-tiu-60',
      packageId: pkg.id,
      passingGradeProfileId: passingGrade.id,
      title: 'Simulasi Intensif TIU 60 Butir',
      durationMinutes: 60,
      totalQuestions: 60,
      isActive: true,
    },
  });
  console.log(`✅ Tryout ready: ${tryout.title}`);

  // 4. Read and insert Questions from CSV
  const csvPath = path.join(process.cwd(), 'data/bank_soal/bank_soal_tiu_60.csv');
  if (!fs.existsSync(csvPath)) {
    console.warn(`⚠️ CSV file not found at ${csvPath}`);
    return;
  }

  const fileContent = fs.readFileSync(csvPath, 'utf-8');
  const records = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as Array<Record<string, string>>;

  console.log(`📖 Found ${records.length} questions in CSV. Upgrading to TIU Format 2026 (Induktif + Kecukupan Data + 10 SVG Figural)...`);
  const extendedFigural = generateExtendedFiguralSpecs();
  const upgradedTiu60 = upgradeTiu60To2026(records, extendedFigural.tiu60);

  let count = 0;
  for (const item of upgradedTiu60) {
    // Upsert Question
    const question = await prisma.question.upsert({
      where: {
        tryoutId_orderNumber: {
          tryoutId: tryout.id,
          orderNumber: item.orderNumber,
        },
      },
      update: {
        category: 'TIU',
        subTopic: item.subTopic,
        text: item.text,
        imageUrl: item.imageUrl ?? null,
        explanation: item.explanation,
      },
      create: {
        tryoutId: tryout.id,
        orderNumber: item.orderNumber,
        category: 'TIU',
        subTopic: item.subTopic,
        text: item.text,
        imageUrl: item.imageUrl ?? null,
        explanation: item.explanation,
      },
    });

    for (const opt of item.options) {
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
    count++;
  }

  console.log(`🎉 Successfully seeded ${count} questions and all options into cat_skd_db!`);

  // 5. Run aggregated multi-exam seeds
  await seedAllMultiExams(prisma);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
