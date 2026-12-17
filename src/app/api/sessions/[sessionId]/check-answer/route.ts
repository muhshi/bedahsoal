import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { db } from '@/lib/db';
import { canAccessSession } from '@/lib/session-access';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  try {
    const { sessionId } = await params;
    if (!sessionId) {
      return NextResponse.json({ error: 'ID sesi ujian diperlukan' }, { status: 400 });
    }

    let body: Record<string, unknown> = {};
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Format body request tidak valid' }, { status: 400 });
    }

    const questionId = typeof body.questionId === 'string' ? body.questionId : null;
    const selectedOptionId =
      typeof body.selectedOptionId === 'string' ? body.selectedOptionId : null;
    const numericAnswer =
      typeof body.numericAnswer === 'string' ? body.numericAnswer.trim() : null;

    if (!questionId) {
      return NextResponse.json({ error: 'Parameter questionId diperlukan' }, { status: 400 });
    }

    if (!selectedOptionId && !numericAnswer) {
      return NextResponse.json(
        { error: 'Pilih jawaban terlebih dahulu sebelum melihat pembahasan.' },
        { status: 400 }
      );
    }

    let authenticatedUserId: string | undefined;
    try {
      authenticatedUserId = (await auth())?.user?.id;
    } catch {
      authenticatedUserId = undefined;
    }

    if (!authenticatedUserId) {
      return NextResponse.json(
        { error: 'Silakan masuk ke akun Anda terlebih dahulu.' },
        { status: 401 }
      );
    }

    const session = await db.examSession.findUnique({
      where: { id: sessionId },
      select: {
        id: true,
        userId: true,
        tryoutId: true,
        mode: true,
        status: true,
      },
    });

    if (!session) {
      return NextResponse.json({ error: 'Sesi ujian tidak ditemukan' }, { status: 404 });
    }

    if (!canAccessSession(session.userId, authenticatedUserId)) {
      return NextResponse.json({ error: 'Akses ditolak' }, { status: 403 });
    }

    // Strict Zero Answer Leakage Guard: never reveal answers during SIMULASI
    if (session.mode !== 'LATIHAN') {
      return NextResponse.json(
        { error: 'Cek pembahasan langsung hanya tersedia pada Mode Latihan.' },
        { status: 403 }
      );
    }

    const question = await db.question.findFirst({
      where: {
        id: questionId,
        tryoutId: session.tryoutId,
      },
      include: {
        options: {
          orderBy: { key: 'asc' },
        },
      },
    });

    if (!question) {
      return NextResponse.json(
        { error: 'Soal tidak ditemukan pada sesi ujian ini.' },
        { status: 404 }
      );
    }

    const maxScore = question.options.reduce((acc, o) => Math.max(acc, o.score), 0);
    const bestOption =
      question.options.find((o) => o.score === maxScore && maxScore > 0) ?? null;

    let scoreAwarded = 0;
    let isCorrect = false;
    if (selectedOptionId) {
      const chosen = question.options.find((o) => o.id === selectedOptionId);
      scoreAwarded = chosen ? chosen.score : 0;
      isCorrect = Boolean(chosen && maxScore > 0 && chosen.score === maxScore);
    } else if (numericAnswer && bestOption) {
      isCorrect = numericAnswer === bestOption.key || numericAnswer === bestOption.text.trim();
      scoreAwarded = isCorrect ? bestOption.score : 0;
    }

    if (typeof db.examAnswer?.upsert === 'function') {
      await db.examAnswer.upsert({
        where: {
          examSessionId_questionId: {
            examSessionId: session.id,
            questionId: question.id,
          },
        },
        update: {
          selectedOptionId,
          numericAnswer,
          scoreAwarded,
          answeredAt: new Date(),
        },
        create: {
          examSessionId: session.id,
          questionId: question.id,
          selectedOptionId,
          numericAnswer,
          scoreAwarded,
          isDoubt: false,
        },
      });
    }

    return NextResponse.json({
      questionId: question.id,
      isCorrect,
      scoreAwarded,
      maxScore,
      correctOptionKey: bestOption?.key ?? null,
      explanation: question.explanation ?? 'Pembahasan belum tersedia untuk butir soal ini.',
      explanationImageUrl: question.explanationImageUrl ?? null,
      options: question.options.map((opt) => ({
        id: opt.id,
        key: opt.key,
        score: opt.score,
        isCorrect: maxScore > 0 && opt.score === maxScore,
      })),
    });
  } catch (error) {
    console.error('Error checking latihan answer:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat memuat pembahasan soal.' },
      { status: 500 }
    );
  }
}
