import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@/auth';
import { db } from '@/lib/db';
import { canAccessSession } from '@/lib/session-access';

const MAX_SUGGESTION_LENGTH = 2000;

function parseRating(value: unknown): number {
  if (typeof value === 'boolean' || value === null || value === undefined || value === '') {
    return NaN;
  }
  return Number(value);
}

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

    const uiFlowRating = parseRating(body.uiFlowRating);
    const difficultyRating = parseRating(body.difficultyRating);
    const suggestion = typeof body.suggestion === 'string' ? body.suggestion.trim() : '';

    if (!Number.isInteger(uiFlowRating) || uiFlowRating < 1 || uiFlowRating > 5) {
      return NextResponse.json(
        { error: 'Penilaian tampilan & alur aplikasi wajib diisi (skala 1–5).' },
        { status: 400 }
      );
    }

    if (!Number.isInteger(difficultyRating) || difficultyRating < 1 || difficultyRating > 5) {
      return NextResponse.json(
        { error: 'Penilaian tingkat kesulitan soal wajib diisi (skala 1–5).' },
        { status: 400 }
      );
    }

    if (suggestion.length < 10) {
      return NextResponse.json(
        { error: 'Mohon tulis saran atau masukan minimal 10 karakter sebelum melihat hasil.' },
        { status: 400 }
      );
    }

    if (suggestion.length > MAX_SUGGESTION_LENGTH) {
      return NextResponse.json(
        { error: `Saran atau masukan maksimal ${MAX_SUGGESTION_LENGTH} karakter.` },
        { status: 400 }
      );
    }

    const session = await db.examSession.findUnique({
      where: { id: sessionId },
      select: {
        id: true,
        userId: true,
        status: true,
        totalScore: true,
        subtestScores: true,
        isPassed: true,
        submittedAt: true,
      },
    });

    if (!session) {
      return NextResponse.json({ error: 'Sesi ujian tidak ditemukan' }, { status: 404 });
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

    if (!canAccessSession(session.userId, authenticatedUserId)) {
      return NextResponse.json({ error: 'Akses ditolak' }, { status: 403 });
    }

    if (session.status !== 'COMPLETED') {
      return NextResponse.json(
        { error: 'Feedback hanya dapat dikirim setelah ujian diselesaikan.' },
        { status: 403 }
      );
    }

    await db.examFeedback.upsert({
      where: { examSessionId: session.id },
      update: {
        uiFlowRating,
        difficultyRating,
        suggestion,
      },
      create: {
        examSessionId: session.id,
        userId: authenticatedUserId,
        uiFlowRating,
        difficultyRating,
        suggestion,
      },
    });

    return NextResponse.json({
      success: true,
      sessionId: session.id,
      requiresFeedback: false,
      totalScore: session.totalScore,
      subtestScores: session.subtestScores,
      isPassed: session.isPassed,
      submittedAt: session.submittedAt?.toISOString() ?? null,
    });
  } catch (error) {
    console.error('Error saving exam feedback:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat menyimpan feedback.' },
      { status: 500 }
    );
  }
}
