import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { db } from '@/lib/db';

export const VALID_REPORT_CATEGORIES = [
  'TYPO',
  'WRONG_KEY',
  'UNCLEAR_EXPLANATION',
  'BROKEN_MEDIA',
  'OTHER',
] as const;

export type ReportCategory = (typeof VALID_REPORT_CATEGORIES)[number];

const MAX_NOTE_LENGTH = 1000;

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ questionId: string }> }
) {
  try {
    const { questionId } = await params;
    if (!questionId) {
      return NextResponse.json({ error: 'ID soal diperlukan' }, { status: 400 });
    }

    let userId: string | undefined;
    try {
      userId = (await auth())?.user?.id;
    } catch {
      userId = undefined;
    }

    if (!userId) {
      return NextResponse.json(
        { error: 'Silakan masuk ke akun Anda terlebih dahulu.' },
        { status: 401 }
      );
    }

    let body: Record<string, unknown> = {};
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Format body request tidak valid' }, { status: 400 });
    }

    const category = typeof body.category === 'string' ? body.category.trim().toUpperCase() : '';
    const note = typeof body.note === 'string' ? body.note.trim() : '';
    const examSessionId =
      typeof body.examSessionId === 'string' && body.examSessionId.trim()
        ? body.examSessionId.trim()
        : null;

    if (!VALID_REPORT_CATEGORIES.includes(category as ReportCategory)) {
      return NextResponse.json(
        { error: 'Kategori laporan soal tidak valid.' },
        { status: 400 }
      );
    }

    if (note.length < 5) {
      return NextResponse.json(
        { error: 'Tuliskan detail laporan minimal 5 karakter agar tim dapat memverifikasi.' },
        { status: 400 }
      );
    }

    if (note.length > MAX_NOTE_LENGTH) {
      return NextResponse.json(
        { error: `Catatan laporan maksimal ${MAX_NOTE_LENGTH} karakter.` },
        { status: 400 }
      );
    }

    const question = await db.question.findUnique({
      where: { id: questionId },
      select: { id: true },
    });

    if (!question) {
      return NextResponse.json({ error: 'Soal tidak ditemukan' }, { status: 404 });
    }

    const report = await db.questionReport.create({
      data: {
        questionId: question.id,
        userId,
        examSessionId,
        category,
        note,
        status: 'OPEN',
      },
      select: {
        id: true,
        questionId: true,
        category: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        report: {
          ...report,
          createdAt:
            report.createdAt instanceof Date ? report.createdAt.toISOString() : report.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error submitting question report:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengirim laporan soal.' },
      { status: 500 }
    );
  }
}
